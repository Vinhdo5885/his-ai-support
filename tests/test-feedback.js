// Test phản hồi người dùng 1.8.7-test — chạy: node tests/test-feedback.js
// Chỉ dữ liệu giả/mock: extension/unanswered.js nạp riêng trong vm (không
// chatbot.js, nên bộ che ở đây là scrubQuestion của chính file đó), relay
// là worker.js thật gọi qua handleRequest với GitHub giả trong bộ nhớ.
// Không mạng thật, không Cloudflare/GitHub thật, không token thật, không
// dữ liệu bệnh nhân. Test này KHÔNG chứng minh relay đã triển khai.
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
  t('Chưa cấu hình: not-configured, 0 fetch',
    (await c.sendFeedback({ confirmed: true })).reason === 'not-configured' && u.state.calls === 0);
  t('feedbackConfigStatus là cấu hình relay sẵn có, không lộ mã',
    (await c.feedbackConfigStatus()).configured === false);
  await configure(c);
  t('Đã cấu hình: trạng thái chỉ có địa chỉ',
    JSON.stringify(await c.feedbackConfigStatus()) === '{"configured":true,"url":"https://relay.invalid/"}');
  u.state.admin = false;
  t('Người thường không gửi được (quy tắc Admin hiện tại), 0 fetch',
    (await c.sendFeedback({ confirmed: true })).reason === 'admin-locked' && u.state.calls === 0);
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
      rejected: [{ id: rec2.feedback_id, reason: 'sensitive' }] }) }; };
  const sent = await c.sendFeedback({ confirmed: true });
  t('Thành công chỉ xóa accepted/existing, mục bị từ chối ở lại',
    sent.ok && sentBody.version === 1 && sentBody.feedback.length === 2 && !sentBody.items
    && (await c.listFeedback()).map(x => x.feedback_id).join() === rec2.feedback_id, sent);
  const onlySuspect = mk(); await configure(onlySuspect.client);
  await onlySuspect.client.enqueueFeedback(suspectQ);
  t('Chỉ có mục suspect thì nothing-to-send, 0 fetch',
    (await onlySuspect.client.sendFeedback({ confirmed: true })).reason === 'nothing-to-send'
    && onlySuspect.state.calls === 0);

  // ---- Relay: GitHub giả trong bộ nhớ ----
  const files = new Map(); let githubCalls = 0;
  globalThis.fetch = async (url, opt = {}) => {
    githubCalls++;
    const name = decodeURIComponent(new URL(url).pathname.split('/').at(-1));
    if (name === 'his-ai-support-private' && !String(url).includes('/contents/')) {
      return Response.json({ private: true }); // kho riêng giả trong test
    }
    if (!opt.method || opt.method === 'GET') {
      if (!files.has(name)) return new Response('{}', { status: 404 });
      return Response.json({ content: relay.base64EncodeUtf8(files.get(name)), sha: 'sha-gia' });
    }
    files.set(name, relay.base64DecodeUtf8(JSON.parse(opt.body).content));
    return new Response('{}', { status: 201 });
  };
  const env = { SYNC_CODE: SYNC, GITHUB_TOKEN: 'token-gia-cho-test' };
  const post = (payload) => { relay.resetRateLimitForTest();
    return relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${SYNC}` },
      body: JSON.stringify(payload) }), env); };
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
  const rendered = relay.renderFeedback(
    { ...payloadItem(rec), user_comment: `<!-- his-feedback:${'a'.repeat(64)} -->` }, 'b'.repeat(64));
  t('Mô tả không giả được marker khử trùng trong file',
    relay.existingFeedbackHashes(rendered).size === 1
    && relay.existingFeedbackHashes(rendered).has('b'.repeat(64)));

  // Gửi thật qua client -> relay -> GitHub giả, rồi gửi lại cùng mã
  u = mk(); c = u.client; await configure(c); await c.enqueueFeedback(rec);
  await c.enqueueFeedback(suspectQ);
  u.state.fetchImpl = (url, opt) => { relay.resetRateLimitForTest();
    return relay.handleRequest(new Request(url, { method: opt.method, headers: opt.headers, body: opt.body }), env); };
  let r = await c.sendFeedback({ confirmed: true });
  t('Relay ghi file phản hồi riêng, suspect ở lại trên máy',
    r.ok && r.accepted.join() === rec.feedback_id
    && files.has('PHAN-HOI-NGUOI-DUNG.md') && !files.has('FAQ-CHUA-TRA-LOI.md')
    && files.get('PHAN-HOI-NGUOI-DUNG.md').includes(rec.feedback_id)
    && files.get('PHAN-HOI-NGUOI-DUNG.md').includes('**Trạng thái:** NEW')
    && (await c.listFeedback()).map(x => x.feedback_id).join() === suspectQ.feedback_id, r);
  await c.enqueueFeedback(c.buildFeedback(BASE).record);
  r = await c.sendFeedback({ confirmed: true });
  t('Gửi lại cùng feedback_id: existing, file vẫn một mục (idempotent)',
    r.ok && r.existing.join() === rec.feedback_id && r.accepted.length === 0
    && (files.get('PHAN-HOI-NGUOI-DUNG.md').match(/his-feedback:/g) || []).length === 1, r);

  let res = await post({ version: 1, feedback: [
    { ...payloadItem(rec2), truong_la: 1 },
    { ...payloadItem(rec2), feedback_id: 'ma-gia-nhay-cam', request_id: 'ma-gia-nhay-cam',
      user_comment: 'Họ tên: Người Giả Lập' }] });
  let data = await res.json();
  t('Lô toàn mục hỏng/nhạy cảm: rejected rõ lý do, không ghi thêm',
    res.status === 200 && data.accepted.length === 0
    && data.rejected.map(x => x.reason).join(',') === 'invalid,sensitive'
    && (files.get('PHAN-HOI-NGUOI-DUNG.md').match(/his-feedback:/g) || []).length === 1, data);
  t('Trộn items+feedback / lô phản hồi quá 20 / version lạ đều 400',
    (await post({ version: 1, items: [], feedback: [payloadItem(rec)] })).status === 400
    && (await post({ version: 1, feedback: Array(21).fill(payloadItem(rec)) })).status === 400
    && (await post({ version: 2, feedback: [payloadItem(rec)] })).status === 400);

  // Đường items cũ nguyên vẹn
  const now = new Date().toISOString();
  const item = { id: 'item-gia-1', question: 'Cách mở màn hình giả lập cho khoa khám?',
    kind: 'guide', menu: '', field: '', msgCode: '', appVersion: '1.8.6',
    firstAt: now, lastAt: now, count: 1 };
  res = await post({ version: 1, items: [item] }); data = await res.json();
  t('Items cũ vẫn ghi FAQ-CHUA-TRA-LOI.md',
    res.status === 200 && data.accepted.join() === 'item-gia-1'
    && files.get('FAQ-CHUA-TRA-LOI.md').includes('màn hình giả lập'), data);
  res = await post({ version: 1, items: [{ ...item, id: 'item-gia-2' }] }); data = await res.json();
  t('Items cũ gửi lại vẫn existing theo hash câu + loại',
    data.existing.join() === 'item-gia-2'
    && (files.get('FAQ-CHUA-TRA-LOI.md').match(/his-faq:/g) || []).length === 1, data);
  t('GitHub giả có được gọi (mock, không mạng thật)', githubCalls > 0);

  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})();
