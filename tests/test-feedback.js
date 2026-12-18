// Test phản hồi/relay — chạy: node tests/test-feedback.js
// Chỉ dữ liệu giả/mock: extension/unanswered.js nạp riêng trong vm, relay
// worker.js + Apps Script thật gọi với Sheet/Telegram giả trong bộ nhớ.
// Không mạng thật, không Cloudflare/Sheet/Telegram thật, không token thật,
// không dữ liệu bệnh nhân. Test này KHÔNG chứng minh relay đã triển khai.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 300)); }
}

const ctx = { console, URL, Intl, TextEncoder };
ctx.globalThis = ctx; vm.createContext(ctx);
for (const f of ['sensitive-policy.js', 'unanswered.js']) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'extension', f), 'utf8'), ctx, { filename: f });
}
const U = ctx.HisUnanswered;

const SYNC = 'ma-dong-bo-gia-cho-test';
function mk({ admin = true } = {}) {
  const mem = {}; const state = { admin, calls: 0, fetchImpl: async () => { throw new Error('chưa đặt fetch giả'); } };
  const client = U.create({
    storage: { get: async k => mem[k], set: async (k, v) => { mem[k] = v; }, remove: async k => { delete mem[k]; } },
    fetch: async (...args) => { state.calls++; return state.fetchImpl(...args); },
    isAdmin: () => state.admin, appVersion: '1.8.6', requestPermission: async () => true,
  });
  return { client, mem, state };
}
const configure = (client) => client.saveConfig({ url: 'https://relay.invalid/', syncCode: SYNC });
const BASE = {
  type: 'wrong',
  question: 'Cách tiếp nhận khám bệnh cho bệnh nhân mới?',
  answer: 'Vào Ngoại trú, chọn Tiếp nhận khám bệnh rồi bấm Thêm mới.',
  comment: 'Màn hình thật không có nút như hướng dẫn.',
  relatedMenu: ['Ngoại trú', 'Tiếp nhận khám bệnh'],
  knowledgeReference: 'FAQ-116',
};

(async () => {
  const relay = await import('../relay/worker.js');

  // ---- Loại và bản ghi ----
  t('6 loại phản hồi kèm nhãn tiếng Việt',
    U.FEEDBACK_TYPES.map(x => x.id).join(',') === 'useful,wrong,incomplete,not-found,wrong-menu,other'
    && U.FEEDBACK_TYPES.map(x => x.label).join('|')
      === 'Hữu ích|Sai|Chưa đầy đủ|Không tìm thấy nội dung|Gợi ý menu không đúng|Khác',
    U.FEEDBACK_TYPES);
  let c = mk().client;
  const built = U.FEEDBACK_TYPES.map(({ id }) => c.buildFeedback({ ...BASE, type: id }));
  t('6 loại đều dựng được bản ghi pending, mã khác nhau theo loại',
    built.every(x => x.ok && x.record.status === 'pending')
    && new Set(built.map(x => x.record.feedback_id)).size === 6, built.map(x => x.reason));
  t('Loại lạ bị chặn', c.buildFeedback({ ...BASE, type: 'spam' }).reason === 'invalid-type');
  const rec = built[1].record;
  t('Bản ghi đúng hợp đồng: request_id=feedback_id, NEW, ghi chú/kết quả trống',
    rec.request_id === rec.feedback_id && /^[0-9a-f]{32}$/.test(rec.feedback_id)
    && rec.processing_status === 'NEW' && rec.admin_note === '' && rec.resolution === ''
    && rec.addon_version === '1.8.6' && rec.feedback_type === 'wrong'
    && rec.related_menu === 'Ngoại trú > Tiếp nhận khám bệnh'
    && rec.knowledge_reference === 'FAQ-116' && !Number.isNaN(Date.parse(rec.created_at)), rec);
  t('Mã ổn định: khác thời điểm và khác dấu vẫn cùng feedback_id',
    c.buildFeedback({ ...BASE, now: Date.now() + 60000 }).record.feedback_id === rec.feedback_id
    && c.buildFeedback({ ...BASE, question: 'Cach tiep nhan kham benh cho benh nhan moi' })
      .record.feedback_id === rec.feedback_id);
  t('Câu trống bị chặn', c.buildFeedback({ ...BASE, question: '  ' }).reason === 'empty-question');
  const long = c.buildFeedback({ type: 'other', question: 'tiếp nhận '.repeat(120),
    answer: 'hướng dẫn '.repeat(400), comment: 'mô tả '.repeat(400) }).record;
  t('Giới hạn câu 500 / đáp án 2000 / mô tả 1000',
    long.user_question.length === 500 && long.ai_answer.length === 2000
    && long.user_comment.length === 1000,
    [long.user_question.length, long.ai_answer.length, long.user_comment.length]);

  // ---- Bí mật và nghi nhạy cảm ----
  t('Bí mật ở câu/đáp án/mô tả đều bị chặn hẳn',
    c.buildFeedback({ ...BASE, question: 'mật khẩu của tôi là gia-lap-123' }).reason === 'secret'
    && c.buildFeedback({ ...BASE, answer: 'api key: gia-lap-123456' }).reason === 'secret'
    && c.buildFeedback({ ...BASE, comment: 'token = gia-lap-123456' }).reason === 'secret');
  const suspectQ = c.buildFeedback({ ...BASE,
    question: 'Lỗi lưu hồ sơ mã bệnh nhân: BN12345678 ở tiếp nhận' }).record;
  t('Câu nghi nhạy cảm: đã che mã, status suspect',
    suspectQ.status === 'suspect' && !suspectQ.user_question.includes('BN12345678'), suspectQ);
  t('Đáp án/mô tả nghi nhạy cảm cũng suspect',
    c.buildFeedback({ ...BASE, answer: 'Ngày sinh 12/05/1990 thì nhập ở ô này.' }).record.status === 'suspect'
    && c.buildFeedback({ ...BASE, comment: 'Họ tên: Người Giả Lập không lưu được' }).record.status === 'suspect');

  // ---- Hàng chờ trên máy ----
  let u = mk(); c = u.client;
  t('Thêm phản hồi vào khóa riêng hisFeedbackQueueV1',
    (await c.enqueueFeedback(rec)).ok && u.mem.hisFeedbackQueueV1.length === 1
    && !u.mem.hisUnansweredQueueV1);
  const dup = await c.enqueueFeedback(c.buildFeedback(BASE).record);
  t('Trùng feedback_id: một dòng, báo duplicate',
    dup.ok && dup.duplicate === true && (await c.listFeedback()).length === 1, dup);
  await c.enqueueFeedback(suspectQ);
  t('Payload loại phản hồi suspect và trường status nội bộ',
    (await c.previewFeedback()).feedback.length === 1
    && (await c.previewFeedback()).feedback[0].feedback_id === rec.feedback_id
    && !('status' in (await c.previewFeedback()).feedback[0]));
  t('Xóa một phản hồi theo mã',
    (await c.removeFeedback(suspectQ.feedback_id)).removed === true
    && (await c.listFeedback()).length === 1
    && (await c.removeFeedback('khong-co')).removed === false);
  t('Bản ghi hỏng không vào hàng chờ',
    (await c.enqueueFeedback({ feedback_id: 'x' })).reason === 'invalid');

  u = mk(); c = u.client;
  for (let i = 0; i < 50; i++)
    await c.enqueueFeedback(c.buildFeedback({ ...BASE, comment: `mô tả giả đợt ${i}` }).record);
  const full = await c.enqueueFeedback(c.buildFeedback({ ...BASE, comment: 'mô tả giả đợt thừa' }).record);
  t('Đầy 50: báo full, không xóa âm thầm; trùng khi đầy vẫn duplicate',
    full.ok === false && full.reason === 'full' && full.full === true
    && (await c.listFeedback()).length === 50
    && (await c.enqueueFeedback(c.buildFeedback({ ...BASE, comment: 'mô tả giả đợt 0' }).record)).duplicate === true,
    full);
  t('Lô gửi tối đa 20 mục', (await c.previewFeedback()).feedback.length === 20);
  const big = Array.from({ length: 20 }, (_, i) => c.buildFeedback({ type: 'other',
    question: 'tiếp nhận '.repeat(50), answer: 'hướng dẫn '.repeat(200),
    comment: `mô tả ${i} ` + 'dài '.repeat(200) }).record);
  const bigPayload = c.buildFeedbackPayload(big);
  t('Lô dài dừng trước giới hạn body 64 KB của relay, vẫn gửi được mục đầu',
    bigPayload.feedback.length >= 1 && bigPayload.feedback.length < 20
    && new TextEncoder().encode(JSON.stringify(bigPayload)).length <= 64 * 1024,
    bigPayload.feedback.length);

  // ---- Cổng gửi phía addon ----
  u = mk(); c = u.client; await c.enqueueFeedback(rec);
  u.state.fetchImpl = async (url, opt) => ({ status: 200, json: async () => ({
    accepted: [rec.feedback_id], existing: [], rejected: [],
    channels: { sheet: 'ok', telegram: 'ok' } }) });
  const manualNoConfig = await c.sendFeedback({ confirmed: true });
  t('1.9.14 gửi thủ công Admin không cần cấu hình/mã đồng bộ, dùng relay mặc định',
    manualNoConfig.ok && u.state.calls === 1 && (await c.listFeedback()).length === 0, manualNoConfig);
  await c.enqueueFeedback(rec); u.state.calls = 0;
  t('feedbackConfigStatus là cấu hình relay sẵn có, không lộ mã',
    (await c.feedbackConfigStatus()).configured === false);
  await configure(c);
  t('Đã cấu hình: trạng thái chỉ có địa chỉ',
    JSON.stringify(await c.feedbackConfigStatus()) === '{"configured":true,"url":"https://relay.invalid/"}');
  u.state.admin = false;
  t('Gửi thủ công sau xem trước vẫn chỉ Admin, 0 fetch',
    (await c.sendFeedback({ confirmed: true })).reason === 'admin-locked' && u.state.calls === 0);
  const autoUser = await c.autoSendFeedback({ attempts: 1, delays: [0], sleep: async () => {} });
  t('1.9.14 người thường tự gửi phản hồi không Admin/cấu hình',
    autoUser.ok && u.state.calls === 1 && (await c.listFeedback()).length === 0, autoUser);
  await c.enqueueFeedback(rec); u.state.calls = 0;
  u.state.admin = true;
  t('Chưa xác nhận xem trước thì không gửi',
    (await c.sendFeedback({ confirmed: false })).reason === 'not-confirmed' && u.state.calls === 0);
  u.state.fetchImpl = async () => { throw new Error('offline (giả)'); };
  t('Offline: giữ nguyên hàng chờ',
    (await c.sendFeedback({ confirmed: true })).reason === 'network'
    && (await c.listFeedback()).length === 1);
  u.state.fetchImpl = async () => ({ status: 502, json: async () => ({}) });
  t('HTTP lỗi: giữ nguyên hàng chờ',
    (await c.sendFeedback({ confirmed: true })).reason === 'http'
    && (await c.listFeedback()).length === 1);
  const rec2 = c.buildFeedback({ ...BASE, type: 'incomplete' }).record;
  await c.enqueueFeedback(rec2);
  let sentBody = null;
  u.state.fetchImpl = async (url, opt) => { sentBody = JSON.parse(opt.body);
    return { status: 200, json: async () => ({ accepted: [rec.feedback_id], existing: [],
      rejected: [{ id: rec2.feedback_id, reason: 'sensitive' }],
      channels: { sheet: 'ok', telegram: 'ok' } }) }; };
  const sent = await c.sendFeedback({ confirmed: true });
  t('Thành công chỉ xóa accepted/existing, mục bị từ chối ở lại',
    sent.ok && sentBody.version === 1 && sentBody.feedback.length === 2 && !sentBody.items
    && (await c.listFeedback()).map(x => x.feedback_id).join() === rec2.feedback_id, sent);
  const onlySuspect = mk(); await configure(onlySuspect.client);
  await onlySuspect.client.enqueueFeedback(suspectQ);
  t('Chỉ có mục suspect thì nothing-to-send, 0 fetch',
    (await onlySuspect.client.sendFeedback({ confirmed: true })).reason === 'nothing-to-send'
    && onlySuspect.state.calls === 0);

  // ---- Relay công khai: Sheet + Telegram giả, không SYNC/GITHUB ----
  const publicRows = []; const publicHashes = new Set(); const publicTelegram = [];
  globalThis.fetch = async (url, opt = {}) => {
    const u = String(url);
    if (u.startsWith('https://script.google.invalid/')) {
      const body = JSON.parse(opt.body);
      if (body.secret !== 'khoa-sheet-gia') return Response.json({ ok: false });
      const results = body.rows.map((row) => {
        publicRows.push(row);
        const action = publicHashes.has(row.hash) ? 'existing' : 'added';
        publicHashes.add(row.hash);
        return { hash: row.hash, action };
      });
      return Response.json({ ok: true, results });
    }
    if (u.startsWith('https://api.telegram.org/')) {
      publicTelegram.push(JSON.parse(opt.body).text);
      return Response.json({ ok: true });
    }
    throw new Error('fetch giả không mong đợi: ' + u);
  };
  const env = { SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec',
    SHEET_SECRET: 'khoa-sheet-gia', TELEGRAM_BOT_TOKEN: 'token-telegram-gia',
    TELEGRAM_CHAT_ID: '123456' };
  const post = (payload, e = env) => { relay.resetRateLimitForTest();
    return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload) }), e); };
  const payloadItem = ({ status, ...item }) => item;

  // Validate trực tiếp
  t('Relay nhận bản ghi addon dựng', !!relay.validateFeedback(payloadItem(rec)).feedback);
  t('Relay từ chối trường lạ',
    relay.validateFeedback({ ...payloadItem(rec), ten_benh_nhan: 'x' }).reason === 'invalid');
  t('Relay kiểm lại nhạy cảm: mô tả kèm họ tên bị từ chối',
    relay.validateFeedback({ ...payloadItem(rec), user_comment: 'Họ tên: Người Giả Lập' }).reason === 'sensitive'
    && relay.validateFeedback({ ...payloadItem(rec), ai_answer: 'Xem https://gia-lap.invalid/ho-so' }).reason === 'sensitive');
  t('Relay chặn loại lạ / trạng thái không phải NEW / ghi chú Admin sẵn / request_id lệch / đáp án quá dài',
    relay.validateFeedback({ ...payloadItem(rec), feedback_type: 'spam' }).reason === 'invalid'
    && relay.validateFeedback({ ...payloadItem(rec), processing_status: 'VERIFIED' }).reason === 'invalid'
    && relay.validateFeedback({ ...payloadItem(rec), admin_note: 'đã duyệt' }).reason === 'invalid'
    && relay.validateFeedback({ ...payloadItem(rec), request_id: 'ma-khac' }).reason === 'invalid'
    && relay.validateFeedback({ ...payloadItem(rec), ai_answer: 'a'.repeat(2001) }).reason === 'invalid');

  // Client người thường -> relay công khai -> Sheet/Telegram giả.
  u = mk({ admin: false }); c = u.client; await c.enqueueFeedback(rec);
  await c.enqueueFeedback(suspectQ);
  u.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
    return relay.handleRequest(new Request(url, { method: opt.method, headers: opt.headers, body: opt.body }), env); };
  let r = await c.autoSendFeedback({ attempts: 1, delays: [0], sleep: async () => {} });
  t('1.9.14 phản hồi added vào Sheet đúng loại, Telegram 💬, suspect ở lại máy',
    r.ok && publicRows.length === 1 && publicRows[0].type === 'feedback'
    && publicRows[0].question.includes('Góp ý:')
    && publicTelegram.length === 1 && publicTelegram[0].startsWith('💬 Phản hồi')
    && (await c.listFeedback()).map(x => x.feedback_id).join() === suspectQ.feedback_id, r);
  await c.enqueueFeedback(c.buildFeedback(BASE).record);
  r = await c.autoSendFeedback({ attempts: 1, delays: [0], sleep: async () => {} });
  t('1.9.14 phản hồi gửi lại existing, Sheet một hash, Telegram không báo lại',
    r.ok && publicHashes.size === 1 && publicTelegram.length === 1, r);

  let res = await post({ version: 1, feedback: [
    { ...payloadItem(rec2), truong_la: 1 },
    { ...payloadItem(rec2), feedback_id: 'ma-gia-nhay-cam', request_id: 'ma-gia-nhay-cam',
      user_comment: 'Họ tên: Người Giả Lập' }] });
  let data = await res.json();
  t('Lô toàn mục hỏng/nhạy cảm: rejected rõ lý do, không ghi thêm',
    res.status === 200 && data.accepted.length === 0
    && data.rejected.map(x => x.reason).join(',') === 'invalid,sensitive'
    && publicHashes.size === 1, data);
  t('Trộn items+feedback / lô phản hồi quá 20 / version lạ đều 400',
    (await post({ version: 1, items: [], feedback: [payloadItem(rec)] })).status === 400
    && (await post({ version: 1, feedback: Array(21).fill(payloadItem(rec)) })).status === 400
    && (await post({ version: 2, feedback: [payloadItem(rec)] })).status === 400);

  const now = new Date().toISOString();
  const item = { id: 'item-gia-1', question: 'Cách mở màn hình giả lập cho khoa khám?',
    kind: 'guide', menu: '', field: '', msgCode: '', appVersion: '1.9.14-test',
    firstAt: now, lastAt: now, count: 1 };
  res = await post({ version: 1, items: [item] }); data = await res.json();
  t('1.9.14 câu chưa có added không SYNC/GITHUB, Telegram ❓',
    res.status === 200 && data.accepted.join() === 'item-gia-1'
    && data.channels.sheet === 'ok' && data.channels.telegram === 'ok'
    && publicTelegram.at(-1).startsWith('❓ Câu chưa có trong kho'), data);
  res = await post({ version: 1, items: [{ ...item, id: 'item-gia-2' }] }); data = await res.json();
  t('1.9.14 câu chưa có gửi lại existing theo hash, Telegram không báo lại',
    data.existing.join() === 'item-gia-2' && publicTelegram.length === 2, data);

  // Kênh lỗi/chưa cấu hình: không accepted, không ok giả.
  const itemCh = { id: 'item-gia-kenh', question: '=SUM(A1:A9) loi gia chua co trong kho',
    kind: 'error', menu: '', field: '', msgCode: '', appVersion: '1.9.14-test',
    firstAt: now, lastAt: now, count: 1 };
  res = await post({ version: 1, items: [itemCh] }); data = await res.json();
  t('1.9.14 lỗi added vào Sheet, Telegram ⚠️',
    data.accepted.join() === 'item-gia-kenh' && data.channels.sheet === 'ok'
    && data.channels.telegram === 'ok' && publicTelegram.at(-1).startsWith('⚠️ Lỗi chưa có hướng dẫn'), data);
  res = await post({ version: 1, items: [{ ...itemCh, id: 'item-gia-kenh-2' }] }); data = await res.json();
  t('1.9.14 lỗi gửi lại existing, Telegram không báo lại',
    data.existing.join() === 'item-gia-kenh-2' && publicTelegram.length === 3, data);
  res = await post({ version: 1, items: [{ ...itemCh, id: 'item-gia-kenh-3',
    question: 'Loi gia khac chua co trong kho 123' }] },
    { ...env, SHEET_SECRET: 'khoa-sai-gia' });
  data = await res.json();
  t('Sheet sai khóa: accepted rỗng, sheet/telegram error, không ok giả',
    data.accepted.length === 0 && data.channels.sheet === 'error'
    && data.channels.telegram === 'error' && publicTelegram.length === 3, data);
  res = await post({ version: 1, items: [{ ...itemCh, id: 'item-gia-kenh-4',
    question: 'Loi gia chua cau hinh kenh 456' }] }, {});
  data = await res.json();
  t('Chưa cấu hình kênh: accepted rỗng, not-configured rõ ràng',
    data.accepted.length === 0 && data.channels.sheet === 'not-configured'
    && data.channels.telegram === 'not-configured', data);
  const gs = fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8');
  t('Apps Script chống formula injection + kiểm khóa từ Script Properties',
    gs.includes('SHEET_SECRET') && gs.includes('formula injection') && gs.includes('rowById[id]')
    && gs.includes('LockService') && gs.includes('Ghi nhận') && gs.includes('Mã ghi nhận')
    && gs.includes('Chưa duyệt') && gs.includes("'Mới'") && gs.includes('Duyệt học'));

  // ---- 1.9.9: kiến thức Admin dạy, upsert Sheet + Telegram một lần ----
  {
    // Apps Script thật chạy với Sheet giả trong bộ nhớ.
    const sheetData = [[
      'Mã ghi nhận','Thời gian','Loại','Màn hình','Nội dung lỗi / câu hỏi đã lọc',
      'Mã MSG','Phiên bản addon','Số lần gặp','Trạng thái','Hướng dẫn xử lý bổ sung',
      'Ghi chú Admin','Ngày xử lý','Từ khóa / câu hỏi mẫu','Đường menu liên quan',
      'Duyệt học','Người duyệt','Ngày duyệt','Phiên bản kho kiến thức']];
    const fakeSheet = {
      getLastRow: () => sheetData.length,
      appendRow: (row) => sheetData.push([...row]),
      getRange: (row, col, rows, cols) => ({
        getValues: () => sheetData.slice(row - 1, row - 1 + rows)
          .map(values => values.slice(col - 1, col - 1 + cols)),
        setValues: (values) => { sheetData[row - 1] = [...values[0]]; },
      }),
    };
    const gsCtx = { console,
      ContentService: { MimeType: { JSON: 'json' },
        createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'khoa-sheet-gia' }) },
      LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
      SpreadsheetApp: { getActiveSpreadsheet: () => ({
        getSheetByName: () => fakeSheet, getSheets: () => [fakeSheet] }) } };
    gsCtx.globalThis = gsCtx; vm.createContext(gsCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8'), gsCtx);
    const telegramTexts = []; let telegramFailures = 0;
    const githubFetch = globalThis.fetch;
    globalThis.fetch = async (url, opt = {}) => {
      const u = String(url);
      if (u.startsWith('https://script.google.invalid/')) {
        const out = gsCtx.doPost({ postData: { contents: opt.body } });
        return new Response(out.text, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.startsWith('https://api.telegram.org/')) {
        if (telegramFailures > 0) { telegramFailures--; return Response.json({ ok: false }); }
        telegramTexts.push(JSON.parse(opt.body).text);
        return Response.json({ ok: true });
      }
      return githubFetch(url, opt);
    };
    // Không GITHUB_TOKEN: kiến thức chỉ cần Sheet/Telegram.
    const envKnowledge = { SYNC_CODE: SYNC,
      SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec', SHEET_SECRET: 'khoa-sheet-gia',
      TELEGRAM_BOT_TOKEN: 'token-telegram-gia', TELEGRAM_CHAT_ID: '123456' };
    const postKnowledge = (payload, e = envKnowledge) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SYNC}` },
        body: JSON.stringify(payload) }), e); };
    const knowledge = { id: 'learn-gia-199', question: '=SUM(A1:A9) Cách xử lý lỗi giả lập?',
      guide: '', status: 'Đang xử lý', stage: 'question', appVersion: '1.9.9',
      createdAt: now, updatedAt: now, revision: 1, notify: false };
    t('1.9.9 relay validate kien thuc: trang thai/stage/notify lech va nhay cam bi chan',
      !!relay.validateKnowledge(knowledge).knowledge
      && relay.validateKnowledge({ ...knowledge, status: 'Đã phát hành' }).reason === 'invalid'
      && relay.validateKnowledge({ ...knowledge, notify: true }).reason === 'invalid'
      && relay.validateKnowledge({ ...knowledge, question: 'CCCD: 000000000000' }).reason === 'sensitive'
      && relay.validateKnowledge({ ...knowledge, guide: 'x'.repeat(5001) }).reason === 'invalid');
    // Client hàng chờ -> relay -> Apps Script giả.
    u = mk(); c = u.client; await configure(c);
    u.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request(url, { method: opt.method, headers: opt.headers, body: opt.body }), envKnowledge); };
    await c.enqueueKnowledge({ id: knowledge.id, question: knowledge.question,
      guide: '', status: 'Đang xử lý', stage: 'question' });
    let sentKnowledge = await c.autoSendKnowledge({ attempts: 1 });
    t('1.9.9 cau hoi vao Sheet mot dong, Loai/Trang thai/Duyet dung, chua bao Telegram',
      sentKnowledge.ok && sheetData.length === 2 && sheetData[1][0] === knowledge.id
      && sheetData[1][2] === 'Kiến thức Admin dạy' && sheetData[1][8] === 'Đang xử lý'
      && sheetData[1][12].includes('Cách xử lý lỗi giả lập') && sheetData[1][14] === 'Chưa duyệt'
      && sheetData[1][4].startsWith('[chưa khai mã đơn vị - chưa rõ tên tài khoản] — =SUM') && telegramTexts.length === 0
      && (await c.listKnowledge()).length === 0, [sentKnowledge, sheetData]);
    await c.enqueueKnowledge({ id: knowledge.id, question: knowledge.question,
      guide: 'Bước 1. Mở màn hình giả lập.\nBước 2. Bấm Lưu.',
      status: 'Đã bổ sung hướng dẫn', stage: 'guide' });
    sentKnowledge = await c.autoSendKnowledge({ attempts: 1 });
    t('1.9.9 huong dan cap nhat cung dong, khong trung, Telegram bao mot lan cho duyet',
      sentKnowledge.ok && sheetData.length === 2 && sheetData[1][8] === 'Đã bổ sung hướng dẫn'
      && sheetData[1][9].includes('Bước 2. Bấm Lưu.') && sheetData[1][14] === 'Chưa duyệt'
      && telegramTexts.length === 1 && /📚 Kiến thức Admin dạy chờ duyệt/.test(telegramTexts[0]),
      [sentKnowledge, sheetData, telegramTexts]);
    // Admin ghi chú/duyệt trên Sheet rồi retry: không ghi đè cột Admin.
    sheetData[1][10] = 'Ghi chú giả của Admin'; sheetData[1][15] = 'Admin giả';
    res = await postKnowledge({ version: 1, knowledge: [{ ...knowledge,
      guide: 'Bước 1. Mở màn hình giả lập.\nBước 2. Bấm Lưu.',
      status: 'Đã bổ sung hướng dẫn', stage: 'guide', revision: 2, notify: true }] });
    data = await res.json();
    t('1.9.9 gui lai cung ma: existing, mot dong, giu cot Admin, Telegram khong spam',
      data.existing.join() === knowledge.id && sheetData.length === 2
      && sheetData[1][10] === 'Ghi chú giả của Admin' && sheetData[1][15] === 'Admin giả'
      && telegramTexts.length === 1, data);
    // Hủy sau khi câu hỏi đã ghi: cùng dòng thành Không xử lý.
    const cancelKnowledge = { ...knowledge, id: 'learn-gia-huy', question: 'Câu hỏi giả lập sẽ hủy?' };
    await postKnowledge({ version: 1, knowledge: [cancelKnowledge] });
    res = await postKnowledge({ version: 1, knowledge: [{ ...cancelKnowledge,
      status: 'Không xử lý', stage: 'cancel', revision: 2 }] });
    data = await res.json();
    t('1.9.9 Huy cap nhat Khong xu ly cung dong, khong xoa dong, khong Telegram',
      data.accepted.join() === 'learn-gia-huy' && sheetData.length === 3
      && sheetData[2][8] === 'Không xử lý' && telegramTexts.length === 1, [data, sheetData]);
    // Sheet chưa cấu hình: không accepted, client giữ hàng chờ.
    u = mk(); c = u.client; await configure(c);
    await c.enqueueKnowledge({ id: 'learn-gia-chua-cau-hinh', question: 'Câu hỏi giả lập chưa cấu hình?',
      guide: '', status: 'Đang xử lý', stage: 'question' });
    u.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request(url, { method: opt.method, headers: opt.headers, body: opt.body }),
        { SYNC_CODE: SYNC }); };
    sentKnowledge = await c.autoSendKnowledge({ attempts: 1 });
    t('1.9.9 Sheet chua cau hinh: bao ro, giu hang cho, khong bao khong',
      !sentKnowledge.ok && sentKnowledge.reason === 'sheet-not-configured'
      && (await c.listKnowledge()).length === 1, sentKnowledge);
    // Telegram lỗi lần đầu: thử lại có cờ rõ ràng, Sheet vẫn một dòng,
    // Telegram thành công đúng một lần.
    telegramFailures = 1;
    u = mk(); c = u.client; await configure(c);
    await c.enqueueKnowledge({ id: 'learn-gia-telegram', question: 'Câu hỏi giả lập Telegram lỗi?',
      guide: 'Bước 1. Kiểm tra lại.', status: 'Đã bổ sung hướng dẫn', stage: 'guide' });
    u.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request(url, { method: opt.method, headers: opt.headers, body: opt.body }), envKnowledge); };
    sentKnowledge = await c.autoSendKnowledge({ attempts: 3, delays: [0, 0], sleep: async () => {} });
    t('1.9.9 Telegram loi roi thanh cong: thu lai, mot dong Sheet, mot tin Telegram',
      sentKnowledge.ok && sheetData.filter(row => row[0] === 'learn-gia-telegram').length === 1
      && telegramTexts.length === 2 && (await c.listKnowledge()).length === 0,
      [sentKnowledge, sheetData, telegramTexts]);
    globalThis.fetch = githubFetch;
  }

  { // 1.9.10: nho admin ho tro kem ma don vi
    const u = mk({ admin: false }); const c = u.client;
    const r1 = await c.recordSupport({ unitCode: '74001', question: 'Loi luu phieu kham MSG3134', menu: 'Ngoai tru', msgCode: 'MSG3134' });
    const r2 = await c.recordSupport({ unitCode: '74001', question: 'Loi luu phieu kham MSG3134', menu: 'Ngoai tru', msgCode: 'MSG3134' });
    const bad = await c.recordSupport({ unitCode: 'ma co khoang trang!', question: 'Loi gia' });
    const payload = { items: c.buildPayload(await c.list(), { includeSupport: true }).items };
    const relay = await import('../relay/worker.js');
    const v = relay.validateItem(payload.items[0]);
    const row = relay.sheetRow({ hash: payload.items[0].id, item: v.item }, false);
    const tg = relay.telegramText([{ hash: payload.items[0].id, item: v.item }], false);
    t('1.9.10 nho admin: ghi hang cho ma don vi, trung khong them dong, ma sai bi tu choi',
      r1.recorded && r2.duplicate && (await c.list()).length === 1 && !bad.recorded);
    t('1.9.10 relay Sheet/Telegram co ma don vi noi bat + ma ghi nhan',
      !!v.item && row.kind === 'Nh\u1edd admin h\u1ed7 tr\u1ee3' && row.question.includes('74001')
      && tg.includes('🏥 74001 - chưa rõ tên tài khoản') && tg.includes('🔖 ' + payload.items[0].id.slice(0,8))
      && !tg.includes(payload.items[0].id), [row, tg]);
    const notCfg = await c.autoSendPending({ attempts: 1, delays: [0], sleep: async () => {} });
    t('1.9.14 autoSendPending không gửi nhầm Nhờ admin thành câu chưa có',
      !notCfg.ok && notCfg.reason === 'nothing-to-send' && (await c.list()).length === 1
      && (await c.previewBatch()).items.length === 0);
    // Nguoi thuong gui qua URL relay mac dinh, khong Admin/SYNC_CODE.
    let supportUrl = ''; let supportAuth = 'x';
    u.state.fetchImpl = async (url, opt) => { supportUrl = url; supportAuth = opt.headers.Authorization;
      const body = JSON.parse(opt.body);
      return { status: 200, json: async () => ({ accepted: body.support.map(x => x.id), existing: [],
        channels: { sheet: 'ok', telegram: 'ok' } }) }; };
    const sentSupport = await c.autoSendSupport({ attempts: 1, delays: [0], sleep: async () => {} });
    t('1.9.10 nguoi thuong gui Nho admin qua URL mac dinh, khong Admin/ma dong bo',
      sentSupport.ok && supportUrl === 'https://his-ai-support-relay.vinhdh-bdg.workers.dev/'
      && supportAuth === undefined && (await c.list()).length === 0, [sentSupport, supportUrl]);
  }
  { // 1.9.12: Apps Script listApproved + relay GET /knowledge.
    const appsCtx = { console };
    appsCtx.globalThis = appsCtx; vm.createContext(appsCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8'),
      appsCtx, { filename: 'apps-script.gs' });
    const row = (id, q, guide, duyet) => {
      const r = Array(18).fill('');
      r[0]=id; r[3]='Trang chủ'; r[4]=q; r[9]=guide; r[12]=q; r[13]=''; r[14]=duyet; r[17]='1';
      return r;
    };
    const approved = appsCtx.approvedItemsFromValues([
      row('learn-1','Câu đã duyệt giả','Bước 1. Làm giả.','Duyệt'),
      row('learn-2','Câu chưa duyệt giả','Bước 1. Không hiện.','Chưa duyệt'),
      row('learn-3','Câu duyệt thiếu hướng dẫn','','Duyệt'),
      row('learn-4','Câu bị từ chối giả','Bước 1. Không hiện.','Từ chối'),
    ]);
    t('1.9.12 Apps Script chi lay Duyet + co Huong dan',
      approved.length === 1 && approved[0].id === 'learn-1'
      && approved[0].guide.includes('Bước 1.'), approved);

    relay.resetKnowledgeCacheForTest();
    const envK = { SHEET_WEBHOOK_URL:'https://sheet.invalid/exec',
      SHEET_SECRET:'khoa-gia-chi-test' };
    let sheetCalls = 0; let sheetBody = null;
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opt) => {
      sheetCalls++; sheetBody = JSON.parse(opt.body);
      return { status:200, json: async () => ({ ok:true, items:[
        { id:'learn-1', question:'Câu đã duyệt giả', keywords:'cau da duyet',
          guide:'Bước 1. Làm giả.', menu:'', version:'1' },
        { id:'learn-x', question:'Mật khẩu của tôi là gia-lap-123456',
          keywords:'', guide:'Bước 1. Không hiện.', menu:'', version:'1' },
      ] }) };
    };
    try {
      const r1 = await relay.handleRequest(
        new Request('https://relay.invalid/knowledge'), envK);
      const d1 = await r1.json();
      const r2 = await relay.handleRequest(
        new Request('https://relay.invalid/knowledge'), envK);
      const d2 = await r2.json();
      t('1.9.12 relay GET /knowledge khong SYNC_CODE, secret chi phia server, loc nhay cam, cache 5 phut',
        r1.status === 200 && d1.ok && d1.items.length === 1
        && d1.items[0].id === 'learn-1' && sheetCalls === 1
        && sheetBody.action === 'listApproved'
        && sheetBody.secret === 'khoa-gia-chi-test'
        && !JSON.stringify(d1).includes('khoa-gia-chi-test')
        && d2.items.length === 1, [d1, sheetCalls]);
    } finally { globalThis.fetch = origFetch; }
    relay.resetKnowledgeCacheForTest();
    const rErr = await relay.handleKnowledge(
      new Request('https://relay.invalid/knowledge'), envK, Date.now(),
      async () => { throw new Error('sheet loi gia'); });
    const dErr = await rErr.json();
    t('1.9.12 relay Sheet loi tra 502 ro rang, addon giu cache cu',
      rErr.status === 502 && dErr.ok === false && dErr.items.length === 0, dErr);
    const rNoCfg = await relay.handleRequest(
      new Request('https://relay.invalid/knowledge'), {});
    t('1.9.12 relay chua cau hinh Sheet tra 503, khong bao khong',
      rNoCfg.status === 503, rNoCfg.status);
  }
  { // 1.9.12: Telegram 5 loai + ma ngan 8 ky tu.
    const mkEntry = (kind, extra={}) => ({ hash:'a1b2c3d4e5f6a7b8c9d0',
      item:{ question:'Noi dung gia can ho tro', kind, menu:'Trang chu',
        msgCode:'', appVersion:'1.9.12-test', count:1, unitCode:'',
        support:false, lastAt:new Date().toISOString(), ...extra } });
    const supportTg = relay.telegramText([mkEntry('error',
      { support:true, unitCode:'74001' })], false);
    const errorTg = relay.telegramText([mkEntry('error')], false);
    const guideTg = relay.telegramText([mkEntry('guide')], false);
    const feedbackTg = relay.telegramText([{ hash:'a1b2c3d4e5f6',
      item:{ feedback_type:'wrong', user_question:'Phan hoi gia',
        related_menu:'Trang chu', addon_version:'1.9.12-test',
        created_at:new Date().toISOString() } }], true);
    const knowTg = relay.knowledgeTelegramText([
      { item:{ id:'learn-123456789', question:'Cau Admin day gia' } }]);
    t('1.9.12 Telegram 5 loai bieu tuong + ma ngan 8 ky tu, khong ma day du',
      supportTg.startsWith('🚑 Nhờ admin hỗ trợ')
      && supportTg.includes('🏥 74001 - chưa rõ tên tài khoản')
      && supportTg.includes('🖥️ Màn hình: Trang chu')
      && supportTg.includes('❓ Noi dung gia')
      && errorTg.startsWith('⚠️ Lỗi chưa có hướng dẫn')
      && guideTg.startsWith('❓ Câu chưa có trong kho')
      && feedbackTg.startsWith('💬 Phản hồi')
      && knowTg.startsWith('📚 Kiến thức Admin dạy chờ duyệt')
      && [supportTg,errorTg,guideTg,feedbackTg].every(x =>
        x.includes('🔖 a1b2c3d4') && !x.includes('a1b2c3d4e5'))
      && knowTg.includes('🔖 learn-12'),
      [supportTg,errorTg,guideTg,feedbackTg,knowTg]);
  }
  { // 1.9.13: support added/existing that, khong bao ok gia.
    const sheetData = [[
      'Mã ghi nhận','Thời gian','Loại','Màn hình','Nội dung lỗi / câu hỏi đã lọc',
      'Mã MSG','Phiên bản addon','Số lần gặp','Trạng thái','Hướng dẫn xử lý bổ sung',
      'Ghi chú Admin','Ngày xử lý','Từ khóa / câu hỏi mẫu','Đường menu liên quan',
      'Duyệt học','Người duyệt','Ngày duyệt','Phiên bản kho kiến thức']];
    const fakeSheet = {
      getLastRow: () => sheetData.length,
      appendRow: (row) => sheetData.push([...row]),
      getRange: (row, col, rows, cols) => ({
        getValues: () => sheetData.slice(row - 1, row - 1 + rows)
          .map(values => values.slice(col - 1, col - 1 + cols)),
        setValues: (values) => { sheetData[row - 1] = [...values[0]]; },
      }),
    };
    const gsCtx = { console,
      ContentService: { MimeType: { JSON: 'json' },
        createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'khoa-sheet-gia' }) },
      LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
      SpreadsheetApp: { getActiveSpreadsheet: () => ({
        getSheetByName: () => fakeSheet, getSheets: () => [fakeSheet] }) } };
    gsCtx.globalThis = gsCtx; vm.createContext(gsCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8'), gsCtx);
    const telegramTexts = []; let sheetEmptyResults = false;
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opt = {}) => {
      const u = String(url);
      if (u.startsWith('https://script.google.invalid/')) {
        if (sheetEmptyResults) return Response.json({ ok: true, results: [] });
        const out = gsCtx.doPost({ postData: { contents: opt.body } });
        return new Response(out.text, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.startsWith('https://api.telegram.org/')) {
        telegramTexts.push(JSON.parse(opt.body).text);
        return Response.json({ ok: true });
      }
      return origFetch(url, opt);
    };
    const envSupport = { SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec',
      SHEET_SECRET: 'khoa-sheet-gia', TELEGRAM_BOT_TOKEN: 'token-telegram-gia',
      TELEGRAM_CHAT_ID: '123456' };
    const supportItem = { id: 'test-tele5-gia-1',
      question: 'TEST Nho admin ho tro - du lieu gia, bo qua', kind: 'guide',
      menu: 'Trang chu', msgCode: '', appVersion: '1.9.13-test',
      unitCode: '74002', support: true, firstAt: now, lastAt: now, count: 1 };
    const postSupport = (item) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 1, support: [item] }) }), envSupport); };
    try {
      let r = await postSupport(supportItem); let d = await r.json();
      t('1.9.13 support added: accepted dung id, Sheet co dong Nho admin, Telegram gui 1',
        d.accepted.join() === supportItem.id && d.existing.length === 0
        && d.channels.sheet === 'ok' && d.channels.telegram === 'ok'
        && sheetData.length === 2 && sheetData[1][0] === supportItem.id
        && sheetData[1][2] === 'Nhờ admin hỗ trợ'
        && sheetData[1][4].includes('74002')
        && telegramTexts.length === 1 && telegramTexts[0].includes('🚑 Nhờ admin hỗ trợ'),
        [d, sheetData, telegramTexts]);
      r = await postSupport(supportItem); d = await r.json();
      t('1.9.13 support gui lai: existing, khong dong trung, Telegram khong bao lai',
        d.existing.join() === supportItem.id && d.accepted.length === 0
        && d.channels.sheet === 'ok' && d.channels.telegram === 'ok'
        && sheetData.length === 2 && telegramTexts.length === 1, d);
      sheetEmptyResults = true;
      r = await postSupport({ ...supportItem, id: 'test-tele5-gia-2' }); d = await r.json();
      t('1.9.13 Apps Script thieu results: sheet/telegram error, khong ok gia',
        d.accepted.length === 0 && d.existing.length === 0
        && d.channels.sheet === 'error' && d.channels.telegram === 'error'
        && sheetData.length === 2 && telegramTexts.length === 1, d);
    } finally { globalThis.fetch = origFetch; }
  }

  { // 1.9.14: đủ 5 loại qua addon/relay/Apps Script giả, added/existing/retry.
    const sheetData = [[
      'Mã ghi nhận','Thời gian','Loại','Màn hình','Nội dung lỗi / câu hỏi đã lọc',
      'Mã MSG','Phiên bản addon','Số lần gặp','Trạng thái','Hướng dẫn xử lý bổ sung',
      'Ghi chú Admin','Ngày xử lý','Từ khóa / câu hỏi mẫu','Đường menu liên quan',
      'Duyệt học','Người duyệt','Ngày duyệt','Phiên bản kho kiến thức']];
    const fakeSheet = {
      getLastRow: () => sheetData.length,
      appendRow: (row) => sheetData.push([...row]),
      getRange: (row, col, rows, cols) => ({
        getValues: () => sheetData.slice(row - 1, row - 1 + rows)
          .map(values => values.slice(col - 1, col - 1 + cols)),
        setValues: (values) => { sheetData[row - 1] = [...values[0]]; },
      }),
    };
    const gsCtx = { console,
      ContentService: { MimeType: { JSON: 'json' },
        createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'khoa-sheet-gia' }) },
      LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
      SpreadsheetApp: { getActiveSpreadsheet: () => ({
        getSheetByName: () => fakeSheet, getSheets: () => [fakeSheet] }) } };
    gsCtx.globalThis = gsCtx; vm.createContext(gsCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8'), gsCtx);
    const telegramTexts = []; let telegramFailures = 0; let sheetEmptyResults = false;
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opt = {}) => {
      const u = String(url);
      if (u.startsWith('https://script.google.invalid/')) {
        if (sheetEmptyResults) return Response.json({ ok: true, results: [] });
        const out = gsCtx.doPost({ postData: { contents: opt.body } });
        return new Response(out.text, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.startsWith('https://api.telegram.org/')) {
        if (telegramFailures > 0) { telegramFailures--; return Response.json({ ok: false }); }
        telegramTexts.push(JSON.parse(opt.body).text);
        return Response.json({ ok: true });
      }
      throw new Error('fetch giả không mong đợi: ' + u);
    };
    const envPublic = { SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec',
      SHEET_SECRET: 'khoa-sheet-gia', TELEGRAM_BOT_TOKEN: 'token-telegram-gia',
      TELEGRAM_CHAT_ID: '123456' };
    const envAdmin = { ...envPublic, SYNC_CODE: SYNC };
    try {
      const uu = mk({ admin: false }); const cc = uu.client;
      uu.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
        return relay.handleRequest(new Request(url,
          { method: opt.method, headers: opt.headers, body: opt.body }), envPublic); };
      await cc.recordIfMiss({ result: { status: 'miss', kind: 'error' },
        question: 'Lỗi giả lập lưu phiếu chưa có hướng dẫn MSG3134', menu: 'Ngoại trú' });
      await cc.recordIfMiss({ result: { status: 'miss', kind: 'guide' },
        question: 'Cách thao tác giả lập chưa có trong kho tiếp nhận', menu: 'Ngoại trú' });
      const sentItems = await cc.autoSendPending({ attempts: 1, delays: [0], sleep: async () => {} });
      await cc.enqueueFeedback(cc.buildFeedback({ ...BASE,
        question: 'Câu hỏi giả lập phản hồi mới?', comment: 'Góp ý giả lập.' }).record);
      const sentFeedback = await cc.autoSendFeedback({ attempts: 1, delays: [0], sleep: async () => {} });
      await cc.recordSupport({ unitCode: '74002',
        question: 'Nhờ admin xử lý lỗi giả lập mới', menu: 'Trang chủ' });
      const sentSupport = await cc.autoSendSupport({ attempts: 1, delays: [0], sleep: async () => {} });
      const types = sheetData.slice(1).map(row => row[2]);
      t('1.9.14 addon người thường tự gửi lỗi/câu/phản hồi/nhờ admin, Sheet đúng 4 Loại',
        sentItems.ok && sentFeedback.ok && sentSupport.ok
        && types.join('|') === 'Lỗi|Câu chưa có|Phản hồi|Nhờ admin hỗ trợ'
        && (await cc.list()).length === 0 && (await cc.listFeedback()).length === 0,
        [sentItems, sentFeedback, sentSupport, types]);
      t('1.9.14 Telegram 4 loại người dùng có biểu tượng riêng',
        telegramTexts.some(x => x.includes('⚠️ Lỗi chưa có hướng dẫn'))
        && telegramTexts.some(x => x.includes('❓ Câu chưa có trong kho'))
        && telegramTexts.some(x => x.startsWith('💬 Phản hồi'))
        && telegramTexts.some(x => x.startsWith('🚑 Nhờ admin hỗ trợ')),
        telegramTexts);

      // Gửi lại cùng nội dung: existing, không thêm dòng/không báo Telegram.
      const rowsBefore = sheetData.length; const tgBefore = telegramTexts.length;
      await cc.recordIfMiss({ result: { status: 'miss', kind: 'error' },
        question: 'Lỗi giả lập lưu phiếu chưa có hướng dẫn MSG3134', menu: 'Ngoại trú' });
      await cc.recordSupport({ unitCode: '74002',
        question: 'Nhờ admin xử lý lỗi giả lập mới', menu: 'Trang chủ' });
      await cc.enqueueFeedback(cc.buildFeedback({ ...BASE,
        question: 'Câu hỏi giả lập phản hồi mới?', comment: 'Góp ý giả lập.' }).record);
      await cc.autoSendPending({ attempts: 1, delays: [0], sleep: async () => {} });
      await cc.autoSendSupport({ attempts: 1, delays: [0], sleep: async () => {} });
      await cc.autoSendFeedback({ attempts: 1, delays: [0], sleep: async () => {} });
      t('1.9.14 gửi lại 4 loại người dùng: existing, không trùng dòng/Telegram',
        sheetData.length === rowsBefore && telegramTexts.length === tgBefore
        && (await cc.list()).length === 0 && (await cc.listFeedback()).length === 0,
        [sheetData.length, telegramTexts.length]);

      // Kiến thức Admin dạy vẫn cần SYNC_CODE.
      const knowledge = { id: 'learn-gia-1914', question: 'Câu Admin dạy giả lập mới?',
        guide: 'Bước 1. Làm giả lập.', status: 'Đã bổ sung hướng dẫn', stage: 'guide',
        appVersion: '1.9.14-test', createdAt: now, updatedAt: now, revision: 1, notify: true };
      const postKnowledge = (headers, e) => { relay.resetRateLimitForTest();
        return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
          headers: { 'Content-Type': 'application/json', ...headers },
          body: JSON.stringify({ version: 1, knowledge: [knowledge] }) }), e); };
      const noAuth = await postKnowledge({}, envAdmin);
      const wrongAuth = await postKnowledge({ Authorization: 'Bearer sai-gia' }, envAdmin);
      const okAuth = await postKnowledge({ Authorization: `Bearer ${SYNC}` }, envAdmin);
      const okData = await okAuth.json();
      t('1.9.14 kiến thức Admin dạy cần SYNC_CODE, added đúng Loại + Telegram 📚',
        noAuth.status === 401 && wrongAuth.status === 401
        && okData.accepted.join() === knowledge.id
        && sheetData.at(-1)[2] === 'Kiến thức Admin dạy'
        && telegramTexts.at(-1).startsWith('📚 Kiến thức Admin dạy chờ duyệt'),
        [noAuth.status, wrongAuth.status, okData, telegramTexts.at(-1)]);
      const againAuth = await postKnowledge({ Authorization: `Bearer ${SYNC}` }, envAdmin);
      const againData = await againAuth.json();
      t('1.9.14 kiến thức gửi lại existing, không trùng dòng/Telegram',
        againData.existing.join() === knowledge.id
        && sheetData.filter(row => row[0] === knowledge.id).length === 1
        && telegramTexts.filter(x => x.startsWith('📚')).length === 1, againData);

      // Telegram lỗi lần đầu: addon giữ hàng chờ + notifyRetry, lần sau
      // Sheet existing nhưng Telegram gửi đúng một lần.
      telegramFailures = 1;
      await cc.recordIfMiss({ result: { status: 'miss', kind: 'guide' },
        question: 'Câu giả lập retry Telegram chưa có trong kho', menu: 'Trang chủ' });
      const retrySent = await cc.autoSendPending({ attempts: 2, delays: [0], sleep: async () => {} });
      t('1.9.14 Telegram lỗi rồi retry: một dòng Sheet, một tin, hàng chờ sạch',
        retrySent.ok && sheetData.filter(row => String(row[4]).includes('retry Telegram')).length === 1
        && telegramTexts.filter(x => x.includes('retry Telegram')).length === 1
        && (await cc.list()).length === 0, [retrySent, telegramTexts]);

      // Apps Script thiếu results: không accepted/ok giả, addon giữ hàng chờ.
      sheetEmptyResults = true;
      await cc.recordIfMiss({ result: { status: 'miss', kind: 'guide' },
        question: 'Câu giả lập Sheet thiếu results chưa có trong kho', menu: 'Trang chủ' });
      const emptySent = await cc.autoSendPending({ attempts: 1, delays: [0], sleep: async () => {} });
      t('1.9.14 Sheet thiếu results: channel-error, giữ hàng chờ, không ok giả',
        !emptySent.ok && emptySent.reason === 'channel-error'
        && emptySent.channels.sheet === 'error' && emptySent.channels.telegram === 'error'
        && (await cc.list()).length === 1, emptySent);
    } finally { globalThis.fetch = origFetch; }
  }

  { // 1.9.15: mã đơn vị nhớ trên máy, đính mọi loại thông báo.
    const u = mk({ admin: false }); const c = u.client;
    // Chưa khai: vẫn ghi/gửi bình thường, Telegram hiện chưa khai.
    await c.recordIfMiss({ result: { status: 'miss', kind: 'error' },
      question: 'Lỗi giả lập chưa khai đơn vị MSG3134', menu: 'Trang chủ' });
    const noUnitPayload = await c.previewBatch();
    const noUnitTg = relay.telegramText([{ hash: 'a1b2c3d4e5',
      item: relay.validateItem({ ...noUnitPayload.items[0], appVersion: '1.9.15-test' }).item }], false);
    t('1.9.15 chưa khai đơn vị: không chặn gửi, Telegram hiện chưa khai',
      noUnitPayload.items.length === 1 && noUnitPayload.items[0].unitCode === ''
      && noUnitTg.includes('🏥 chưa khai mã đơn vị - chưa rõ tên tài khoản'), [noUnitPayload, noUnitTg]);
    // Nhờ admin nhập mã -> nhớ; miss/feedback sau đó tự đính mã.
    await c.recordSupport({ unitCode: '74015', question: 'Nhờ admin lỗi giả lập đơn vị', menu: 'Trang chủ' });
    await c.recordIfMiss({ result: { status: 'miss', kind: 'guide' },
      question: 'Cách thao tác giả lập có đơn vị chưa có trong kho', menu: 'Ngoại trú' });
    await c.enqueueFeedback(c.buildFeedback({ ...BASE,
      question: 'Câu hỏi giả lập phản hồi có đơn vị?', comment: 'Góp ý giả lập.' }).record);
    const itemsPayload = await c.previewBatch();
    const fbPayload = await c.previewFeedback();
    t('1.9.15 nhớ mã đơn vị từ Nhờ admin, đính items + feedback',
      u.mem.hisUnitCodeV1 === '74015' && (await c.rememberedUnitCode()) === '74015'
      && itemsPayload.items.every(x => x.unitCode === '74015')
      && fbPayload.feedback[0].unitCode === '74015', [itemsPayload, fbPayload]);
    // Relay nhận unitCode items/feedback, Sheet có tiền tố mã, Telegram có đơn vị.
    const vItem = relay.validateItem({ ...itemsPayload.items.find(x => x.kind === 'guide'), appVersion: '1.9.15-test' });
    const vFb = relay.validateFeedback({ ...fbPayload.feedback[0], addon_version: '1.9.15-test' });
    const rowItem = relay.sheetRow({ hash: 'b'.repeat(64), item: vItem.item }, false);
    const rowFb = relay.sheetRow({ hash: 'c'.repeat(64), item: vFb.feedback }, true);
    const tgItem = relay.telegramText([{ hash: 'b'.repeat(64), item: vItem.item }], false);
    const tgFb = relay.telegramText([{ hash: 'c'.repeat(64), item: vFb.feedback }], true);
    t('1.9.15 relay/Sheet/Telegram lỗi-câu-phản hồi đều có đơn vị',
      !!vItem.item && !!vFb.feedback && rowItem.question.includes('[74015 - chưa rõ tên tài khoản]')
      && rowFb.question.includes('[74015 - chưa rõ tên tài khoản]')
      && tgItem.includes('🏥 74015 - chưa rõ tên tài khoản') && tgFb.includes('🏥 74015 - chưa rõ tên tài khoản'),
      [rowItem, rowFb, tgItem, tgFb]);
    t('1.9.15 relay từ chối mã đơn vị sai định dạng ở items/feedback',
      relay.validateItem({ ...itemsPayload.items[0], appVersion: '1.9.15-test', unitCode: 'ma sai!' }).reason === 'invalid'
      && relay.validateFeedback({ ...fbPayload.feedback[0], addon_version: '1.9.15-test', unitCode: 'ma sai!' }).reason === 'invalid');
    // Hàng chờ cũ chưa có mã: lúc tự gửi đính mã đã nhớ.
    const u2 = mk({ admin: false }); const c2 = u2.client;
    await c2.recordIfMiss({ result: { status: 'miss', kind: 'error' },
      question: 'Lỗi giả lập hàng chờ cũ MSG3134', menu: 'Trang chủ' });
    await c2.recordSupport({ unitCode: '74099', question: 'Nhờ admin giả lập hàng chờ cũ', menu: 'Trang chủ' });
    let sentBody = null;
    u2.state.fetchImpl = async (url, opt) => { sentBody = JSON.parse(opt.body);
      return { status: 200, json: async () => ({ accepted: sentBody.items.map(x => x.id),
        existing: [], channels: { sheet: 'ok', telegram: 'ok' } }) }; };
    const sentOld = await c2.autoSendPending({ attempts: 1, delays: [0], sleep: async () => {} });
    t('1.9.15 mục cũ chưa mã được đính mã đã nhớ khi gửi',
      sentOld.ok && sentBody.items[0].unitCode === '74099', [sentOld, sentBody]);
  }

  { // 1.9.15: mỗi mục một tin Telegram riêng, lỗi một tin không ok giả.
    const sheetData = [[
      'Mã ghi nhận','Thời gian','Loại','Màn hình','Nội dung lỗi / câu hỏi đã lọc',
      'Mã MSG','Phiên bản addon','Số lần gặp','Trạng thái','Hướng dẫn xử lý bổ sung',
      'Ghi chú Admin','Ngày xử lý','Từ khóa / câu hỏi mẫu','Đường menu liên quan',
      'Duyệt học','Người duyệt','Ngày duyệt','Phiên bản kho kiến thức']];
    const fakeSheet = {
      getLastRow: () => sheetData.length,
      appendRow: (row) => sheetData.push([...row]),
      getRange: (row, col, rows, cols) => ({
        getValues: () => sheetData.slice(row - 1, row - 1 + rows)
          .map(values => values.slice(col - 1, col - 1 + cols)),
        setValues: (values) => { sheetData[row - 1] = [...values[0]]; },
      }),
    };
    const gsCtx = { console,
      ContentService: { MimeType: { JSON: 'json' },
        createTextOutput: (text) => ({ text, setMimeType() { return this; } }) },
      PropertiesService: { getScriptProperties: () => ({ getProperty: () => 'khoa-sheet-gia' }) },
      LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
      SpreadsheetApp: { getActiveSpreadsheet: () => ({
        getSheetByName: () => fakeSheet, getSheets: () => [fakeSheet] }) } };
    gsCtx.globalThis = gsCtx; vm.createContext(gsCtx);
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'relay', 'apps-script.gs'), 'utf8'), gsCtx);
    const telegramTexts = []; let failSecond = false; let tgCalls = 0;
    const origFetch = globalThis.fetch;
    globalThis.fetch = async (url, opt = {}) => {
      const u = String(url);
      if (u.startsWith('https://script.google.invalid/')) {
        const out = gsCtx.doPost({ postData: { contents: opt.body } });
        return new Response(out.text, { status: 200, headers: { 'Content-Type': 'application/json' } });
      }
      if (u.startsWith('https://api.telegram.org/')) {
        tgCalls++;
        if (failSecond && tgCalls === 2) return Response.json({ ok: false });
        telegramTexts.push(JSON.parse(opt.body).text);
        return Response.json({ ok: true });
      }
      throw new Error('fetch giả không mong đợi: ' + u);
    };
    const envPublic = { SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec',
      SHEET_SECRET: 'khoa-sheet-gia', TELEGRAM_BOT_TOKEN: 'token-gia',
      TELEGRAM_CHAT_ID: '123456' };
    const mkItem = (id, q, kind) => ({ id, question: q, kind, menu: 'Trang chủ',
      msgCode: '', appVersion: '1.9.15-test', unitCode: '74015', support: false,
      firstAt: now, lastAt: now, count: 1 });
    const postItems = (items) => { relay.resetRateLimitForTest();
      return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ version: 1, items }) }), envPublic); };
    try {
      const a = mkItem('a'.repeat(64), 'Lỗi giả lập tách tin thứ nhất MSG3134', 'error');
      const b = mkItem('b'.repeat(64), 'Câu giả lập tách tin thứ hai chưa có kho', 'guide');
      let d = await (await postItems([a, b])).json();
      t('1.9.15 hai mục hai tin Telegram riêng, mỗi tin một mục + đơn vị',
        d.channels.telegram === 'ok' && telegramTexts.length === 2
        && telegramTexts[0].includes('⚠️') && telegramTexts[0].includes('thứ nhất')
        && !telegramTexts[0].includes('thứ hai')
        && telegramTexts[1].includes('❓ Câu chưa có') && telegramTexts[1].includes('thứ hai')
        && telegramTexts.every(x => x.includes('🏥 74015 - chưa rõ tên tài khoản')),
        [d, telegramTexts]);
      // Tin thứ hai lỗi: kênh error, telegramFailed đúng mục lỗi, mục đầu đã gửi.
      failSecond = true; tgCalls = 0;
      const c1 = mkItem('c'.repeat(64), 'Lỗi giả lập tách tin lỗi một MSG3134', 'error');
      const c2 = mkItem('d'.repeat(64), 'Câu giả lập tách tin lỗi hai chưa có kho', 'guide');
      d = await (await postItems([c1, c2])).json();
      t('1.9.15 lỗi một tin: không ok giả, telegramFailed đúng mục lỗi',
        d.channels.sheet === 'ok' && d.channels.telegram === 'error'
        && JSON.stringify(d.telegramFailed) === JSON.stringify([c2.id])
        && telegramTexts.length === 3, [d, telegramTexts]);
      // Retry chỉ mục lỗi với notifyRetry: gửi đúng một tin nữa.
      failSecond = false;
      d = await (await postItems([{ ...c2, notifyRetry: true }])).json();
      t('1.9.15 retry mục lỗi: existing + một tin, không trùng dòng',
        d.existing.join() === c2.id && d.channels.telegram === 'ok'
        && telegramTexts.length === 4
        && sheetData.filter(row => String(row[4]).includes('tách tin lỗi hai')).length === 1,
        [d, telegramTexts.length]);
    } finally { globalThis.fetch = origFetch; }
  }

  { // 1.9.15: khai mã đơn vị một lần trong Cài đặt + nhắc một lần/phiên.
    const u = mk({ admin: false }); const c = u.client;
    const badSave = await c.saveUnitCode('ma sai!');
    const okSave = await c.saveUnitCode('74777');
    const shortSave = await c.saveUnitCode('7477');
    const longSave = await c.saveUnitCode('747777');
    const zeroSave = await c.saveUnitCode('01234');
    const letterSave = await c.saveUnitCode('7412A');
    const prefixSave = await c.saveUnitCode('75123');
    const ok79 = await c.saveUnitCode('79123');
    const ok72 = await c.saveUnitCode('72123');
    await c.saveUnitCode('74777');
    await c.recordIfMiss({ result: { status: 'miss', kind: 'error' },
      question: 'Lỗi giả lập khai mã trong cài đặt MSG3134', menu: 'Trang chủ' });
    const payload = await c.previewBatch();
    const html = fs.readFileSync(path.join(ROOT, 'extension', 'sidepanel.html'), 'utf8');
    const chatbot = fs.readFileSync(path.join(ROOT, 'extension', 'chatbot.js'), 'utf8');
    t('1.9.15 Cài đặt khai/sửa mã đơn vị, mã sai không lưu, dùng cho thông báo',
      !badSave.ok && !shortSave.ok && !longSave.ok && !zeroSave.ok && !letterSave.ok && !prefixSave.ok && ok79.ok && ok72.ok && okSave.ok && okSave.unitCode === '74777' && u.mem.hisUnitCodeV1 === '74777'
      && payload.items[0].unitCode === '74777'
      && html.includes('id="unit-code"') && html.includes('Lưu mã đơn vị'), [badSave, okSave, payload]);
    t('1.9.16 tin đầu mở panel chưa cài mã thì nhắc kèm hướng dẫn, đã cài không nhắc',
      chatbot.includes('unitCodeReminded') && chatbot.includes('remindUnitCodeOnce')
      && chatbot.includes('setTimeout(() => { void remindUnitCodeOnce(); }, 0)')
      && chatbot.includes("chrome.storage.local.get('hisUnitCodeV1')")
      && chatbot.includes('Bước 1. Bấm biểu tượng bánh răng Cài đặt ở đầu panel')
      && chatbot.includes('Bước 2. Nhập mã đơn vị 5 chữ số bắt đầu bằng 74, 79 hoặc 72 vào ô Mã đơn vị')
      && chatbot.includes('Bước 3. Bấm Lưu'));
    const cleared = await c.saveUnitCode('');
    t('1.9.15 xóa mã đơn vị trong Cài đặt được',
      cleared.ok && cleared.unitCode === '' && (await c.rememberedUnitCode()) === '');
  }

  { // 1.9.15: tra mã đơn vị ra tên, chưa có danh sách thật thì chưa rõ tên.
    const dir = { '74123': 'Đơn vị giả lập' };
    t('1.9.15 formatUnit: có tên / mã lạ chưa rõ tên / chưa khai',
      relay.formatUnit('74123', dir) === '74123 — Đơn vị giả lập'
      && relay.formatUnit('74999', dir) === '74999 — chưa rõ tên'
      && relay.formatUnit('', dir) === 'chưa khai'
      && relay.formatUnit('74123') === '74123 — chưa rõ tên');
    const realDir = JSON.parse(fs.readFileSync(path.join(ROOT, 'relay', 'unit-directory.json'), 'utf8'));
    t('1.9.16 danh sách đơn vị thật 764 cặp, mã mẫu hiện đúng tên, mã lạ chưa rõ tên',
      Object.keys(realDir).length === 764
      && relay.formatUnit('74008', realDir).startsWith('74008 — ')
      && relay.formatUnit('74008', realDir) !== '74008 — chưa rõ tên'
      && relay.formatUnit('74999', realDir) === '74999 — chưa rõ tên');
    const tg = relay.telegramText([{ hash: 'e'.repeat(64),
      item: { question: 'Lỗi giả lập tra tên đơn vị', kind: 'error', menu: 'Trang chủ',
        msgCode: '', appVersion: '1.9.15-test', count: 1, unitCode: '74123',
        support: false, lastAt: now } }], false);
    t('1.9.23 Telegram không hiện tên đơn vị, chỉ mã - tên tài khoản',
      tg.includes('🏥 74123 - chưa rõ tên tài khoản') && !tg.includes('Đơn vị giả lập'), tg);
  }

  { // 1.9.23: Telegram/Sheet ma don vi - ten tai khoan, khong ten don vi.
    const u = mk({ admin: false }); const c = u.client;
    c.setAccountName('Người Giả Lập');
    await c.saveUnitCode('74123');
    await c.recordIfMiss({ result: { status: 'miss', kind: 'error' },
      question: 'Lỗi giả lập kèm tài khoản MSG3134', menu: 'Trang chủ' });
    await c.recordSupport({ unitCode: '74123', question: 'Nhờ admin giả lập kèm tài khoản', menu: 'Trang chủ' });
    await c.enqueueFeedback(c.buildFeedback({ ...BASE,
      question: 'Phản hồi giả lập kèm tài khoản?', comment: 'Góp ý giả lập.' }).record);
    const items = (await c.previewBatch()).items;
    const support = c.buildPayload(await c.list(), { includeSupport: true }).items;
    const fb = (await c.previewFeedback()).feedback;
    t('1.9.23 addon đính accountName items/support/feedback',
      items[0].accountName === 'Người Giả Lập' && support[0].accountName === 'Người Giả Lập'
      && fb[0].accountName === 'Người Giả Lập', [items, support, fb]);
    const vItem = relay.validateItem({ ...items[0], appVersion: '1.9.23-test' });
    const vFb = relay.validateFeedback({ ...fb[0], addon_version: '1.9.23-test' });
    const row = relay.sheetRow({ hash: 'f'.repeat(64), item: vItem.item }, false);
    const rowFb = relay.sheetRow({ hash: 'e'.repeat(64), item: vFb.feedback }, true);
    const tg = relay.telegramText([{ hash: 'f'.repeat(64), item: vItem.item }], false);
    const tgFb = relay.telegramText([{ hash: 'e'.repeat(64), item: vFb.feedback }], true);
    const dirName = JSON.parse(fs.readFileSync(path.join(ROOT, 'relay', 'unit-directory.json'), 'utf8'))['74123'] || '';
    t('1.9.23 Sheet/Telegram hiện mã - tên tài khoản, không tên đơn vị',
      row.question.startsWith('[74123 - Người Giả Lập] — ')
      && rowFb.question.startsWith('[74123 - Người Giả Lập] — ')
      && tg.includes('🏥 74123 - Người Giả Lập') && tgFb.includes('🏥 74123 - Người Giả Lập')
      && (!dirName || (!tg.includes(dirName) && !row.question.includes(dirName))),
      [row, rowFb, tg, tgFb]);
    t('1.9.23 thiếu mã/tên hiện rõ phần còn thiếu',
      relay.formatUnitAccount('74123', '') === '74123 - chưa rõ tên tài khoản'
      && relay.formatUnitAccount('', 'Người Giả Lập') === 'chưa khai mã đơn vị - Người Giả Lập'
      && relay.formatUnitAccount('', '') === 'chưa khai mã đơn vị - chưa rõ tên tài khoản');
    t('1.9.23 relay lọc tên tài khoản nhạy cảm/không hợp lệ',
      relay.validateItem({ ...items[0], appVersion: '1.9.23-test', accountName: 'Tên!Giả' }).reason === 'invalid'
      && relay.validateItem({ ...items[0], appVersion: '1.9.23-test', accountName: 'Họ tên: Người Giả Lập' }).reason === 'sensitive'
      && c.cleanAccountName('abc123456789') === '');
    const know = relay.validateKnowledge({ id: 'learn-gia-1923', question: 'Câu Admin dạy giả lập?',
      guide: 'Bước 1. Làm giả.', status: 'Đã bổ sung hướng dẫn', stage: 'guide',
      appVersion: '1.9.23-test', unitCode: '74123', accountName: 'Người Giả Lập',
      createdAt: now, updatedAt: now, revision: 1, notify: true });
    const knowTg = relay.knowledgeTelegramText([{ item: know.knowledge }]);
    const knowRow = relay.sheetRow({ type: 'knowledge', item: know.knowledge }, false);
    t('1.9.23 kiến thức Admin Telegram/Sheet cũng mã - tên tài khoản',
      !!know.knowledge && knowTg.includes('🏥 74123 - Người Giả Lập')
      && knowRow.question.startsWith('[74123 - Người Giả Lập] — '), [know, knowTg, knowRow]);
  }
  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})();
