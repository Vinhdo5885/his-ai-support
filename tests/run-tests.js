// Test mock/unit (phiên bản đọc từ manifest) — chạy: node tests/run-tests.js
// Chỉ dữ liệu giả/stub trong bộ nhớ. fetch toàn cục bị chặn (harness đếm
// số lần gọi, test đòi bằng 0); lần gửi hàng chờ duy nhất dùng fetch giả
// tiêm vào, không ra mạng. Không Chrome/HIS thật nên test này KHÔNG chứng
// minh Highlight chạy trên DOM HIS thật.
'use strict';
const fs = require('fs'), path = require('path');
const { load, El, MANIFEST: CURRENT } = require('./harness.js');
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
  t('1.9.3 người thường: cấu hình hệ thống bị chặn, quản lý khoa (danh mục) đã mở',
    a.chatbotAnswerDetailed('cấu hình tham số hệ thống').status === 'blocked'
    && a.chatbotAnswerDetailed('quản lý khoa').status === 'answered'
    && a.chatbotAnswerDetailed('quản lý khoa').menuPath?.at(-1) === 'Quản lý khoa');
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
    x.state.store.hisFeedback.length === 2 && x.state.store.hisFeedback[0].version === CURRENT.version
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
  t('Manifest là một nguồn phiên bản: version_name = version + -test, harness khớp manifest',
    man.version_name === `${man.version}-test` && CURRENT.version === man.version
    && CURRENT.version_name === man.version_name);
  const refs = new Set([man.background.service_worker, man.side_panel.default_path,
    ...Object.values(man.icons), ...Object.values(man.action.default_icon),
    ...man.content_scripts.flatMap(c => c.js),
    ...man.web_accessible_resources.flatMap(c => c.resources)]);
  t('Manifest không tham chiếu file thiếu', [...refs].every(f => fs.existsSync(path.join(EXT, f))),
    [...refs].filter(f => !fs.existsSync(path.join(EXT, f))));
  const PNGS = ['icon16.png', 'icon32.png', 'icon48.png', 'icon128.png', 'logo.png'];
  const missingPngs = PNGS.filter(f => !fs.existsSync(path.join(EXT, f)));
  const readPng = f => missingPngs.includes(f) ? Buffer.alloc(24) : fs.readFileSync(path.join(EXT, f));
  t(`5 PNG thật (chữ ký PNG)${missingPngs.length ? ' — THIẾU FILE: ' + missingPngs.join(', ') + ' (chạy node scripts/tao-logo-png.js)' : ''}`,
    !missingPngs.length && PNGS.every(f => readPng(f).subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))),
    missingPngs);
  const pngSize = f => { const b=readPng(f); return [b.readUInt32BE(16),b.readUInt32BE(20)]; };
  t('Logo mới đúng kích thước 512/128/48/32/16 và manifest trỏ đủ icon',
    pngSize('logo.png').join('x')==='512x512' && [16,32,48,128].every(n=>pngSize(`icon${n}.png`).join('x')===`${n}x${n}`)
    && [16,32,48,128].every(n=>man.icons[n]===`icon${n}.png` && man.action.default_icon[n]===`icon${n}.png`));
  const html = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(v => v[1]);
  t('sidepanel: mọi script tồn tại, menu-suggestions.js sau chatbot.js và trước unanswered.js',
    scripts.every(f => fs.existsSync(path.join(EXT, f)))
    && scripts.indexOf('menu-suggestions.js') === scripts.indexOf('chatbot.js') + 1
    && scripts.indexOf('unanswered.js') === scripts.indexOf('menu-suggestions.js') + 1
    && scripts.indexOf('sensitive-policy.js') === scripts.indexOf('chatbot.js') - 1, scripts);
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
  t('Ping fail -> tiêm sensitive-policy.js+highlight.js đúng tab HIS -> gửi lại Highlight thành công',
    x.state.injections.length === 1 && x.state.injections[0].target.tabId === 7
    && x.state.injections[0].files.join(',') === 'sensitive-policy.js,highlight.js'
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
  t('“tiếp nhận” ra bước chung + nav + nút nhánh, không chặn phân nhánh/chữ cứng (1.8.8)',
    a.chatbotAnswerDetailed('tiếp nhận').status === 'answered'
    && a.chatbotAnswerDetailed('tiếp nhận').intent.id === 'tiep-nhan-moi'
    && a.chatbotAnswerDetailed('tiếp nhận').menuPath.length === 3
    && a.chatbotAnswerDetailed('tiếp nhận').branches.length === 2
    && !/đang ở màn hình|chọn một nhánh/.test(a.chatbotAnswerDetailed('tiếp nhận').text));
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
      const ctx = { console, URL, AbortController, setTimeout, clearTimeout,
        window: { __HIS_UPDATE_TEST__: true,
          UPDATE_MANIFEST_URL: require('../extension/update-config.js').UPDATE_MANIFEST_URL },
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
    // Fixture CHỈ trong test (fetch giả, không phải artifact thật): đúng
    // dạng Release trong allowlist + hash thật của một chuỗi test.
    const ZIP = 'https://github.com/Vinhdo5885/his-chatbot/releases/download/v0.0.0-test-fixture/HIS-AI-test-fixture.zip';
    const SHA = require('crypto').createHash('sha256').update('goi-gia-chi-trong-test').digest('hex');
    const info = (v, extra = {}) => ({ version: v, zipUrl: ZIP, sha256: SHA,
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
    catch (e) { threw = true; }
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
      hisUpdateKnownVersion: { version: '1.8.8', zipUrl: ZIP, sha256: SHA, highlights: ['Từ cache.'], publishedAt: '2026-12-16T12:37:00+07:00' } } });
    let res = await u.api.checkForUpdate({ manual: false, now: NOW });
    t('Chưa tới hạn 24 giờ: cache hiện ngay, 0 lần fetch, khóa Để sau cũ bị dọn',
      res.state === 'throttled' && u.calls() === 0 && u.els['update-notice'].hidden === false
      && u.els['update-notice-text'].textContent === 'Đã có phiên bản tối ưu mới 1.8.8'
      && !('hisUpdateSkippedVersion' in u.store));
    u = loadUpdate({ store: { hisUpdateLastCheckAt: NOW - 1000,
      hisUpdateKnownVersion: { version: '1.8.7', zipUrl: ZIP, sha256: SHA, highlights: [], publishedAt: '' } } });
    res = await u.api.checkForUpdate({ manual: false, now: NOW });
    t('Cache bằng bản đang dùng: không hiện và bị dọn, 0 fetch',
      u.calls() === 0 && u.els['update-notice'].hidden === true && !('hisUpdateKnownVersion' in u.store));
    u = loadUpdate({ store: { hisUpdateLastCheckAt: 0 },
      fetchImpl: async () => ({ ok: true, json: async () => info('1.8.9') }) });
    res = await u.api.checkForUpdate({ manual: false, now: NOW });
    t('1.8.9 tự động có bản mới: hiện một dòng, cache chỉ version/zip/highlights/ngày',
      res.state === 'available' && u.calls() === 1
      && Object.keys(u.store.hisUpdateKnownVersion).sort().join() === 'highlights,publishedAt,sha256,version,zipUrl'
      && u.store.hisUpdateKnownVersion.version === '1.8.9' && u.els['update-notice'].hidden === false);
    u = loadUpdate({ store: { hisUpdateLastCheckAt: 0 },
      fetchImpl: async () => ({ ok: true, json: async () => info('1.8.7') }) });
    res = await u.api.checkForUpdate({ manual: false, now: NOW });
    const uErr = loadUpdate({ store: { hisUpdateLastCheckAt: 0 },
      fetchImpl: async () => { throw new Error('mạng giả lỗi'); } });
    const resErr = await uErr.api.checkForUpdate({ manual: false, now: NOW });
    t('1.8.9 không có bản mới / lỗi mạng: không hiện gì',
      res.state === 'current' && u.els['update-notice'].hidden === true
      && resErr.state === 'error' && uErr.els['update-notice'].hidden !== false);

    const html2 = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
    t('Sidepanel: dòng chú ý ngay dưới header, bỏ banner/Để sau, hộp có Tải/Hủy',
      html2.indexOf('id="update-notice"') > html2.indexOf('</header>')
      && html2.indexOf('id="update-notice"') < html2.indexOf('<main>')
      && !html2.includes('update-banner') && !html2.includes('update-later')
      && html2.includes('id="update-dialog"') && html2.includes('>Tải về</button>')
      && html2.includes('>Hủy</button>') && html2.includes('>Tải</a>')
      && html2.includes(`v${CURRENT.version}`));
    const vj = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
    let frozen = false;
    try { loadUpdate().api.validateManifest({ ...vj, version: '9.9.9' }); } catch (e) { frozen = true; }
    t('1.9.4 version.json khớp manifest, đóng băng tải (không zipUrl/sha256 bịa, validator từ chối mời tải)',
      vj.version === CURRENT.version && Array.isArray(vj.highlights) && vj.highlights.length >= 1
      && !vj.zipUrl && !vj.sha256 && frozen);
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
    t('1.9.3 mọi gợi ý người thường nằm trong menu đã mở (thường + Admin cũ ngoài 3 nhóm khóa), 0 menu khóa, mỗi câu tối đa 5',
      probeSuggestions.length > 0
      && probeSuggestions.every(s => (normalKeys.has(entryKey(s)) || adminKeys.has(entryKey(s))) && !x.api.lockedMenuPath(s.menuPath))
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
    t('1.8.9 hộp Gửi AI chỉ nhãn/trường/nút, không ghi chú giải thích',
      !bubble.all().some(e => /Chỉ nội dung tin này|không gửi cả lịch sử/.test(e.textContent))
      && !!byClass(bubble, 'send-ai-confirm'));
    byClass(bubble, 'send-ai-confirm').click(); await tick();
    t('1.8.7 Gửi AI khi chưa cấu hình: 0 fetch và báo rõ chưa gửi đi đâu',
      x.state.fetchCalls === 0
      && /AI chưa được bật trên bản cài này/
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
      && feedbackQueue[0].addon_version === CURRENT.version && x.state.fetchCalls === 0
      && /đã ghi nhận phản hồi/.test(byClass(bubble, 'chat-action-status').textContent),
      feedbackQueue);
    byClass(bubble, 'feedback-action').click();
    typeSelect = byClass(bubble, 'feedback-type'); typeSelect.value = 'wrong-menu';
    byClass(bubble, 'feedback-comment').value = 'Menu giả chưa đúng';
    byClass(bubble, 'feedback-preview-button').click();
    byClass(bubble, 'feedback-save').click(); await tick();
    feedbackQueue = x.state.store.hisFeedbackQueueV1 || [];
    t('1.8.7 Feedback trùng hệt qua UI không thêm dòng, báo ngắn đã ghi nhận',
      feedbackQueue.length === 1 && x.state.fetchCalls === 0
      && /đã được ghi nhận/.test(byClass(bubble, 'chat-action-status').textContent),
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


  { // ---- 1.8.8: Tiếp nhận dùng được ngay, Smart Menu không chồng, ghi chú màn hình ----
    // Hồi quy đúng bằng chứng thật 16/12/2026 (panel 1.8.7 ở Trang chủ,
    // câu "tiếp nhận khám bệnh" ra clarify phân nhánh không nút nhánh rõ
    // rồi chồng Smart Menu) — tái hiện/sửa bằng stub giả, không HIS thật.
    const tick188 = () => new Promise(s => setTimeout(s, 40));
    const branchBtns = (el) => el.all().filter(e => String(e.className) === 'kind-switch branch-choice');
    const suggBtns = (el) => el.all().filter(e => String(e.className) === 'menu-suggestion');
    t('1.8.8 tiếp nhận khám bệnh/cách tiếp nhận khám bệnh/tiếp nhận: answered + bước chung đã có + nav 3 cấp + 2 nhánh, 0 Smart Menu',
      ['tiếp nhận khám bệnh', 'cách tiếp nhận khám bệnh', 'tiếp nhận'].every(q => {
        const res = a.chatbotAnswerDetailed(q);
        return res.status === 'answered' && res.intent.id === 'tiep-nhan-moi'
          && /Bước 1\. Bấm Ngoại trú/.test(res.text) && /Bước 5\. Bấm Lưu \(F4\)/.test(res.text)
          && res.menuPath.length === 3 && res.branches.length === 2
          && !/chưa xác định chính xác|chọn một nhánh/.test(res.text)
          && a.menuSuggestionsFor(q, res).length === 0;
      }));
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    await x.api.askChatbot('tiếp nhận khám bệnh');
    const tnBubble = last(x);
    t('1.8.8 DOM ở Trang chủ: ghi chú "đang ở Trang chủ" + bước + Highlight + 2 nút nhánh, không Smart Menu/chưa xác định',
      /Anh\/chị đang ở Trang chủ\./.test(tnBubble.innerHTML)
      && /Bước 1/.test(tnBubble.innerHTML) && navBtns(tnBubble).length === 1
      && branchBtns(tnBubble).map(b => b.textContent).join('|') === 'Bệnh nhân BHYT|Viện phí / dịch vụ / miễn phí'
      && suggBtns(tnBubble).length === 0
      && !tnBubble.all().some(e => /chưa xác định chính xác|Không phải các mục trên/.test(e.textContent || ''))
      && !/chưa xác định chính xác/.test(tnBubble.innerHTML),
      tnBubble.innerHTML.slice(0, 240));
    const tnMsg = [...x.api.chatMessages.values()].find(m => /Bước 1\. Bấm Ngoại trú/.test(m.text));
    const tnAi = x.api.buildSendToAiQuestion(tnMsg, 'Giải thích kỹ hơn');
    t('1.8.8 ghi chú màn hình chỉ hiển thị: text tin + gói Gửi AI không có Trang chủ/route',
      !!tnMsg && !/Trang chủ|trang-chu|\/new\/his/.test(tnMsg.text)
      && !/Trang chủ|trang-chu|\/new\/his/.test(tnAi), tnAi.slice(0, 240));
    branchBtns(tnBubble)[0].click(); await tick188();
    t('1.8.8 bấm nhánh BHYT: đúng hướng dẫn BHYT đã có + nav, không Smart Menu',
      /tiếp nhận bệnh nhân BHYT/.test(last(x).innerHTML)
      && /Chọn đối tượng BHYT/.test(last(x).innerHTML)
      && navBtns(last(x)).length === 1 && suggBtns(last(x)).length === 0,
      last(x).innerHTML.slice(0, 240));
    branchBtns(tnBubble)[1].click(); await tick188();
    t('1.8.8 bấm nhánh viện phí: đúng hướng dẫn viện phí/dịch vụ/miễn phí đã có + nav',
      /viện phí\/dịch vụ\/miễn phí/.test(last(x).innerHTML)
      && /Chọn đối tượng Viện phí/.test(last(x).innerHTML)
      && navBtns(last(x)).length === 1 && suggBtns(last(x)).length === 0,
      last(x).innerHTML.slice(0, 240));
    x = load({ tabs: [{ id: 8, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/la-gia/' }],
      screenRoute: '/new/his/la-gia' });
    x.ctx.document.getElementById('chat-log');
    await x.api.askChatbot('tiếp nhận');
    t('1.8.8 màn hình lạ: nói rõ chưa nhận diện, vẫn bước chung + Highlight, không đoán tên màn hình',
      /Tôi chưa nhận diện màn hình hiện tại nên chỉ đường từ đầu\./.test(last(x).innerHTML)
      && /Bước 1/.test(last(x).innerHTML) && navBtns(last(x)).length === 1
      && !/Anh\/chị đang ở/.test(last(x).innerHTML), last(x).innerHTML.slice(0, 240));
    t('1.8.8 khám bệnh/xét nghiệm/duyệt bảo hiểm/thu viện phí rõ: có menu, 0 Smart Menu chồng',
      ['khám bệnh', 'xét nghiệm', 'duyệt bảo hiểm', 'thu viện phí'].every(q => {
        const res = a.chatbotAnswerDetailed(q);
        return res.status === 'answered' && res.menuPath?.length
          && a.menuSuggestionsFor(q, res).length === 0;
      }),
      ['khám bệnh', 'xét nghiệm', 'duyệt bảo hiểm', 'thu viện phí']
        .map(q => [q, a.chatbotAnswerDetailed(q).status, a.chatbotAnswerDetailed(q).menuPath]));
    t('1.8.8 clarify cụ thể XML/BADN/import/xóa lịch/FAQ phân hệ/lịch hẹn/XML ngắn: 0 Smart Menu; miss yếu "xét nghien" vẫn có gợi ý',
      ['khôi phục giá trị cũ XML đã lưu sai', 'bệnh án dài ngày', 'import bệnh nhân',
        'xóa lịch', 'Hướng dẫn danh sách bệnh nhân?', 'lịch hẹn', 'XML',
        'xóa dữ liệu XML', 'xóa BADN']
        .every(q => a.menuSuggestionsFor(q, a.chatbotAnswerDetailed(q)).length === 0)
      && a.menuSuggestionsFor('xét nghien', a.chatbotAnswerDetailed('xét nghien')).length >= 1);
    t('1.8.8 currentScreenNote: hệ thống không lộ tên, trống thì chưa nhận diện',
      a.currentScreenNote({ system: true, entry: null }) === 'Anh/chị đang ở một màn hình hệ thống.'
      && /chưa nhận diện/.test(a.currentScreenNote(null)));

    // -- Bổ sung 1.8.8 sau ảnh thật thứ hai 16/12/2026: bấm gợi ý Tiếp
    // nhận ở bản 1.8.7 chỉ ra đường menu + "chưa có hướng dẫn chi tiết",
    // và cách trả lời phải đúng từng Bước 1, Bước 2, ...
    const tnStepsOk = (text) => ['Bước 1. Bấm Ngoại trú.',
        'Bước 2. Đưa chuột vào Tiếp nhận khám bệnh ▸ (menu cha có mũi tên) để mở menu con bên phải.',
        'Bước 3. Bấm Tiếp nhận khám bệnh trong menu con đó.',
        'Bước 4. Bấm Nhập mới (F5), nhập thông tin bệnh nhân ở các ô bắt buộc có dấu *, chọn yêu cầu khám và phòng khám, rồi kiểm tra thông tin.',
        'Bước 5. Bấm Lưu (F4).']
      .every(line => text.split('\n').includes(line))
      && !/- Bước \d|Bước \d:|Đường menu:|chưa có hướng dẫn chi tiết/.test(text);
    t('1.8.8 bước chuẩn: tiếp nhận khám bệnh/cách tiếp nhận khám bệnh/nhập tiếp nhận đều đúng 5 dòng Bước 1. đến Bước 5., 0 Smart Menu',
      ['tiếp nhận khám bệnh', 'cách tiếp nhận khám bệnh', 'nhập tiếp nhận'].every(q => {
        const res = a.chatbotAnswerDetailed(q);
        return res.status === 'answered' && res.intent.id === 'tiep-nhan-moi'
          && tnStepsOk(res.text) && res.branches.length === 2
          && a.menuSuggestionsFor(q, res).length === 0;
      }));
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    const tnEntry = x.api.MENU_MAP_ENTRIES.find(e => e.title === 'Tiếp nhận khám bệnh');
    const suggBubble188 = x.api.appendChat('His 4.0', 'Câu hỏi chưa rõ.',
      { status: 'miss', kind: 'guide', question: 'tiếp nhận khám bệnh',
        menuSuggestions: [{ ...tnEntry, reason: 'gợi ý giả trong stub' }] });
    suggBtns(suggBubble188)[0].click();
    const tnPickMsg = [...x.api.chatMessages.values()].at(-1);
    t('1.8.8 bấm nút gợi ý Tiếp nhận khám bệnh trong stub: đúng 5 bước đã có + Highlight + 2 nhánh, không đường menu/chưa có hướng dẫn/Smart Menu chồng',
      tnStepsOk(tnPickMsg.text) && tnPickMsg.knowledgeReference === 'tiep-nhan-moi'
      && navBtns(last(x)).length === 1 && branchBtns(last(x)).length === 2
      && suggBtns(last(x)).length === 0,
      tnPickMsg.text);
    const clickSuggestion = (h, title) => {
      const entry = [...h.api.MENU_MAP_ENTRIES, ...h.api.ADMIN_MENU_ENTRIES]
        .find(e => e.title === title);
      h.api.showMenuSuggestion({ ...entry, reason: 'gợi ý giả trong stub' }, 'câu giả');
      return [...h.api.chatMessages.values()].at(-1);
    };
    const thuPhiPick = clickSuggestion(x, 'Thu viện phí bệnh nhân');
    const nxtPick = clickSuggestion(x, 'Tra cứu nhập xuất tồn liên thông');
    t('1.8.8 bấm gợi ý có ý định chung/tên trùng đúng (Thu viện phí, Tra cứu nhập xuất tồn liên thông): ra bước đã có, không chưa có hướng dẫn chi tiết',
      thuPhiPick.knowledgeReference === 'bot22-thanh-toan'
      && /^Bước 1\. Bấm Viện phí và bảo hiểm\./m.test(thuPhiPick.text)
      && /^Bước 2\. Bấm Thu viện phí bệnh nhân\./m.test(thuPhiPick.text)
      && /^Bước 5\. Bấm Lưu\./m.test(thuPhiPick.text)
      && nxtPick.knowledgeReference === 'lt-tra-cuu-nxt'
      && /^Bước 1\. Bấm Dược\./m.test(nxtPick.text) && /^Bước 3\. Bấm Tra cứu nhập xuất tồn liên thông\./m.test(nxtPick.text) && /^Bước 5\./m.test(nxtPick.text)
      && ![thuPhiPick, nxtPick].some(m => /chưa có hướng dẫn chi tiết|Đường menu:|- Bước/.test(m.text)),
      [thuPhiPick.text, nxtPick.text]);
    const xnPick = clickSuggestion(x, 'Xét nghiệm');
    const qrPick = clickSuggestion(x, 'Tra cứu thanh toán QR');
    t('1.8.9 menu không ý định chung: bước mở từng cấp menu đã biết + chưa có hướng dẫn trong form, không bịa bước form/Đường menu',
      /^Bước 1\. Bấm Cận lâm sàng & Module khác\./m.test(xnPick.text)
      && /^Bước 2\. Bấm Xét nghiệm\./m.test(xnPick.text)
      && !/^Bước 3\./m.test(xnPick.text)
      && /chưa có hướng dẫn trong form đã xác minh/.test(xnPick.text)
      && /^Bước 1\. Bấm /m.test(qrPick.text)
      && /chưa có hướng dẫn trong form đã xác minh/.test(qrPick.text)
      && /hỏi cụ thể thao tác cần làm/.test(qrPick.text)
      && ![xnPick, qrPick].some(m => /Đường menu:|→/.test(m.text)),
      [xnPick.text, qrPick.text]);
    t('1.8.8 FAQ thẻ thiếu bước không che ý định có bước; tên menu hành chính không khớp nhầm bước Sửa, sửa thật vẫn có bước',
      a.chatbotAnswerDetailed('Hướng dẫn Import Bệnh nhân hợp đồng').intent.id === 'import-ho-so'
      && /^Bước 7\. Đọc kết quả từng dòng\./m.test(a.chatbotAnswerDetailed('Hướng dẫn Import Bệnh nhân hợp đồng').text)
      && /chưa có đủ các bước/.test(a.chatbotAnswerDetailed('Hướng dẫn Quản lý thông tin hành chính bệnh nhân').text)
      && !/Bước 1\./.test(a.chatbotAnswerDetailed('Hướng dẫn Quản lý thông tin hành chính bệnh nhân').text)
      && a.chatbotAnswerDetailed('sửa thông tin hành chính').intent.id === 'cap-nhat-hanh-chinh'
      && a.chatbotAnswerDetailed('chỉnh thông tin bệnh nhân').intent.id === 'cap-nhat-hanh-chinh');
    const faqSteps188 = a.chatbotAnswerDetailed('Hướng dẫn Đăng ký lịch khám');
    const kbSteps188 = a.chatbotAnswerDetailed('gửi và phát hành hóa đơn điện tử');
    t('1.8.8 FAQ/KB có bước thật: cùng chuẩn Bước n. mỗi bước một dòng, không "- Bước"/"Bước n:"; KB không bước nói rõ',
      faqSteps188.hasSteps === true && /^Bước 1\. Truy xuất dữ liệu\./m.test(faqSteps188.text)
      && /^Bước 2\./m.test(faqSteps188.text)
      && /^Bước 1\. Mở menu thao tác/m.test(kbSteps188.text)
      && /<li>Bước 1\. Mở menu thao tác/.test(kbSteps188.html)
      && ![faqSteps188.text, kbSteps188.text].some(text => /- Bước \d|Bước \d:/.test(text))
      && /không ghi các bước thao tác đã xác minh/.test(a.chatbotAnswerDetailed('cách đăng ký lịch khám').text),
      [faqSteps188.text, kbSteps188.text]);
    x = load({ admin: true }); x.ctx.document.getElementById('chat-log');
    const mapKhoPick = clickSuggestion(x, 'Map thuốc vật tư vào kho');
    x = load(); x.ctx.document.getElementById('chat-log');
    const mapKhoEntry = x.api.ADMIN_MENU_ENTRIES.find(e => e.title === 'Map thuốc vật tư vào kho');
    x.api.showMenuSuggestion({ ...mapKhoEntry, reason: 'dựng tay trong stub' }, 'câu giả');
    const mapKhoNormal = [...x.api.chatMessages.values()].at(-1);
    const lockedEntry = x.api.ADMIN_MENU_ENTRIES.find(e => e.title === 'Cấu hình nghiệp vụ');
    x.api.showMenuSuggestion({ ...lockedEntry, reason: 'dựng tay trong stub' }, 'câu giả');
    t('1.9.3 gợi ý: map kho (danh mục) người thường và Admin đều ra bước; dựng tay menu Cấu hình hệ thống vẫn bị chặn, 0 bước/menuPath',
      mapKhoPick.knowledgeReference === 'admin-hmis-map-thuoc-kho'
      && /^Bước 1\./m.test(mapKhoPick.text)
      && mapKhoNormal.knowledgeReference === 'admin-hmis-map-thuoc-kho'
      && [...x.api.chatMessages.values()].at(-1).status === 'blocked'
      && ![...x.api.chatMessages.values()].at(-1).menuPath,
      [...x.api.chatMessages.values()].at(-1).text);
  }

  // ---- 1.8.9: tách từng cấp menu hoàn thiện + giao diện gọn ----
  {
    const g = load({ admin: true }); const ga = g.api;
    const all = [...ga.STEP_INTENTS, ...ga.ADMIN_INTENTS].filter(i => i.steps?.length);
    const stepLines = (text) => text.split('\n').filter(l => /^Bước \d+\./.test(l));
    const bodies = (text) => stepLines(text).map(l => l.replace(/^Bước \d+\. /, ''));
    const consecutive = (text) => stepLines(text).every((l, i) => Number(l.match(/^Bước (\d+)/)[1]) === i + 1);
    // Ngoại lệ duy nhất (từng mã + lý do ở AGENTS.md): tài liệu không có
    // menu chắc chắn / tổng quan nhiều màn hình / chức năng đang phát triển.
    const EXCEPTIONS = ['admin-lt-tram-dms', 'admin-lt-tram-menu', 'admin-lt-tram-tong', 'badn-ban-giao', 'bao-ho-tro'];
    const certain = all.filter(i => !i.shared && ga.intentNav(i));
    const shared = all.filter(i => i.shared);
    t('1.8.9 kiểm kê ý định có bước: 294 = 254 nav chắc chắn (gồm 5 Dược 1.9.1) + 35 shared + 5 ngoại lệ từng mã',
      all.length === 294 && certain.length === 254 && shared.length === 35
      && all.filter(i => !i.shared && !ga.intentNav(i)).map(i => i.id).sort().join() === EXCEPTIONS.join()
      && ga.intentNav(all.find(i => i.id === 'admin-lt-tram-kho-tuyen-duoi')).menuPath.join('>') === 'Danh mục>Danh mục dược>Danh mục kho'
      && ga.intentNav(all.find(i => i.id === 'admin-lt-tram-dong-bo-danh-muc')).menuPath.join('>') === 'Danh mục>Danh mục dược>Danh mục thuốc vật tư',
      [all.length, certain.length, shared.length]);
    const checkNav = (intent, q) => {
      const r = ga.stepIntentResult(intent, 0, q);
      const path = r.menuPath; if (!path) return `${intent.id}: thiếu nav`;
      const list = bodies(r.text);
      if (!consecutive(r.text) || stepLines(r.text).some(l => l.includes('→'))) return `${intent.id}: số/mũi tên`;
      const at = list.indexOf(`Bấm ${path[0]}.`);
      if (at < 0) return `${intent.id}: thiếu cấp 1`;
      for (let i = 1; i < path.length; i++) {
        const line = list[at + i] || '';
        const ok = i < path.length - 1
          ? line === `Đưa chuột vào ${path[i]} ▸ (menu cha có mũi tên) để mở menu con bên phải.`
          : line.startsWith(`Bấm ${path[i]}`) && (!path.slice(0, i).includes(path[i]) || line.includes('trong menu con đó'));
        if (!ok) return `${intent.id}: cấp ${i + 1} = ${line}`;
      }
      const skipped = ga.stepIntentResult(intent, intent.menuSteps || 1, q);
      const expected = list.filter((_, i) => i < at || i >= at + path.length);
      if (JSON.stringify(bodies(skipped.text)) !== JSON.stringify(expected) || !consecutive(skipped.text)) {
        return `${intent.id}: skip mất/thừa phần form`;
      }
      return '';
    };
    const navErrors = [...certain.map(i => checkNav(i, '')),
      ...shared.flatMap(i => [checkNav(i, 'khi khám'), checkNav(i, 'điều trị ngoại trú')])].filter(Boolean);
    t('1.8.9 TOÀN BỘ 254 ý định nav + 35 shared x 2 ngữ cảnh: từng cấp một Bước khớp menuPath, số liên tục, 0 mũi tên, đúng màn hình chỉ bỏ cấp menu',
      navErrors.length === 0, navErrors.slice(0, 5));
    t('1.8.9 shared không ngữ cảnh giữ bước gốc hai nơi; 5 ngoại lệ giữ bước gốc, không đoán nav',
      shared.every(i => { const r = ga.stepIntentResult(i, 0, ''); return !r.menuPath && /có ở cả hai nơi/.test(r.text) && consecutive(r.text); })
      && EXCEPTIONS.every(id => { const r = ga.stepIntentResult(all.find(i => i.id === id), 0, ''); return !r.menuPath && consecutive(r.text); }));
    const byId = (id, q = '') => ga.stepIntentResult(all.find(i => i.id === id), 0, q).text;
    t('1.8.9 mẫu từng phân hệ + điều kiện dính bước menu cũ không mất (Khám/BADN/XML/viện phí/dược/Dashboard/Admin/import/tab/shared)',
      /Bước 3\. Chọn đúng bệnh nhân rồi bấm Chỉ định dịch vụ\./.test(byId('h005-chi-dinh-cls'))
      && /Bước 3\. Bệnh nhân phải đã được tiếp nhận/.test(byId('badn-tao-moi'))
      && /Bước 3\. Tìm kiếm \(F3\) và chọn hồ sơ đã duyệt, rồi nhấn Cập nhật XML\./.test(byId('xml-tong'))
      && /Bước 2\. Bấm Thu viện phí bệnh nhân\./.test(byId('bot22-thanh-toan'))
      && /Bước 1\. Đăng nhập tài khoản ở trạm chính\.\nBước 2\. Bấm Dược\./.test(byId('lt-tram-duyet'))
      && /Bước 1\. Bấm Dashboard\.\nBước 2\. Bấm Báo cáo động\./.test(byId('dashboard-xem'))
      && /Bước 3\. Bấm Quản lý quyền trong menu con đó\./.test(byId('admin-hmis-quyen-menu'))
      && /Bước 3\. Bấm Import Bệnh nhân hợp đồng\./.test(byId('import-ho-so'))
      && /Bước 4\. Mở tab Danh sách bệnh nhân tiếp nhận\./.test(byId('in-phieu'))
      && /Bước 3\. Mở đúng bệnh nhân\/lượt khám\./.test(byId('cls-suat-an', 'khi khám')),
      byId('cls-suat-an', 'khi khám'));
    // FAQ toàn bộ theo tiêu đề (phiên Admin giả) + KB toàn bộ dữ liệu.
    let faqSteps = 0, faqBad = 0; const faqNav = [];
    for (const f of ga.FAQ_BANK.filter(f => Number(f.id.slice(4)) > 21)) {
      const r = ga.matchFaqBank(f.title, true);
      if (r?.hasSteps && r.faq === f.id) { faqSteps++; if (!consecutive(r.text)) faqBad++; if (r.menuPath) faqNav.push(f.id); }
    }
    t('1.8.9 FAQ toàn bộ: bước thật tới được theo tiêu đề đều liên tục; 14 FAQ đường menu đầy đủ trong bước/đầu mục khớp bản đồ được tách từng cấp + nav',
      faqSteps === 446 && faqBad === 0
      && faqNav.join() === 'FAQ-265,FAQ-269,FAQ-270,FAQ-303,FAQ-305,FAQ-685,FAQ-686,FAQ-766,FAQ-767,FAQ-768,FAQ-769,FAQ-770,FAQ-771,FAQ-772'
      && /Bước 2\. Đưa chuột vào Cấu hình hệ thống/.test(ga.matchFaqBank('Hướng dẫn quản lý cấu hình?', true).text),
      [faqSteps, faqBad, faqNav]);
    const kb = ga.CHATBOT_DOCS.map(d => ga.shortKbParts(d));
    t('1.8.9 KB toàn bộ 1015: 387 có bước thật, 628 không bước (không bịa); chỉ tách khi bước chứa đúng đường menu ngay đầu bước',
      ga.CHATBOT_DOCS.length === 1015 && kb.filter(s => s.steps.length).length === 387
      && kb.filter(s => !s.steps.length).length === 628
      && ga.expandStepsForMenu(['Vào Ngoại trú → Khám bệnh, chọn bệnh nhân.'], ['Ngoại trú', 'Khám bệnh'], true).steps.length === 3
      && ga.expandStepsForMenu(['Có thể quản lý trong Danh mục > Danh mục gói kê nhanh Ảnh minh họa'], ['Danh mục', 'Danh mục gói kê nhanh'], true) === null);
    // Gợi ý toàn bộ bản đồ (Admin giả thấy cả hai danh sách).
    g.ctx.document.getElementById('chat-log');
    const entries = [...ga.MENU_MAP_ENTRIES, ...ga.ADMIN_MENU_ENTRIES];
    let suggBad = [];
    for (const e of entries) {
      ga.showMenuSuggestion({ ...e, reason: 'giả' }, 'câu giả');
      const m = [...ga.chatMessages.values()].at(-1);
      if (!stepLines(m.text).length || !consecutive(m.text) || /Đường menu:/.test(m.text)
          || stepLines(m.text).some(l => l.includes('→'))) suggBad.push(e.title);
      if (/chưa có hướng dẫn trong form/.test(m.text)
          && JSON.stringify(bodies(m.text)) !== JSON.stringify(ga.menuLevelSteps(e.menuPath))) suggBad.push(`${e.title}: bước menu lệch`);
    }
    t('1.8.9 TOÀN BỘ 188 gợi ý menu: bước liên tục, 0 mũi tên/Đường menu; chưa có form thì đúng từng cấp menuPath',
      entries.length === 188 && suggBad.length === 0, suggBad.slice(0, 5));
    const u = load(); u.ctx.document.getElementById('chat-log');
    const bh = u.api.MENU_MAP_ENTRIES.find(e => e.title === 'Duyệt bảo hiểm');
    u.api.showMenuSuggestion({ ...bh }, 'câu giả');
    t('1.8.9 bấm Duyệt bảo hiểm: Bước 1-2 từng cấp + chưa có hướng dẫn trong form, mời hỏi thao tác cụ thể',
      /Bước 1\. Bấm Viện phí và bảo hiểm\.\nBước 2\. Bấm Duyệt bảo hiểm\./.test([...u.api.chatMessages.values()].at(-1).text)
      && /chưa có hướng dẫn trong form/.test([...u.api.chatMessages.values()].at(-1).text));
    // Sửa nốt sau probe web: hỏi vị trí trực tiếp từng bị kho dự phòng
    // trình bày "nằm ở menu A → B". Lái toàn bộ entries qua đúng câu hỏi
    // vị trí (không chỉ hàm): 101 thường ở phiên thường, 87 Admin ở
    // phiên Admin giả.
    const checkLocation = (api, e) => {
      const r = api.chatbotAnswerDetailed(`${e.title} ở đâu`);
      const list = bodies(r.text || ''), ms = api.menuLevelSteps(e.menuPath);
      const at = list.indexOf(ms[0]);
      const okMenu = at >= 0 && ms.every((step, i) => list[at + i] === step
        || (i === ms.length - 1 && list[at + i]?.startsWith(`Bấm ${e.menuPath.at(-1)}`)));
      return r.status === 'answered' && r.menuPath?.join('|') === e.menuPath.join('|')
        && okMenu && consecutive(r.text)
        && !stepLines(r.text).some(l => /→|🡪/.test(l))
        && !/nằm ở menu|Đường dẫn:/.test(r.text) ? '' : `${e.title}: ${r.status} ${r.menuPath} ${(r.text || '').slice(0, 120)}`;
    };
    const locNormal = load(); const locBadNormal = locNormal.api.MENU_MAP_ENTRIES
      .map(e => checkLocation(locNormal.api, e)).filter(Boolean);
    const locBadAdmin = ga.ADMIN_MENU_ENTRIES.map(e => checkLocation(ga, e)).filter(Boolean);
    t('1.8.9 sửa nốt TOÀN BỘ vị trí: 101 menu thường (phiên thường) + 87 Admin (phiên Admin giả) hỏi "<tên> ở đâu" đều từng cấp một Bước khớp menuPath, liên tục, 0 mũi tên/Đường dẫn',
      locNormal.api.MENU_MAP_ENTRIES.length === 101 && ga.ADMIN_MENU_ENTRIES.length === 87
      && locBadNormal.length === 0 && locBadAdmin.length === 0,
      [...locBadNormal, ...locBadAdmin].slice(0, 5));
    t('1.9.3 cổng 3 nhóm: người thường hỏi vị trí 87 menu Admin cũ — 66 mục đã mở ra đúng menuPath, 21 mục khóa bị chặn/0 menuPath khóa; mục thường không bị chặn oan',
      locNormal.api.ADMIN_MENU_ENTRIES.filter(e => locNormal.api.lockedMenuPath(e.menuPath)).length === 21
      && locNormal.api.ADMIN_MENU_ENTRIES.every(e => { const r = locNormal.api.chatbotAnswerDetailed(`${e.title} ở đâu`);
        return locNormal.api.lockedMenuPath(e.menuPath)
          ? r.status === 'blocked' && r.menuPath?.join('|') !== e.menuPath.join('|')
          : r.menuPath?.join('|') === e.menuPath.join('|'); })
      && /Bước 3\. Bấm Quản lý phòng thực hiện CLS\./.test(locNormal.api.chatbotAnswerDetailed('Quản lý phòng thực hiện CLS ở đâu').text)
      && /Bước 2\. Bấm Ký số và xuất danh mục BHYT\./.test(locNormal.api.chatbotAnswerDetailed('Ký số và xuất danh mục BHYT ở đâu').text));
    const locSamples = ['duyet bao hiem o dau', 'tìm menu Duyệt bảo hiểm', 'chỉ đường Duyệt bảo hiểm',
      'cách vào Duyệt bảo hiểm', 'vào Duyệt bảo hiểm như thế nào', 'mở chức năng Duyệt bảo hiểm',
      'highlight Duyệt bảo hiểm', 'Duyệt bảo hiểm nằm chỗ nào'];
    locNormal.ctx.document.getElementById('chat-log');
    const locBubble = locNormal.api.appendChat('His 4.0',
      locNormal.api.chatbotAnswerDetailed('duyet bao hiem o dau').text,
      locNormal.api.chatbotAnswerDetailed('duyet bao hiem o dau'));
    t('1.8.9 sửa nốt mẫu Duyệt bảo hiểm/Xét nghiệm/Tiếp nhận: mọi cách hỏi vị trí ra Bước 1-2 + nút nav, chưa có form nói ngắn; Tiếp nhận nguyên vẹn 5 bước + nhánh',
      locSamples.every(q => /Bước 1\. Bấm Viện phí và bảo hiểm\.\nBước 2\. Bấm Duyệt bảo hiểm\./.test(locNormal.api.chatbotAnswerDetailed(q).text))
      && /chưa có hướng dẫn trong form đã xác minh/.test(locNormal.api.chatbotAnswerDetailed('duyet bao hiem o dau').text)
      && /Bước 1\. Bấm Cận lâm sàng & Module khác\.\nBước 2\. Bấm Xét nghiệm\./.test(locNormal.api.chatbotAnswerDetailed('xét nghiệm ở đâu').text)
      && navBtns(locBubble).length === 1
      && (() => { const r = locNormal.api.chatbotAnswerDetailed('tiếp nhận khám bệnh ở đâu');
        return r.intent.id === 'tiep-nhan-moi' && stepLines(r.text).length === 5
          && /Bước 4\. Bấm Nhập mới \(F5\)/.test(r.text) && /Bước 5\. Bấm Lưu \(F4\)\./.test(r.text)
          && r.branches.length === 2; })());
    const replyLoc = locNormal.api.replyContextResult('tôi không thấy menu này',
      { title: 'Duyệt bảo hiểm', menuPath: ['Viện phí và bảo hiểm', 'Duyệt bảo hiểm'], route: '/x-gia' });
    t('1.8.9 sửa nốt replyContextResult: từng cấp một Bước + nav, 0 mũi tên; tin Admin đã trích không mở lại khi phiên khóa',
      /Bước 1\. Bấm Viện phí và bảo hiểm\.\nBước 2\. Bấm Duyệt bảo hiểm\./.test(replyLoc.text)
      && !replyLoc.text.includes('→') && replyLoc.route === '/x-gia'
      && locNormal.api.replyContextResult('không thấy menu này',
        { title: 'x', menuPath: ['Danh mục', 'x'], admin: true }) === null);
    const faqById = (id) => ga.matchFaqBank(ga.FAQ_BANK.find(f => f.id === id).title, true);
    const kbTheKho = locNormal.api.chatbotAnswerDetailed('tra cứu thẻ kho');
    t('1.8.9 sửa nốt FAQ/KB path: đầu FAQ khớp/không khớp bản đồ và chuỗi form, bước Đường dẫn/Nhấn menu đều tách; KB không hiện Đường dẫn thô/🡪',
      /Bước 1\. Bấm Dược\.\nBước 2\. Đưa chuột vào Tra cứu/.test(faqById('FAQ-265').text)
      && faqById('FAQ-265').menuPath.join('>') === 'Dược>Tra cứu>Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh'
      && /Bước 1\. Bấm Nội trú\./.test(faqById('FAQ-456').text) && !faqById('FAQ-456').text.includes('→')
      && /Bước 1\. Từ màn hình danh sách phiếu\.\nBước 2\. Chọn 1 phiếu cần bổ sung\./.test(faqById('FAQ-876').text)
      && /Bước 1\. Bấm Viện phí và bảo hiểm\.\nBước 2\. Bấm Thu viện phí bệnh nhân\./.test(faqById('FAQ-153').text)
      && /Bấm Khám sức khỏe\.\nBước 4\. Bấm KSK cán bộ\./.test(faqById('FAQ-146').text)
      && !/Đường dẫn:|🡪/.test(kbTheKho.text) && !/Đường dẫn:|🡪/.test(kbTheKho.html)
      && ga.CHATBOT_DOCS.every(d => !/Đường dẫn:/.test(ga.formatKbAnswer(d))));
    t('1.8.9 sửa nốt MSG/param/screen: MSG có nav không chữ đường menu, toàn bộ param từng cấp, nhãn màn hình trong chat không mũi tên',
      ga.HIS_MESSAGES.every(m => !ga.msgResult(m).text.includes('→'))
      && ga.HIS_PARAMS.every(p => { const r = ga.paramResult(p);
        return /Bước 1\. Bấm Danh mục\./.test(r.text) && !stepLines(r.text).some(l => l.includes('→')); })
      && locNormal.api.errorMenuLabel('/new/his/vien-phi/duyet-bao-hiem') === 'Bạn đang ở chức năng Duyệt bảo hiểm.'
      && !locNormal.api.chatbotAnswerDetailed('lịch sử KCB trong tỉnh').text.includes('→'));
    const screenStub = load({ tabs: [HIS_TAB], screenRoute: '/new/his/vien-phi/duyet-bao-hiem' });
    await screenStub.api.askChatbot('màn hình này là gì');
    const shortcutStub = load({ tabs: [HIS_TAB] });
    await shortcutStub.api.askChatbot('khám bệnh thao tác như thế nào');
    const metaBubble = locNormal.api.appendChat('His 4.0', 'Câu hỏi chưa rõ.',
      { status: 'miss', kind: 'guide', question: 'câu giả',
        menuSuggestions: [{ ...bh, reason: 'giả' }] });
    t('1.8.9 sửa nốt Screen/lối tắt thật trong stub + mũi tên giữ có lý do (meta Smart Menu, kết quả form HDSD, ngoại lệ admin-lt-tram-menu)',
      /Bạn đang ở chức năng Duyệt bảo hiểm\./.test(last(screenStub).innerHTML)
      && !last(screenStub).innerHTML.includes('→') && navBtns(last(screenStub)).length === 1
      && /Bước 1\. Bấm Ngoại trú\./.test(last(shortcutStub).innerHTML)
      && /Bước 2\. Bấm Khám bệnh\./.test(last(shortcutStub).innerHTML)
      && metaBubble.all().some(e => String(e.className).includes('menu-suggestion-meta') && e.textContent.includes(' → '))
      && /nhập điều kiện tìm kiếm → nhấn Tìm kiếm/.test(faqById('FAQ-224').text)
      && /Quản trị hệ thống →/.test(byId('admin-lt-tram-menu')));
    // Giao diện Cài đặt: HTML tĩnh + toggle phiên giả.
    const html = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
    const adminIds = ['screen-section', 'ai-section', 'unanswered-section', 'feedback-section'];
    t('1.8.9 Cài đặt: 0 Quick Actions/Bản đồ menu/ghi chú muted không id; 4 mục quản trị hidden sẵn, người thường chỉ Cấu hình hỗ trợ, 0 mục Cập nhật/Kiểm tra ngay',
      !/Quick Actions|data-chat-q|Bản đồ menu HIS|his-map|ban-do\.html/.test(html)
      && !/<p class="muted">/.test(html)
      && adminIds.every(id => new RegExp(`id="${id}" hidden`).test(html))
      && /Cấu hình hỗ trợ/.test(html) && !/Cập nhật addon|Kiểm tra ngay|update-url|update-check-now/.test(html)
      && !/Google Sheets|cần mở Admin/.test(html));
    const ui = load(); ui.ctx.document.getElementById('chat-log'); ui.api.renderAdminBadge();
    const shown = () => ['screen-section', 'ai-section', 'feedback-section'].map(id => ui.els[id].hidden);
    const normalHidden = shown();
    ui.state.admin = true; ui.api.renderAdminBadge(); const adminShown = shown();
    ui.state.admin = false; ui.api.renderAdminBadge();
    t('1.8.9 mục quản trị: người thường ẩn, phiên Admin giả hiện đủ, khóa/hết hạn ẩn lại ngay (unanswered-section cùng danh sách toggle trong code)',
      normalHidden.every(Boolean) && adminShown.every(v => v === false) && shown().every(Boolean)
      && /'screen-section', 'ai-section', 'unanswered-section', 'feedback-section'/
        .test(fs.readFileSync(path.join(EXT, 'chatbot.js'), 'utf8')));
    t('1.8.9 dữ liệu menu/chatbot giữ nguyên sau khi bỏ mục Bản đồ trong Cài đặt',
      ga.MENU_MAP_ENTRIES.length === 101 && ga.ADMIN_MENU_ENTRIES.length === 87
      && fs.existsSync(path.join(EXT, 'BAN-DO-MENU-HIS.md'))
      && !fs.existsSync(path.join(EXT, 'ban-do.html')) && !fs.existsSync(path.join(EXT, 'ban-do.js')));
  }

  // ---- 1.8.10: Điều trị ngoại trú chung + Khám bệnh chi tiết + đơn thuốc ----
  {
    const x = load(); const a = x.api;
    const lines = (t) => t.split('\n').filter(l => /^Bước \d+\./.test(l));
    const cont = (t) => lines(t).every((l,i) => Number(l.match(/^Bước (\d+)/)[1]) === i+1);
    const general = ['điều trị ngoại trú','hướng dẫn điều trị ngoại trú','khám điều trị ngoại trú',
      'dieu tri ngoai tru','huong dan dieu tri ngoai tru','quy trình điều trị ngoại trú',
      'cách điều trị ngoại trú','điều trị ngoại trú thế nào','điều trị ngoại trú ở đâu'];
    const rs = general.map(q => [q, a.chatbotAnswerDetailed(q)]);
    t('1.8.10 câu chung Điều trị ngoại trú: ý định tổng quát từng cấp menu + 3 nhánh, không kho/BHXH/Smart Menu',
      rs.every(([q,r]) => r.intent?.id === 'h006-tong-quat' && r.status === 'answered' && cont(r.text)
        && r.menuPath.join('>') === 'Điều trị ngoại trú>Điều trị ngoại trú'
        && /^Bước 1\. Bấm Điều trị ngoại trú\.$/m.test(r.text)
        && /^Bước 2\. Bấm Điều trị ngoại trú trong menu con đó \(danh sách bệnh nhân\)\.$/m.test(r.text)
        && r.branches?.length === 3 && !/Nghỉ hưởng BHXH|không ghi các bước|Addon dừng/i.test(r.text)
        && a.menuSuggestionsFor(q, r).length === 0),
      rs.map(([q,r]) => [q,r.intent?.id,r.title]));
    const specific = [['mở đợt điều trị ngoại trú','h006-mo-dot'],['bệnh nhân chờ nhập khoa','h006-cho-nhap-khoa'],
      ['chỉ định CLS đợt điều trị','h006-chi-dinh-cls'],['kết thúc bệnh án điều trị ngoại trú','h006-ket-thuc-benh-an'],
      ['mở lại bệnh án đã kết thúc','h006-mo-lai-benh-an'],['giấy nghỉ hưởng BHXH','h005-nghi-bhxh']];
    t('1.8.10 câu cụ thể không bị ý định tổng quát nuốt; 0 Bước Addon dừng ở menu/danh sách',
      specific.every(([q,id]) => a.chatbotAnswerDetailed(q).intent?.id === id)
      && [...a.STEP_INTENTS, ...a.ADMIN_INTENTS].filter(i=>i.steps?.length)
        .every(i => !lines(a.stepIntentResult(i,0,'khi khám').text).some(l=>/addon dừng/i.test(l))),
      specific.map(([q])=>a.chatbotAnswerDetailed(q).intent?.id));
    const labels = { topMenu:'Ngoại trú', tab:'Danh sách khám bệnh',
      examSections:['Kết quả khám tổng hợp','Khám lâm sàng','Chỉ định dịch vụ CLS','Chỉ định thuốc, vật tư','Xử trí khám bệnh','In ấn'],
      examSection:'Chỉ định dịch vụ CLS' };
    const rec = a.recognizeHisRoute('/new/his/ngoaitru/kb/route-chi-tiet-gia', labels);
    const noTab = a.recognizeHisRoute('/route-gia', { ...labels, tab:'' });
    t('1.8.10 dự phòng nhãn Khám bệnh chi tiết (giả): tổ hợp đủ chắc + mục CLS; nhãn yếu/sai menu không đoán',
      rec.entry?.title === 'Khám bệnh' && rec.matchedBy === 'labels' && rec.section === 'Chỉ định dịch vụ CLS'
      && a.screenDisplayName(rec) === 'Khám bệnh • Chỉ định dịch vụ CLS' && noTab.entry?.title === 'Khám bệnh'
      && !a.recognizeHisRoute('/route-gia',{topMenu:'Ngoại trú',tab:'',examSections:['In ấn'],examSection:'In ấn'}).entry
      && !a.recognizeHisRoute('/route-gia',{...labels,topMenu:'Dược'}).entry
      && /EXAM_SECTIONS/.test(fs.readFileSync(path.join(EXT,'highlight.js'),'utf8')));
    const bare = a.chatbotAnswerDetailed('đơn thuốc');
    t('1.8.10 đơn thuốc không ngữ cảnh hỏi nhánh; kê đơn rõ vào Khám; tra cứu Dược/kho vẫn Dược',
      bare.status === 'ambiguous' && bare.branches?.length === 2 && !/Tra cứu phiếu nhập xuất/.test(bare.text)
      && ['kê đơn','kê đơn thuốc','ke don thuoc'].every(q=>a.chatbotAnswerDetailed(q).intent?.id==='h005-chi-dinh-thuoc-vat-tu')
      && ['tra cứu đơn thuốc ở dược','tra cứu đơn thuốc trong kho'].every(q=>/Dược/.test(a.chatbotAnswerDetailed(q).title||'')),
      [bare.status,bare.title]);
    const examStub = load({ tabs:[HIS_TAB], screenRoute:'/new/his/ngoaitru/kb/route-chi-tiet-gia', navLabels:labels });
    await examStub.api.askChatbot('đơn thuốc');
    t('1.8.10 đơn thuốc khi đang ở Khám bệnh (stub nhãn giả): kê thuốc từng bước, không tra cứu kho',
      /Bước 1\. Bấm Ngoại trú\./.test(last(examStub).innerHTML)
      && /Chỉ định thuốc/.test(last(examStub).innerHTML)
      && !/Tra cứu phiếu nhập xuất/.test(last(examStub).innerHTML), last(examStub).innerHTML);
  }

  // ---- 1.9.1: gộp an toàn Dược/lỗi/route, nền local 1.8.10 ----
  {
    const x=load(); const a=x.api;
    const duoc=[['xuất dược','duoc-duyet-phat-ngoai-tru','Dược>Duyệt phát thuốc ngoại trú','/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ds-phieu-ngtru'],
      ['nhập thuốc từ nhà cung cấp','duoc-nhap-nha-cung-cap','Dược>Nhập kho>Nhập xuất thuốc vật tư từ nhà cung cấp','/new/his/duoc/nhap-xuat-nha-cung-cap'],
      ['xuất trả nhà cung cấp','duoc-xuat-tra-nha-cung-cap','Dược>Nhập kho>Nhập xuất thuốc vật tư từ nhà cung cấp','/new/his/duoc/nhap-xuat-nha-cung-cap'],
      ['hoàn trả kho khác','duoc-nhap-xuat-kho-khac','Dược>Điều chuyển giữa các kho>Nhập xuất từ kho khác','/new/his/duoc/nhap-xuat/nhap-kho-khac'],
      ['xuất hủy thuốc','duoc-xuat-khac-huy','Dược>Xuất kho>Xuất khác, xuất hủy thuốc vật tư','/new/his/duoc/nhap-xuat/xuat-khac-huy']];
    t('1.9.1 Dược E5/E7/E8/E9 đúng nhãn/route bản đồ thật, bước từng cấp, nút DMS chỉ ở Lưu ý',
      duoc.every(([q,id,path,route])=>{const r=a.chatbotAnswerDetailed(q);return r.intent?.id===id&&r.menuPath.join('>')===path&&r.route===route&&/^Bước 1\. Bấm Dược\.$/m.test(r.text)&&!/Duyệt thuốc, vật tư bệnh nhân/.test(r.text)})
      && /Duyệt phát/.test(a.chatbotAnswerDetailed('xuất dược').text)
      && !a.chatbotAnswerDetailed('xuất dược').text.split('\n').filter(l=>/^Bước/.test(l)).some(l=>/Chấp nhận|Duyệt phiếu/.test(l)),
      duoc.map(([q])=>a.chatbotAnswerDetailed(q).intent?.id));
    const chung=a.chatbotAnswerDetailed('xuất thuốc');
    t('1.9.1 xuất thuốc trần có 4 nút nhánh thật, không Smart Menu chồng; báo cáo/tra cứu/liên thông không bị nuốt',
      chung.status==='ambiguous'&&chung.branches?.length===4&&a.menuSuggestionsFor('xuất thuốc',chung).length===0
      && a.chatbotAnswerDetailed('báo cáo xuất nhập tồn').intent?.id==='faq-bao-cao-xuat-nhap-ton'
      && !/^duoc-/.test(a.chatbotAnswerDetailed('tra cứu đơn thuốc ở dược').intent?.id||'')
      && !/^duoc-/.test(a.chatbotAnswerDetailed('hoàn trả liên thông trạm').intent?.id||''));
    const loi=a.chatbotAnswerDetailed('xử lý lỗi');
    t('1.9.1 lỗi chung: nút nhánh, giới hạn iframe/popup đã đóng, che dữ liệu; lỗi cụ thể vẫn cụ thể',
      loi.intent?.id==='xu-ly-loi-chung'&&loi.kind==='error'&&loi.branches?.length===2
      && /iframe/.test(loi.text)&&/che tên/.test(loi.text)
      && a.chatbotAnswerDetailed('mất kết nối khi lưu không biết đã lưu chưa').intent?.id==='mat-ket-noi-khi-luu');
    t('1.9.1 nhận diện: route kb + tiêu đề CLS; nhãn chung/tiêu đề một mình không đoán; DTNT dtnt khác mo-dtnt, anh em lạ null',
      a.recognizeHisRoute('/new/his/ngoaitru/kb/chi-tiet-gia',{formTitle:'Chỉ định dịch vụ CLS'}).section==='Chỉ định dịch vụ CLS'
      && !a.recognizeHisRoute('/x-gia',{formTitle:'Chỉ định dịch vụ CLS'}).entry
      && ['Danh sách phiếu','Khám sức khỏe','In ấn'].every(l=>!a.recognizeHisRoute('/x-gia',{topMenu:'Ngoại trú',examSections:[l],examSection:l}).entry)
      && a.recognizeHisRoute('/new/his/dieu-tri-ngoai-tru/dtnt/chi-tiet-gia').entry?.title==='Điều trị ngoại trú'
      && a.recognizeHisRoute('/new/his/dieu-tri-ngoai-tru/mo-dtnt/chi-tiet-gia').entry?.title==='Mở điều trị ngoại trú'
      && !a.recognizeHisRoute('/new/his/dieu-tri-ngoai-tru/man-la').entry);
    const cu=load({tabs:[HIS_TAB],contentVersion:null});
    const trangThai=await cu.api.refreshHisStatus();
    t('1.9.1 content script cũ (ping không version): không tiêm chồng, không tự reload, báo lưu rồi tải lại; manifest không all_frames',
      trangThai==='stale'&&cu.state.injections.length===0
      && /lưu dữ liệu đang nhập rồi tải lại/.test(cu.els['his-status'].textContent)
      && !/all_frames/.test(fs.readFileSync(path.join(EXT,'manifest.json'),'utf8'))
      && /chrome\.runtime\.getManifest\(\)/.test(fs.readFileSync(path.join(EXT,'highlight.js'),'utf8'))
      && !/version: '1\.9\.\d+-test'/.test(fs.readFileSync(path.join(EXT,'highlight.js'),'utf8')));
    const dung=load({tabs:[{...HIS_TAB,url:'https://gia-lap.vnpthis.vn/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ds-phieu-ngtru'}],screenRoute:'/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ds-phieu-ngtru'});
    await dung.api.askChatbot('cấp phát thuốc ngoại trú');
    t('1.9.1 đang đúng route Dược vẫn còn nút điều hướng; 6 mục trái khám không thành menu 3 cấp',
      navBtns(last(dung)).length===1
      && !a.STEP_INTENTS.some(i=>a.intentNav(i)?.menuPath?.length===3&&a.intentNav(i).menuPath[1]==='Khám bệnh'));
  }

  // ---- 1.9.2: nhu cầu tự nhiên + ngữ cảnh phiên + kiểm tra kết quả ----
  {
    const need=(q,adm)=>load({admin:!!adm}).api.chatbotAnswerDetailed(q);
    t('1.9.2 nhu cầu không mớm menu tới ý định chọn lọc (viện phí/dược/XN/giấy BHXH/XML/Dashboard, không dấu, lỗi gõ nhẹ)',
      need('Người bệnh muốn thanh toán thì tôi phải thao tác thế nào?').intent?.id==='bot22-thanh-toan'
      && need('Thuốc mới giao tới kho, tôi nhập vào máy ra sao?').intent?.id==='duoc-nhap-nha-cung-cap'
      && need('Mẫu máu đã tới phòng xét nghiệm, tôi nhận mẫu trên máy thế nào?').intent?.id==='h013-xn-tiep-nhan-benh-pham'
      && need('Người bệnh cần giấy nghỉ để hưởng bảo hiểm xã hội, tôi làm trên máy sao?').intent?.id==='h005-nghi-bhxh'
      && need('Tôi muốn xem ai đã sửa dữ liệu bảo hiểm trước đó, tra ở đâu?').intent?.id==='xml-log'
      && need('Tôi muốn xem số liệu 7 ngày qua thay vì hôm nay, đổi thế nào?').intent?.id==='dashboard-chon-ky'
      && need('benh nhan mang the bao hiem den dang ky kham thi nhap the nao').intent?.id==='bot22-tiep-nhan-bhyt'
      && need('tìm phiếu xét nghien').intent?.id==='h013-xn-tim-phieu'
      && need('Nhân viên mới chưa thấy phần việc của mình, tôi cấp quyền thế nào?',true).intent?.id==='admin-hmis-phan-quyen-chuc-nang');
    t('1.9.2 precision: vị trí thuần/FAQ tranh chấp/đơn thuốc trần/xuất thuốc/lâm sàng/Admin không bị lớp nhu cầu nuốt; kết quả chung hỏi nhánh, 0 Smart Menu chồng',
      /Bước 2\. Bấm Xét nghiệm\./.test(need('xét nghiệm ở đâu').text)
      && need('Hướng dẫn danh sách bệnh nhân?').status==='ambiguous'
      && need('đơn thuốc').status==='ambiguous' && need('xuất thuốc').branches?.length===4
      && need('báo cáo xuất nhập tồn').intent?.id==='faq-bao-cao-xuat-nhap-ton'
      && need('bệnh nhân đau bụng thì kê thuốc gì').intent?.id!=='h005-chi-dinh-thuoc-vat-tu'
      && !need('cấp quyền chức năng cho nhân viên').intent?.id?.startsWith('admin-')
      && (()=>{const x=load();const r=x.api.chatbotAnswerDetailed('tôi cần nhập kết quả');return r.status==='ambiguous'&&r.branches?.length===2&&x.api.menuSuggestionsFor('tôi cần nhập kết quả',r).length===0})());
    const c=load(); const ca=c.api;
    ca.chatbotAnswerDetailed('tiếp nhận bệnh nhân BHYT');
    const mo=ca.chatbotAnswerDetailed('đã mở màn hình rồi, tiếp theo làm gì?');
    const nut=ca.chatbotAnswerDetailed('không thấy nút đó thì sao?');
    const luu=ca.chatbotAnswerDetailed('đã lưu rồi, kiểm tra kết quả thế nào?');
    t('1.9.2 ngữ cảnh phiên: đã mở màn hình/không thấy nút/đã lưu giữ đúng ý định, form không lặp menu, không bịa trạng thái; không ghi storage',
      [mo,nut,luu].every(r=>r.intent?.id==='bot22-tiep-nhan-bhyt'&&r.menuPath?.length===3)
      && /Nhập mới \(F5\)/.test(mo.text) && !/^Bước 1\. Bấm Ngoại trú/m.test(mo.text)
      && /quyền|chưa được cấp/.test(nut.text) && /không tự đoán/.test(nut.text)
      && /đối chiếu/.test(luu.text) && Object.keys(c.state.store).length===0 && c.state.fetchCalls===0,
      [mo.text,nut.text,luu.text]);
    t('1.9.2 câu rõ thoát ngữ cảnh cũ; xóa ngữ cảnh thì câu mơ hồ hỏi rõ, không đoán',
      ca.chatbotAnswerDetailed('Người bệnh muốn thanh toán thì thao tác thế nào?').intent?.id==='bot22-thanh-toan'
      && (ca.clearChatContext(), (()=>{const r=ca.chatbotAnswerDetailed('đã lưu rồi, kiểm tra kết quả thế nào?');return r.status==='ambiguous'&&!r.intent&&/đang làm chức năng nào/.test(r.text)})()));
    const x2=load(); x2.api.chatbotAnswerDetailed('Hồ sơ đã duyệt bảo hiểm nhưng sai thông tin, tôi sửa dữ liệu gửi bảo hiểm sao?');
    t('1.9.2 xuyên suốt XML theo ngữ cảnh: sửa ô -> lưu -> lịch sử ai đã sửa',
      x2.api.chatbotAnswerDetailed('Đã mở được rồi, tôi sửa đúng ô bị sai thế nào?').intent?.id==='xml-sua-o'
      && x2.api.chatbotAnswerDetailed('Sửa xong rồi, tôi lưu lại thế nào?').intent?.id==='xml-luu'
      && x2.api.chatbotAnswerDetailed('Tôi muốn xem lại lịch sử ai đã sửa, tra ở đâu?').intent?.id==='xml-log');
    const x3=load(); x3.api.chatbotAnswerDetailed('mở đợt điều trị ngoại trú');
    t('1.9.2 ngữ cảnh phân nhánh CLS điều trị ngoại trú; chọn nhầm/không quyền theo chức năng đang nói',
      x3.api.chatbotAnswerDetailed('Đợt đã mở, tôi cần cho làm thêm xét nghiệm, bấm đâu?').intent?.id==='h006-chi-dinh-cls'
      && /không tự xóa|hồ sơ trùng/.test(x3.api.chatbotAnswerDetailed('chọn nhầm rồi thì sao?').text)
      && /quản trị HIS/.test(x3.api.chatbotAnswerDetailed('không có quyền thì sao?').text));

    t('1.9.2 XV câu ngắn/viết tắt: ĐK khám, chuyển PK, giấy BHXH, sửa BN, kê đơn, KQ XN; lưu rồi không thấy không ngữ cảnh hỏi một câu ngắn',
      need('ĐK khám sao?').intent?.id==='tiep-nhan-moi'
      && need('Tiếp nhận BN mới ở đâu?').intent?.id==='tiep-nhan-moi'
      && need('Chuyển PK làm thế nào?').intent?.id==='h005-chuyen-phong-kham-chinh-them'
      && need('In giấy nghỉ BHXH ở đâu?').intent?.id==='h005-nghi-bhxh'
      && need('Sửa thông tin BN thế nào?').intent?.id==='cap-nhat-hanh-chinh'
      && need('Kê đơn ở đâu?').intent?.id==='h005-chi-dinh-thuoc-vat-tu'
      && need('Xem kết quả XN ở đâu?').intent?.id==='h013-xn-tim-phieu'
      && (()=>{const r=need('Lưu rồi mà không thấy?');return r.status==='ambiguous'&&r.text.split('\n').length===1&&/chức năng nào/.test(r.text)})());
    const xv=load();
    const hoi=xv.api.chatbotAnswerDetailed('chuyển bệnh nhân');
    t('1.9.2 XV mơ hồ: một câu hỏi ngắn + 3 nút nhánh có căn cứ; trả lời ngắn tiếp đúng nhánh, không nhắc lại câu đầu',
      hoi.status==='ambiguous'&&hoi.text.split('\n').length===1&&hoi.branches?.length===3
      && xv.api.chatbotAnswerDetailed('phòng khám').intent?.id==='h005-chuyen-phong-kham-chinh-them'
      && need('chuyển viện').intent?.id==='h005-xu-tri-chuyen-vien', hoi.text);
    const xv2=load(); xv2.api.chatbotAnswerDetailed('ĐK khám BN mới ở đâu?');
    const vao=xv2.api.chatbotAnswerDetailed('Vào rồi.');
    const nhapXong=xv2.api.chatbotAnswerDetailed('Nhập xong.');
    const luuDau=xv2.api.chatbotAnswerDetailed('Lưu ở đâu?');
    t('1.9.2 XV hội thoại ngắn: Vào rồi -> phần nhập, Nhập xong -> lưu, Lưu ở đâu -> chỉ nút lưu + kiểm tra, không lặp menu/toàn bộ',
      /Nhập mới \(F5\)/.test(vao.text)&&!/Ngoại trú/.test(vao.text)
      && /Bấm Lưu \(F4\)/.test(nhapXong.text)
      && luuDau.text.split('\n').length===2&&/Bấm Lưu \(F4\)/.test(luuDau.text)&&/Kiểm tra:/.test(luuDau.text),
      [vao.text,nhapXong.text,luuDau.text]);
    const tn=need('tiếp nhận khám bệnh');
    t('1.9.2 kiểm tra kết quả là dòng riêng: Tiếp nhận vẫn đúng 5 Bước; kho đã có kiểm tra riêng thì không nhân đôi',
      tn.text.split('\n').filter(l=>/^Bước \d+\./.test(l)).length===5
      && /Kiểm tra kết quả: xem thông báo/.test(tn.text)
      && !/Kiểm tra kết quả: xem thông báo/.test(need('cập nhật XML').text), tn.text);
  }

  // ---- 1.9.3: chuẩn hóa QA 1.9.2 + mở khóa trừ 3 nhóm Admin ----
  {
    const q193=(q,adm)=>load({admin:!!adm}).api.chatbotAnswerDetailed(q);
    t('1.9.3 QA cơ bản: gói KCB không bị gọi khám nuốt, đổi phòng/PK, NXT liên thông, CCCD phân nhánh, sinh thiết CĐHA',
      q193('đăng ký gói KCB').intent?.id==='goi-kcb'&&q193('hủy gói KCB').intent?.id==='doi-huy-goi'
      &&q193('dang ky goi kham chua benh').intent?.id==='goi-kcb'&&q193('huy goi kham chua benh').intent?.id==='doi-huy-goi'
      &&q193('đổi phòng khám').intent?.id==='doi-phong-cong'&&q193('đổi PK').intent?.id==='doi-phong-cong'
      &&q193('Tôi đổi công khám cho bệnh nhân đã thanh toán được không?').intent?.id==='bot22-doi-cong-kham-da-thanh-toan'
      &&q193('tra cứu nhập xuất tồn liên thông').intent?.id==='lt-tra-cuu-nxt'
      &&q193('báo cáo xuất nhập tồn').intent?.id==='faq-bao-cao-xuat-nhap-ton'
      &&q193('cccd trùng hồ sơ khác').intent?.id==='trung-ho-so'
      &&q193('Bệnh nhân cũ, CCCD với tên trùng thì sao?').intent?.id==='bot22-cccd-ten-trung'
      &&q193('sinh thiết CĐHA').intent?.id==='cls-sinh-thiet-cdha'
      &&q193('sinh thiet chan doan hinh anh').intent?.id==='cls-sinh-thiet-cdha'
      &&q193('sinh thiết upload ảnh').intent?.id==='h013-sinh-thiet-anh-mau');
    t('1.9.3 ICD/MSG/heading/lâm sàng: ý định rõ thắng MSG mờ và mã trong pattern, mã trần giữ thẻ MSG, heading thiếu bước không bịa, lâm sàng chặn',
      q193('ICD không khớp đối tượng KCB').intent?.id==='cv-icd-doi-tuong-khong-khop'
      &&q193('kháng sinh đồ không xóa được vi khuẩn msg3088').intent?.id==='h013-khang-sinh-do-xoa-ky'
      &&q193('msg3088').msg?.code==='MSG3088'&&q193('MSG3088 là gì').msg?.code==='MSG3088'
      &&q193('Hướng dẫn tôi xây dựng chức năng danh mục thẻ.').intent?.id==='bot22-heading-thieu-buoc'
      &&q193('Hướng dẫn tôi xây dựng chức năng danh mục thẻ.').status==='miss'
      &&q193('bệnh nhân đau bụng thì kê thuốc gì').status==='blocked'
      &&/không chẩn đoán/.test(q193('bệnh nhân đau bụng thì kê thuốc gì').text)
      &&q193('cách nhập chẩn đoán khi khám').status==='answered');
    t('1.9.3 holdout 1.9.2 có căn cứ: chốt lượt khám, nhận mẫu, log XML, kết ca, dời phòng, phân quyền Admin, tìm HS cũ theo ngữ cảnh',
      q193('Khám xong hết rồi, bác sĩ chốt lượt khám lại bằng cách nào?').intent?.id==='h005-ket-thuc-kham'
      &&q193('Khám xong rồi, bước tiếp là gì?').intent?.id==='bot22-kham-xong-buoc-tiep'
      &&q193('Ống mẫu vừa chuyển xuống phòng xét nghiệm, em nhận mẫu vào máy thế nào?').intent?.id==='h013-xn-tiep-nhan-benh-pham'
      &&q193('Em muốn biết ai từng chỉnh dữ liệu bảo hiểm của hồ sơ này, xem lịch sử ở đâu?').intent?.id==='xml-log'
      &&q193('Cuối buổi quầy tiếp nhận chốt ca trực trên máy kiểu gì?').intent?.id==='ket-ca'
      &&q193('Bác sĩ phòng này bận, em dời người bệnh qua phòng khác thế nào?').intent?.id==='doi-phong-cong'
      &&q193('Tài khoản nhân viên mới không thấy menu làm việc, quản trị cấp quyền chức năng ra sao?',true).intent?.id==='admin-hmis-phan-quyen-chuc-nang'
      &&q193('tim hs cu').intent?.id==='tim-ho-so');
    t('1.9.3 tham số Admin: câu nêu cấu hình ra ý định, tham số trần giữ thẻ tham số, người thường bị chặn',
      q193('cấu hình CHECKICD checkIcd',true).intent?.id==='admin-cv-checkicd'
      &&q193('cấu hình lisConnectionType phongThucHienLIS',true).intent?.id==='admin-h013-cau-hinh-lis'
      &&q193('cấu hình risConnectionType phongThucHienRIS',true).intent?.id==='admin-h014-cau-hinh-ris'
      &&q193('cấu hình duyetBHChanSuaThoiGian',true).intent?.id==='admin-h013-cau-hinh-duyet-bh-thoi-gian'
      &&q193('ICDkhongkhopDoiTuongKCB',true).param?.child==='ICDkhongkhopDoiTuongKCB'
      &&q193('checkIcd',true).param?.child==='checkICD'
      &&q193('cấu hình CHECKICD checkIcd').status==='blocked'&&q193('checkIcd').status==='blocked');
    const g193=load(); const a193=g193.api;
    t('1.9.3 kiểm kê mở khóa: ý định Admin cũ 24 mở/26 khóa, menu 66/21, FAQ Admin cũ 87 mở, KB Admin cũ 81 mở',
      a193.ADMIN_INTENTS.filter(i=>!a193.lockedIntent(i)).length===24
      &&a193.ADMIN_INTENTS.filter(i=>a193.lockedIntent(i)).length===26
      &&a193.ADMIN_MENU_ENTRIES.filter(e=>!a193.lockedMenuPath(e.menuPath)).length===66
      &&a193.lockedMenuEntries().length===21
      &&a193.FAQ_BANK.filter(f=>f.audience==='admin'&&!a193.entryLocked(f)).length===87
      &&a193.CHATBOT_DOCS.filter(f=>f.audience==='admin'&&!a193.entryLocked(f)).length===81);
    t('1.9.3 người thường mở danh mục/báo cáo/cấu hình nghiệp vụ ngoài Cấu hình hệ thống (ý định, FAQ, KB, menu, Dashboard)',
      q193('Danh mục thuốc vật tư ở đâu').menuPath?.at(-1)==='Danh mục thuốc vật tư'
      &&q193('Hướng dẫn quản lý danh mục địa danh?').faq==='FAQ-024'
      &&q193('thêm mới báo cáo').status==='answered'&&/Thêm mới báo cáo/.test(q193('thêm mới báo cáo').title||'')
      &&q193('Quản lý báo cáo V2 ở đâu').menuPath?.at(-1)==='Quản lý báo cáo V2'
      &&q193('tạo Dashboard mới').intent?.id==='admin-dashboard-tao'
      &&q193('cấu hình phòng ban sử dụng kho vật tư').intent?.id==='admin-hmis-phong-dung-kho'
      &&q193('cấu hình dịch vụ phòng thực hiện').intent?.id==='admin-hmis-dich-vu-phong'
      &&q193('cấu hình bệnh án điều trị ngoại trú cho khoa').intent?.id==='admin-hmis-benh-an-khoa'
      &&q193('map thuốc vật tư vào kho').intent?.id==='admin-hmis-map-thuoc-kho');
    t('1.9.3 toàn bộ examples ý định Admin cũ: 24 mở tới đúng id ở phiên thường, mọi example 26 khóa đều blocked',
      a193.ADMIN_INTENTS.filter(i=>!a193.lockedIntent(i)).every(i=>(a193.clearChatContext(),a193.chatbotAnswerDetailed(i.examples[0]).intent?.id===i.id))
      &&a193.ADMIN_INTENTS.filter(i=>a193.lockedIntent(i)).every(i=>(i.examples||[]).every(q=>(a193.clearChatContext(),a193.chatbotAnswerDetailed(q).status==='blocked'))));
    const khoa193=['cấu hình hệ thống','Cấu hình giao diện ở đâu','Cấu hình nghiệp vụ ở đâu',
      'phân quyền chức năng cho nhóm dược','cấp quyền chức năng cho nhân viên','Quản trị hệ thống ở đâu',
      'Đăng ký lịch ở đâu','Quản lý nhân viên ở đâu','cấu hình cổng BHXH',
      'Cấu hình kết nối thanh toán QRCode ở đâu','HL7 FHIR test kết nối','api key của HIS là gì',
      'Hướng dẫn quản lý kinh doanh & dịch vụ?','Quản lý báo cáo ở đâu'];
    t('1.9.3 người thường bị chặn đủ 3 nhóm + cổng/kết nối/thanh toán/HL7/secret; Admin mở được; khóa không gửi AI',
      khoa193.every(q=>q193(q).status==='blocked')
      &&q193('Cấu hình giao diện ở đâu',true).menuPath?.at(-1)==='Cấu hình giao diện'
      &&q193('phân quyền chức năng cho nhóm dược',true).intent?.id==='admin-hmis-phan-quyen-chuc-nang'
      &&q193('Đăng ký lịch ở đâu',true).menuPath?.at(-1)==='Đăng ký lịch'
      &&!!a193.sendToAiBlockReason({role:'user',text:'cấu hình cổng BHXH',question:'cấu hình cổng BHXH',status:'answered',kind:'guide'})
      &&!!a193.sendToAiBlockReason({role:'user',text:'api key: gia-lap-khong-that',question:'hỏi thường',status:'answered',kind:'guide'}),
      khoa193.map(q=>q+':'+q193(q).status));
    t('1.9.3 Smart Menu gợi ý danh mục đã mở, 0 menu khóa; nhận diện màn hình danh mục mở, Cấu hình hệ thống chỉ là màn hình hệ thống',
      a193.menuSuggestionsFor('danh muc thuoc vat',{status:'miss',kind:'guide'}).some(x=>x.title==='Danh mục thuốc vật tư')
      &&['danh muc','cau hinh','bao cao','quan ly'].flatMap(q=>a193.menuSuggestionsFor(q,{status:'miss',kind:'guide'})).every(x=>!a193.lockedMenuPath(x.menuPath))
      &&a193.recognizeHisRoute('/new/his/danhmuc/dm-chung/dich-vu').entry?.title==='Danh mục dịch vụ'
      &&a193.recognizeHisRoute('/new/his/danhmuc/cau-hinh/nghiep-vu').system===true
      &&!a193.recognizeHisRoute('/new/his/danhmuc/cau-hinh/nghiep-vu').entry);
    const br193=load({tabs:[HIS_TAB]}); br193.ctx.document.getElementById('chat-log');
    await br193.api.showIntentBranch({intentId:'badn-tai-kham',question:'liên kết lần tái khám vào BADN'});
    t('1.9.3 clarify có nút nhánh thật (BADN 5, liên thông 6, import 3, khám xong 3), bấm nhánh ra đúng ý định; xóa lịch nói rõ phần chưa có',
      q193('bệnh án dài ngày').branches?.length===5
      &&q193('liên thông dược trạm').branches?.length===6
      &&q193('import').branches?.length===3
      &&q193('Khám xong rồi, bước tiếp là gì?').branches?.length===3
      &&[...br193.api.chatMessages.values()].at(-1).knowledgeReference==='badn-tai-kham'
      &&/chưa có bước đã xác minh/.test(q193('xóa lịch').text)&&q193('xóa lịch').branches?.length===2);
    t('1.9.3 Xét nghiệm/Duyệt bảo hiểm: giữ chưa có form chung + nút ý định cụ thể; BADN bàn giao không bịa menu/nút',
      q193('xét nghiệm ở đâu').branches?.length===4&&/chưa có hướng dẫn trong form đã xác minh/.test(q193('xét nghiệm ở đâu').text)
      &&q193('duyet bao hiem o dau').branches?.length===3&&/chưa có hướng dẫn trong form đã xác minh/.test(q193('duyet bao hiem o dau').text)
      &&q193('bàn giao BADN cuối năm').intent?.id==='badn-ban-giao'&&!q193('bàn giao BADN cuối năm').menuPath
      &&/chưa nêu tên menu\/nút/.test(q193('bàn giao BADN cuối năm').text));
  }

  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
