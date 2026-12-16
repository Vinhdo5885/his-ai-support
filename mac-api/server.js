#!/usr/bin/env node
'use strict';
/*
 * API HIS trên Mac — bản thử localhost.
 * Addon chỉ gọi khi kho kiến thức trong addon là miss thật và người dùng
 * đã xem trước/xác nhận. Chương trình này kiểm tra lại dữ liệu, gọi Gemini
 * trước, chỉ sang Groq khi Gemini thiếu khóa/lỗi/hết hạn mức/timeout/rỗng.
 * Không log câu hỏi, đáp án, khóa truy cập hay API key. Không có thư viện ngoài.
 */
const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const VERSION = '0.1.2-test';
const MAX_BODY_BYTES = 8192;
const MAX_QUESTION_CHARS = 1000;
const MAX_ANSWER_CHARS = 6000;
const LOOPBACK = new Set(['127.0.0.1', 'localhost', '::1']);
const SYSTEM_PROMPT = [
  'Bạn là trợ lý hướng dẫn vận hành phần mềm VNPT HIS 4.0 cho người dùng cuối tại Việt Nam.',
  'Chỉ trả lời thao tác nghiệp vụ trên phần mềm. Không hướng dẫn cấu hình hệ thống, tham số, phân quyền, tài khoản, quản trị hay Admin.',
  'Không tư vấn lâm sàng, không chẩn đoán, không chọn thuốc/liều/chỉ định điều trị và không diễn giải kết quả của một bệnh nhân.',
  'Câu hỏi này kho kiến thức đã xác minh trong addon chưa trả lời được và bạn không được cấp tài liệu HIS đã xác minh kèm theo.',
  'Vì vậy không bịa đường dẫn menu, tên nút, mã lỗi hay quy định của cơ sở. Nếu không chắc, nói rõ chưa có dữ liệu đã xác minh, nêu thông tin chung an toàn có thể kiểm tra và gợi ý hỏi quản trị HIS/VNPT hỗ trợ.',
  'Trả lời tiếng Việt, ngắn gọn, theo bước khi phù hợp. Không yêu cầu mật khẩu, khóa, hồ sơ hay dữ liệu bệnh nhân.',
].join(' ');

const clean = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const noAccent = (v) => clean(v).toLocaleLowerCase('vi-VN').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

function sensitiveReason(question) {
  const q = clean(question);
  const patterns = [
    /\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|ghp_[A-Za-z0-9]{10,}|github_pat_[A-Za-z0-9_]{10,}|(?:api[_ -]?key|access[_ -]?token|refresh[_ -]?token|token|secret|password|mật khẩu|mat khau|mã xác thực|ma xac thuc|otp|totp)\s*(?:là|la|:|=|-)\s*\S+)/i,
    /[\w.+-]+@[\w-]+\.[\w.]+/,
    /https?:\/\/\S+/i,
    /(họ\s*(?:và\s*)?tên|tên bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận)\s*(?:là|:|=|-)\s*[^,;|]+/i,
    /\b(?:\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{1,2}-\d{1,2})\b/,
    /\b\d(?:[ .-]?\d){7,}\b/,
    /\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/,
  ];
  return patterns.some((p) => p.test(q)) ? 'sensitive-data' : '';
}

function forbiddenReason(question) {
  const q = noAccent(question);
  if (/(cau hinh|tham so he thong|phan quyen|quan tri he thong|tai khoan quan tri|cap quyen|admin|danh muc api|api key|secret|reset mat khau|doi mat khau nguoi khac)/.test(q)) {
    return 'restricted-topic';
  }
  if (/(chan doan.*(bi benh|benh gi|mac benh)|benh nhan nay bi gi|ke thuoc gi|thuoc nao.*dieu tri|lieu (thuoc|dung|uong|tiem)|dieu tri (gi|nhu the nao|the nao)|chi dinh thuoc nao|doc ket qua xet nghiem.*benh nhan|ket qua nay co nguy hiem|co nen mo|phau thuat khong)/.test(q)) {
    return 'clinical-topic';
  }
  if (/(loi he thong|may chu|server|mat mang|timeout|time out|internal server|bad gateway|service unavailable|loi 500|loi 502|loi 503|loi 504|http 500|stack trace|co so du lieu)/.test(q)) {
    return 'system-topic';
  }
  return '';
}

function parseConfigText(text) {
  const out = {};
  for (const raw of String(text).split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const at = line.indexOf('=');
    if (at < 1) continue;
    const key = line.slice(0, at).trim();
    let value = line.slice(at + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    out[key] = value;
  }
  return out;
}

function normalizeConfig(input = {}) {
  const n = (v, fallback, min, max) => {
    const x = Number(v);
    return Number.isFinite(x) ? Math.min(max, Math.max(min, x)) : fallback;
  };
  return {
    host: clean(input.HOST || input.host || '127.0.0.1'),
    port: n(input.PORT ?? input.port, 8787, 1, 65535),
    accessKey: String(input.HIS_API_ACCESS_KEY || input.accessKey || '').trim(),
    geminiKey: String(input.GEMINI_API_KEY || input.geminiKey || '').trim(),
    groqKey: String(input.GROQ_API_KEY || input.groqKey || '').trim(),
    geminiModel: clean(input.GEMINI_MODEL || input.geminiModel || 'gemini-flash-latest'),
    groqModel: clean(input.GROQ_MODEL || input.groqModel || 'openai/gpt-oss-20b'),
    ratePerMinute: n(input.RATE_PER_MINUTE ?? input.ratePerMinute, 20, 1, 300),
    providerTimeoutMs: n(input.PROVIDER_TIMEOUT_MS ?? input.providerTimeoutMs, 20000, 100, 60000),
    maxConcurrent: n(input.MAX_CONCURRENT ?? input.maxConcurrent, 4, 1, 32),
  };
}

function validateConfig(config) {
  if (!LOOPBACK.has(config.host)) throw new Error('Bản thử này chỉ nghe localhost (127.0.0.1), chưa mở Internet.');
  if (config.accessKey.length < 24) throw new Error('HIS_API_ACCESS_KEY còn thiếu hoặc ngắn hơn 24 ký tự.');
  if (!config.geminiKey && !config.groqKey) throw new Error('Chưa điền GEMINI_API_KEY hoặc GROQ_API_KEY trong config.txt.');
  return config;
}

function safeEqual(a, b) {
  const x = Buffer.from(String(a || ''));
  const y = Buffer.from(String(b || ''));
  return x.length === y.length && x.length > 0 && crypto.timingSafeEqual(x, y);
}

function httpsJson(url, headers, body, timeoutMs) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify(body);
    const req = https.request(url, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
      timeout: timeoutMs,
    }, (res) => {
      const chunks = [];
      let size = 0;
      res.on('data', (chunk) => {
        size += chunk.length;
        if (size > 262144) { req.destroy(new Error('provider-response-too-large')); return; }
        chunks.push(chunk);
      });
      res.on('end', () => {
        let data = null;
        try { data = JSON.parse(Buffer.concat(chunks).toString('utf8')); } catch (_) { /* generic error below */ }
        resolve({ status: res.statusCode || 0, data });
      });
    });
    req.on('timeout', () => req.destroy(new Error('provider-timeout')));
    req.on('error', reject);
    req.end(payload);
  });
}

async function withTimeout(work, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(work),
      new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('provider-timeout')), timeoutMs); }),
    ]);
  } finally { clearTimeout(timer); }
}

function cleanAnswer(text) {
  return String(text || '')
    .replace(/<think>[\s\S]*?<\/think>/gi, '')
    .replace(/\u0000/g, '')
    .trim()
    .slice(0, MAX_ANSWER_CHARS);
}

// Chẩn đoán nhà cung cấp chỉ được phép là một mã trong danh sách trắng
// này. Tuyệt đối không lấy thông điệp lỗi, header hay body của provider
// vào log, vì các phần đó có thể chứa chi tiết tài khoản/khóa.
const SAFE_PROVIDER_DIAGNOSTIC = /^(?:ok|not-tried|not-configured|empty|timeout|network|response-too-large|invalid-response|http-[1-5][0-9][0-9])$/;

function providerFailure(diagnostic) {
  const error = new Error('provider-unavailable');
  error.diagnostic = SAFE_PROVIDER_DIAGNOSTIC.test(diagnostic) ? diagnostic : 'network';
  return error;
}

function safeProviderDiagnostic(error) {
  return SAFE_PROVIDER_DIAGNOSTIC.test(error?.diagnostic || '') ? error.diagnostic : 'network';
}

async function providerRequest(config, transport, url, headers, body) {
  let result;
  try {
    result = await withTimeout(
      () => transport(url, headers, body, config.providerTimeoutMs),
      config.providerTimeoutMs,
    );
  } catch (error) {
    // Chỉ nhận diện hai mã nội bộ chính xác của chương trình này; mọi
    // lỗi transport còn lại đều rút gọn thành network, không log nguyên văn.
    if (error?.message === 'provider-timeout') throw providerFailure('timeout');
    if (error?.message === 'provider-response-too-large') throw providerFailure('response-too-large');
    throw providerFailure('network');
  }
  if (!Number.isInteger(result?.status) || result.status < 100 || result.status > 599) {
    throw providerFailure('invalid-response');
  }
  if (result.status < 200 || result.status >= 300) {
    throw providerFailure(`http-${result.status}`);
  }
  return result;
}

function geminiGenerationConfig(model) {
  const id = clean(model).toLocaleLowerCase('en-US');
  // API reference generateContent của Google: thinkingLevel dành cho
  // Gemini 3 trở lên, model sớm hơn sẽ lỗi. Alias Flash latest hiện trỏ
  // tới dòng Flash mới; model 2.5/không rõ và model ảnh/TTS/live không
  // nhận trường này. Nhóm mới cũng bỏ temperature cũ theo tài liệu Google.
  const supportsThinkingLevel = id === 'gemini-flash-latest'
    || (/^gemini-[34](?:[.-]|$)/.test(id) && !/(?:image|tts|live)/.test(id));
  return supportsThinkingLevel
    ? { maxOutputTokens: 900, thinkingConfig: { thinkingLevel: 'LOW' } }
    : { temperature: 0.2, maxOutputTokens: 900 };
}

async function callGemini(config, question, transport) {
  if (!config.geminiKey) throw providerFailure('not-configured');
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(config.geminiModel)}:generateContent`;
  const body = {
    systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
    contents: [{ role: 'user', parts: [{ text: question }] }],
    generationConfig: geminiGenerationConfig(config.geminiModel),
  };
  const result = await providerRequest(
    config, transport, url, { 'x-goog-api-key': config.geminiKey }, body,
  );
  const answer = cleanAnswer(result.data?.candidates?.[0]?.content?.parts?.map((p) => p.text || '').join(''));
  if (!answer) throw providerFailure('empty');
  return answer;
}

async function callGroq(config, question, transport) {
  if (!config.groqKey) throw providerFailure('not-configured');
  const body = {
    model: config.groqModel,
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: question },
    ],
    temperature: 0.2,
    // Tài liệu Groq hiện tại: max_tokens đã deprecated, dùng trường này.
    max_completion_tokens: 900,
  };
  const result = await providerRequest(
    config, transport, 'https://api.groq.com/openai/v1/chat/completions',
    { Authorization: `Bearer ${config.groqKey}` }, body,
  );
  const answer = cleanAnswer(result.data?.choices?.[0]?.message?.content);
  if (!answer) throw providerFailure('empty');
  return answer;
}

async function answerQuestion(config, question, transport = httpsJson) {
  const diagnostics = { gemini: 'not-tried', groq: 'not-tried' };
  try {
    const answer = await callGemini(config, question, transport);
    diagnostics.gemini = 'ok';
    return { answer, provider: 'gemini', diagnostics };
  } catch (error) {
    diagnostics.gemini = safeProviderDiagnostic(error);
  }
  try {
    const answer = await callGroq(config, question, transport);
    diagnostics.groq = 'ok';
    return { answer, provider: 'groq', diagnostics };
  } catch (error) {
    diagnostics.groq = safeProviderDiagnostic(error);
    const failure = new Error('ai-unavailable');
    failure.diagnostics = diagnostics;
    throw failure;
  }
}

function formatProviderDiagnostics(diagnostics) {
  if (!diagnostics) return '';
  const gemini = SAFE_PROVIDER_DIAGNOSTIC.test(diagnostics.gemini || '') ? diagnostics.gemini : 'network';
  const groq = SAFE_PROVIDER_DIAGNOSTIC.test(diagnostics.groq || '') ? diagnostics.groq : 'network';
  return ` gemini=${gemini} groq=${groq}`;
}

function createApiServer(rawConfig, deps = {}) {
  const config = validateConfig(normalizeConfig(rawConfig));
  const transport = deps.transport || httpsJson;
  const log = deps.log || ((line) => console.log(line));
  const now = deps.now || (() => Date.now());
  const buckets = new Map();
  let active = 0;

  const send = (res, status, data, extra = {}) => {
    const body = JSON.stringify(data);
    res.writeHead(status, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Length': Buffer.byteLength(body),
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...extra,
    });
    res.end(body);
    return status;
  };

  const server = http.createServer(async (req, res) => {
    const started = now();
    let status = 500;
    let provider = '-';
    let providerDiagnostics = '';
    const pathname = (() => { try { return new URL(req.url || '/', 'http://127.0.0.1').pathname; } catch (_) { return '/'; } })();
    try {
      if (req.method === 'GET' && pathname === '/health') {
        status = send(res, 200, { ok: true, service: 'his-mac-api', version: VERSION });
        return;
      }
      if (pathname !== '/v1/chat') { status = send(res, 404, { ok: false, error: 'not-found' }); return; }
      if (req.method !== 'POST') { status = send(res, 405, { ok: false, error: 'method-not-allowed' }, { Allow: 'POST' }); return; }

      const ip = req.socket.remoteAddress || 'local';
      const minute = Math.floor(now() / 60000);
      const bucketKey = `${ip}:${minute}`;
      for (const key of buckets.keys()) if (!key.endsWith(`:${minute}`)) buckets.delete(key);
      const count = (buckets.get(bucketKey) || 0) + 1;
      buckets.set(bucketKey, count);
      if (count > config.ratePerMinute) {
        status = send(res, 429, { ok: false, error: 'rate-limited' }, { 'Retry-After': '60' });
        return;
      }
      if (active >= config.maxConcurrent) { status = send(res, 503, { ok: false, error: 'busy' }); return; }

      const auth = String(req.headers.authorization || '');
      const supplied = auth.startsWith('Bearer ') ? auth.slice(7) : '';
      if (!safeEqual(supplied, config.accessKey)) { status = send(res, 401, { ok: false, error: 'unauthorized' }); return; }
      if (!/^application\/json(?:\s*;|$)/i.test(String(req.headers['content-type'] || ''))) {
        status = send(res, 415, { ok: false, error: 'json-required' }); return;
      }
      if (Number(req.headers['content-length'] || 0) > MAX_BODY_BYTES) {
        status = send(res, 413, { ok: false, error: 'body-too-large' }); return;
      }

      active++;
      try {
        const chunks = [];
        let size = 0;
        let tooLarge = false;
        req.setTimeout(10000);
        for await (const chunk of req) {
          size += chunk.length;
          if (size > MAX_BODY_BYTES) { tooLarge = true; break; }
          chunks.push(chunk);
        }
        if (tooLarge) { status = send(res, 413, { ok: false, error: 'body-too-large' }); return; }
        let body;
        try { body = JSON.parse(Buffer.concat(chunks).toString('utf8')); }
        catch (_) { status = send(res, 400, { ok: false, error: 'invalid-json' }); return; }
        if (!body || Array.isArray(body) || typeof body !== 'object'
            || Object.keys(body).some((k) => !['version', 'question'].includes(k))
            || body.version !== 1 || typeof body.question !== 'string') {
          status = send(res, 400, { ok: false, error: 'invalid-request' }); return;
        }
        const question = clean(body.question);
        if (question.length < 3 || question.length > MAX_QUESTION_CHARS) {
          status = send(res, 400, { ok: false, error: 'invalid-question' }); return;
        }
        const blocked = sensitiveReason(question) || forbiddenReason(question);
        if (blocked) { status = send(res, 422, { ok: false, error: blocked }); return; }

        try {
          const result = await answerQuestion(config, question, transport);
          provider = result.provider;
          providerDiagnostics = formatProviderDiagnostics(result.diagnostics);
          // Bản thử không có ánh xạ menu đã xác minh cho đáp án AI, nên
          // luôn menuPath=null; addon không được tự đoán Highlight.
          status = send(res, 200, {
            ok: true, version: 1, answer: result.answer, provider: result.provider,
            menuPath: null, verified: false,
          });
        } catch (error) {
          // Mã chẩn đoán an toàn chỉ vào Terminal; addon vẫn nhận 502 chung.
          providerDiagnostics = formatProviderDiagnostics(error?.diagnostics);
          status = send(res, 502, { ok: false, error: 'ai-unavailable' });
        }
      } finally { active--; }
    } catch (_) {
      if (!res.headersSent) status = send(res, 500, { ok: false, error: 'server-error' });
    } finally {
      // Chỉ metadata vận hành + mã provider trong danh sách trắng; tuyệt
      // đối không câu hỏi/đáp án/khóa/header/IP/thông điệp lỗi provider.
      log(`${new Date(now()).toISOString()} ${req.method || '-'} ${pathname} ${status} ${provider} ${Math.max(0, now() - started)}ms${providerDiagnostics}`);
    }
  });
  server.headersTimeout = 10000;
  server.requestTimeout = 60000;
  server.keepAliveTimeout = 5000;
  return { server, config };
}

function setupConfig(dir = __dirname) {
  const file = path.join(dir, 'config.txt');
  if (fs.existsSync(file)) throw new Error('config.txt đã có; không ghi đè.');
  const accessKey = crypto.randomBytes(32).toString('base64url');
  const text = [
    '# Cấu hình riêng trên Mac. Không gửi file này cho ai, không đưa lên Git.',
    'HOST=127.0.0.1',
    'PORT=8787',
    `HIS_API_ACCESS_KEY=${accessKey}`,
    'GEMINI_API_KEY=',
    'GROQ_API_KEY=',
    'GEMINI_MODEL=gemini-flash-latest',
    'GROQ_MODEL=openai/gpt-oss-20b',
    'RATE_PER_MINUTE=20',
    'PROVIDER_TIMEOUT_MS=20000',
    '',
  ].join('\n');
  fs.writeFileSync(file, text, { mode: 0o600, flag: 'wx' });
  return file;
}

function loadConfig(dir = __dirname) {
  const file = path.join(dir, 'config.txt');
  if (!fs.existsSync(file)) {
    throw new Error('Chưa có config.txt. Hãy chạy file Tao-cau-hinh-lan-dau.command trước.');
  }
  return validateConfig(normalizeConfig(parseConfigText(fs.readFileSync(file, 'utf8'))));
}

if (require.main === module) {
  try {
    if (process.argv.includes('--setup')) {
      const file = setupConfig();
      console.log(`Đã tạo ${file}`);
      console.log('Mở config.txt, tự điền GEMINI_API_KEY và GROQ_API_KEY, rồi lưu lại.');
    } else {
      const config = loadConfig();
      const { server } = createApiServer(config);
      server.listen(config.port, config.host, () => {
        console.log(`API HIS đang chạy chỉ trên máy này: http://${config.host}:${config.port}`);
        console.log('Giữ cửa sổ này mở. Bấm Control+C để dừng. Mac tắt/ngủ thì API không trả lời.');
      });
    }
  } catch (error) {
    console.error(`Không chạy được API HIS: ${error.message}`);
    process.exitCode = 1;
  }
}

module.exports = {
  VERSION, SYSTEM_PROMPT, parseConfigText, normalizeConfig, validateConfig,
  sensitiveReason, forbiddenReason, geminiGenerationConfig, answerQuestion, createApiServer, setupConfig,
};
