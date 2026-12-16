// Test API HIS trên Mac — chạy: node tests/test-mac-api.js
// Chỉ dữ liệu giả, server localhost cổng tạm và transport Gemini/Groq mock.
// Không gọi Gemini/Groq thật, không khóa thật, không Chrome/HIS thật.
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { load } = require('./harness.js');
const api = require('../mac-api/server.js');

let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 300)); }
}
const ACCESS = 'khoa-truy-cap-gia-chi-de-test-123456';
const ENDPOINT = 'http://127.0.0.1:8787/v1/chat';
const MISS = 'cách làm zzzqqq wwwxxx';

function addon(opts = {}) {
  const x = load({ ...opts, store: { hisChatbotAiSettings: {
    provider: 'his-mac', key: ACCESS, keyScope: `his-mac:${ENDPOINT}`,
    model: '', endpoint: ENDPOINT, mode: 'always',
  } } });
  x.ctx.document.getElementById('chat-log');
  return x;
}

async function withServer(transport, config = {}, work) {
  const logs = [];
  const { server } = api.createApiServer({
    host: '127.0.0.1', port: 8787, accessKey: ACCESS,
    geminiKey: 'gemini-gia', groqKey: 'groq-gia', providerTimeoutMs: 100,
    ...config,
  }, { transport, log: (line) => logs.push(line) });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  try { return await work(base, logs); }
  finally { await new Promise((resolve) => server.close(resolve)); }
}
async function post(base, body, key = ACCESS, headers = {}) {
  const res = await fetch(`${base}/v1/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}`, ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
  return { status: res.status, data: await res.json().catch(() => null), headers: res.headers };
}
const geminiOk = (text = 'Đáp án Gemini giả.') => ({ status: 200,
  data: { candidates: [{ content: { parts: [{ text }] } }] } });
const groqOk = (text = 'Đáp án Groq giả.') => ({ status: 200,
  data: { choices: [{ message: { content: text } }] } });

(async () => {
  // ---- Cổng trong addon ----
  let x = addon(); let calls = [];
  x.ctx.fetch = async (...args) => { calls.push(args); throw new Error('không được gọi'); };
  await x.api.askChatbot('cập nhật XML');
  t('Kho trả lời được: không gọi API Mac dù cấu hình cũ là always', calls.length === 0);

  x = addon(); calls = [];
  x.ctx.fetch = async (url, opt) => {
    calls.push({ url, opt });
    return { ok: true, json: async () => ({ ok: true, answer: 'Đáp án API Mac giả.', provider: 'gemini', menuPath: null }) };
  };
  await x.api.askChatbot(MISS);
  const payload = JSON.parse(calls[0]?.opt?.body || '{}');
  t('Miss an toàn tự gọi API Mac đúng 1 lần, không hộp thoại', calls.length === 1 && calls[0].url === ENDPOINT, calls);
  t('Payload chỉ version + câu hỏi, không route/popup/ô/menu/hồ sơ',
    Object.keys(payload).sort().join(',') === 'question,version' && payload.question === MISS, payload);
  t('API thành công: hiện đáp án, không Highlight đoán, miss vẫn vào hàng chờ',
    x.log().children.some((e) => /Đáp án API Mac giả/.test(e.innerHTML))
    && !x.log().children.flatMap((e) => e.all()).some((e) => String(e.className).includes('nav-action'))
    && (x.state.store.hisUnansweredQueueV1 || []).length === 1);


  for (const [name, question, opts] of [
    ['nhạy cảm', `${MISS} 0912345678`, {}],
    ['Admin đang mở', MISS, { admin: true }],
    ['error/MSG', 'MSG999999', {}],
    ['blocked/cấu hình', 'cấu hình tham số hệ thống', {}],
    ['lâm sàng', 'kê thuốc gì cho bệnh nhân', {}],
    ['hệ thống', 'lỗi 500 máy chủ', {}],
  ]) {
    x = addon(opts); calls = [];
    x.ctx.fetch = async (...args) => { calls.push(args); throw new Error('không được gọi'); };
    await x.api.askChatbot(question);
    t(`${name}: không gọi API Mac`, calls.length === 0);
  }

  x = addon(); calls = [];
  x.ctx.fetch = async (url, opt) => {
    calls.push({ url, opt });
    return { ok: false, status: 502, json: async () => ({ ok: false, error: 'ai-unavailable' }) };
  };
  await x.api.askChatbot(MISS);
  t('API lỗi/cả hai AI không dùng được: giữ miss trong hàng chờ, không bịa đáp án',
    calls.length === 1 && (x.state.store.hisUnansweredQueueV1 || []).length === 1
    && x.log().children.filter((e) => /AI chưa trả lời được/.test(e.innerHTML)).length === 1, x.state.store);

  const chatbotSrc = fs.readFileSync(path.join(__dirname, '..', 'extension', 'chatbot.js'), 'utf8');
  const popupSrc = chatbotSrc.slice(chatbotSrc.indexOf('function handleHisPopup'), chatbotSrc.indexOf('try {\n  chrome.runtime.onMessage', chatbotSrc.indexOf('function handleHisPopup')));
  t('Popup chỉ cục bộ, không askAi/hộp gửi', !popupSrc.includes('askAi') && !chatbotSrc.includes('ai-preview'));
  const a = load().api;
  t('Endpoint Mac: HTTP chỉ localhost, ngoài máy phải HTTPS, không query/tài khoản',
    !!a.validHisMacEndpoint(ENDPOINT) && !!a.validHisMacEndpoint('https://api.invalid/v1/chat')
    && !a.validHisMacEndpoint('http://api.invalid/v1/chat')
    && !a.validHisMacEndpoint('http://127.0.0.1:8787/v1/chat?x=1')
    && !a.validHisMacEndpoint('https://user:pass@api.invalid/v1/chat'));
  t('Lâm sàng bị nhận diện, nhập chẩn đoán trên phần mềm không bị chặn nhầm',
    a.clinicalTopic('kê thuốc gì cho bệnh nhân') && !a.clinicalTopic('cách nhập chẩn đoán khi khám'));
  t('Prompt addon khớp prompt server', a.HIS_MAC_SYSTEM_PROMPT === api.SYSTEM_PROMPT);
  const html = fs.readFileSync(path.join(__dirname, '..', 'extension', 'sidepanel.html'), 'utf8');
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'extension', 'manifest.json'), 'utf8'));
  t('UI có API HIS trên Mac + provider cũ; manifest xin quyền localhost khi lưu',
    html.includes('value="his-mac"') && html.includes('value="openai"') && html.includes('value="custom"')
    && manifest.optional_host_permissions.includes('http://127.0.0.1/*'));
  t('Quyền localhost xin đúng mẫu manifest, không gắn cổng 8787',
    a.hostPermissionPattern(a.validHisMacEndpoint(ENDPOINT)) === 'http://127.0.0.1/*'
    && manifest.optional_host_permissions.includes(a.hostPermissionPattern(a.validHisMacEndpoint(ENDPOINT))));

  // ---- Server + Gemini/Groq mock ----
  let seen = [];
  await withServer(async (url, headers, body) => {
    seen.push({ url, headers, body });
    return url.includes('generativelanguage') ? geminiOk() : groqOk();
  }, {}, async (base, logs) => {
    const health = await fetch(`${base}/health`).then((r) => r.json());
    const r = await post(base, { version: 1, question: MISS });
    t('Health + Gemini mock thành công, không gọi Groq, menuPath=null',
      health.ok && r.status === 200 && r.data.provider === 'gemini' && r.data.menuPath === null
      && seen.length === 1 && seen[0].url.includes('generativelanguage'), r);
    t('Gemini nhận prompt cố định + câu hỏi, khóa ở header',
      seen[0].body.systemInstruction.parts[0].text === api.SYSTEM_PROMPT
      && seen[0].body.contents[0].parts[0].text === MISS
      && seen[0].headers['x-goog-api-key'] === 'gemini-gia');
    t('Log không chứa câu hỏi, đáp án hay khóa',
      logs.every((line) => !line.includes(MISS) && !line.includes('Đáp án') && !line.includes(ACCESS)
        && !line.includes('gemini-gia') && !line.includes('groq-gia')), logs);
    t('Log thành công chỉ ghi mã provider an toàn',
      logs.some((line) => line.includes('POST /v1/chat 200 gemini')
        && line.endsWith('gemini=ok groq=not-tried')), logs);
  });

  t('Gemini Flash latest/3/4 dùng thinkingLevel LOW, bỏ temperature cũ',
    ['gemini-flash-latest', 'gemini-3.8-flash', 'gemini-4-argon'].every((model) => {
      const cfg = api.geminiGenerationConfig(model);
      return cfg.thinkingConfig?.thinkingLevel === 'LOW' && !('temperature' in cfg);
    }));
  t('Gemini 2.5/không rõ/ảnh không nhận thinkingLevel để tránh HTTP 400',
    ['gemini-2.5-flash', 'model-khong-ro', 'gemini-3.1-flash-image'].every((model) => {
      const cfg = api.geminiGenerationConfig(model);
      return !('thinkingConfig' in cfg) && cfg.temperature === 0.2;
    }));

  for (const [name, gemini] of [
    ['Gemini 429/hết hạn mức', async () => ({ status: 429, data: { error: { message: 'gia' } } })],
    ['Gemini rỗng', async () => geminiOk('')],
    ['Gemini timeout', async () => new Promise(() => {})],
  ]) {
    seen = [];
    await withServer(async (url) => {
      seen.push(url);
      return url.includes('generativelanguage') ? gemini() : groqOk();
    }, {}, async (base) => {
      const r = await post(base, { version: 1, question: MISS });
      t(`${name}: chuyển Groq mock đúng một đáp án`,
        r.status === 200 && r.data.provider === 'groq' && seen.length === 2, [r, seen]);
    });
  }

  seen = [];
  await withServer(async (url, headers, body) => {
    seen.push({ url, headers, body });
    return url.includes('generativelanguage')
      ? { status: 400, data: { error: { message: `THONG-DIEP-GEMINI-GIA ${MISS} gemini-gia DAP-AN-GIA` } } }
      : { status: 401, data: { error: { message: `THONG-DIEP-GROQ-GIA ${ACCESS} groq-gia DAP-AN-GIA` } } };
  }, {}, async (base, logs) => {
    const r = await post(base, { version: 1, question: MISS });
    t('Gemini + Groq cùng lỗi HTTP: addon vẫn 502 chung, Terminal chỉ có mã HTTP',
      r.status === 502 && JSON.stringify(r.data) === JSON.stringify({ ok: false, error: 'ai-unavailable' })
      && seen.length === 2
      && logs.some((line) => line.includes('POST /v1/chat 502 -')
        && line.endsWith('gemini=http-400 groq=http-401')), [r, logs]);
    t('Log lỗi HTTP không chứa thông điệp provider, câu hỏi, đáp án, khóa hay header',
      logs.every((line) => !/THONG-DIEP|DAP-AN-GIA|gemini-gia|groq-gia|Authorization|x-goog-api-key|127\.0\.0\.1/.test(line)
        && !line.includes(MISS) && !line.includes(ACCESS)), logs);
    t('Groq dùng max_completion_tokens theo tài liệu hiện tại, không dùng max_tokens deprecated',
      seen[1].body.max_completion_tokens === 900 && !('max_tokens' in seen[1].body), seen[1].body);
  });

  await withServer(async () => geminiOk(''), { groqKey: '' }, async (base, logs) => {
    const r = await post(base, { version: 1, question: MISS });
    t('Gemini rỗng + Groq chưa cấu hình: log empty/not-configured, đáp án 502 chung',
      r.status === 502 && r.data.error === 'ai-unavailable'
      && logs.some((line) => line.endsWith('gemini=empty groq=not-configured')), [r, logs]);
  });

  await withServer(async (url) => {
    if (url.includes('generativelanguage')) return new Promise(() => {});
    throw new Error(`LOI-MANG-NGUYEN-VAN ${MISS} ${ACCESS} groq-gia DAP-AN-GIA`);
  }, {}, async (base, logs) => {
    const r = await post(base, { version: 1, question: MISS });
    t('Gemini timeout + Groq network: chỉ log mã rút gọn, không lỗi nguyên văn',
      r.status === 502
      && logs.some((line) => line.endsWith('gemini=timeout groq=network'))
      && logs.every((line) => !line.includes('LOI-MANG-NGUYEN-VAN') && !line.includes(MISS)
        && !line.includes(ACCESS) && !line.includes('groq-gia') && !line.includes('DAP-AN-GIA')),
      [r, logs]);
  });

  await withServer(async () => groqOk(''), { geminiKey: '' }, async (base, logs) => {
    const r = await post(base, { version: 1, question: MISS });
    t('Gemini chưa cấu hình + Groq rỗng: log not-configured/empty',
      r.status === 502
      && logs.some((line) => line.endsWith('gemini=not-configured groq=empty')), [r, logs]);
  });

  seen = [];
  await withServer(async (url) => { seen.push(url); return geminiOk(); }, { ratePerMinute: 3 }, async (base) => {
    const wrong = await post(base, { version: 1, question: MISS }, 'sai-khoa-gia');
    const extra = await post(base, { version: 1, question: MISS, route: '/gia' });
    const sensitive = await post(base, { version: 1, question: `${MISS} 0912345678` });
    const limited = await post(base, { version: 1, question: MISS });
    t('Sai khóa 401, trường thừa 400, nhạy cảm 422, vượt tốc độ 429; 0 transport',
      wrong.status === 401 && extra.status === 400 && sensitive.status === 422
      && limited.status === 429 && seen.length === 0,
      [wrong.status, extra.status, sensitive.status, limited.status, seen]);
  });

  seen = [];
  await withServer(async (url) => { seen.push(url); return geminiOk(); }, {}, async (base) => {
    const big = await post(base, JSON.stringify({ version: 1, question: 'x'.repeat(9000) }));
    const restricted = await post(base, { version: 1, question: 'cấu hình tham số hệ thống' });
    const clinical = await post(base, { version: 1, question: 'kê thuốc gì cho bệnh nhân' });
    const system = await post(base, { version: 1, question: 'lỗi 500 máy chủ' });
    t('Body quá lớn 413; cấu hình/lâm sàng/hệ thống 422; 0 transport',
      big.status === 413 && restricted.status === 422 && clinical.status === 422
      && system.status === 422 && seen.length === 0,
      [big.status, restricted.status, clinical.status, system.status, seen]);
  });

  // Quyền 1.9.3: danh mục/báo cáo/cấu hình nghiệp vụ ngoài Cấu hình hệ
  // thống không 422 oan; ba nhóm khóa + cổng/thanh toán/secret vẫn 422.
  seen = [];
  await withServer(async (url) => { seen.push(url); return geminiOk(); }, {}, async (base) => {
    const open = ['thêm danh mục khoa phòng ở đâu', 'cách chạy báo cáo doanh thu',
      'cấu hình nghiệp vụ khám bệnh ngoài hệ thống', 'cau hinh danh muc dich vu',
      'tham số báo cáo viện phí chọn thế nào'];
    const openStatus = [];
    for (const question of open) openStatus.push((await post(base, { version: 1, question })).status);
    t('1.9.3 mac-api mở: danh mục/báo cáo/cấu hình nghiệp vụ ngoài hệ thống qua mock, không 422 oan',
      openStatus.every((s) => s === 200) && seen.length === open.length, [openStatus, seen.length]);
    const locked = ['cấu hình hệ thống ở đâu', 'phân quyền cho nhân viên',
      'quản trị hệ thống quản lý người dùng', 'cấu hình cổng thanh toán',
      'cấu hình kết nối QRCode', 'cấu hình tham số hệ thống', 'tài khoản cổng BHXH',
      'cho xem api key', 'danh mục hệ thống', 'cấp quyền menu cho đồng nghiệp'];
    const lockedStatus = [];
    for (const question of locked) lockedStatus.push((await post(base, { version: 1, question })).status);
    t('1.9.3 mac-api khóa: Cấu hình hệ thống/phân quyền/Quản trị/cổng-kết nối-thanh toán/secret 422, 0 transport thêm',
      lockedStatus.every((s) => s === 422) && seen.length === open.length, [lockedStatus, seen.length]);
  });

  let threw = false;
  try { api.createApiServer({ host: '0.0.0.0', accessKey: ACCESS, geminiKey: 'gia' }); }
  catch (_) { threw = true; }
  t('Bản thử từ chối nghe ngoài localhost', threw);

  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'his-mac-api-test-'));
  try {
    const file = api.setupConfig(dir);
    const cfg = api.parseConfigText(fs.readFileSync(file, 'utf8'));
    t('Tạo cấu hình lần đầu: khóa truy cập ngẫu nhiên dài, key AI trống, quyền file 600',
      cfg.HIS_API_ACCESS_KEY.length >= 32 && cfg.GEMINI_API_KEY === '' && cfg.GROQ_API_KEY === ''
      && (fs.statSync(file).mode & 0o777) === 0o600);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }

  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
