// Test 1.8.7-test — chạy: node tests/run-tests.js
// Chỉ dữ liệu giả/stub trong bộ nhớ. fetch toàn cục bị chặn (harness đếm
// số lần gọi, test đòi bằng 0); lần gửi hàng chờ duy nhất dùng fetch giả
// tiêm vào, không ra mạng. Không Chrome/HIS thật nên test này KHÔNG chứng
// minh Highlight chạy trên DOM HIS thật.
'use strict';
const fs = require('fs'), path = require('path');
const { load, El } = require('./harness.js');
const ROOT = path.join(__dirname, '..'), EXT = path.join(ROOT, 'extension');
let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 300)); }
}
const navBtns = (el) => el.all().filter(e => String(e.className).includes('nav-action'));
const last = (h) => h.log().children.at(-1);
const HIS_TAB = { id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' };

(async () => {
  const h = load(), a = h.api;

  // ---- Số FAQ thật ----
  const idx = a.faqIndex(), indexed = new Set(), unique = new Set();
  for (const v of idx.values()) { v.forEach(f => indexed.add(f.id)); if (v.length === 1) unique.add(v[0].id); }
  t('FAQ 946 mục thô', a.FAQ_BANK.length === 946, a.FAQ_BANK.length);
  t('FAQ 925 lập chỉ mục (bỏ FAQ-001..021)', indexed.size === 925, indexed.size);
  t('FAQ 857 tới được bằng khóa duy nhất, 68 trùng cả tiêu đề',
    unique.size === 857 && indexed.size - unique.size === 68, [unique.size, indexed.size - unique.size]);

  // ---- Highlight: từng đường trả lời ----
  let r = a.chatbotAnswerDetailed('Hướng dẫn tiếp nhận đăng ký khám bệnh cho bệnh nhân?');
  t('FAQ có nav đã xác minh', r.faq === 'FAQ-116' && r.status === 'answered'
    && r.menuPath.join('>') === 'Ngoại trú>Tiếp nhận khám bệnh>Tiếp nhận khám bệnh', r.menuPath);
  r = a.chatbotAnswerDetailed('Hướng dẫn danh sách bệnh nhân?');
  t('FAQ tranh chấp hỏi chọn phân hệ, không chọn bừa', r.status === 'ambiguous' && r.clarify.length === 4 && !r.menuPath, r);
  r = a.chatbotAnswerDetailed('Hướng dẫn TIẾP NHẬN KHÁM BỆNH — Danh sách bệnh nhân');
  t('Chọn FAQ bằng tiêu đề đầy đủ ra đúng mục + nav', r.faq === 'FAQ-121' && !!r.menuPath, r.faq);
  r = a.chatbotAnswerDetailed('cách tiếp nhận khám bệnh');
  t('Ý định thường Tiếp nhận: menuPath 3 cấp, cha-con trùng tên',
    r.menuPath.length === 3 && r.menuPath[1] === r.menuPath[2] && r.menuPath[1] === 'Tiếp nhận khám bệnh', r.menuPath);
  r = a.chatbotAnswerDetailed('cập nhật XML');
  t('Duyệt bảo hiểm/XML có nav', r.menuPath.join('>') === 'Viện phí và bảo hiểm>Duyệt bảo hiểm', r.menuPath);
  r = a.chatbotAnswerDetailed('Thu viện phí bệnh nhân ở đâu');
  t('KB/bản đồ menu khớp đủ tên có nav', r.status === 'answered' && r.menuPath.at(-1) === 'Thu viện phí bệnh nhân', r.menuPath);
  r = a.chatbotAnswerDetailed('quy trình dược');
  t('KB mơ hồ không gắn menu đoán', r.status === 'answered' && !r.menuPath, r.menuPath);
  r = a.chatbotAnswerDetailed('lịch sử KCB trong tỉnh khi khám');
  t('Shared có ngữ cảnh khám -> nav Khám bệnh', r.menuPath.join('>') === 'Ngoại trú>Khám bệnh', r.menuPath);
  r = a.chatbotAnswerDetailed('lịch sử KCB trong tỉnh khi điều trị ngoại trú');
  t('Shared có ngữ cảnh DTNT -> nav Điều trị ngoại trú', r.menuPath[0] === 'Điều trị ngoại trú', r.menuPath);
  r = a.chatbotAnswerDetailed('lịch sử KCB trong tỉnh');
  t('Shared không ngữ cảnh: không nút, nêu cả hai nơi', !r.menuPath && /cả hai nơi/.test(r.text), r.text.slice(0, 120));

  // Lối tắt khám bệnh qua askChatbot thật (stub)
  let x = load({ tabs: [HIS_TAB] });
  await x.api.askChatbot('khám bệnh thao tác như thế nào');
  t('Lối tắt khám bệnh có nút Highlight', /Sau tiếp nhận/.test(last(x).innerHTML) && navBtns(last(x)).length === 1);
  navBtns(last(x))[0].click(); await new Promise(s => setTimeout(s, 20));
  let m = x.state.messages.find(v => v.type === 'his-chatbot-highlight');
  t('Bấm nút gửi his-chatbot-highlight đúng menu Khám bệnh',
    !!m && m.path.join('>') === 'Ngoại trú>Khám bệnh', x.state.messages);

  // Tiếp nhận 3 cấp + Duyệt bảo hiểm: bấm nút thật trong stub
  x = load({ tabs: [HIS_TAB] }); await x.api.askChatbot('cách tiếp nhận khám bệnh');
  navBtns(last(x))[0].click(); await new Promise(s => setTimeout(s, 20));
  m = x.state.messages.find(v => v.type === 'his-chatbot-highlight');
  t('Highlight Tiếp nhận gửi đủ 3 cấp trùng tên', !!m && m.path.length === 3 && m.path[1] === m.path[2], m);
  x = load({ tabs: [HIS_TAB] }); await x.api.askChatbot('cập nhật XML');
  navBtns(last(x))[0].click(); await new Promise(s => setTimeout(s, 20));
  m = x.state.messages.find(v => v.type === 'his-chatbot-highlight');
  t('Highlight Duyệt bảo hiểm gửi đúng menu', !!m && m.path.join('>') === 'Viện phí và bảo hiểm>Duyệt bảo hiểm', m);

  // Đúng route vẫn giữ nút
  x = load({ tabs: [{ ...HIS_TAB, url: 'https://gia-lap.vnpthis.vn/new/his/vien-phi/duyet-bao-hiem' }],
    screenRoute: '/new/his/vien-phi/duyet-bao-hiem' });
  await x.api.askChatbot('cập nhật XML');
  t('Đang ở đúng route: nói đúng màn hình và vẫn có nút',
    /đúng màn hình/.test(last(x).innerHTML) && navBtns(last(x)).length === 1);

  // findHisTab không gửi sang tab active không phải HIS
  x = load({ tabs: [{ id: 1, active: true, url: 'https://example.invalid/' }, { ...HIS_TAB, active: false }] });
  t('findHisTab chọn tab HIS, bỏ tab active khác', (await x.api.findHisTab()).id === 7);

  // ---- Audience / Admin / học liệu ----
  t('Người thường: FAQ Admin bị chặn', a.chatbotAnswerDetailed('Hướng dẫn quản lý kinh doanh & dịch vụ?').status === 'blocked');
  t('Người thường: cấu hình/quản lý khoa bị chặn',
    a.chatbotAnswerDetailed('cấu hình tham số hệ thống').status === 'blocked'
    && a.chatbotAnswerDetailed('quản lý khoa').status === 'blocked');
  const aa = load({ admin: true }).api;
  t('Admin: FAQ Admin trả lời được', aa.chatbotAnswerDetailed('Hướng dẫn quản lý kinh doanh & dịch vụ?').faq === 'FAQ-022');
  x = load({ admin: true, store: { hisLearned: [{ question: 'cập nhật XML', answer: 'HỌC LIỆU GIẢ nội bộ.' }] } });
  await x.api.askChatbot('cập nhật XML');
  t('Học liệu Admin thừa hưởng nav đã xác minh', /HỌC LIỆU GIẢ/.test(last(x).innerHTML) && navBtns(last(x)).length === 1);
  x = load({ store: { hisLearned: [{ question: 'cập nhật XML', answer: 'HỌC LIỆU GIẢ KHÔNG ĐƯỢC LỘ' }],
    hisLearnedFiles: [{ name: 'gia.md', content: 'cập nhật XML học liệu giả không được lộ' }] } });
  await x.api.askChatbot('cập nhật XML');
  t('Người thường không thấy học liệu', !x.log().children.map(c => c.innerHTML).join(' ').includes('KHÔNG ĐƯỢC LỘ'));
  const before = JSON.stringify(x.state.store);
  await x.els['btn-feedback-export'].listeners.click[0]();
  t('Người thường bấm xuất góp ý/học liệu: bị chặn, dữ liệu giữ nguyên',
    /chỉ dùng ở chế độ Admin/.test(last(x).innerHTML) && JSON.stringify(x.state.store) === before);

  // ---- API key theo provider/endpoint ----
  t('Key Gemini không khớp phạm vi OpenAI',
    !a.aiKeyMatchesScope({ provider: 'openai', key: 'k', keyScope: a.aiKeyScope('gemini', '') }));
  t('Key custom không sang endpoint khác',
    !a.aiKeyMatchesScope({ provider: 'custom', endpoint: 'https://b.invalid/v1', key: 'k',
      keyScope: a.aiKeyScope('custom', 'https://a.invalid/v1') }));
  t('Key đúng phạm vi thì khớp',
    a.aiKeyMatchesScope({ provider: 'gemini', key: 'k', keyScope: a.aiKeyScope('gemini', '') }));

  // ---- Feedback ----
  x = load({ store: { hisLearned: [{ question: 'giữ nguyên', answer: 'x' }] } });
  await x.api.recordFeedback({ type: 'wrong-answer', question: 'câu giả', kind: 'guide' });
  await x.api.recordFeedback({ type: 'wrong-answer', question: 'câu giả 2', kind: 'error' });
  t('recordFeedback ghi mảng hisFeedback + version, không chạm học liệu',
    x.state.store.hisFeedback.length === 2 && x.state.store.hisFeedback[0].version === '1.8.7'
    && x.state.store.hisLearned[0].question === 'giữ nguyên', x.state.store);

  // ---- Hàng chờ câu chưa trả lời ----
  x = load();
  await x.api.askChatbot('MSG999999');                                  // miss thật
  await x.api.askChatbot('cấu hình tham số hệ thống');                 // blocked
  await x.api.askChatbot('Hướng dẫn danh sách bệnh nhân?');            // ambiguous
  await x.api.askChatbot('cập nhật XML');                              // answered
  await x.api.askChatbot('MSG888888', { preset: true });              // câu mẫu
  let q = x.state.store.hisUnansweredQueueV1 || [];
  t('Qua askChatbot: chỉ miss thật vào hàng chờ (blocked/ambiguous/answered/câu mẫu không)',
    q.length === 1 && q[0].msgCode === 'MSG999999', q);
  t('Không gọi mạng trong toàn bộ luồng trên', x.state.fetchCalls === 0);

  // Đơn vị hàng chờ với storage/fetch giả tiêm vào
  const mk = (admin) => {
    const mem = {}; let calls = 0;
    const client = load().ctx.HisUnanswered.create({
      storage: { get: async k => mem[k], set: async (k, v) => { mem[k] = v; }, remove: async k => { delete mem[k]; } },
      fetch: async (url, opt) => { calls++; const body = JSON.parse(opt.body);
        return { status: 200, json: async () => ({ accepted: body.items.map(i => i.id), existing: [], rejected: [] }) }; },
      isAdmin: () => admin, appVersion: '1.8.7', requestPermission: async () => true,
    });
    return { client, mem, calls: () => calls };
  };
  let u = mk(false);
  for (const s of ['answered', 'blocked', 'ambiguous'])
    await u.client.recordIfMiss({ result: { status: s, kind: 'guide' }, question: 'câu hỏi giả đủ dài về thao tác' });
  t('recordIfMiss bỏ answered/blocked/ambiguous', (await u.client.list()).length === 0);
  await u.client.recordIfMiss({ result: { status: 'miss', kind: 'guide' }, question: 'thao tác giả chưa có trong kho tiếp nhận' });
  await u.client.recordIfMiss({ result: { status: 'miss', kind: 'guide' }, question: 'Thao tac gia chua co trong kho tiep nhan' });
  q = await u.client.list();
  t('Khử trùng không dấu: 1 mục, count 2', q.length === 1 && q[0].count === 2, q);
  t('Phiên Admin/restricted/system/bí mật không ghi',
    !(await u.client.recordIfMiss({ result: { status: 'miss' }, question: 'thao tác giả khác hẳn trong kho', admin: true })).recorded
    && !(await u.client.recordIfMiss({ result: { status: 'miss' }, question: 'thao tác giả khác hẳn trong kho', restricted: true })).recorded
    && !(await u.client.recordIfMiss({ result: { status: 'miss' }, question: 'thao tác giả khác hẳn trong kho', system: true })).recorded
    && !(await u.client.recordIfMiss({ result: { status: 'miss' }, question: 'mật khẩu của tôi là gia-lap-123' })).recorded);
  await u.client.recordIfMiss({ result: { status: 'miss', kind: 'error' },
    question: 'lỗi lưu hồ sơ mã bệnh nhân: BN12345678 ở tiếp nhận' });
  q = await u.client.list();
  const suspect = q.find(i => i.status === 'suspect');
  t('Câu nghi nhạy cảm: đã che mã, đánh dấu suspect', !!suspect && !suspect.question.includes('BN12345678'), suspect);
  t('Payload đồng bộ loại câu suspect', u.client.buildPayload(q).items.every(i => i.id !== suspect.id)
    && u.client.buildPayload(q).items.length === 1);
  t('Chưa cấu hình: gửi bị từ chối, 0 lần gọi fetch',
    (await mk(true).client.sendBatch({ confirmed: true })).reason === 'not-configured');
  let u2 = mk(true);
  await u2.client.recordIfMiss({ result: { status: 'miss', kind: 'guide' }, question: 'thao tác giả chưa có trong kho tiếp nhận' });
  t('Chưa cấu hình có câu chờ vẫn 0 fetch',
    (await u2.client.sendBatch({ confirmed: true })).reason === 'not-configured' && u2.calls() === 0);
  t('Người thường không lưu cấu hình/gửi được',
    (await u.client.saveConfig({ url: 'https://relay.invalid/unanswered', syncCode: 'ma-gia' })).reason === 'admin-locked'
    && (await u.client.sendBatch({ confirmed: true })).reason === 'admin-locked' && u.calls() === 0);
  t('Admin lưu cấu hình HTTPS giả', (await u2.client.saveConfig(
    { url: 'https://relay.invalid/unanswered', syncCode: 'ma-gia-test' })).ok === true);
  t('Chưa xác nhận xem trước thì không gửi', (await u2.client.sendBatch({ confirmed: false })).reason === 'not-confirmed' && u2.calls() === 0);
  const payload = await u2.client.previewBatch();
  const sent = await u2.client.sendBatch({ confirmed: true, payload });
  t('Admin xác nhận đúng payload: fetch giả 1 lần, câu rời hàng chờ',
    sent.ok && u2.calls() === 1 && (await u2.client.list()).length === 0, sent);

  // Trạng thái nhất quán
  const statuses = ['cập nhật XML', 'cấu hình tham số hệ thống', 'Hướng dẫn danh sách bệnh nhân?', 'MSG999999']
    .map(s => a.chatbotAnswerDetailed(s).status);
  t('status answered|blocked|ambiguous|miss', statuses.join(',') === 'answered,blocked,ambiguous,miss', statuses);

  // ---- Manifest / file / giao diện ----
  const man = JSON.parse(fs.readFileSync(path.join(EXT, 'manifest.json'), 'utf8'));
  t('Manifest 1.8.7 / 1.8.7-test', man.version === '1.8.7' && man.version_name === '1.8.7-test');
  const refs = new Set([man.background.service_worker, man.side_panel.default_path,
    ...Object.values(man.icons), ...Object.values(man.action.default_icon),
    ...man.content_scripts.flatMap(c => c.js),
    ...man.web_accessible_resources.flatMap(c => c.resources)]);
  t('Manifest không tham chiếu file thiếu', [...refs].every(f => fs.existsSync(path.join(EXT, f))),
    [...refs].filter(f => !fs.existsSync(path.join(EXT, f))));
  t('5 PNG thật (chữ ký PNG)', ['icon16.png', 'icon32.png', 'icon48.png', 'icon128.png', 'logo.png']
    .every(f => fs.readFileSync(path.join(EXT, f)).subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))));
  const pngSize = f => { const b=fs.readFileSync(path.join(EXT,f)); return [b.readUInt32BE(16),b.readUInt32BE(20)]; };
  t('Logo mới đúng kích thước 512/128/48/32/16 và manifest trỏ đủ icon',
    pngSize('logo.png').join('x')==='512x512' && [16,32,48,128].every(n=>pngSize(`icon${n}.png`).join('x')===`${n}x${n}`)
    && [16,32,48,128].every(n=>man.icons[n]===`icon${n}.png` && man.action.default_icon[n]===`icon${n}.png`));
  const html = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(v => v[1]);
  t('sidepanel: mọi script tồn tại, menu-suggestions.js sau chatbot.js và trước unanswered.js',
    scripts.every(f => fs.existsSync(path.join(EXT, f)))
    && scripts.indexOf('menu-suggestions.js') === scripts.indexOf('chatbot.js') + 1
    && scripts.indexOf('unanswered.js') === scripts.indexOf('menu-suggestions.js') + 1, scripts);
  t('sidepanel có đủ mục/dialog hàng chờ + công tắc form',
    ['unanswered-section', 'unanswered-send-preview', 'unanswered-confirm', 'unanswered-send', 'form-highlight']
      .every(id => html.includes(`id="${id}"`)));

  // ---- highlight.js tĩnh ----
  const hl = fs.readFileSync(path.join(EXT, 'highlight.js'), 'utf8');
  t('highlight.js không đọc body innerText/textContent', !/body\.(innerText|textContent)/.test(hl));
  t('highlight.js không duyệt dòng bảng để đọc chữ dòng',
    !/querySelectorAll\(\s*['"`][^'"`]*\btr\b/.test(hl) && !/\brow\.(innerText|textContent)/.test(hl));
  t('Form highlight mặc định tắt, chỉ bật khi hisFormHighlightEnabled === true',
    /let optIn = false/.test(hl) && /hisFormHighlightEnabled === true/.test(hl));
  t('Analyze mặc định route sạch: cấu trúc/trạng thái chỉ khi được xin rõ',
    /message\.structure === true/.test(hl) && /message\.status === true/.test(hl) && /title: ''/.test(hl));


  // ---- Nhịp phản hồi: "Đang suy nghĩ" + tối thiểu 1,5 giây ----
  const typing = (v) => v.log().children.filter(e => String(e.className).includes('chat-typing'));
  t('Mốc phản hồi tối thiểu 1500 ms', a.CHAT_RESPONSE_MIN_MS === 1500);
  x = load({ tabs: [HIS_TAB] });
  let t0 = Date.now();
  let pending = x.api.askChatbot('cập nhật XML');
  t('Chỉ báo Đang suy nghĩ hiện ngay khi gửi, đúng một cái',
    typing(x).length === 1 && /Đang suy nghĩ/.test(typing(x)[0].innerHTML) && Date.now() - t0 < 300);
  t('Câu trả lời chưa hiện trước mốc', !x.log().children.some(e => /Duyệt bảo hiểm/.test(e.innerHTML) && !/Bạn/.test(e.innerHTML)));
  await pending;
  let elapsed = Date.now() - t0;
  console.log('  đo câu cục bộ:', elapsed, 'ms');
  t('Câu cục bộ hiện sau khoảng 1,5 giây, chỉ báo đã gỡ',
    elapsed >= 1500 && elapsed < 2200 && typing(x).length === 0 && navBtns(last(x)).length === 1, elapsed);

  // Xử lý thật lâu hơn mốc (đọc lỗi màn hình giả 1,9 giây): không cộng delay
  x = load({ tabs: [HIS_TAB] });
  const origSend = x.ctx.chrome.tabs.sendMessage;
  x.ctx.chrome.tabs.sendMessage = async (id, m) => {
    if (m.type === 'his-chatbot-read-error-context') await new Promise(r => setTimeout(r, 1900));
    return origSend(id, m);
  };
  t0 = Date.now(); await x.api.askChatbot('bị lỗi MSG493');
  elapsed = Date.now() - t0;
  console.log('  đo câu xử lý 1,9 giây:', elapsed, 'ms');
  t('Việc lâu hơn 1,5 giây không bị cộng thêm thời gian chờ',
    elapsed >= 1900 && elapsed < 2700 && typing(x).length === 0, elapsed);

  // Gửi liên tiếp: một chỉ báo, đủ hai câu trả lời, đúng thứ tự
  x = load({ tabs: [HIS_TAB] });
  t0 = Date.now();
  const p1 = x.api.askChatbot('cập nhật XML');
  const p2 = x.api.askChatbot('cách tiếp nhận khám bệnh');
  t('Gửi liên tiếp vẫn chỉ một chỉ báo', typing(x).length === 1);
  await Promise.all([p1, p2]);
  const answers = x.log().children.filter(e => !String(e.className).includes('user'));
  t('Gửi liên tiếp: đủ hai câu trả lời đúng thứ tự, không còn chỉ báo',
    typing(x).length === 0 && answers.length === 2
    && /XML|Duyệt bảo hiểm/.test(answers[0].innerHTML) && /[Tt]iếp nhận/.test(answers[1].innerHTML),
    answers.map(e => e.innerHTML.slice(0, 80)));
  t('sidepanel có CSS typing và reduced motion tắt animation',
    html.includes('.chat-typing') && /prefers-reduced-motion: reduce\)\{\*\{transition:none!important;animation:none!important\}/.test(html));


  // ---- Tự kết nối trang HIS / route dự phòng / câu ngắn ----
  const mkUi = (v) => ({ status: v.ctx.document.createElement('span'),
    progress: v.ctx.document.createElement('span'), button: v.ctx.document.createElement('button'), navId: 99 });
  x = load({ contentScript: false }); x.state.tabs = [HIS_TAB];
  let ui = mkUi(x);
  await x.api.startMenuHighlight(['Ngoại trú','Tiếp nhận khám bệnh','Tiếp nhận khám bệnh'], ui, false, '/new/his/ngoaitru/tnkb/tiepnhan');
  t('Ping fail -> tiêm highlight.js đúng tab HIS -> gửi lại Highlight thành công',
    x.state.injections.length === 1 && x.state.injections[0].target.tabId === 7
    && x.state.injections[0].files.join(',') === 'highlight.js'
    && x.state.messages.filter(v => v.type === 'his-chatbot-ping').length === 2
    && x.state.messages.some(v => v.type === 'his-chatbot-highlight')
    && /Đang chỉ đường/.test(ui.status.textContent), [x.state.injections, x.state.messages.map(v=>v.type), ui.status.textContent]);
  x = load({ contentScript: false, injectionFails: true }); x.state.tabs = [HIS_TAB]; ui = mkUi(x);
  await x.api.startMenuHighlight(['Ngoại trú'], ui, false, '');
  t('Tiêm fail -> báo rõ chưa kết nối, class error chữ lớn, không tự reload',
    /Chưa kết nối được trang HIS/.test(ui.status.textContent) && ui.status.className === 'nav-status error'
    && html.includes('.nav-status.error{font-size:14px;font-weight:600')
    && !/tabs\.reload|location\.reload/.test(fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8')), ui.status);
  x = load();
  const st1 = await x.api.refreshHisStatus(); const tx1 = x.els['his-status'].textContent;
  x.state.tabs = [HIS_TAB]; x.state.contentScript = false; x.state.injectionFails = true;
  const st2 = await x.api.refreshHisStatus(); const tx2 = x.els['his-status'].textContent;
  x.state.contentScript = true;
  const st3 = await x.api.refreshHisStatus(); const tx3 = x.els['his-status'].textContent;
  t('Trạng thái đầu panel ba mức nói thật',
    st1==='no-tab' && st2==='not-connected' && tx2==='Có tab HIS nhưng chưa kết nối'
    && st3==='connected' && tx3==='Đã kết nối HIS • Trang chủ' && /Chưa thấy tab HIS/.test(tx1), [st1,tx1,st2,tx2,st3,tx3]);
  x = load({ contentScript: false, injectionFails: true });
  x.state.tabs = [{ id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/?ma=123456#x' }];
  let scr = await x.api.detectHisScreen();
  t('Content script vắng: route dự phòng từ tab.url nhận Trang chủ, bỏ query/hash',
    scr.route === '/new/his/trang-chu/' && scr.entry.title === 'Trang chủ' && scr.routeOnly === true, scr);
  t('Route dự phòng che định danh số/mã dài',
    x.api.cleanHisRouteFromUrl('https://gia-lap.vnpthis.vn/new/his/x/123456/ABC123456789?y=1') === '/new/his/x/:id/:id');
  t('Manifest thêm scripting, host HIS giữ nguyên, không mở rộng trang',
    man.permissions.includes('scripting') && man.content_scripts[0].matches.join(',') === 'https://*.vnpthis.vn/*'
    && man.host_permissions.includes('https://*.vnpthis.vn/*'), man.permissions);
  t('highlight.js có ping + dấu chống chạy trùng + ▼/Material icon',
    hl.includes("his-chatbot-ping") && (hl.match(/Installed === '1\.8\.6-test-connect'\) return/g)||[]).length >= 7
    && hl.includes('▼▾') && hl.includes('arrow_drop_down') && hl.includes('expand_more'));
  for (const [route,title] of [
    ['/new/his/trang-chu/','Trang chủ'],
    ['/new/his/ngoaitru/tnkb/tiepnhan/','Tiếp nhận khám bệnh'],
    ['/new/his/ngoaitru/kb/ds-khambenh/123456','Khám bệnh'],
  ]) {
    x = load({ tabs:[{id:7,active:true,url:'https://gia-lap.vnpthis.vn'+route}] });
    await x.api.refreshHisStatus();
    t('Đầu panel nhận diện '+title, x.els['his-status'].textContent === 'Đã kết nối HIS • '+title, x.els['his-status'].textContent);
  }
  x = load({ tabs:[{id:7,active:true,url:'https://gia-lap.vnpthis.vn/new/his/la/123456?x=1'}] });
  await x.api.refreshHisStatus();
  t('Route lạ không đoán + chẩn đoán route an toàn', /Chưa nhận diện/.test(x.els['his-status'].textContent)
    && x.els['screen-url'].innerHTML.includes('/new/his/la/:id') && !x.els['screen-url'].innerHTML.includes('123456'));
  x.state.tabs=[{id:7,active:true,url:'https://gia-lap.vnpthis.vn/#/new/his/ngoaitru/kb/ds-khambenh?ma=123'}];
  await x.api.refreshHisStatus();
  t('Đổi route SPA/hash đọc lại Khám bệnh', /Khám bệnh/.test(x.els['his-status'].textContent));
  x = load({ tabs:[{id:7,active:true,url:'https://gia-lap.vnpthis.vn/new/his/danhmuc/cau-hinh/nghiep-vu'}] });
  await x.api.refreshHisStatus();
  t('Người thường chỉ thấy màn hình hệ thống', x.els['his-status'].textContent.endsWith('màn hình hệ thống'));
  x = load({ admin:true, tabs:[{id:7,active:true,url:'https://gia-lap.vnpthis.vn/new/his/danhmuc/cau-hinh/nghiep-vu'}] });
  await x.api.refreshHisStatus();
  t('Admin thấy tên màn hình hệ thống', /Cấu hình nghiệp vụ/.test(x.els['his-status'].textContent));
  x = load({ tabs:[{id:1,active:true,url:'https://example.invalid/'}] });
  t('Tab không HIS không kết nối', await x.api.refreshHisStatus()==='no-tab');
  t('Nghe đổi tab/route, analyze không đọc thân trang',
    /onActivated/.test(fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8'))
    && /onUpdated/.test(fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8'))
    && !/document\.body\.(innerText|textContent)/.test(hl));
  const intentsSrc = fs.readFileSync(path.join(EXT,'chatbot-intents.js'),'utf8');
  const bot22 = intentsSrc.slice(intentsSrc.indexOf('const BOT22_INTENTS'), intentsSrc.indexOf('const STEP_INTENTS'));
  t('Bot22 không khẳng định cứng vị trí (chỉ còn câu điều kiện Nếu...)',
    !/Anh\/chị đang ở màn hình/.test(bot22) && /Nếu anh\/chị đang ở Thu viện phí/.test(bot22));
  r = a.chatbotAnswerDetailed('nhận');
  t('“nhận” hỏi lại kèm lựa chọn, không thẻ kho chung',
    r.status === 'ambiguous' && r.clarify[0] === 'Tiếp nhận khám bệnh' && !/đăng ký khám\\n/.test(r.text), r);
  t('Chọn Tiếp nhận khám bệnh có menu Highlight 3 cấp',
    a.chatbotAnswerDetailed('Hướng dẫn Tiếp nhận khám bệnh').menuPath.length === 3);
  t('“tiếp nhận” giữ phân nhánh + nav, không chữ cứng',
    a.chatbotAnswerDetailed('tiếp nhận').intent.id === 'bot22-tiep-nhan-phan-nhanh'
    && a.chatbotAnswerDetailed('tiếp nhận').menuPath.length === 3
    && !/đang ở màn hình/.test(a.chatbotAnswerDetailed('tiếp nhận').text));
  t('“cách tiếp nhận khám bệnh” giữ hướng dẫn từng bước + nav',
    /Bước 1/.test(a.chatbotAnswerDetailed('cách tiếp nhận khám bệnh').text)
    && a.chatbotAnswerDetailed('cách tiếp nhận khám bệnh').menuPath.length === 3);
  t('Câu ngắn rõ nghĩa không bị phá: lỗi / MSG / dashboard',
    a.chatbotAnswerDetailed('lỗi').kind === 'error'
    && /MSG493/.test(a.chatbotAnswerDetailed('MSG493').text)
    && a.chatbotAnswerDetailed('dashboard').status === 'answered');

  // ---- Chào hỏi + lặp bong bóng người dùng ----
  t('Chào/cảm ơn/tạm biệt đơn giản: thân thiện, answered, không kind/nút lỗi',
    ['xin chào','chào','chao','xin chao','hello','hi','cảm ơn','cam on','ok','tạm biệt','tam biet','Chào!']
      .every(q => { const g=a.chatbotAnswerDetailed(q);
        return g.status==='answered' && g.smalltalk && !g.kind && !/chưa rõ|còn ngắn/.test(g.text); }));
  t('Chào kèm câu hỏi thật thì trả lời câu hỏi + nav',
    a.chatbotAnswerDetailed('xin chào, cách tiếp nhận khám bệnh').menuPath.length===3
    && a.chatbotAnswerDetailed('chào, cập nhật XML').menuPath.at(-1)==='Duyệt bảo hiểm');
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  const input = x.els['chat-input'], keydown = input.listeners.keydown[0];
  const userBubbles = () => x.log().children.filter(c => String(c.className).includes('user'));
  input.value = 'chào';
  await keydown({ key:'Enter', isComposing:true, preventDefault(){} });
  t('Enter đang gõ bộ gõ tiếng Việt: không gửi, chữ giữ nguyên',
    userBubbles().length===0 && input.value==='chào');
  let prevented = false;
  const first = keydown({ key:'Enter', preventDefault(){ prevented=true; } });
  input.value = 'chào'; // bộ gõ/click kích hoạt lại cùng câu ngay sau đó
  x.els['chat-send'].listeners.click[0]();
  await first;
  t('Một lần gửi = 1 bong bóng người dùng + 1 trả lời chào, không nút lỗi, không hàng chờ',
    prevented && userBubbles().length===1
    && x.log().children.filter(c=>!String(c.className).includes('user')).length===1
    && /Xin chào anh\/chị/.test(last(x).innerHTML)
    && !last(x).all().some(e=>String(e.className).includes('kind-switch'))
    && !(x.state.store.hisUnansweredQueueV1||[]).length,
    x.log().children.map(c=>c.innerHTML));
  x = load({ tabs: [HIS_TAB] });
  const inp2 = x.els['chat-input'], kd2 = inp2.listeners.keydown[0];
  inp2.value='tiếp nhận'; const s1=kd2({key:'Enter',preventDefault(){}});
  inp2.value='cập nhật XML'; const s2=kd2({key:'Enter',preventDefault(){}});
  await Promise.all([s1,s2]);
  t('Gửi nhanh hai câu khác nhau: đủ 2 bong bóng người dùng + 2 trả lời',
    x.log().children.filter(c=>String(c.className).includes('user')).length===2
    && x.log().children.filter(c=>!String(c.className).includes('user')).length===2,
    x.log().children.map(c=>c.innerHTML.slice(0,60)));

  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  await x.api.askChatbot('nhập tiếp nhận bệnh nhân ngoại trú mới');
  t('Nhập tiếp nhận ngoại trú mới: đúng 1 thẻ trả lời + Highlight, không "chưa rõ" thừa',
    x.log().children.filter(c=>String(c.className).includes('user')).length===1
    && x.log().children.filter(c=>!String(c.className).includes('user')).length===1
    && navBtns(last(x)).length===1 && !/Câu hỏi chưa rõ|hướng dẫn tiếp phần nào/.test(last(x).innerHTML),
    x.log().children.map(c=>c.innerHTML.slice(0,80)));
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  await x.api.askChatbot('làm sao nhập tiếp nhận bệnh nhân ngoại trú mới');
  t('"làm sao..." có ý định không bị fallback chưa rõ nuốt',
    x.log().children.filter(c=>!String(c.className).includes('user')).length===1
    && !/hướng dẫn tiếp phần nào/.test(last(x).innerHTML), last(x).innerHTML.slice(0,120));


  // ---- Thanh điều hướng xong tự tắt ----
  {
    const vm = require('vm');
    const badgeSrc = hl.slice(hl.indexOf('  function clearBadgeTimer()'), hl.indexOf('  function clearHighlight()'));
    let current = null; const timers = [];
    const mkBadge = () => ({ id:'', innerHTML:'', closeHandler:null,
      querySelector(){ const b=this; return { addEventListener(_t,fn){ b.closeHandler=fn; } }; },
      remove(){ if (current===this) current=null; } });
    const ctx = { BADGE_ID:'badge', ensureStyle(){}, stop(){ current=null; },
      document:{ getElementById(){ return current; }, createElement(){ return mkBadge(); },
        body:{ appendChild(b){ current=b; } } },
      setTimeout(fn,ms){ const h={fn,ms,cleared:false}; timers.push(h); return h; },
      clearTimeout(h){ if(h) h.cleared=true; } };
    vm.createContext(ctx);
    vm.runInContext('let badgeTimer=null;\n'+badgeSrc+'\nthis.showBadge=showBadge;', ctx);
    ctx.showBadge('<b>Đã tới chức năng cần mở.</b><button type="button">Đóng</button>', 2000);
    const doneTimer = timers.at(-1), doneBadge = current;
    t('Thanh xong có nút Đóng và hẹn tự tắt đúng 2000ms',
      !!doneBadge && /Đóng/.test(doneBadge.innerHTML) && typeof doneBadge.closeHandler==='function'
      && doneTimer.ms===2000 && !doneTimer.cleared);
    doneTimer.fn();
    t('Hết hẹn giờ thanh xong tự biến mất', current===null);
    ctx.showBadge('xong<button>Đóng</button>', 2000);
    const stale = timers.at(-1);
    ctx.showBadge('lỗi giữa chừng<button>Đóng</button>');
    t('Thanh lỗi không hẹn giờ và hủy hẹn giờ cũ, không bị tắt nhầm',
      stale.cleared && timers.length===2 && /lỗi giữa chừng/.test(current.innerHTML));
    t('Cả Highlight tay và Tự mở đều dùng thanh xong 2000ms + Đóng; lỗi Tự mở giữ thông báo',
      hl.split("Đã tới chức năng cần mở.</b><button").length-1===2 && (hl.match(/, 2000\)/g)||[]).length>=2
      && /Tôi dừng tại đây, không bấm đoán\.<button/.test(hl));
  }


  // ---- Popup lỗi tự đọc mặc định ----
  {
    const vm = require('vm');
    const watcherSrc = hl.slice(hl.indexOf('// ---- Popup watcher'), hl.indexOf('// ---- Floating chat bubble'));
    const runWatcher = (store, texts) => {
      const messages = [], timers = [], observers = []; let storageCb = null;
      const elements = texts.map(text => ({ innerText: text, textContent: text,
        closest: () => null, querySelectorAll: () => [],
        getBoundingClientRect: () => ({ width: 300, height: 60 }) }));
      const ctx = { console, document: { body: {}, querySelectorAll: () => elements },
        MutationObserver: class { constructor(fn){ this.fn=fn; observers.push(this); } observe(){} disconnect(){} },
        setTimeout: (fn) => { timers.push(fn); return timers.length; }, clearTimeout: () => {},
        chrome: { storage: { local: { get: (_k, cb) => { storageCb = () => cb(store); } },
            onChanged: { addListener(){} } },
          runtime: { sendMessage: m => messages.push(m), onMessage: { addListener(){} } } } };
      ctx.window = ctx; ctx.getComputedStyle = () => ({ display:'block', visibility:'visible', opacity:'1' });
      vm.createContext(ctx); vm.runInContext(watcherSrc, ctx); storageCb();
      const flush = () => { while (timers.length) timers.shift()(); };
      flush();
      return { messages, observers, flush, elements };
    };
    let w = runWatcher({}, ['MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!', 'Lưu thành công', 'Bạn có chắc muốn xóa không?']);
    t('Chưa có setting: watcher bật, tự đọc lỗi một lần, không spam success/xác nhận',
      w.observers.length === 1 && w.messages.length === 1 && w.messages[0].kind === 'error', w.messages);
    w.observers[0].fn(); w.flush();
    t('Popup trùng do mutation không lặp', w.messages.length === 1);
    w = runWatcher({ hisChatbotWatchPopups: false }, ['Lỗi không thể lưu dữ liệu']);
    t('Setting false đã lưu: watcher tắt', w.observers.length === 0 && w.messages.length === 0);
    w = runWatcher({}, ['Lỗi mã bệnh nhân: BN12345678, CCCD: 000000000000, mã ABC123456789']);
    t('Popup che mã/số dài trước khi sang panel',
      w.messages.length === 1 && !/BN12345678|000000000000|ABC123456789/.test(w.messages[0].text), w.messages);
    t('Watcher allowlist có validation, không thân trang/bảng',
      watcherSrc.includes('mat-error') && watcherSrc.includes('table, [role="grid"]')
      && !/document\.body\.(innerText|textContent)/.test(watcherSrc));
    x = load();
    t('Panel chưa có setting: checkbox popup bật', x.els['watch-popups'].checked === true && html.includes('id="watch-popups" checked'));
    x = load({ store: { hisChatbotWatchPopups: false } });
    t('Panel tôn trọng tắt đã lưu', x.els['watch-popups'].checked === false);
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    x.api.handleHisPopup({ kind:'error', text:'MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!' });
    const popupBubbles = x.log().children.length;
    x.api.handleHisPopup({ kind:'error', text:'MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!' });
    x.api.handleHisPopup({ kind:'success', text:'Lưu thành công' });
    t('Popup lỗi tự hiện hướng dẫn tại máy, trùng/success không thêm, 0 AI/mạng, không storage',
      popupBubbles >= 2 && x.log().children.length === popupBubbles && x.state.fetchCalls === 0
      && !(x.state.store.hisUnansweredQueueV1 || []).length
      && /tự đọc popup Lỗi/.test(x.log().children.map(c=>c.innerHTML).join(' ')), x.log().children.map(c=>c.innerHTML));
    x.api.handleHisPopup({ kind:'warning', text:'Cảnh báo zzzqqq wwwxxx không thể lưu' });
    t('Popup không khớp: nói đã đọc nhưng chưa có hướng dẫn, không bịa',
      /đã đọc được lỗi nhưng chưa có hướng dẫn khớp/.test(last(x).innerHTML), last(x).innerHTML);
    x = load({ tabs:[HIS_TAB], errorContext:{ popups:['MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!'], validation:[], invalidLabels:[], route:'/new/his/ngoaitru/kb/ds-khambenh' } });
    await x.api.askChatbot('lỗi');
    t('Câu lỗi thủ công vẫn đọc popup đang hiện',
      x.state.messages.some(m => m.type === 'his-chatbot-read-error-context') && /MSG493/.test(last(x).innerHTML), last(x).innerHTML);
    t('Panel mở bảo đảm content script rồi quét popup đang hiện một lần/tab',
      /hisPopupScannedTabs/.test(fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8'))
      && /his-chatbot-scan-popups/.test(fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8')));
  }


  // ---- Câu kho chưa có luôn vào hàng chờ ----
  {
    const aiStore = () => ({ hisChatbotAiSettings:{ provider:'his-mac', key:'khoa-gia-test', endpoint:'http://127.0.0.1:8787/v1/chat', mode:'fallback' } });
    x = load({ tabs:[HIS_TAB], store:aiStore() });
    let aiCalls = 0;
    x.ctx.fetch = async () => { aiCalls++; return { ok:true, json:async()=>({ ok:true, answer:'Đáp án AI giả lập.' }) }; };
    await x.api.askChatbot('cách làm zzzqqq wwwxxx');
    t('Miss + AI thành công vẫn ghi 1 mục hàng chờ',
      aiCalls === 1 && (x.state.store.hisUnansweredQueueV1||[]).length === 1, x.state.store.hisUnansweredQueueV1);
    await x.api.askChatbot('cach lam zzzqqq wwwxxx');
    q = x.state.store.hisUnansweredQueueV1 || [];
    t('Hỏi lại miss không trùng mục, chỉ tăng count', q.length === 1 && q[0].count === 2, q);
    x = load({ tabs:[HIS_TAB], store:aiStore() });
    x.ctx.fetch = async () => { throw new Error('AI giả lập lỗi'); };
    await x.api.askChatbot('cách làm zzzqqq wwwxxx');
    t('Miss + AI lỗi ghi 1 mục', (x.state.store.hisUnansweredQueueV1||[]).length === 1);
    x = load({ tabs:[HIS_TAB] });
    await x.api.askChatbot('cách làm zzzqqq wwwxxx');
    t('Miss không AI ghi 1 mục', (x.state.store.hisUnansweredQueueV1||[]).length === 1);
    await x.api.askChatbot('cập nhật XML');
    t('Answered không ghi thêm hàng chờ', (x.state.store.hisUnansweredQueueV1||[]).length === 1);
  }


  // ---- 1.8.4: route khác tiền tố, tab Tiếp nhận, câu thử vô nghĩa ----
  for (const [route,label] of [
    ['/his/ngoaitru/tnkb/tiepnhan','thiếu /new'],
    ['/ngoaitru/tnkb/tiepnhan','thiếu /new/his'],
    ['/his40/new/his/ngoaitru/tnkb/tiepnhan','thêm tiền tố'],
    ['/new/his/ngoaitru/tnkb/ds-tiepnhan','tab danh sách tiếp nhận'],
    ['/new/his/ngoaitru/tnkb/ds-benh-nhan-hen-kham','tab hẹn khám'],
    ['/#/ngoaitru/tnkb/tiepnhan?ma=123','hash không tiền tố'],
  ]) {
    x = load({ tabs:[{id:7,active:true,url:'https://gia-lap.vnpthis.vn'+route}] });
    await x.api.refreshHisStatus();
    t('Nhận diện Tiếp nhận khi route '+label,
      x.els['his-status'].textContent === 'Đã kết nối HIS • Tiếp nhận khám bệnh'
      && x.els['screen-url'].innerHTML.includes('khớp route'), x.els['screen-url'].innerHTML);
  }
  x = load({ tabs:[HIS_TAB], screenRoute:'/la/khong-co-trong-ban-do',
    navLabels:{ topMenu:'Ngoại trú', tab:'Tiếp nhận bệnh nhân' } });
  await x.api.refreshHisStatus();
  t('Route lạ + Ngoại trú/Tiếp nhận bệnh nhân khớp tab, chẩn đoán rõ',
    x.els['his-status'].textContent === 'Đã kết nối HIS • Tiếp nhận khám bệnh'
    && x.els['screen-url'].innerHTML.includes('khớp tab')
    && x.els['screen-url'].innerHTML.includes('Tiếp nhận bệnh nhân'), x.els['screen-url'].innerHTML);
  x = load({ tabs:[HIS_TAB], screenRoute:'/la/x', navLabels:{ topMenu:'Nội trú', tab:'Tiếp nhận bệnh nhân' } });
  await x.api.refreshHisStatus();
  t('Tab Tiếp nhận ngoài Ngoại trú không đoán', /Chưa nhận diện/.test(x.els['his-status'].textContent));
  x = load({ tabs:[HIS_TAB], screenRoute:'/la/x', navLabels:{ topMenu:'Ngoại trú', tab:'' } });
  await x.api.refreshHisStatus();
  t('Chỉ menu Ngoại trú, không tab thì không đoán', /Chưa nhận diện/.test(x.els['his-status'].textContent));
  x = load({ tabs:[HIS_TAB], screenRoute:'/khac/danhmuc/cau-hinh/nghiep-vu',
    navLabels:{ topMenu:'Ngoại trú', tab:'Tiếp nhận bệnh nhân' } });
  await x.api.refreshHisStatus();
  t('Màn hình hệ thống khác tiền tố vẫn hệ thống, tab không ghi đè',
    x.els['his-status'].textContent.endsWith('màn hình hệ thống'), x.els['his-status'].textContent);
  t('Content script nhãn điều hướng allowlist cứng, không đọc thân trang',
    hl.includes("const KNOWN_TABS") && hl.includes("allowed.includes(label)")
    && !/document\.body\.(innerText|textContent)/.test(hl));
  {
    const aiStore = () => ({ hisChatbotAiSettings:{ provider:'his-mac', key:'khoa-gia-test', endpoint:'http://127.0.0.1:8787/v1/chat', mode:'fallback' } });
    x = load({ tabs:[HIS_TAB], store:aiStore() });
    let calls = 0;
    x.ctx.fetch = async () => { calls++; return { ok:true, json:async()=>({ ok:true, answer:'Tôi chưa hiểu câu này.' }) }; };
    t('Chuỗi thử vô nghĩa là miss, không ambiguous',
      x.api.chatbotAnswerDetailed('csccnsdvnKVD FEFEWV CVSVDS').status === 'miss');
    await x.api.askChatbot('csccnsdvnKVD FEFEWV CVSVDS');
    t('Chuỗi thử vô nghĩa ghi hàng chờ + tự gọi AI một lần',
      calls === 1 && (x.state.store.hisUnansweredQueueV1||[]).length === 1, [calls, x.state.store.hisUnansweredQueueV1]);
    await x.api.askChatbot('đổi màu nền khung chat sang tím như thế nào');
    t('Câu miss có nghĩa cũng ghi hàng chờ + tự gọi AI',
      calls === 2 && (x.state.store.hisUnansweredQueueV1||[]).length === 2, [calls, (x.state.store.hisUnansweredQueueV1||[]).length]);
    const before = calls;
    await x.api.askChatbot('nhận');
    t('“nhận” vẫn hỏi lại, không gọi AI, không ghi thêm',
      calls === before && (x.state.store.hisUnansweredQueueV1||[]).length === 2);
    x = load({ tabs:[HIS_TAB] });
    await x.api.askChatbot('csccnsdvnKVD FEFEWV CVSVDS');
    t('Miss nhưng AI chưa cấu hình: nói rõ + vẫn ghi hàng chờ',
      (x.state.store.hisUnansweredQueueV1||[]).length === 1
      && x.log().children.some(c => /AI chưa được cấu hình trên bản cài này/.test(c.innerHTML)),
      x.log().children.map(c=>c.innerHTML.slice(0,120)));
  }

  { // 1.8.5: khôi phục PNG từ base64 trong thư mục tạm
    const {execFileSync}=require('child_process'), os=require('os');
    const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'his-logo-'));
    execFileSync(process.execPath,[path.join(__dirname,'..','scripts','tao-logo-png.js'),tmp],{stdio:'pipe'});
    const want={'icon16.png':16,'icon32.png':32,'icon48.png':48,'icon128.png':128,'logo.png':512};
    const ok=Object.entries(want).every(([n,d])=>{const b=fs.readFileSync(path.join(tmp,n));
      return b.subarray(0,8).toString('hex')==='89504e470d0a1a0a' && b.readUInt32BE(16)===d && b.readUInt32BE(20)===d;});
    t('Script khôi phục đủ 5 PNG đúng kích thước/chữ ký', ok);
  }


  { // Dòng chú ý bản mới (từ 1.8.6; bản đang dùng giả lập 1.8.7, bản mới giả 1.8.8/1.8.9) + hộp Tải/Hủy (stub, không mạng)
    const vm = require('vm');
    const loadUpdate = ({ store = {}, fetchImpl } = {}) => {
      const els = {}; let fetchCalls = 0;
      const ctx = { console, URL,
        window: { __HIS_UPDATE_TEST__: true,
          UPDATE_MANIFEST_URL: 'https://cap-nhat.gia-lap.example/version.json' },
        document: { readyState: 'complete',
          getElementById: (id) => els[id] ??= new El('div', id),
          createElement: (tag) => new El(tag), addEventListener() {} },
        chrome: { runtime: { getManifest: () => ({ version: '1.8.7' }) },
          permissions: { contains: async () => true, request: async () => true },
          storage: { local: {
            get(keys, cb) { const o = {}; keys.forEach((k) => { if (k in store) o[k] = structuredClone(store[k]); }); cb(o); },
            set(v, cb) { Object.assign(store, structuredClone(v)); if (cb) cb(); },
            remove(k, cb) { delete store[k]; if (cb) cb(); } } } },
        fetch: async (...args) => { fetchCalls++; if (!fetchImpl) throw new Error('fetch blocked in tests'); return fetchImpl(...args); } };
      vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(EXT, 'update-check.js'), 'utf8'), ctx, { filename: 'update-check.js' });
      return { api: ctx.window.HIS_UPDATE, els, store, calls: () => fetchCalls };
    };
    const ZIP = 'https://cap-nhat.gia-lap.example/main.zip';
    const info = (v, extra = {}) => ({ version: v, zipUrl: ZIP,
      highlights: ['Nhanh hơn khi mở panel.'], notes: 'KY-THUAT-KHONG-HIEN',
      publishedAt: '2026-12-16T12:37:00+07:00', ...extra });

    let u = loadUpdate();
    t('Bản bằng/cũ hơn không hiện dòng chú ý',
      u.api.showUpdateNotice(info('1.8.7')) === false && u.els['update-notice'].hidden === true
      && u.api.showUpdateNotice(info('1.8.6')) === false && u.els['update-notice'].hidden === true);
    t('Bản mới hơn: chỉ một dòng đúng chữ, hộp chưa mở',
      u.api.showUpdateNotice(info('1.8.8')) === true && u.els['update-notice'].hidden === false
      && u.els['update-notice-text'].textContent === 'Đã có phiên bản tối ưu mới 1.8.8'
      && !u.els['update-dialog']?.open);
    u.els['update-open'].click();
    t('Bấm Tải về: hộp giới thiệu đúng mã + highlights, không notes kỹ thuật',
      u.els['update-dialog'].open === true
      && u.els['update-dialog-title'].textContent === 'Giới thiệu phiên bản mới 1.8.8'
      && u.els['update-highlights'].children.map((c) => c.textContent).join() === 'Nhanh hơn khi mở panel.'
      && !u.els['update-dialog'].all().some((e) => String(e.textContent).includes('KY-THUAT')));
    t('Nút Tải trỏ zipUrl HTTPS, tab mới noopener',
      u.els['update-download'].href === ZIP && u.els['update-download'].target === '_blank'
      && String(u.els['update-download'].rel).includes('noopener'));
    u.els['update-cancel'].click();
    t('Hủy đóng hộp, dòng chú ý vẫn còn',
      u.els['update-dialog'].open === false && u.els['update-notice'].hidden === false);
    const noticeEl = u.els['update-notice'];
    u.api.showUpdateNotice(info('1.8.9')); u.api.showUpdateNotice(info('1.8.9'));
    t('Gọi lại không trùng dòng/nút, cập nhật tại chỗ',
      u.els['update-notice'] === noticeEl
      && u.els['update-open'].listeners.click.length === 1
      && u.els['update-notice-text'].textContent === 'Đã có phiên bản tối ưu mới 1.8.9');

    u = loadUpdate();
    u.api.showUpdateNotice(info('1.8.8', { highlights: [] })); u.els['update-open'].click();
    t('Thiếu highlights: đúng câu dự phòng',
      u.els['update-highlights-fallback'].textContent === 'Bản cập nhật mới tối ưu trải nghiệm.'
      && u.els['update-highlights-fallback'].hidden === false
      && u.els['update-highlights'].hidden === true);
    u = loadUpdate();
    u.api.showUpdateNotice(info('1.8.8', { highlights: undefined })); u.els['update-open'].click();
    t('Không có trường highlights cũng dùng câu dự phòng',
      u.els['update-highlights-fallback'].hidden === false);

    u = loadUpdate();
    let threw = false;
    try { u.api.validateManifest(info('1.8.8', { zipUrl: 'http://cap-nhat.gia-lap.example/main.zip' })); }
    catch (e) { threw = /HTTPS/.test(e.message); }
    t('zipUrl không HTTPS bị chặn, không hiện dòng',
      threw && u.api.showUpdateNotice(info('1.8.8', { zipUrl: 'http://x.example/a.zip' })) === false);

    u = loadUpdate();
    u.api.showUpdateNotice(info('1.8.8', {
      highlights: ['<img src=x onerror=alert(1)>Nhanh <b>hơn</b>', ...Array.from({ length: 9 }, (_, i) => 'Mục ' + i + ' ' + 'x'.repeat(300))] }));
    u.els['update-open'].click();
    t('Highlights bỏ thẻ HTML, render textContent, tối đa 6 mục/160 chữ',
      u.els['update-highlights'].children.length === 6
      && u.els['update-highlights'].children[0].textContent === 'Nhanh hơn'
      && u.els['update-highlights'].children.every((c) => !c.innerHTML && c.textContent.length <= 160));

    const NOW = Date.parse('2026-12-16T12:37:00+07:00');
    u = loadUpdate({ store: { hisUpdateLastCheckAt: NOW - 1000, hisUpdateSkippedVersion: '1.8.8',
      hisUpdateKnownVersion: { version: '1.8.8', zipUrl: ZIP, highlights: ['Từ cache.'], publishedAt: '2026-12-16T12:37:00+07:00' } } });
    let res = await u.api.checkForUpdate({ manual: false, now: NOW });
    t('Chưa tới hạn 24 giờ: cache hiện ngay, 0 lần fetch, khóa Để sau cũ bị dọn',
      res.state === 'throttled' && u.calls() === 0 && u.els['update-notice'].hidden === false
      && u.els['update-notice-text'].textContent === 'Đã có phiên bản tối ưu mới 1.8.8'
      && !('hisUpdateSkippedVersion' in u.store));
    u = loadUpdate({ store: { hisUpdateLastCheckAt: NOW - 1000,
      hisUpdateKnownVersion: { version: '1.8.7', zipUrl: ZIP, highlights: [], publishedAt: '' } } });
    res = await u.api.checkForUpdate({ manual: false, now: NOW });
    t('Cache bằng bản đang dùng: không hiện và bị dọn, 0 fetch',
      u.calls() === 0 && u.els['update-notice'].hidden === true && !('hisUpdateKnownVersion' in u.store));
    u = loadUpdate({ store: { hisUpdateLastCheckAt: NOW - 1000 },
      fetchImpl: async () => ({ ok: true, json: async () => info('1.8.9') }) });
    res = await u.api.checkForUpdate({ manual: true, now: NOW });
    t('Kiểm tra ngay gọi thật dù chưa tới hạn, cache chỉ version/zip/highlights/ngày',
      res.state === 'available' && u.calls() === 1
      && Object.keys(u.store.hisUpdateKnownVersion).sort().join() === 'highlights,publishedAt,version,zipUrl'
      && u.store.hisUpdateKnownVersion.version === '1.8.9');

    const html2 = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
    t('Sidepanel: dòng chú ý ngay dưới header, bỏ banner/Để sau, hộp có Tải/Hủy',
      html2.indexOf('id="update-notice"') > html2.indexOf('</header>')
      && html2.indexOf('id="update-notice"') < html2.indexOf('<main>')
      && !html2.includes('update-banner') && !html2.includes('update-later')
      && html2.includes('id="update-dialog"') && html2.includes('>Tải về</button>')
      && html2.includes('>Hủy</button>') && html2.includes('>Tải</a>')
      && html2.includes('v1.8.7'));
    const vj = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
    t('version.json 1.8.7 + highlights + zipUrl main.zip HTTPS',
      vj.version === '1.8.7' && Array.isArray(vj.highlights) && vj.highlights.length >= 1
      && vj.zipUrl === 'https://github.com/Vinhdo5885/his-chatbot/archive/refs/heads/main.zip');
  }

  { // ---- 1.8.7: Smart Menu cục bộ + thao tác bong bóng + Feedback + theme Admin ----
    // Tích hợp qua DOM stub (bấm nút thật trong stub) khi khả thi; vẫn là
    // dữ liệu giả/mock, fetch toàn cục bị harness chặn và đếm. Không chứng
    // minh Chrome/HIS thật, clipboard thật hay AI thật.
    const byClass = (el, c) => el.all().find(e => String(e.className).includes(c));
    const allByClass = (el, c) => el.all().filter(e => String(e.className).includes(c));
    const tick = () => new Promise(s => setTimeout(s, 30));
    const entryKey = (e) => `${e.title}|${e.menuPath.join('→')}|${e.route || ''}`;

    // -- Gợi ý menu: miss thật qua askChatbot --
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    const missResult = x.api.chatbotAnswerDetailed('xét nghien');
    const missSuggestions = x.api.menuSuggestionsFor('xét nghien', missResult);
    await x.api.askChatbot('xét nghien');
    const suggBubble = x.log().children.find(c => allByClass(c, 'menu-suggestion-title').length);
    const suggButtons = suggBubble
      ? suggBubble.all().filter(e => String(e.className) === 'menu-suggestion') : [];
    t('1.8.7 miss "xét nghien": bong bóng có gợi ý menu thật Xét nghiệm, tối đa 5',
      missResult.status === 'miss' && missSuggestions.length >= 1 && missSuggestions.length <= 5
      && suggButtons.length === missSuggestions.length && suggButtons.length <= 5
      && allByClass(suggBubble, 'menu-suggestion-title').some(e => e.textContent === 'Xét nghiệm'),
      missSuggestions.map(s => s.title));
    const normalKeys = new Set(x.api.MENU_MAP_ENTRIES.map(entryKey));
    const adminKeys = new Set(x.api.ADMIN_MENU_ENTRIES.map(entryKey));
    const probeQueries = ['xét nghien', 'danh sach', 'bao cao', 'vien phi', 'dieu tri', 'ho so', 'dang ky'];
    const probeSuggestions = probeQueries.flatMap(q =>
      x.api.menuSuggestionsFor(q, { status: 'miss', kind: 'guide' }));
    t('1.8.7 mọi gợi ý người thường nằm trong MENU_MAP_ENTRIES, không menu Admin, mỗi câu tối đa 5',
      probeSuggestions.length > 0
      && probeSuggestions.every(s => normalKeys.has(entryKey(s)) && !adminKeys.has(entryKey(s)))
      && probeQueries.every(q => x.api.menuSuggestionsFor(q, { status: 'miss', kind: 'guide' }).length <= 5),
      probeSuggestions.map(entryKey));
    t('1.8.7 có gợi ý menu thì không hiện clarify trùng của cùng lượt',
      Array.isArray(missResult.clarify) && missResult.clarify.length > 0
      && missResult.clarify.every(title => !suggBubble.all().some(e => e.textContent === title)),
      missResult.clarify);
    // Bấm nút gợi ý -> bong bóng hướng dẫn/vị trí + nút điều hướng
    const bubblesBeforePick = x.log().children.length;
    suggButtons[0].click();
    t('1.8.7 bấm gợi ý Xét nghiệm: ra bong bóng hướng dẫn kèm nút nav-action Highlight/Tự mở',
      x.log().children.length === bubblesBeforePick + 1
      && /Xét nghiệm/.test(last(x).innerHTML) && navBtns(last(x)).length === 1
      && /Highlight|Tự mở/.test(navBtns(last(x))[0].textContent),
      [last(x).innerHTML.slice(0, 160), navBtns(last(x)).map(b => b.textContent)]);
    byClass(suggBubble, 'menu-suggestion-none').click();
    t('1.8.7 bấm "Không phải các mục trên": hỏi lại kèm tên chức năng, không chọn bừa/không nút nav',
      /hỏi lại giúp tôi kèm tên chức năng gần nhất/.test(last(x).innerHTML)
      && /không chọn bừa/.test(last(x).innerHTML) && navBtns(last(x)).length === 0,
      last(x).innerHTML.slice(0, 200));
    t('1.8.7 luồng gợi ý menu cục bộ không gọi mạng', x.state.fetchCalls === 0);

    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    await x.api.askChatbot('cách làm zzzqqq wwwxxx');
    t('1.8.7 câu vô nghĩa "cách làm zzzqqq wwwxxx": không gợi ý menu ẩu trong DOM',
      x.api.menuSuggestionsFor('cách làm zzzqqq wwwxxx',
        x.api.chatbotAnswerDetailed('cách làm zzzqqq wwwxxx')).length === 0
      && !x.log().children.some(c => c.all().some(e => String(e.className) === 'menu-suggestion')));
    const blockedResult = x.api.chatbotAnswerDetailed('cấu hình tham số hệ thống');
    const errorResult = x.api.chatbotAnswerDetailed('lỗi xét nghien không lưu được');
    t('1.8.7 blocked/lâm sàng/error không gợi ý menu',
      blockedResult.status === 'blocked'
      && x.api.menuSuggestionsFor('cấu hình tham số hệ thống', blockedResult).length === 0
      && x.api.menuSuggestionsFor('xét nghien', { status: 'blocked', kind: 'guide' }).length === 0
      && x.api.menuSuggestionsFor('bệnh nhân này bị gì, kê thuốc gì xét nghien',
        { status: 'miss', kind: 'guide' }).length === 0
      && errorResult.kind === 'error'
      && x.api.menuSuggestionsFor('lỗi xét nghien không lưu được', errorResult).length === 0
      && x.api.menuSuggestionsFor('xét nghien', { status: 'miss', kind: 'error' }).length === 0,
      [blockedResult.status, errorResult.status, errorResult.kind]);

    // -- Một bong bóng chuẩn để thử Copy/Reply/Gửi AI/Feedback qua nút --
    const guideAction = { status: 'answered', kind: 'guide', question: 'xét nghiệm ở đâu',
      menuPath: ['Cận lâm sàng & Module khác', 'Xét nghiệm'],
      route: '/new/his/cls-module-khac/xet-nghiem/thong-tin-benh-nhan', title: 'Xét nghiệm' };
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    x.api.appendChat('His 4.0', 'LICH-SU-GIA-KHONG-DUOC-GUI', { status: 'answered', kind: 'guide', question: 'câu trước giả' });
    const guideText = 'Hướng dẫn giả Xét nghiệm bước một.';
    const bubble = x.api.appendChat('His 4.0', guideText, guideAction);
    const guideMsg = [...x.api.chatMessages.values()].find(m => m.text === guideText);
    t('1.8.7 bong bóng hướng dẫn đủ 4 nút Sao chép/Trả lời/Gửi AI/Phản hồi',
      ['copy-action', 'reply-action', 'send-ai-action', 'feedback-action']
        .every(c => !!byClass(bubble, c)));
    byClass(bubble, 'copy-action').click(); await tick();
    t('1.8.7 Copy thành công: clipboard giả nhận đúng toàn bộ text tin đã chọn',
      x.state.clipboard === guideText && x.state.clipboardCalls === 1
      && /Đã sao chép/.test(byClass(bubble, 'chat-action-status').textContent),
      [x.state.clipboard, x.state.clipboardCalls]);

    const noClip = load({ clipboard: false }); noClip.ctx.document.getElementById('chat-log');
    const noClipBubble = noClip.api.appendChat('His 4.0', 'Nội dung sao chép tay giả.',
      { status: 'answered', kind: 'guide', question: 'câu giả sao chép' });
    byClass(noClipBubble, 'copy-action').click(); await tick();
    const copyArea = noClipBubble.all().find(e => e.tagName === 'TEXTAREA');
    t('1.8.7 clipboard không dùng được: fallback textarea readonly đúng nội dung',
      !!copyArea && copyArea.readOnly === true && copyArea.value === 'Nội dung sao chép tay giả.'
      && /Chưa sao chép tự động/.test(byClass(noClipBubble, 'chat-action-status').textContent));

    // -- Reply: trích dẫn + ngữ cảnh menu đã trích --
    byClass(bubble, 'reply-action').click();
    t('1.8.7 bấm Trả lời: #reply-quote hiện trích dẫn đúng tin',
      x.els['reply-quote'].hidden === false
      && x.els['reply-quote-body'].textContent.includes(guideText),
      x.els['reply-quote-body'].textContent);
    const replyCtx = x.api.replyContextResult('tôi không thấy menu này', guideMsg);
    t('1.8.7 replyContextResult dùng đúng menuPath/route đã trích, không đoán đường khác',
      replyCtx?.menuPath.join('→') === guideAction.menuPath.join('→')
      && replyCtx.route === guideAction.route && replyCtx.title === 'Xét nghiệm', replyCtx);
    x.els['chat-input'].value = 'tôi không thấy menu này';
    await x.api.submitChatInput();
    t('1.8.7 gửi câu Reply qua ô nhập: trả đúng menu đã trích + nút nav, trích dẫn đã xóa',
      /Cận lâm sàng &amp; Module khác|Cận lâm sàng & Module khác/.test(last(x).innerHTML)
      && /Xét nghiệm/.test(last(x).innerHTML) && navBtns(last(x)).length === 1
      && x.els['reply-quote'].hidden === true,
      last(x).innerHTML.slice(0, 220));

    // -- Gửi AI một tin: chưa cấu hình / gói tối thiểu / hàng rào chặn --
    byClass(bubble, 'send-ai-action').click();
    t('1.8.7 hộp Gửi AI nói rõ chỉ tin này, không lịch sử/route/popup/hồ sơ/Admin',
      bubble.all().some(e => /Chỉ nội dung tin này/.test(e.textContent)
        && /không gửi cả lịch sử, route, popup, hồ sơ hay nội dung Admin/.test(e.textContent))
      && !!byClass(bubble, 'send-ai-confirm'));
    byClass(bubble, 'send-ai-confirm').click(); await tick();
    t('1.8.7 Gửi AI khi chưa cấu hình: 0 fetch và báo rõ chưa gửi đi đâu',
      x.state.fetchCalls === 0
      && /AI chưa được cấu hình trên bản cài này nên chưa gửi đi đâu/
        .test(byClass(bubble, 'chat-action-status').textContent),
      [x.state.fetchCalls, byClass(bubble, 'chat-action-status').textContent]);
    const aiQuestion = x.api.buildSendToAiQuestion(
      { ...guideMsg, question: 'CAU-HOI-GIA-KHONG-DUOC-GUI', route: '/route-gia-khong-duoc-gui' },
      'Giải thích kỹ hơn');
    const aiLong = x.api.buildSendToAiQuestion(
      { ...guideMsg, text: 'Hướng dẫn thao tác giả. '.repeat(400) }, 'Viết dễ hiểu hơn');
    t('1.8.7 buildSendToAiQuestion chỉ tin đã chọn + yêu cầu, không lịch sử/route/câu hỏi kèm, tối đa ~950 ký tự',
      aiQuestion.includes(guideText) && aiQuestion.includes('Giải thích kỹ hơn')
      && !aiQuestion.includes('LICH-SU-GIA-KHONG-DUOC-GUI')
      && !aiQuestion.includes('/route-gia-khong-duoc-gui')
      && !aiQuestion.includes('CAU-HOI-GIA-KHONG-DUOC-GUI')
      && aiQuestion.length <= 950 && aiLong.length <= 950,
      [aiQuestion.length, aiLong.length]);
    const baseMsg = { id: 'msg-gia', role: 'bot', text: 'Hướng dẫn thao tác giả.',
      question: 'cách tiếp nhận khám bệnh', kind: 'guide', status: 'answered',
      admin: false, hasPopup: false };
    const blockCases = {
      admin: { ...baseMsg, admin: true },
      popup: { ...baseMsg, hasPopup: true },
      error: { ...baseMsg, kind: 'error' },
      blocked: { ...baseMsg, status: 'blocked' },
      cauHinh: { ...baseMsg, question: 'cấu hình tham số hệ thống' },
      lamSang: { ...baseMsg, question: 'bệnh nhân này bị gì, kê thuốc gì' },
      nghiMaBenhNhan: { ...baseMsg, text: 'Mã bệnh nhân: BN12345678 (dữ liệu giả)' },
      nghiBiMat: { ...baseMsg, text: 'mật khẩu của tôi là gia-lap-123' },
      nghiCccd: { ...baseMsg, text: 'CCCD: 000000000000 (dữ liệu giả)' },
    };
    t('1.8.7 sendToAiBlockReason: tin thường qua, Admin/popup/error/blocked/cấu hình/lâm sàng/nghi nhạy cảm đều bị chặn',
      x.api.sendToAiBlockReason(baseMsg) === ''
      && Object.values(blockCases).every(m => x.api.sendToAiBlockReason(m).length > 0),
      Object.fromEntries(Object.entries(blockCases).map(([k, m]) => [k, x.api.sendToAiBlockReason(m)])));

    // -- Feedback UI: 6 loại, xem trước trước khi lưu, hàng chờ trên máy --
    byClass(bubble, 'feedback-action').click();
    let typeSelect = byClass(bubble, 'feedback-type');
    t('1.8.7 Feedback đủ 6 loại đúng mã',
      typeSelect.children.map(c => c.value).join(',')
        === 'useful,wrong,incomplete,not-found,wrong-menu,other'
      && typeSelect.children.every(c => c.textContent.length > 0),
      typeSelect.children.map(c => c.value));
    const saveBeforePreview = byClass(bubble, 'feedback-save');
    const saveWasDisabled = saveBeforePreview.disabled === true;
    saveBeforePreview.click(); await tick();
    t('1.8.7 Feedback chưa xem trước: nút Lưu disabled, bấm cũng không ghi hàng chờ',
      saveWasDisabled && !(x.state.store.hisFeedbackQueueV1 || []).length);
    typeSelect.value = 'wrong-menu';
    byClass(bubble, 'feedback-comment').value = 'Menu giả chưa đúng';
    byClass(bubble, 'feedback-preview-button').click();
    const preview = byClass(bubble, 'feedback-preview');
    t('1.8.7 Feedback xem trước đúng nội dung sẽ lưu rồi mới mở nút Lưu',
      preview.hidden === false && preview.textContent.includes('"feedback_type": "wrong-menu"')
      && preview.textContent.includes('Menu giả chưa đúng')
      && preview.textContent.includes('Cận lâm sàng & Module khác → Xét nghiệm')
      && byClass(bubble, 'feedback-save').disabled === false,
      preview.textContent.slice(0, 300));
    byClass(bubble, 'feedback-save').click(); await tick();
    let feedbackQueue = x.state.store.hisFeedbackQueueV1 || [];
    t('1.8.7 Feedback lưu vào hisFeedbackQueueV1 trên máy, chưa cấu hình nên 0 fetch',
      feedbackQueue.length === 1 && feedbackQueue[0].feedback_type === 'wrong-menu'
      && feedbackQueue[0].addon_version === '1.8.7' && x.state.fetchCalls === 0
      && /chỉ trên máy này/.test(byClass(bubble, 'chat-action-status').textContent),
      feedbackQueue);
    byClass(bubble, 'feedback-action').click();
    typeSelect = byClass(bubble, 'feedback-type'); typeSelect.value = 'wrong-menu';
    byClass(bubble, 'feedback-comment').value = 'Menu giả chưa đúng';
    byClass(bubble, 'feedback-preview-button').click();
    byClass(bubble, 'feedback-save').click(); await tick();
    feedbackQueue = x.state.store.hisFeedbackQueueV1 || [];
    t('1.8.7 Feedback trùng hệt qua UI không thêm dòng, báo đã có trong hàng chờ',
      feedbackQueue.length === 1 && x.state.fetchCalls === 0
      && /không tạo bản trùng/.test(byClass(bubble, 'chat-action-status').textContent),
      [feedbackQueue.length, byClass(bubble, 'chat-action-status').textContent]);

    // -- Popup / noActions --
    const popupBubble = x.api.appendChat('His 4.0', 'Hướng dẫn theo popup lỗi giả đã che.',
      { status: 'answered', kind: 'error', question: 'lỗi', hasPopup: true });
    const noActionBubble = x.api.appendChat('His 4.0', 'Thông báo hệ thống giả.', { noActions: true });
    t('1.8.7 popup (hasPopup) không có nút Gửi AI',
      !byClass(popupBubble, 'send-ai-action'));
    t('1.8.7 popup (hasPopup) không có nút Phản hồi không phù hợp',
      !byClass(popupBubble, 'feedback-action'),
      popupBubble.all().map(e => e.className).filter(Boolean));
    t('1.8.7 noActions không có thao tác bong bóng nào (Copy/Reply/Gửi AI/Phản hồi)',
      ['copy-action', 'reply-action', 'send-ai-action', 'feedback-action', 'chat-actions']
        .every(c => !byClass(noActionBubble, c)));

    // -- Theme Admin hổ phách-đỏ: chỉ sau xác thực --
    x = load(); x.ctx.document.getElementById('chat-log'); x.api.renderAdminBadge();
    t('1.8.7 trước xác thực/người thường: không admin-mode, thanh Admin ẩn',
      !x.ctx.document.body.classList.contains('admin-mode') && x.els['admin-bar'].hidden === true);
    x = load({ admin: true }); x.ctx.document.getElementById('chat-log'); x.api.renderAdminBadge();
    t('1.8.7 Admin đã xác thực: admin-mode + thanh hiện + badge ADMIN đếm ngược MM:SS',
      x.ctx.document.body.classList.contains('admin-mode') && x.els['admin-bar'].hidden === false
      && /^ADMIN — phiên còn \d{2}:\d{2}$/.test(x.els['admin-badge-text'].textContent),
      x.els['admin-badge-text'].textContent);
    x.els['admin-lock'].click();
    t('1.8.7 bấm Khóa Admin: mất admin-mode và ẩn thanh ngay',
      x.state.admin === false && !x.ctx.document.body.classList.contains('admin-mode')
      && x.els['admin-bar'].hidden === true);
    x = load({ admin: true }); x.ctx.document.getElementById('chat-log'); x.api.renderAdminBadge();
    const wasAdminMode = x.ctx.document.body.classList.contains('admin-mode');
    x.state.admin = false; x.api.renderAdminBadge(); // mô phỏng phiên hết hạn
    t('1.8.7 phiên Admin hết hạn mô phỏng: mất admin-mode, ẩn thanh, báo tự khóa',
      wasAdminMode && !x.ctx.document.body.classList.contains('admin-mode')
      && x.els['admin-bar'].hidden === true
      && /hết hạn và tự khóa/.test(last(x).innerHTML));
    t('1.8.7 CSS sidepanel có body.admin-mode hổ phách-đỏ và focus-visible (thường + Admin)',
      html.includes('body.admin-mode{') && html.includes('body.admin-mode header')
      && html.includes('body.admin-mode #admin-bar')
      && /button:focus-visible/.test(html)
      && html.includes('body.admin-mode button:focus-visible'));
  }

  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
