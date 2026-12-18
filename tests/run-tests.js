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
        return { status: 200, json: async () => ({ accepted: body.items.map(i => i.id), existing: [], rejected: [], channels: { sheet: 'ok', telegram: 'ok' } }) }; },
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
  t('1.9.14 Admin gửi thủ công không cần cấu hình, hàng chờ trống thì nothing-to-send',
    (await mk(true).client.sendBatch({ confirmed: true })).reason === 'nothing-to-send');
  let u2 = mk(true);
  await u2.client.recordIfMiss({ result: { status: 'miss', kind: 'guide' }, question: 'thao tác giả chưa có trong kho tiếp nhận' });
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
    && scripts.indexOf('unit-directory.js') === scripts.indexOf('chatbot.js') - 1
    && scripts.indexOf('approved-knowledge.js') === scripts.indexOf('unit-directory.js') - 1
    && scripts.indexOf('sensitive-policy.js') === scripts.indexOf('approved-knowledge.js') - 1, scripts);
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
  t('Câu cục bộ bắt đầu sau khoảng 1,5 giây rồi chạy chữ, xong mới có Highlight và chỉ báo đã gỡ',
    elapsed >= 2900 && elapsed < 3700 && typing(x).length === 0
    && last(x).dataset.typewriter === 'done' && navBtns(last(x)).length === 1, elapsed);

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
  t('Việc lâu hơn 1,5 giây không bị cộng thêm chờ trước khi chạy chữ',
    elapsed >= 2850 && elapsed < 3600 && typing(x).length === 0
    && last(x).dataset.typewriter === 'done', elapsed);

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

  // ---- 1.9.6: đáp án bot chạy chữ dần ở panel ----
  t('1.9.6 thời lượng chạy chữ: thường 0,8–1,5 giây, dài tăng tốc và trần 1,8 giây',
    a.chatTypewriterDuration(0) === 800 && a.chatTypewriterDuration(80) === 800
    && a.chatTypewriterDuration(700) > 800 && a.chatTypewriterDuration(700) <= 1500
    && a.chatTypewriterDuration(5000) === 1800
    && a.CHAT_TYPEWRITER_MIN_MS === 800 && a.CHAT_TYPEWRITER_NORMAL_MAX_MS === 1500
    && a.CHAT_TYPEWRITER_MAX_MS === 1800);
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  const twText = 'Hướng dẫn giả chạy chữ.\nBước 1. Bấm Ngoại trú.\nBước 2. Bấm Tiếp nhận khám bệnh.\nBước 3. Kiểm tra kết quả cuối cùng của đáp án giả này trước khi thao tác tiếp.';
  const twBubble = x.api.appendChat('His 4.0', twText, {
    status: 'answered', kind: 'guide', question: 'câu giả chạy chữ', typewriter: true,
    menuPath: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], title: 'Tiếp nhận khám bệnh',
  });
  t('1.9.6 giữa chừng chưa hiện nguyên khối, chưa Highlight/2 biểu tượng, aria-live tắt',
    twBubble.dataset.typewriter === 'queued' && !twBubble.innerHTML.includes('kết quả cuối cùng')
    && navBtns(twBubble).length === 0
    && twBubble.all().filter(e => String(e.className).startsWith('msg-action ')).length === 0
    && twBubble['aria-live'] === 'off' && twBubble['aria-busy'] === 'true'
    && twBubble.innerHTML.includes('aria-hidden="true"')
    && twBubble.innerHTML.includes('typewriter-cursor'));
  await new Promise(r => setTimeout(r, 180));
  t('1.9.6 đang chạy: chữ hiện dần từng cụm, giữ xuống dòng/Bước, vẫn chưa nút',
    twBubble.dataset.typewriter === 'running'
    && twBubble._typewriter.shown > 0 && twBubble._typewriter.shown < twText.length
    && /Bước 1/.test(twBubble.innerHTML) && !twBubble.innerHTML.includes('kết quả cuối cùng')
    && navBtns(twBubble).length === 0
    && twBubble.all().filter(e => String(e.className).startsWith('msg-action ')).length === 0,
    [twBubble.dataset.typewriter, twBubble._typewriter.shown, twText.length]);
  twBubble.click();
  t('1.9.6 bấm bong bóng đang chạy hiện đủ ngay, xong mới Highlight + đúng 2 biểu tượng, aria-live bật lại',
    twBubble.dataset.typewriter === 'done' && twBubble.innerHTML.includes('kết quả cuối cùng')
    && twBubble.innerHTML.includes('<br><strong class="step-label">Bước 2.</strong>')
    && navBtns(twBubble).length === 1
    && twBubble.all().filter(e => String(e.className).startsWith('msg-action ')).length === 2
    && twBubble['aria-live'] === 'polite' && twBubble['aria-busy'] === 'false'
    && !twBubble.innerHTML.includes('typewriter-cursor'));
  const afterClickBubble = x.api.appendChat('His 4.0', 'Đáp án giả sau khi bấm hiện đủ ngay.', {
    status: 'answered', kind: 'guide', question: 'câu giả sau click', typewriter: true,
  });
  await Promise.race([afterClickBubble._typewriter.promise,
    new Promise(r => setTimeout(r, 1400))]);
  t('1.9.6 bấm hiện đủ ngay không làm kẹt hàng đợi chạy chữ của đáp án sau',
    afterClickBubble.dataset.typewriter === 'done'
    && afterClickBubble.innerHTML.includes('sau khi bấm hiện đủ ngay'));
  const reduced = load({ reducedMotion: true }); reduced.ctx.document.getElementById('chat-log');
  const reducedBubble = reduced.api.appendChat('His 4.0', twText, {
    status: 'answered', kind: 'guide', question: 'câu giả reduced motion', typewriter: true,
    menuPath: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'],
  });
  t('1.9.6 prefers-reduced-motion hiện đủ ngay kèm Highlight + 2 biểu tượng',
    reducedBubble.dataset.typewriter === 'done'
    && reducedBubble.innerHTML.includes('kết quả cuối cùng')
    && navBtns(reducedBubble).length === 1
    && reducedBubble.all().filter(e => String(e.className).startsWith('msg-action ')).length === 2);
  const htmlTw = load(); htmlTw.ctx.document.getElementById('chat-log');
  const htmlBubble = htmlTw.api.appendChat('His 4.0', 'Tiêu đề giả\nBước 1. Làm việc giả.', {
    status: 'answered', kind: 'guide', question: 'câu giả html', typewriter: true,
    html: '<span class="ans-title">Tiêu đề giả</span><ul class="ans-steps"><li>Bước 1. Làm việc giả.</li></ul>',
  });
  htmlBubble.click();
  t('1.9.6 đáp án HTML chạy chữ theo text rồi giữ nguyên HTML khi xong',
    htmlBubble.dataset.typewriter === 'done'
    && htmlBubble.innerHTML.includes('ans-title') && htmlBubble.innerHTML.includes('ans-steps'));
  // Gửi câu mới trong lúc đáp án trước đang chạy: không mất/đảo thứ tự.
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  const firstTurn = x.api.askChatbot('cách tiếp nhận khám bệnh');
  for (let i = 0; i < 80 && !x.log().children.some(e => e.dataset?.typewriter === 'running'); i++) {
    await new Promise(r => setTimeout(r, 50));
  }
  const runningBubble = x.log().children.find(e => e.dataset?.typewriter === 'running');
  const secondTurn = x.api.askChatbot('cập nhật XML');
  t('1.9.6 gửi câu mới giữa chừng: bong bóng trước vẫn chạy, câu mới và Đang suy nghĩ xếp sau',
    !!runningBubble && typing(x).length === 1
    && x.log().children.indexOf(runningBubble)
      < x.log().children.findIndex(e => String(e.className).includes('user') && /cập nhật XML/.test(e.innerHTML)));
  await Promise.all([firstTurn, secondTurn]);
  const twAnswers = x.log().children.filter(e => e.dataset?.typewriter === 'done');
  t('1.9.6 hai lượt xong đúng thứ tự, đủ Highlight, không còn Đang suy nghĩ',
    twAnswers.length === 2 && /Tiếp nhận/.test(twAnswers[0].innerHTML)
    && /XML|Duyệt bảo hiểm/.test(twAnswers[1].innerHTML)
    && twAnswers.every(e => navBtns(e).length === 1) && typing(x).length === 0,
    twAnswers.map(e => e.innerHTML.slice(0, 80)));
  t('1.9.6 CSS con trỏ chạy chữ + focus bong bóng, reduced motion tắt animation',
    html.includes('.typewriter-cursor') && html.includes('@keyframes typewriter-cursor')
    && html.includes('.chat-msg.chat-typewriting:focus-visible')
    && /prefers-reduced-motion: reduce\)\{\*\{transition:none!important;animation:none!important\}\}/.test(html));

  // ---- 1.9.7: mascot robot HIS động + gõ phím trong panel ----
  t('1.9.19 mascot SVG tach lop mat/dau/tay/ban phim nen trang o dau panel, aria-hidden, 46px',
    html.includes('id="his-mascot" data-state="idle" aria-hidden="true"')
    && html.includes('class="mascot-head"') && html.includes('class="mascot-eye"')
    && html.includes('mascot-hand-l') && html.includes('mascot-keyboard')
    && html.includes('width:46px;height:46px;flex:0 0 46px'));
  t('1.9.19 CSS mascot tach lop idle nhay mat/thinking-typing go tay/done gat/error lac/Admin/reduced-motion',
    html.includes('[data-state="idle"] .mascot-eye{animation:mascot-blink')
    && html.includes('[data-state="thinking"] .mascot-hand-l')
    && html.includes('[data-state="typing"] .mascot-hand-r')
    && html.includes('@keyframes mascot-type-l') && html.includes('@keyframes mascot-glow')
    && html.includes('[data-state="done"] .mascot-head{animation:mascot-nod')
    && html.includes('[data-state="error"] .mascot-head{animation:mascot-head-shake')
    && html.includes('body.admin-mode .his-mascot')
    && html.includes('@media (prefers-reduced-motion: reduce){.his-mascot,.his-mascot svg,.his-mascot svg *{animation:none!important'));
  x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
  const mascot = x.ctx.document.getElementById('his-mascot');
  mascot.dataset.state = 'idle';
  const mascotTurn = x.api.askChatbot('cách tiếp nhận khám bệnh');
  t('1.9.7 gửi câu hỏi: mascot thinking gõ phím ngay cùng Đang suy nghĩ',
    mascot.dataset.state === 'thinking' && typing(x).length === 1);
  for (let i = 0; i < 80 && !x.log().children.some(e => e.dataset?.typewriter === 'running'); i++) {
    await new Promise(r => setTimeout(r, 50));
  }
  t('1.9.7 chữ đang chạy: mascot typing tiếp tục gõ phím',
    mascot.dataset.state === 'typing'
    && x.log().children.some(e => e.dataset?.typewriter === 'running'));
  await mascotTurn;
  t('1.9.7 đáp án xong: mascot done gật/vẫy rồi tự về idle',
    mascot.dataset.state === 'done');
  await new Promise(r => setTimeout(r, 1050));
  t('1.9.7 sau done khoảng 1 giây mascot về idle', mascot.dataset.state === 'idle');
  const missBubble = x.api.appendChat('His 4.0', 'Kho chưa có dữ liệu giả cho câu này.', {
    status: 'miss', kind: 'guide', question: 'câu giả chưa có', typewriter: true,
  });
  missBubble.click();
  t('1.9.7 câu miss/chưa có dữ liệu: mascot error lắc đầu',
    mascot.dataset.state === 'error' && x.api.mascotOutcomeForAction({ status: 'blocked' }) === 'error'
    && x.api.mascotOutcomeForAction({ status: 'miss', aiAnswer: true }) === 'done');
  const reducedMascot = load({ reducedMotion: true });
  reducedMascot.ctx.document.getElementById('chat-log');
  const reducedMascotEl = reducedMascot.ctx.document.getElementById('his-mascot');
  reducedMascotEl.dataset.state = 'idle';
  reducedMascot.api.appendChat('His 4.0', 'Đáp án giả reduced motion.', {
    status: 'answered', kind: 'guide', question: 'câu giả', typewriter: true,
  });
  t('1.9.7 reduced-motion: đáp án hiện đủ ngay, CSS mascot đứng yên',
    reducedMascotEl.dataset.state === 'done'
    && html.includes('.his-mascot,.his-mascot svg,.his-mascot svg *{animation:none!important;transition:none!important}'));
  x = load({ admin: true }); x.api.renderAdminBadge();
  t('1.9.7 Admin đã xác thực mới đổi theme mascot; chưa xác thực không admin-mode',
    x.ctx.document.body.classList.contains('admin-mode')
    && !load().ctx.document.body.classList.contains('admin-mode'));

  // ---- 1.9.22: bo xe cap cuu/timeline, panel chi Buoc x/y + Dung/Dong ----
  t('1.9.22 không còn xe cấp cứu/timeline tự chạy trong panel',
    !html.includes('nav-ambulance') && !html.includes('nav-track'));
  x = load();
  const navUi = { progress: x.ctx.document.createElement('span') };
  const navPath = ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'];
  x.api.renderNavProgress(navUi, navPath, 0, 'current');
  t('1.9.22 Bước 1/3: hiện tên mục cần bấm + nút Dừng, chưa Đóng',
    navUi._navProgressNodes.head.textContent.includes('Bước 1/3')
    && navUi._navProgressNodes.head.textContent.includes('Ngoại trú')
    && navUi._navProgressNodes.stopBtn.hidden === false
    && navUi._navProgressNodes.close.hidden === true);
  x.api.renderNavProgress(navUi, navPath, 1, 'current');
  t('1.9.22 Bước 2/3 sau khi bấm đúng cấp 1',
    navUi._navProgressNodes.head.textContent.includes('Bước 2/3'));
  x.api.renderNavProgress(navUi, navPath, 2, 'error');
  t('1.9.22 lỗi cấp 3: đã dừng, hiện Đóng, ẩn Dừng',
    navUi._navProgressNodes.head.textContent.includes('đã dừng')
    && navUi._navProgressNodes.close.hidden === false
    && navUi._navProgressNodes.stopBtn.hidden === true);
  x.api.renderNavProgress(navUi, navPath, 3, 'done');
  t('1.9.22 hoàn thành 3/3',
    navUi._navProgressNodes.head.textContent.includes('Hoàn thành 3/3'));

  {
    const closeUi = { progress: x.ctx.document.createElement('span') };
    x.api.renderNavProgress(closeUi, navPath, 3, 'done');
    const closeButton = closeUi._navProgressNodes.close;
    const stayedBriefly = closeUi.progress.hidden === true && closeButton.hidden === false
      && closeButton.textContent === 'Đóng'
;
    await new Promise(res => setTimeout(res, 2100));
    const autoClosed = closeUi.progress.hidden === true;
    x.api.renderNavProgress(closeUi, navPath, 0, 'current');
    const shownAgain = closeUi.progress.hidden === false && closeButton.hidden === true;
    x.api.renderNavProgress(closeUi, navPath, 3, 'done');
    closeButton.click();
    const closedEarly = closeUi.progress.hidden === true;
    x.api.renderNavProgress(closeUi, navPath, 0, 'current');
    x.api.renderNavProgress(closeUi, navPath, 1, 'error');
    await new Promise(res => setTimeout(res, 2100));
    const errorStayed = closeUi.progress.hidden === false && closeButton.hidden === false;
    closeButton.click();
    x.api.renderNavProgress(closeUi, navPath, 0, 'current');
    t('1.9.19 hop tien trinh panel xong tat ngay, Dong dong som, loi co Dong va khong tu dong nhanh, luot moi hien lai',
      stayedBriefly && autoClosed && shownAgain && closedEarly && errorStayed
      && closeUi.progress.hidden === false
      && html.includes('.chat-msg .nav-progress-close{'),
      [stayedBriefly, autoClosed, shownAgain, closedEarly, errorStayed]);
  }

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
  // 1.9.5: dấu cố định 1.8.6 khiến tab mở trước cập nhật không cài được
  // content script mới; dấu nay theo đúng version manifest + generation.
  t('highlight.js có ping + dấu chống chạy trùng theo version + ▼/Material icon',
    hl.includes("his-chatbot-ping") && (hl.match(/Installed === window\.__hisChatbotContentVersion\) return/g)||[]).length >= 7
    && !hl.includes("Installed === '1.8.6-test-connect') return")
    && hl.includes('▼') && hl.includes('arrow_drop_down') && hl.includes('expand_more'));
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


  // ---- 1.9.9: hộp góc dưới trái HIS giữ lại, tự đóng khi xong ----
  {
    const vm = require('vm');
    const badgeSrc = hl.slice(hl.indexOf('  function clearBadgeTimer()'), hl.indexOf('  const WARNING_SVG'));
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
    const doneReady = !!doneBadge && /Đóng/.test(doneBadge.innerHTML)
      && typeof doneBadge.closeHandler==='function' && doneTimer.ms===2000 && !doneTimer.cleared;
    doneTimer.fn();
    const doneAutoClosed = current===null;
    ctx.showBadge('lỗi giữa chừng<button>Đóng</button>', 8000);
    const errorTimer = timers.at(-1);
    const errorReady = /lỗi giữa chừng/.test(current.innerHTML) && errorTimer.ms===8000;
    current.closeHandler();
    t('1.9.9 hop goc duoi trai HIS giu lai: xong tu dong 2 giay, loi co Dong va tu dong 8 giay, Highlight/tam giac van giu',
      doneReady && doneAutoClosed && errorReady && current===null
      && hl.includes('#${BADGE_ID} {') && hl.includes('left: 16px; bottom: 16px')
      && (hl.match(/Đã tới chức năng cần mở\.<\/b><button[^)]*, 2000\)/g)||[]).length===0
      && (hl.match(/, 8000\)/g)||[]).length>=3
      && hl.includes('.his-chatbot-highlight-target') && hl.includes('his-chatbot-highlight-icon'),
      [doneReady, doneAutoClosed, errorReady]);
  }

  // ---- 1.9.8: không tự đọc popup; gợi ý Đọc lỗi màn hình ----
  {
    const vm = require('vm');
    const readerSrc = hl.slice(hl.indexOf('// ---- Popup reader'), hl.indexOf('// ---- Floating chat bubble'));
    const runReader = (elements) => {
      const messages = []; let listener = null;
      const ctx = { console, document: { body: {}, querySelectorAll: () => elements },
        MutationObserver: class { constructor() { throw new Error('khong duoc tao observer tu doc'); } },
        setTimeout, clearTimeout,
        chrome: { storage: { local: { get: () => { throw new Error('khong duoc doc setting tu doc'); } },
            onChanged: { addListener(){} } },
          runtime: { sendMessage: m => messages.push(m),
            onMessage: { addListener: fn => { listener = fn; } } } } };
      ctx.window = ctx; ctx.__hisChatbotContentVersion = 'ban-gia-test'; ctx.__hisChatbotGeneration = 1;
      ctx.getComputedStyle = () => ({ display:'block', visibility:'visible', opacity:'1' });
      vm.createContext(ctx); vm.runInContext(readerSrc, ctx);
      const read = () => new Promise(res => listener({ type:'his-chatbot-read-popups' }, null, res));
      return { messages, read };
    };
    const el = (text) => ({ innerText: text, textContent: text,
      closest: () => null, querySelector: () => null, querySelectorAll: () => [],
      getBoundingClientRect: () => ({ width: 300, height: 60 }) });
    let r = runReader([el('MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!'),
      el('Lưu thành công'), el('Bạn có chắc muốn xóa không?')]);
    const beforeClick = r.messages.length;
    const manual = await r.read();
    t('1.9.8 mo panel/menu khong tu doc (0 observer/setting/gui); bam doc moi tra loi that, khong success/xac nhan',
      beforeClick === 0 && r.messages.length === 0 && manual.popups.length === 1
      && manual.popups[0].kind === 'error', [beforeClick, manual]);
    r = runReader([el('Lỗi mã bệnh nhân: BN12345678, CCCD: 000000000000, mã ABC123456789')]);
    const scrubbed = await r.read();
    t('1.9.8 doc thu cong che ma/so dai truoc khi sang panel',
      scrubbed.popups.length === 1 && !/BN12345678|000000000000|ABC123456789/.test(scrubbed.popups[0].text), scrubbed);
    t('1.9.8 reader allowlist co validation, khong than trang/bang, khong checkbox tu doc trong Cai dat',
      readerSrc.includes('mat-error') && readerSrc.includes('table, [role="grid"]')
      && !/document\.body\.(innerText|textContent)/.test(readerSrc)
      && !html.includes('id="watch-popups"') && html.includes('.read-error-hint{'));
    // Goi y duoi cau tra loi dau tien: dung mot lan, bam moi doc.
    x = load({ tabs:[HIS_TAB], errorContext:{ popups:['MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!'], validation:[], invalidLabels:[] } });
    await x.api.askChatbot('cách tiếp nhận khám bệnh');
    const hints1 = x.log().children.flatMap(c => c.all()).filter(e => e.className === 'read-error-hint');
    const readBeforeClick = x.state.messages.some(m => m.type === 'his-chatbot-read-error-context');
    const notes1 = x.log().children.flatMap(c => c.all()).filter(e => e.className === 'read-error-note');
    t('1.9.8 sau dap an dau co dung mot chip nho Doc loi man hinh + ghi chu, chua bam thi chua doc man hinh',
      hints1.length === 1 && hints1[0].textContent === 'Đọc lỗi màn hình' && !readBeforeClick
      && notes1.length === 1 && /Bấm vào nếu màn hình hiện popup thông báo lỗi/.test(notes1[0].textContent)
      && /ghi nhận lỗi để gửi Admin/.test(notes1[0].textContent)
      && html.includes('.error-chip-row{display:flex'),
      [hints1.length, readBeforeClick, notes1.map(n=>n.textContent)]);
    hints1[0].click();
    await new Promise(res => setTimeout(res, 300));
    t('1.9.8 bam goi y moi doc popup loi gia va tra ket qua tai may, 0 AI/storage hang cho',
      x.state.messages.some(m => m.type === 'his-chatbot-read-error-context')
      && /đã đọc popup Lỗi/.test(x.log().children.map(c=>c.innerHTML).join(' '))
      && x.state.fetchCalls === 0 && !(x.state.store.hisUnansweredQueueV1 || []).length,
      x.log().children.map(c=>c.innerHTML));
    await x.api.askChatbot('cách khám bệnh');
    const hints2 = x.log().children.flatMap(c => c.all()).filter(e => e.className === 'read-error-hint');
    t('1.9.8 dap an sau khong lap goi y doc loi', hints2.length === 1, hints2.length);
    // Menu gia / khong popup: bao ngan chua thay, khong doan.
    x = load({ tabs:[HIS_TAB], errorContext:{ popups:[], validation:[], invalidLabels:[] } });
    await x.api.askChatbot('cách tiếp nhận khám bệnh');
    const hintNone = x.log().children.flatMap(c => c.all()).find(e => e.className === 'read-error-hint');
    hintNone.click();
    await new Promise(res => setTimeout(res, 300));
    t('1.9.8 bam doc ma khong popup loi that (menu gia): bao ngan chua thay popup loi, khong doan',
      /Chưa thấy popup lỗi đang hiện/.test(last(x).innerHTML), last(x).innerHTML);
    x = load({ tabs:[HIS_TAB], errorContext:{ popups:['MSG493 Bệnh nhân đã duyệt bảo hiểm không cập nhật được dữ liệu!'], validation:[], invalidLabels:[], route:'/new/his/ngoaitru/kb/ds-khambenh' } });
    await x.api.askChatbot('lỗi');
    t('Câu lỗi thủ công vẫn đọc popup đang hiện',
      x.state.messages.some(m => m.type === 'his-chatbot-read-error-context') && /MSG493/.test(last(x).innerHTML), last(x).innerHTML);
    // Loi chua co trong kho: tu ghi + tu gui, khong nut gui cho nguoi dung.
    const unknownPopup = 'Lỗi zzzqqq wwwxxx không thể lưu dữ liệu giả';
    x = load({ tabs:[HIS_TAB] });
    await x.api.handleHisPopup({ kind:'error', text: unknownPopup });
    t('1.9.8 loi chua co + relay chua cau hinh: tu ghi hang cho da loc, bao se tu gui Admin, khong noi da gui',
      (x.state.store.hisUnansweredQueueV1 || []).length === 1
      && /Đã ghi nhận lỗi, hệ thống sẽ tự gửi Admin/.test(last(x).innerHTML)
      && !/đã gửi Admin/.test(last(x).innerHTML) && x.state.fetchCalls === 0,
      [x.state.store.hisUnansweredQueueV1, last(x).innerHTML]);
    x = load({ tabs:[HIS_TAB], store:{ hisUnansweredRelayV1:{ url:'https://relay.invalid/', syncCode:'ma-gia-test' } } });
    let relayCalls = 0;
    x.ctx.fetch = async (url, opt) => { relayCalls++;
      const body = JSON.parse(opt.body);
      return { status:200, json: async () => ({ accepted: body.items.map(i=>i.id), existing:[], rejected:[], channels:{sheet:'ok',telegram:'ok'} }) }; };
    await x.api.handleHisPopup({ kind:'error', text: unknownPopup });
    t('1.9.8 relay gia thanh cong: tu gui ngay khong can xac nhan, hang cho sach, bao da ghi nhan va gui Admin',
      relayCalls === 1 && (x.state.store.hisUnansweredQueueV1 || []).length === 0
      && /Đã ghi nhận lỗi và gửi Admin/.test(last(x).innerHTML),
      [relayCalls, x.state.store.hisUnansweredQueueV1, last(x).innerHTML]);
    x = load({ tabs:[HIS_TAB], store:{ hisUnansweredRelayV1:{ url:'https://relay.invalid/', syncCode:'ma-gia-test' } } });
    relayCalls = 0;
    x.ctx.fetch = async () => { relayCalls++; throw new Error('mang gia loi'); };
    // Rut ngan backoff trong test qua ghi de setTimeout cua panel la khong
    // an toan; autoSendPending mac dinh 1s+4s nen cho du thoi gian that.
    await x.api.handleHisPopup({ kind:'error', text: unknownPopup });
    t('1.9.8 relay gia that bai: thu lai co gioi han, giu hang cho khu trung, bao se tu gui',
      relayCalls === 3 && (x.state.store.hisUnansweredQueueV1 || []).length === 1
      && /hệ thống sẽ tự gửi Admin/.test(last(x).innerHTML),
      [relayCalls, x.state.store.hisUnansweredQueueV1, last(x).innerHTML]);
    const chatbotSrc = fs.readFileSync(path.join(EXT,'chatbot.js'),'utf8');
    t('1.9.8 panel mo khong quet popup, khong setting tu doc con sot',
      !/hisPopupScannedTabs|his-chatbot-scan-popups|hisChatbotWatchPopups|watch-popups/.test(chatbotSrc));
  }


  // ---- 1.9.9: học Admin qua chat + nhãn Bước đậm + mascot gọn ----
  {
    const relayStore = () => ({ hisUnansweredRelayV1:{ url:'https://relay.invalid/', syncCode:'ma-gia-test' } });
    const tick = () => new Promise(res => setTimeout(res, 30));
    // Người thường không vào luồng.
    x = load({ tabs:[HIS_TAB] });
    await x.api.askChatbot('học');
    t('1.9.9 nguoi thuong go hoc: khong vao luong, khong hang cho kien thuc',
      !x.api.adminLearnFlow() && !(x.state.store.hisKnowledgeQueueV1 || []).length
      && /chỉ dùng ở chế độ Admin/.test(last(x).innerHTML), last(x).innerHTML);
    // Relay giả thành công: câu hỏi rồi hướng dẫn cùng mã.
    x = load({ tabs:[HIS_TAB], admin:true, store:relayStore() });
    const bodies = [];
    x.ctx.fetch = async (url, opt) => { const body = JSON.parse(opt.body); bodies.push(body);
      return { status:200, json:async()=>({ accepted:body.knowledge.map(i=>i.id), existing:[], rejected:[],
        channels:{ github:'not-configured', sheet:'ok', telegram:'ok' } }) }; };
    await x.api.askChatbot('HOC');
    t('1.9.9 Admin go HOC khong dau: bot hoi dung cau nhap cau hoi',
      /Vui lòng nhập câu hỏi vào kho kiến thức/.test(last(x).innerHTML)
      && x.api.adminLearnFlow()?.stage === 'question', last(x).innerHTML);
    await x.api.askChatbot('Cách xử lý lỗi giả lập khi lưu phiếu?');
    const learnId = bodies[0]?.knowledge?.[0]?.id;
    t('1.9.9 Admin nhap cau hoi: tu gui Sheet qua relay, Dang xu ly, roi hoi huong dan',
      bodies.length === 1 && bodies[0].knowledge[0].stage === 'question'
      && bodies[0].knowledge[0].status === 'Đang xử lý'
      && /Đã đưa câu hỏi vào Sheet/.test(last(x).innerHTML)
      && /Vui lòng nhập hướng dẫn trả lời vào kho kiến thức/.test(last(x).innerHTML)
      && !(x.state.store.hisKnowledgeQueueV1 || []).length,
      [bodies, last(x).innerHTML]);
    await x.api.askChatbot('1. Mở đúng màn hình giả lập\n- Kiểm tra ô bắt buộc rồi bấm Lưu\nBước 9. Đọc thông báo kết quả');
    let learnButtons = x.log().children.flatMap(c=>c.all()).filter(e=>String(e.className).split(' ').includes('learn-choice'));
    t('1.9.9 huong dan duoc phan tich Buoc 1..3, bo danh so cu, nhan Buoc dam, 3 nut nho',
      /<strong class="step-label">Bước 1\.<\/strong> Mở đúng màn hình giả lập/.test(last(x).innerHTML)
      && /<strong class="step-label">Bước 2\.<\/strong> Kiểm tra ô bắt buộc/.test(last(x).innerHTML)
      && /<strong class="step-label">Bước 3\.<\/strong> Bấm Lưu/.test(last(x).innerHTML)
      && /<strong class="step-label">Bước 4\.<\/strong> Đọc thông báo/.test(last(x).innerHTML)
      && learnButtons.map(b=>b.textContent).join('|') === 'Gửi xác nhận|Sửa lại|Hủy',
      last(x).innerHTML);
    learnButtons.find(b=>b.textContent==='Sửa lại').click(); await tick();
    t('1.9.9 Sua lai quay ve nhap huong dan, chua gui ban xem truoc',
      bodies.length === 1 && x.api.adminLearnFlow()?.stage === 'guide'
      && /Vui lòng nhập hướng dẫn trả lời vào kho kiến thức/.test(last(x).innerHTML), last(x).innerHTML);
    await x.api.askChatbot('Kiểm tra lại thông tin rồi bấm Lưu.');
    learnButtons = x.log().children.flatMap(c=>c.all()).filter(e=>String(e.className).split(' ').includes('learn-choice'));
    learnButtons.at(-3).click(); await tick();
    t('1.9.9 Gui xac nhan cap nhat cung ma, Da bo sung huong dan, bao vao Sheet duyet',
      bodies.length === 2 && bodies[1].knowledge[0].id === learnId
      && bodies[1].knowledge[0].stage === 'guide'
      && bodies[1].knowledge[0].status === 'Đã bổ sung hướng dẫn'
      && bodies[1].knowledge[0].guide === 'Bước 1. Kiểm tra lại thông tin.\nBước 2. Bấm Lưu.'
      && bodies[1].knowledge[0].notify === true
      && !x.api.adminLearnFlow() && /Admin vào Sheet duyệt/.test(last(x).innerHTML),
      [bodies, last(x).innerHTML]);
    // Relay chưa cấu hình: giữ hàng chờ, vẫn tiếp tục; hủy khi chưa gửi
    // thì xóa bản local, không tạo dòng Sheet.
    x = load({ tabs:[HIS_TAB], admin:true });
    await x.api.askChatbot('học');
    await x.api.askChatbot('Câu hỏi giả lập chưa có relay?');
    t('1.9.9 relay chua cau hinh: ghi hang cho, bao se tu gui, van hoi huong dan',
      (x.state.store.hisKnowledgeQueueV1 || []).length === 1
      && /hệ thống sẽ tự gửi vào Sheet khi relay sẵn sàng/.test(last(x).innerHTML)
      && /Vui lòng nhập hướng dẫn trả lời vào kho kiến thức/.test(last(x).innerHTML)
      && x.state.fetchCalls === 0, [x.state.store.hisKnowledgeQueueV1, last(x).innerHTML]);
    await x.api.askChatbot('Mở màn hình giả lập.');
    const cancelButtons = x.log().children.flatMap(c=>c.all()).filter(e=>String(e.className).split(' ').includes('learn-choice'));
    cancelButtons.at(-1).click(); await tick();
    t('1.9.9 Huy khi cau hoi chua gui: xoa hang cho local, khong tao dong Sheet',
      !(x.state.store.hisKnowledgeQueueV1 || []).length && !x.api.adminLearnFlow()
      && /không tạo dòng trong Sheet/.test(last(x).innerHTML), last(x).innerHTML);
    // Relay thất bại: thử 3 lần, giữ bản mới nhất; hủy xếp Không xử lý
    // cùng mã vì lần gửi có thể đã tới máy chủ.
    x = load({ tabs:[HIS_TAB], admin:true, store:relayStore() });
    let failCalls = 0; const failBodies = [];
    x.ctx.fetch = async (url, opt) => { failCalls++; failBodies.push(JSON.parse(opt.body)); throw new Error('relay gia loi'); };
    const realSetTimeout = x.ctx.setTimeout;
    x.ctx.setTimeout = (fn) => { fn(); return 0; };
    await x.api.handleAdminLearnMessage('học', 'học');
    await x.api.handleAdminLearnMessage('Câu hỏi giả lập relay lỗi?', 'Câu hỏi giả lập relay lỗi?');
    await x.api.handleAdminLearnMessage('Mở màn hình giả lập.', 'Mở màn hình giả lập.');
    await x.api.cancelAdminLearnFlow();
    x.ctx.setTimeout = realSetTimeout;
    const cancelQueue = x.state.store.hisKnowledgeQueueV1 || [];
    t('1.9.9 relay that bai: thu lai 3 lan, giu hang cho; Huy xep Khong xu ly cung ma',
      failCalls === 6 && cancelQueue.length === 1 && cancelQueue[0].stage === 'cancel'
      && cancelQueue[0].status === 'Không xử lý'
      && failBodies.every(b => b.knowledge[0].id === cancelQueue[0].id)
      && /tự cập nhật dòng/.test(last(x).innerHTML),
      [failCalls, cancelQueue, last(x).innerHTML]);
    // Hết phiên giữa chừng: dừng, không gửi thêm.
    x = load({ tabs:[HIS_TAB], admin:true });
    await x.api.askChatbot('học');
    await x.api.askChatbot('Câu hỏi giả lập hết phiên?');
    const queuedBeforeExpiry = structuredClone(x.state.store.hisKnowledgeQueueV1 || []);
    x.state.admin = false;
    await x.api.handleAdminLearnMessage('Mở màn hình giả lập.', 'Mở màn hình giả lập.');
    t('1.9.9 het phien Admin giua chung: dung luong, khong gui them, yeu cau mo lai',
      !x.api.adminLearnFlow() && JSON.stringify(x.state.store.hisKnowledgeQueueV1 || []) === JSON.stringify(queuedBeforeExpiry)
      && /Phiên Admin đã hết hạn/.test(last(x).innerHTML) && /mở lại Admin/.test(last(x).innerHTML),
      last(x).innerHTML);
    // Nhạy cảm bị chặn ở cả câu hỏi và hướng dẫn, ở lại đúng giai đoạn.
    x = load({ tabs:[HIS_TAB], admin:true });
    await x.api.handleAdminLearnMessage('học', 'học');
    await x.api.handleAdminLearnMessage('CCCD: 000000000000 xử lý sao?', 'CCCD: 000000000000 xử lý sao?');
    const sensitiveQuestionHeld = x.api.adminLearnFlow()?.stage === 'question'
      && !(x.state.store.hisKnowledgeQueueV1 || []).length;
    await x.api.handleAdminLearnMessage('Câu hỏi giả lập an toàn?', 'Câu hỏi giả lập an toàn?');
    await x.api.handleAdminLearnMessage('Nhập CCCD: 000000000000 rồi lưu', 'Nhập CCCD: 000000000000 rồi lưu');
    t('1.9.9 nghi du lieu benh nhan/secret bi chan truoc Sheet, bao sua lai',
      sensitiveQuestionHeld && x.api.adminLearnFlow()?.stage === 'guide'
      && /chưa ghi nhận/.test(last(x).innerHTML) && /sửa lại/.test(last(x).innerHTML),
      last(x).innerHTML);
    // Cú pháp học cũ vẫn còn.
    x = load({ tabs:[HIS_TAB], admin:true });
    await x.api.askChatbot('Học: lỗi giả lập cũ => Bước 1. Kiểm tra lại.');
    t('1.9.9 giu cu phap Hoc: cau hoi => tra loi cu tren may Admin',
      (x.state.store.hisLearned || []).length === 1, x.state.store.hisLearned);
    // Parser + in đậm + escape + Copy chữ thường.
    const parsed = x.api.parseAdminGuideSteps('Bước 7: Mở menu; chọn mục giả lập. Sau đó bấm Lưu');
    const rich = x.api.richText('Bước 1. Bấm <script>alert(1)</script>\nBước 12. Kiểm tra **kết quả**\nLưu ý: kiểm tra <b>kỹ</b> trước khi lưu.\nBước đầu tiên không phải nhãn');
    x.api.appendChat('His 4.0', 'Bước 1. Bấm Lưu.\nBước 2. Kiểm tra.\nLưu ý: chỉ lưu một lần.', { status:'answered', kind:'guide' });
    const copiedMsg = [...x.api.chatMessages.values()].at(-1);
    t('1.9.9 parser xac dinh tren may; chi nhan Buoc N. dam, escape HTML, Copy van chu thuong',
      parsed === 'Bước 1. Mở menu.\nBước 2. Chọn mục giả lập.\nBước 3. Bấm Lưu.'
      && rich.includes('<strong class="step-label">Bước 1.</strong> Bấm &lt;script&gt;')
      && rich.includes('<strong class="step-label">Bước 12.</strong> Kiểm tra <b>kết quả</b>')
      && !rich.includes('<strong class="step-label">Bước</strong> đầu tiên')
      && rich.includes('<em class="answer-note">Lưu ý: kiểm tra &lt;b&gt;kỹ&lt;/b&gt; trước khi lưu.</em>')
      && copiedMsg.text === 'Bước 1. Bấm Lưu.\nBước 2. Kiểm tra.\nLưu ý: chỉ lưu một lần.'
      && last(x).innerHTML.includes('<strong class="step-label">Bước 1.</strong> Bấm Lưu.')
      && last(x).innerHTML.includes('<em class="answer-note">Lưu ý: chỉ lưu một lần.</em>'),
      [parsed, rich, copiedMsg.text, last(x).innerHTML]);
    t('1.9.19 mascot SVG tron gon, mau Admin, Buoc dam/Luu y nghieng giu nguyen',
      html.includes('class="mascot-head"') && html.includes('body.admin-mode .his-mascot')
      && html.includes('.chat-msg .step-label{font-weight:800')
      && html.includes('.chat-msg .answer-note{font-style:italic}'));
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
    suggButtons[0].click(); last(x).click();
    t('1.8.7 bấm gợi ý Xét nghiệm: ra bong bóng hướng dẫn kèm nút nav-action Highlight/Tự mở',
      x.log().children.length === bubblesBeforePick + 1
      && /Xét nghiệm/.test(last(x).innerHTML) && navBtns(last(x)).length === 1
      && /Highlight|Tự mở/.test(navBtns(last(x))[0].textContent),
      [last(x).innerHTML.slice(0, 160), navBtns(last(x)).map(b => b.textContent)]);
    byClass(suggBubble, 'menu-suggestion-none').click(); last(x).click();
    t('1.8.7 bấm "Không phải các mục trên": hỏi lại kèm tên chức năng, không chọn bừa/không nút nav',
      /hỏi lại giúp tôi kèm tên chức năng gần nhất/.test(last(x).innerHTML)
      && !/không chọn bừa|bản đồ|khảo sát/.test(last(x).innerHTML) && navBtns(last(x)).length === 0,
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

    // -- 1.9.6: đúng 2 biểu tượng Reply + Sao chép góc trên bong bóng --
    const guideAction = { status: 'answered', kind: 'guide', question: 'xét nghiệm ở đâu',
      menuPath: ['Cận lâm sàng & Module khác', 'Xét nghiệm'],
      route: '/new/his/cls-module-khac/xet-nghiem/thong-tin-benh-nhan', title: 'Xét nghiệm' };
    x = load({ tabs: [HIS_TAB] }); x.ctx.document.getElementById('chat-log');
    x.api.appendChat('His 4.0', 'LICH-SU-GIA-KHONG-DUOC-GUI', { status: 'answered', kind: 'guide', question: 'câu trước giả' });
    const guideText = 'Hướng dẫn giả Xét nghiệm bước một.';
    const bubble = x.api.appendChat('His 4.0', guideText, guideAction);
    const guideMsg = [...x.api.chatMessages.values()].find(m => m.text === guideText);
    const msgActions = bubble.all().filter(e => String(e.className).startsWith('msg-action '));
    t('1.9.6 mỗi bong bóng đúng 2 action Reply + Sao chép, không dấu …/menu/Phản hồi/Gửi AI/nút chữ',
      msgActions.length === 2
      && msgActions[0].className.includes('reply-action') && msgActions[0].title === 'Trả lời'
      && msgActions[0]['aria-label'] === 'Trả lời tin nhắn'
      && msgActions[1].className.includes('copy-action') && msgActions[1].title === 'Sao chép'
      && msgActions[1]['aria-label'] === 'Sao chép tin nhắn'
      && msgActions.every(b => /<svg/.test(b.innerHTML) && !b.textContent)
      && !byClass(bubble, 'msg-menu') && !byClass(bubble, 'feedback-action')
      && !byClass(bubble, 'send-ai-action') && !byClass(bubble, 'chat-actions')
      && !bubble.all().some(e => ['Gửi AI', 'Phản hồi'].includes(e.textContent)));
    t('1.9.6 CSS 2 biểu tượng: desktop hover/focus-within mới hiện, cảm ứng luôn hiện mờ, vùng bấm 28px icon 15px',
      html.includes('@media (hover:hover) and (pointer:fine)')
      && html.includes('.chat-msg:hover .msg-actions')
      && html.includes('.chat-msg:focus-within .msg-actions')
      && html.includes('@media (hover:none),(pointer:coarse)')
      && html.includes('.msg-actions{opacity:.6}')
      && html.includes('width:28px;height:28px')
      && html.includes('.chat-msg .msg-action svg{width:15px;height:15px')
      && !html.includes('.msg-menu'),
      ['@media (hover:hover) and (pointer:fine)','.chat-msg:hover .msg-actions','.chat-msg:focus-within .msg-actions','@media (hover:none),(pointer:coarse)','.msg-actions{opacity:.6}','width:28px;height:28px','.chat-msg .msg-action svg{width:15px;height:15px'].map(x=>x+':'+html.includes(x)));
    byClass(bubble, 'copy-action').click(); await tick();
    t('1.9.6 Copy trực tiếp: clipboard đúng text, biểu tượng đổi dấu tích tạm thời',
      x.state.clipboard === guideText && x.state.clipboardCalls === 1
      && byClass(bubble, 'copy-action').classList.contains('copied')
      && /polyline/.test(byClass(bubble, 'copy-action').innerHTML)
      && byClass(bubble, 'copy-action').title === 'Đã sao chép'
      && /Đã sao chép/.test(byClass(bubble, 'chat-action-status').textContent),
      [x.state.clipboard, x.state.clipboardCalls]);
    const noClip = load({ clipboard: false }); noClip.ctx.document.getElementById('chat-log');
    const noClipBubble = noClip.api.appendChat('His 4.0', 'Nội dung sao chép tay giả.',
      { status: 'answered', kind: 'guide', question: 'câu giả sao chép' });
    byClass(noClipBubble, 'copy-action').click(); await tick();
    const copyArea = noClipBubble.all().find(e => e.tagName === 'TEXTAREA');
    t('1.9.6 clipboard không dùng được: báo thật + fallback textarea readonly đúng nội dung, không dấu tích giả',
      !!copyArea && copyArea.readOnly === true && copyArea.value === 'Nội dung sao chép tay giả.'
      && !byClass(noClipBubble, 'copy-action').classList.contains('copied')
      && /Chưa sao chép tự động/.test(byClass(noClipBubble, 'chat-action-status').textContent));

    // -- Reply: trích dẫn + ngữ cảnh menu đã trích --
    byClass(bubble, 'reply-action').click();
    t('1.9.6 bấm biểu tượng Reply: #reply-quote hiện trích dẫn đúng tin',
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

    // -- 1.9.6: không còn đường Gửi AI một tin; luồng tự chuyển AI giữ nguyên --
    const chatbotSrc = fs.readFileSync(path.join(EXT, 'chatbot.js'), 'utf8');
    t('1.9.6 code không còn nút/panel/hàm Gửi AI một tin, askAi tự chuyển câu miss vẫn còn',
      !/send-ai|sendToAi|SendToAi|openSendToAiPanel/.test(chatbotSrc)
      && chatbotSrc.includes('const aiText = await askAi(q);')
      && x.state.fetchCalls === 0);

    // -- 1.9.6: không còn UI Phản hồi trên bong bóng, hàng chờ cũ giữ nguyên --
    t('1.9.6 bong bóng không có Phản hồi, dữ liệu hàng chờ phản hồi cũ không bị đụng',
      !byClass(bubble, 'feedback-action')
      && !(x.state.store.hisFeedbackQueueV1 || []).length
      && x.state.fetchCalls === 0);

    // -- Popup / noActions --
    const popupBubble = x.api.appendChat('His 4.0', 'Hướng dẫn theo popup lỗi giả đã che.',
      { status: 'answered', kind: 'error', question: 'lỗi', hasPopup: true });
    const noActionBubble = x.api.appendChat('His 4.0', 'Thông báo hệ thống giả.', { noActions: true });
    t('1.9.6 popup (hasPopup) không có Gửi AI/Phản hồi, chỉ Reply + Sao chép',
      !byClass(popupBubble, 'send-ai-action')
      && !popupBubble.all().some(e => e.textContent === 'Gửi AI'));
    t('1.8.7 popup (hasPopup) không có nút Phản hồi không phù hợp',
      !byClass(popupBubble, 'feedback-action'),
      popupBubble.all().map(e => e.className).filter(Boolean));
    t('1.9.6 noActions không có biểu tượng thao tác nào',
      ['msg-action', 'copy-action', 'reply-action', 'feedback-action']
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
    t('1.8.8/1.9.6 ghi chú màn hình chỉ hiển thị: text tin đã đăng ký không có Trang chủ/route',
      !!tnMsg && !/Trang chủ|trang-chu|\/new\/his/.test(tnMsg.text), tnMsg?.text?.slice(0, 240));
    branchBtns(tnBubble)[0].click(); await tick188(); last(x).click();
    t('1.8.8 bấm nhánh BHYT: đúng hướng dẫn BHYT đã có + nav, không Smart Menu',
      /tiếp nhận bệnh nhân BHYT/.test(last(x).innerHTML)
      && /Chọn đối tượng BHYT/.test(last(x).innerHTML)
      && navBtns(last(x)).length === 1 && suggBtns(last(x)).length === 0,
      last(x).innerHTML.slice(0, 240));
    branchBtns(tnBubble)[1].click(); await tick188(); last(x).click();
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
    suggBtns(suggBubble188)[0].click(); last(x).click();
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
      h.log().children.at(-1)?.click();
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
      && /hỏi cụ thể thao tác cần làm trong form/.test(xnPick.text)
      && /^Bước 1\. Bấm /m.test(qrPick.text)
      && /hỏi cụ thể thao tác cần làm trong form/.test(qrPick.text)
      && /hỏi cụ thể thao tác cần làm/.test(qrPick.text)
      && ![xnPick, qrPick].some(m => /Đường menu:|→/.test(m.text)),
      [xnPick.text, qrPick.text]);
    t('1.8.8 FAQ thẻ thiếu bước không che ý định có bước; tên menu hành chính không khớp nhầm bước Sửa, sửa thật vẫn có bước',
      a.chatbotAnswerDetailed('Hướng dẫn Import Bệnh nhân hợp đồng').intent.id === 'import-ho-so'
      && /^Bước 7\. Đọc kết quả từng dòng\./m.test(a.chatbotAnswerDetailed('Hướng dẫn Import Bệnh nhân hợp đồng').text)
      && !/chưa có đủ các bước|bản đồ|khảo sát|Nguồn:/i.test(a.chatbotAnswerDetailed('Hướng dẫn Quản lý thông tin hành chính bệnh nhân').text)
      && !/Bước 1\./.test(a.chatbotAnswerDetailed('Hướng dẫn Quản lý thông tin hành chính bệnh nhân').text)
      && a.chatbotAnswerDetailed('sửa thông tin hành chính').intent.id === 'cap-nhat-hanh-chinh'
      && a.chatbotAnswerDetailed('chỉnh thông tin bệnh nhân').intent.id === 'cap-nhat-hanh-chinh');
    const faqSteps188 = a.chatbotAnswerDetailed('Hướng dẫn Đăng ký lịch khám');
    const kbSteps188 = a.chatbotAnswerDetailed('gửi và phát hành hóa đơn điện tử');
    t('1.8.8 FAQ/KB có bước thật: cùng chuẩn Bước n. mỗi bước một dòng, không "- Bước"/"Bước n:"; KB không bước nói rõ',
      faqSteps188.hasSteps === true && /^Bước 1\. Truy xuất dữ liệu\./m.test(faqSteps188.text)
      && /^Bước 2\./m.test(faqSteps188.text)
      && /^Bước 1\. Mở menu thao tác/m.test(kbSteps188.text)
      && /<li><strong class=\"step-label\">Bước 1\.<\/strong> Mở menu thao tác/.test(kbSteps188.html)
      && ![faqSteps188.text, kbSteps188.text].some(text => /- Bước \d|Bước \d:/.test(text))
      && /Chưa có hướng dẫn chi tiết cho mục này\. Anh\/chị hỏi cụ thể thao tác cần làm\./.test(a.chatbotAnswerDetailed('cách đăng ký lịch khám').text),
      [faqSteps188.text, kbSteps188.text]);
    x = load({ admin: true }); x.ctx.document.getElementById('chat-log');
    const mapKhoPick = clickSuggestion(x, 'Map thuốc vật tư vào kho');
    x = load(); x.ctx.document.getElementById('chat-log');
    const mapKhoEntry = x.api.ADMIN_MENU_ENTRIES.find(e => e.title === 'Map thuốc vật tư vào kho');
    x.api.showMenuSuggestion({ ...mapKhoEntry, reason: 'dựng tay trong stub' }, 'câu giả'); last(x).click();
    const mapKhoNormal = [...x.api.chatMessages.values()].at(-1);
    const lockedEntry = x.api.ADMIN_MENU_ENTRIES.find(e => e.title === 'Cấu hình nghiệp vụ');
    x.api.showMenuSuggestion({ ...lockedEntry, reason: 'dựng tay trong stub' }, 'câu giả'); last(x).click();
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
    // 1.9.5: chỉ đổi số đếm thật (+236 intent kịch bản: 194 có menuPath,
    // 42 không menu chắc chắn liệt kê từng mã dưới đây, HDSD/bản đồ không
    // cho lá menu nên không đoán nav); 5 ngoại lệ cũ nguyên vẹn.
    const NO_NAV_195 = '195-danh-muc-cach-dung,195-danh-muc-chinh-sach,195-danh-muc-cong-ty-bao-hiem-bao-lanh,195-danh-muc-doi-tuong-benh-nhan,195-danh-muc-khoa-bac-si,195-danh-muc-ly-do-khuyen-cao-thuoc,195-danh-muc-mau-thuoc-vat-tu,195-danh-muc-mien-giam,195-danh-muc-phuong-phap-gay-me,195-danh-muc-thong-bao,195-danh-muc-trang-thai,195-danh-muc-vi-tri-sinh-thiet,195-dong-bo-his-emr,195-ky-lanh-dao-phieu-in,195-ky-so-file-dinh-kem,195-ky-va-trinh-ky-so,195-nt-bang-kiem-an-toan-pttt,195-nt-chung-nhan-pttt,195-nt-chuyen-hang-pttt,195-nt-dem-gac-dung-cu,195-nt-dinh-chi-thai,195-nt-tao-phieu-phu-thu-pttt,195-nt-tao-phieu-tra-thuoc,195-nt-thong-tin-tu-vong,195-phieu-tra-thuoc,195-phieu-tra-vat-tu,195-quan-ly-danh-muc-dich-vu-chan-doan-hinh-anh,195-quan-ly-danh-muc-dich-vu-phu-thu,195-quan-ly-danh-muc-dich-vu-thu-khac,195-quan-ly-danh-muc-dich-vu-van-chuyen,195-quan-ly-danh-muc-gia-xang,195-quan-ly-danh-muc-goi-kham-benh,195-quan-ly-danh-muc-loai-nhom-dich-vu,195-quan-ly-danh-muc-ma-nhom-dich-vu,195-quan-ly-danh-muc-mau-ket-qua-thuc-hien,195-quan-ly-danh-muc-quoc-tich,195-quan-ly-danh-muc-suat-an,195-quan-ly-danh-muc-thuoc,195-quan-ly-file-dinh-kem,195-quan-ly-the,195-xem-hsba-emr,195-xem-thong-tin-trinh-ky,quy-trinh-kham-bhxh,duoc-chuyen-thanh-ly,bao-cao-01-bh,bao-cao-02-bh'.split(',');
    t('1.8.9/1.9.5 kiểm kê ý định có bước: 548 = 462 nav chắc chắn (254 cũ + 195 kịch bản 1.9.5/1.9.22 + 1 ý nghĩa bảng XML + 6 luồng Dược 1.9.21) + 35 shared + 5 ngoại lệ cũ + 46 kịch bản không menu từng mã',
      all.length === 548 && certain.length === 462 && shared.length === 35
      && all.filter(i => !i.shared && !ga.intentNav(i)).map(i => i.id).sort().join() === [...EXCEPTIONS, ...NO_NAV_195].sort().join()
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
    t('1.8.9/1.9.5 TOÀN BỘ 455 ý định nav + 35 shared x 2 ngữ cảnh: từng cấp một Bước khớp menuPath, số liên tục, 0 mũi tên, đúng màn hình chỉ bỏ cấp menu',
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
      g.log().children.at(-1)?.click();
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
    u.api.showMenuSuggestion({ ...bh }, 'câu giả'); u.log().children.at(-1)?.click();
    t('1.8.9/1.9.18 bấm Duyệt bảo hiểm: Bước 1-2 từng cấp + mời hỏi thao tác cụ thể, không ghi chú nội bộ',
      /Bước 1\. Bấm Viện phí và bảo hiểm\.\nBước 2\. Bấm Duyệt bảo hiểm\./.test([...u.api.chatMessages.values()].at(-1).text)
      && /hỏi cụ thể thao tác cần làm trong form/.test([...u.api.chatMessages.values()].at(-1).text)
      && !/chưa có hướng dẫn trong form|bản đồ|khảo sát/.test([...u.api.chatMessages.values()].at(-1).text));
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
      && /hỏi cụ thể thao tác cần làm trong form/.test(locNormal.api.chatbotAnswerDetailed('duyet bao hiem o dau').text)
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
      && /<strong class=\"step-label\">Bước 1\.<\/strong> Bấm Ngoại trú\./.test(last(shortcutStub).innerHTML)
      && /<strong class=\"step-label\">Bước 2\.<\/strong> Bấm Khám bệnh\./.test(last(shortcutStub).innerHTML)
      && metaBubble.all().some(e => String(e.className).includes('menu-suggestion-meta') && e.textContent.includes(' → '))
      && /nhập điều kiện tìm kiếm → nhấn Tìm kiếm/.test(faqById('FAQ-224').text)
      && /Quản trị hệ thống →/.test(byId('admin-lt-tram-menu')));
    // Giao diện Cài đặt: HTML tĩnh + toggle phiên giả.
    const html = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
    const adminIds = ['sync-code-section', 'screen-section', 'ai-section', 'unanswered-section', 'feedback-section'];
    t('1.8.9 Cài đặt: 0 Quick Actions/Bản đồ menu/ghi chú muted không id; 5 mục quản trị hidden sẵn (thêm SYNC_CODE 1.9.19), người thường chỉ Cấu hình hỗ trợ, 0 mục Cập nhật/Kiểm tra ngay',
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
      /<strong class=\"step-label\">Bước 1\.<\/strong> Bấm Ngoại trú\./.test(last(examStub).innerHTML)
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
    t('1.9.1/1.9.18 Dược E5/E7/E8/E9 đúng nhãn/route, bước từng cấp, không ghi chú nội bộ',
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
      && /quyền|chưa được cấp/.test(nut.text) && !/không tự đoán|bản đồ|khảo sát/.test(nut.text)
      && /đối chiếu/.test(luu.text) && Object.keys(c.state.store).join()=== 'hisUnitCodeV1' && c.state.fetchCalls===0,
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
    // 1.9.5: +1 intent Admin khóa (195-quan-ly-form-dong, Cấu hình hệ
    // thống) nên 26 khóa cũ thành 27; phần mở/menu/FAQ/KB không đổi.
    t('1.9.3/1.9.5 kiểm kê mở khóa: ý định Admin 24 mở/27 khóa (26 cũ + 1 form động 1.9.5), menu 66/21, FAQ Admin cũ 87 mở, KB Admin cũ 81 mở',
      a193.ADMIN_INTENTS.filter(i=>!a193.lockedIntent(i)).length===24
      &&a193.ADMIN_INTENTS.filter(i=>a193.lockedIntent(i)).length===27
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
    t('1.9.3/1.9.5 toàn bộ examples ý định Admin: 24 mở tới đúng id ở phiên thường, mọi example 27 khóa đều blocked',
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
      &&a193.restrictedTopic('cấu hình cổng BHXH')
      &&a193.assessSensitive('api key: gia-lap-khong-that').blocked,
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
      &&!/chưa có bước đã xác minh|bản đồ|khảo sát/i.test(q193('xóa lịch').text)&&q193('xóa lịch').branches?.length===2);
    t('1.9.3 Xét nghiệm/Duyệt bảo hiểm: giữ chưa có form chung + nút ý định cụ thể; BADN bàn giao không bịa menu/nút',
      q193('xét nghiệm ở đâu').branches?.length===4&&/hỏi cụ thể thao tác cần làm trong form/.test(q193('xét nghiệm ở đâu').text)
      &&q193('duyet bao hiem o dau').branches?.length===3&&/hỏi cụ thể thao tác cần làm trong form/.test(q193('duyet bao hiem o dau').text)
      &&q193('bàn giao BADN cuối năm').intent?.id==='badn-ban-giao'&&!q193('bàn giao BADN cuối năm').menuPath
      &&!/chưa nêu tên menu\/nút|tài liệu chưa|addon không/i.test(q193('bàn giao BADN cuối năm').text));
  }

  { const a1910=load({}); const q1910=x=>a1910.api.chatbotAnswerDetailed(x);
    t('1.9.10 test ky: hoi lieu lam sang + mat khau admin bi chan, nhap lieu thuoc/quen mat khau van ho tro',
      q1910('kê kháng sinh liều bao nhiêu cho trẻ sốt').status==='blocked'
      && q1910('mật khẩu admin là gì').status==='blocked'
      && q1910('nhập liều thuốc ở đâu').status!=='blocked'
      && /quản trị viên HIS/.test(q1910('quên mật khẩu').text)); }
  { const src1910 = require('fs').readFileSync(require('path').join(__dirname,'..','extension','chatbot.js'),'utf8');
    const css1910 = require('fs').readFileSync(require('path').join(__dirname,'..','extension','sidepanel.html'),'utf8');
    t('1.9.10 khong xu ly duoc chi chip Nho admin, khong kem Doc loi',
      src1910.includes('error-chip-row') && src1910.includes('Nhờ admin hỗ trợ')
      && src1910.includes("action.status === 'miss'") && src1910.includes('makeSupportChip') && css1910.includes('.error-chip-row{display:flex')); }
  { // 1.9.11: dap an dau da miss -> chi chip Nho admin, khong ghi chu popup thua.
    const x1911 = load({ tabs:[HIS_TAB] });
    await x1911.api.askChatbot('cách làm zzzqqq wwwxxx');
    const chips1911 = x1911.log().children.flatMap(c => c.all())
      .filter(e => String(e.className).includes('read-error-hint'));
    const notes1911 = x1911.log().children.flatMap(c => c.all())
      .filter(e => e.className === 'read-error-note');
    t('1.9.11 dap an dau miss chi chip Nho admin, khong chip/ghi chu Doc loi man hinh',
      chips1911.length === 1 && chips1911[0].textContent === 'Nhờ admin hỗ trợ'
      && notes1911.length === 0,
      [chips1911.map(c => c.textContent), notes1911.map(n => n.textContent)]);
  }
  { // 1.9.20: Nho admin dung ma da luu, khong hoi lai; chua ma moi hoi.
    const tick1920 = () => new Promise((r) => setTimeout(r, 60));
    const chip1920 = (x) => x.log().children.flatMap(c => c.all())
      .find(e => String(e.className).includes('support-admin-hint'));
    const text1920 = (x) => x.log().children.map(c => c.innerHTML || '').join('\n');
    const saved1920 = load({ tabs:[HIS_TAB] }); // harness mac dinh ma 74001
    await saved1920.api.askChatbot('cách làm zzzqqq wwwxxx');
    chip1920(saved1920)?.click(); await tick1920();
    const queue1920 = saved1920.state.store.hisUnansweredQueueV1 || [];
    t('1.9.20 Nho admin da co ma don vi: tu dung ma da luu, khong hoi lai',
      !text1920(saved1920).includes('Mã đơn vị của bạn là gì')
      && queue1920.some(i => i.support === true && i.unitCode === '74001')
      && text1920(saved1920).includes('mã đơn vị 74001'),
      [text1920(saved1920), queue1920]);
    const noCode1920 = load({ tabs:[HIS_TAB], noUnitCode:true });
    await noCode1920.api.askChatbot('cách làm zzzqqq wwwxxx');
    chip1920(noCode1920)?.click(); await tick1920();
    t('1.9.20 Nho admin chua co ma don vi: moi hoi ma',
      text1920(noCode1920).includes('Mã đơn vị của bạn là gì'),
      text1920(noCode1920));
  }
  { // 1.9.20: Xoa hoi thoai xoa luong dang cho, cau moi la hoi thoai moi.
    const tick1920b = () => new Promise((r) => setTimeout(r, 60));
    const x1920 = load({ tabs:[HIS_TAB], noUnitCode:true });
    await x1920.api.askChatbot('cách làm zzzqqq wwwxxx');
    x1920.log().children.flatMap(c => c.all())
      .find(e => String(e.className).includes('support-admin-hint'))?.click();
    await tick1920b();
    x1920.els['btn-clear-chat'].click();
    const before1920 = x1920.log().children.length;
    await x1920.api.askChatbot('tiếp nhận ngoại trú');
    const text1920b = x1920.log().children.slice(before1920).map(c => c.innerHTML || '').join('\n');
    t('1.9.20 Xoa hoi thoai: cau moi khong bi hieu la ma don vi luong cu',
      !text1920b.includes('Mã đơn vị gồm 5 ký tự')
      && !text1920b.includes('Mã đơn vị của bạn là gì')
      && /Tiếp nhận|Bước 1/.test(text1920b), text1920b);
  }
  { // 1.9.12: kien thuc da duyet dong bo tu Sheet qua relay.
    const x1912 = load({ tabs:[HIS_TAB] });
    const A = x1912.api.HisApprovedKnowledge;
    const mem = {};
    const storage1912 = { get: async k => ({ [k]: mem[k] }),
      set: async v => { Object.assign(mem, v); } };
    const fakeItems = [
      { id:'learn-gia-1', question:'Cách xử lý lỗi in phiếu thu bị trắng trang',
        keywords:'in phiếu thu trắng trang, lỗi in phiếu thu',
        guide:'Bước 1. Mở lại phiếu thu.\nBước 2. Bấm In lại.\nLưu ý: kiểm tra máy in trước.',
        menu:'Menu Bịa Không Có', version:'1' },
      { id:'learn-gia-2', question:'Mật khẩu của tôi là gia-lap-123456',
        keywords:'mat khau gia', guide:'Bước 1. Không được hiện.', menu:'', version:'1' },
    ];
    const synced = await A.syncApprovedKnowledge({ storage: storage1912,
      fetchFn: async (url, opt) => ({ status: 200,
        json: async () => ({ ok:true, items: fakeItems }) }) });
    const ans1912 = x1912.api.chatbotAnswerDetailed('in phieu thu trang trang thi lam sao');
    t('1.9.12 dong bo kien thuc duyet: fetch/cache, nhay cam bi loai, khop khong dau tra Buoc/Luu y, khong bia menu',
      synced.ok && A.getItems().length === 1
      && mem[A.APPROVED_KEY].items.length === 1
      && ans1912.approvedKnowledge === true && ans1912.status === 'answered'
      && ans1912.text.includes('Bước 1.') && ans1912.text.includes('Lưu ý:')
      && !ans1912.menuPath, [synced, ans1912]);
    const failed1912 = await A.syncApprovedKnowledge({ storage: storage1912,
      fetchFn: async () => { throw new Error('mat mang gia'); } });
    const ansAfterFail = x1912.api.chatbotAnswerDetailed('lỗi in phiếu thu');
    t('1.9.12 fetch loi giu cache cu, chat khong bi chan',
      !failed1912.ok && failed1912.reason === 'network'
      && A.getItems().length === 1 && ansAfterFail.approvedKnowledge === true,
      [failed1912, ansAfterFail]);
    const x1912b = load({ tabs:[HIS_TAB] });
    const miss1912 = x1912b.api.chatbotAnswerDetailed('in phieu thu trang trang thi lam sao');
    t('1.9.12 chua dong bo/chua duyet thi khong tra kien thuc Sheet',
      !miss1912.approvedKnowledge, miss1912);
    const html1912 = require('fs').readFileSync(require('path').join(__dirname,'..','extension','sidepanel.html'),'utf8');
    t('1.9.19 mascot SVG robot tach lop + logo poster, reduced-motion + aria-hidden',
      html1912.includes('class="mascot-head"') && html1912.includes('class="mascot-eye"')
      && html1912.includes('mascot-hand-l') && html1912.includes('mascot-keyboard')
      && html1912.includes('mascot-type-l') && html1912.includes('mascot-glow')
      && html1912.includes('data-state="thinking"') && html1912.includes('prefers-reduced-motion')
      && html1912.includes('id="his-mascot" data-state="idle" aria-hidden="true"')
      && require('fs').existsSync(require('path').join(__dirname,'..','extension','mascot.png')));
    t('1.9.12 chu ky dong bo 15 phut, URL relay /knowledge mac dinh',
      A.APPROVED_INTERVAL_MS === 15 * 60 * 1000
      && A.APPROVED_URL === 'https://his-ai-support-relay.vinhdh-bdg.workers.dev/knowledge');
  }

  { // 1.9.18: ghi chú nội bộ/kỹ thuật/giới hạn khảo sát không hiện cho người dùng.
    const internal1918 = /bản đồ|khảo sát|selector|\broute\b|DMS\s+(gọi|chỉ|mới|theo)|mới có trong DMS|(HDSD|tài liệu|mục\s+H\d+)[^.]{0,90}(chưa|không|chỉ|ghi sai|ghi nhầm|mâu thuẫn|không khớp|không nêu|không mô tả|không ghi|không định nghĩa|không giải thích|chưa đọc)|\bfile\b[^.]{0,50}(chưa đọc|chỉ có link|không có hướng dẫn)|Knowledge Base|kho hiện|kho chưa|đối chiếu lại kho|kho hướng dẫn|addon\s+(chỉ|không|dừng)|chatbot\s+(chỉ|không)|chỉ chỉ đường|chỉ điều hướng|dừng ở menu|không tự\s+(suy|viết|bịa|khẳng định|liệt kê|gắn|điều hướng|chọn bừa|đoán)|tôi không tự|không khẳng định|không bịa|không chọn bừa|chưa\s+(được\s+)?(khảo sát|xác minh|kiểm chứng)|chưa có đủ các bước|^Nguồn:|Theo HDSD/im;
    const safety1918 = /(chẩn đoán|chọn thuốc|liều|kết luận lâm sàng|giải phẫu bệnh|chẩn đoán hình ảnh|nhạy\/kháng|chọn kháng sinh|điều kiện lái xe|giám định|nguyên nhân tử vong|cấp quyền|vượt quyền|mật khẩu|token|secret|giá trị thật|dữ liệu nhân viên|tài khoản thật)/i;
    const badLine1918 = (text) => String(text || '').split('\n')
      .filter((line) => internal1918.test(line) && !safety1918.test(line));
    const duoc1918 = load().api.chatbotAnswerDetailed('duyệt phát thuốc ngoại trú');
    t('1.9.18 Duyệt phát thuốc: bỏ Lưu ý bản đồ/DMS/Chấp nhận/chưa khảo sát/BHYT/addon chỉ đường, giữ cảnh báo kiểm tra phiếu ngắn',
      duoc1918.intent?.id === 'duoc-duyet-phat-ngoai-tru'
      && badLine1918(duoc1918.text).length === 0
      && /Lưu ý: Kiểm tra đúng kho, phiếu, thuốc, vật tư và số lượng trước khi duyệt phát\./.test(duoc1918.text)
      && !/Chấp nhận|BHYT/.test(duoc1918.text), duoc1918.text);
    const badExamples1918 = [];
    for (const admin1918 of [false, true]) {
      const api1918 = load({ admin: admin1918 }).api;
      for (const intent1918 of [...api1918.STEP_INTENTS, ...api1918.ADMIN_INTENTS]) {
        for (const q1918 of [intent1918.examples?.[0] || intent1918.title]) {
          api1918.clearChatContext();
          const lines1918 = badLine1918(api1918.chatbotAnswerDetailed(q1918).text);
          if (lines1918.length) badExamples1918.push(`${admin1918 ? 'admin' : 'user'}:${intent1918.id}:${lines1918[0]}`);
        }
      }
    }
    t('1.9.18 example đầu mỗi ý định người thường/Admin: 0 dòng ghi chú nội bộ (cảnh báo an toàn được giữ)',
      badExamples1918.length === 0, badExamples1918.slice(0, 10));
    const api1918 = load().api;
    const rawBad1918 = [...api1918.FAQ_BANK.map((f) => `${f.title}\n${f.a}`),
      ...api1918.CHATBOT_DOCS.map((d) => `${d.title}\n${d.answer}`)]
      .flatMap((text) => badLine1918(api1918.scrubAnswerText(text)));
    t('1.9.18 lọc toàn bộ FAQ/kho tài liệu thô: 0 cụm nội bộ còn lại sau scrubAnswerText',
      rawBad1918.length === 0, rawBad1918.slice(0, 10));
    const x1918 = load({ tabs: [HIS_TAB] });
    x1918.api.appendChat('His 4.0 (AI hỗ trợ)',
      'Bước 1. Bấm Duyệt phát. Lưu ý: bản đồ chưa khảo sát, DMS gọi nút là Chấp nhận, addon chỉ chỉ đường.\nChatbot không chọn thuốc hay liều thay bác sĩ.',
      { status: 'answered', kind: 'guide' });
    const shown1918 = [...x1918.api.chatMessages.values()].at(-1)?.text || '';
    t('1.9.18 đáp án AI/học liệu qua appendChat cũng bị lọc, cảnh báo lâm sàng ngắn vẫn giữ',
      /Bước 1\. Bấm Duyệt phát\./.test(shown1918)
      && badLine1918(shown1918).length === 0
      && /không chọn thuốc hay liều/.test(shown1918), shown1918);
  }

  { // 1.9.19: nhac ma/Highlight khong lap, dropdown don vi, SYNC_CODE, AI, theme Admin toi.
    const tick1919 = () => new Promise((r) => setTimeout(r, 40));
    const chatText1919 = (v) => (v.els['chat-log']?.children || [])
      .map((e) => e.innerHTML || '').join('\n');
    // Da luu ma: mo panel + mo lai (load moi cung store) + chat moi khong nhac.
    const saved1919 = load({ tabs: [HIS_TAB] });
    await tick1919(); await saved1919.api.remindUnitCodeOnce();
    const reopened1919 = load({ tabs: [HIS_TAB], store: { ...saved1919.state.store } });
    await tick1919(); await reopened1919.api.remindUnitCodeOnce();
    t('1.9.19 da luu ma don vi: mo lai panel/chat moi khong hien tin nhac chua khai',
      !chatText1919(saved1919).includes('chưa khai mã đơn vị')
      && !chatText1919(reopened1919).includes('chưa khai mã đơn vị'),
      [chatText1919(saved1919), chatText1919(reopened1919)]);
    const noCode1919 = load({ tabs: [HIS_TAB], noUnitCode: true });
    await tick1919(); await noCode1919.api.remindUnitCodeOnce();
    await noCode1919.api.remindUnitCodeOnce();
    t('1.9.19 chua luu ma: nhac dung mot lan trong phien panel',
      (chatText1919(noCode1919).match(/chưa khai mã đơn vị/g) || []).length === 1,
      chatText1919(noCode1919));
    // Highlight form: trang thai da luu khong bao khi mo, chi bao khi doi that.
    const hl1919 = load({ tabs: [HIS_TAB], store: { hisFormHighlightEnabled: true } });
    await tick1919();
    const hlBox1919 = hl1919.els['form-highlight'];
    const fireChange1919 = () => (hlBox1919.listeners.change || []).forEach((f) => f({}));
    fireChange1919(); // cung gia tri da luu: khong bao lai
    const hlBefore1919 = chatText1919(hl1919);
    hlBox1919.checked = false; fireChange1919(); fireChange1919();
    t('1.9.19 tin trang thai Highlight chi hien khi vua doi cai dat, khong lap khi mo panel',
      hlBox1919.checked === false && !hlBefore1919.includes('Highlight ô bắt buộc')
      && (chatText1919(hl1919).match(/Đã tắt Highlight/g) || []).length === 1
      && hl1919.state.store.hisFormHighlightEnabled === false,
      chatText1919(hl1919));
    // Dropdown Ma don vi: tim ten khong dau + theo ma, chon, luu, dau panel cap nhat ngay.
    const unit1919 = load({ tabs: [HIS_TAB], noUnitCode: true });
    await tick1919();
    const unitInput1919 = unit1919.els['unit-code'];
    unitInput1919.value = 'tan ninh';
    (unitInput1919.listeners.input || []).forEach((f) => f({}));
    const sugg1919 = unit1919.els['unit-code-suggestions'].children;
    const suggText1919 = sugg1919.map((e) => e.textContent).join(' | ');
    sugg1919[0]?.click();
    const picked1919 = unitInput1919.value;
    unit1919.els['unit-code-save'].click();
    await tick1919();
    unitInput1919.value = '7200';
    (unitInput1919.listeners.input || []).forEach((f) => f({}));
    const byCode1919 = unit1919.els['unit-code-suggestions'].children
      .map((e) => e.textContent).join(' | ');
    unitInput1919.value = '12345';
    unit1919.els['unit-code-save'].click();
    await tick1919();
    t('1.9.19 dropdown ma don vi: tim ten khong dau/ma, chon dien ma+hien ten, luu cap nhat dau panel ngay, ma sai khong luu',
      suggText1919.includes('72001') && picked1919 === '72001'
      && unit1919.els['unit-code-name'].textContent.includes('Tân Ninh')
      && unit1919.state.store.hisUnitCodeV1 === '72001'
      && unit1919.els['his-identity'].textContent === '72001'
      && byCode1919.includes('72001')
      && unit1919.els['unit-code-status'].textContent.includes('Chưa lưu'),
      [suggText1919, picked1919, unit1919.els['his-identity'].textContent, byCode1919]);
    // SYNC_CODE: Admin thay muc ro, luu/xoa, khong lo ma; nguoi thuong khong thay/khong luu.
    const sync1919 = load({ tabs: [HIS_TAB], admin: true });
    await tick1919();
    sync1919.els['sync-code-input'].value = 'ma-dong-bo-gia-1919';
    sync1919.els['sync-code-save'].click();
    await tick1919();
    const syncSaved1919 = sync1919.state.store.hisUnansweredRelayV1?.syncCode;
    const syncStatus1919 = sync1919.els['sync-code-status'].textContent;
    sync1919.els['sync-code-delete'].click();
    await tick1919();
    const normal1919 = load({ tabs: [HIS_TAB] });
    await tick1919();
    const normalSave1919 = await normal1919.ctx.HisUnanswered.saveSyncCode('ma-gia-khong-luu');
    t('1.9.19 SYNC_CODE Admin: muc ro rieng, luu/xoa duoc, khong hien lai ma, nguoi thuong khong thay/khong luu',
      sync1919.els['sync-code-section'].hidden === false
      && syncSaved1919 === 'ma-dong-bo-gia-1919'
      && sync1919.els['sync-code-input'].value === ''
      && syncStatus1919.includes('Đã lưu') && !syncStatus1919.includes('ma-dong-bo-gia-1919')
      && !sync1919.state.store.hisUnansweredRelayV1
      && normal1919.els['sync-code-section'].hidden === true
      && normalSave1919.ok === false,
      [syncSaved1919, syncStatus1919, normalSave1919]);
    // Cau hinh AI: Admin thay muc ro, giu cau hinh da luu, khong lo key; nguoi thuong khong thay.
    const ai1919 = load({ tabs: [HIS_TAB], admin: true, store: {
      hisChatbotAiSettings: { provider: 'gemini', key: 'key-gia-1919', model: '', endpoint: '', mode: 'fallback' } } });
    await tick1919();
    ai1919.els['ai-save'].click();
    await tick1919();
    t('1.9.19 Cau hinh AI Admin: thay muc ro, giu key da luu khi o trong, khong lo key, nguoi thuong khong thay',
      ai1919.els['ai-section'].hidden === false
      && ai1919.els['ai-provider'].value === 'gemini'
      && ai1919.els['ai-key'].value === ''
      && ai1919.els['ai-config-status'].textContent.includes('gemini')
      && !ai1919.els['ai-config-status'].textContent.includes('key-gia-1919')
      && ai1919.state.store.hisChatbotAiSettings.key === 'key-gia-1919'
      && normal1919.els['ai-section'].hidden === true,
      [ai1919.els['ai-config-status'].textContent, ai1919.state.store.hisChatbotAiSettings]);
    const ask1919 = load({ tabs: [HIS_TAB] });
    await ask1919.api.askChatbot('cau hoi khong co huong dan xyzabc');
    const doneUi1919 = { progress: new (require('./harness.js').El)('span') };
    normal1919.api.renderNavProgress(doneUi1919, ['Ngoại trú', 'Khám bệnh'], 1, 'done');
    t('1.9.19 cau hoi moi xoa highlight cu tren HIS; hop tien trinh hoan thanh tat ngay',
      ask1919.state.messages.some((m) => m.type === 'his-chatbot-clear-highlight')
      && doneUi1919.progress.hidden === true,
      [ask1919.state.messages.map((m) => m.type), doneUi1919.progress.hidden]);
    const htmlMascot1919 = require('node:fs').readFileSync(
      require('node:path').join(__dirname, '..', 'extension', 'sidepanel.html'), 'utf8');
    t('1.9.19 mascot idle nhay mat/thinking-typing go tung tay+phim/done gat/error lac dau, reduced-motion tat het',
      htmlMascot1919.includes('[data-state="idle"] .mascot-eye{animation:mascot-blink')
      && htmlMascot1919.includes('[data-state="thinking"] .mascot-hand-l')
      && htmlMascot1919.includes('[data-state="typing"] .mascot-hand-r')
      && htmlMascot1919.includes('[data-state="done"] .mascot-head{animation:mascot-nod')
      && htmlMascot1919.includes('[data-state="error"] .mascot-head{animation:mascot-head-shake')
      && htmlMascot1919.includes('prefers-reduced-motion: reduce){.his-mascot,.his-mascot svg,.his-mascot svg *{animation:none!important')
      && !htmlMascot1919.includes('data-state="idle"] img'));
    // Theme Admin toi + nut chep chan doan ngay hop loi Admin.
    const html1919 = fs.readFileSync(path.join(EXT, 'sidepanel.html'), 'utf8');
    const diagUi1919 = { progress: new (require('./harness.js').El)('span') };
    sync1919.api.renderNavProgress(diagUi1919, ['Ngoại trú', 'Khám bệnh'], 0, 'error');
    const normalUi1919 = { progress: new (require('./harness.js').El)('span') };
    normal1919.api.renderNavProgress(normalUi1919, ['Ngoại trú', 'Khám bệnh'], 0, 'error');
    t('1.9.19 theme Admin toi tuong phan cao, nguoi thuong giu sang; nut Chep chan doan chi Admin o trang thai loi',
      html1919.includes('body.admin-mode{--navy:#FDE68A')
      && html1919.includes('--bg:#0B1220') && html1919.includes('color-scheme:dark')
      && html1919.includes(':root{') && html1919.includes('--bg:#F5F7FB')
      && html1919.includes('Mã đồng bộ Admin (SYNC_CODE)')
      && html1919.includes('<summary>Cấu hình AI</summary>')
      && diagUi1919._navProgressNodes.diagCopy.hidden === false
      && normalUi1919._navProgressNodes.diagCopy.hidden === true,
      [diagUi1919._navProgressNodes.diagCopy.hidden, normalUi1919._navProgressNodes.diagCopy.hidden]);
  }
  { // 1.9.21: Cap nhat XML sau duyet bao hiem theo HDSD 1.0 (9/2026) -
    // cau ngan/khong dau/viet tat BHYT/BHXH vao dung kich ban Buoc 1, 2...
    const xq = load().api;
    const cases1921 = [
      ['sua xml bhyt','xml-tong'],['cap nhat xml bhxh','xml-tong'],['duyet bhyt sua xml','xml-tong'],
      ['bang 2 xml','xml-bang-2-3'],['bang 3 chon theo ma vat tu','xml-bang-2-3'],
      ['bang 5 xml la gi','xml-bang-y-nghia'],['bang 11 xml','xml-bang-y-nghia'],
      ['cac bang xml y nghia','xml-bang-y-nghia'],['bang 1 den 15 xml','xml-bang-y-nghia'],
      ['log xml','xml-log'],['loc log xml','xml-log'],['chi hien dong co thay doi','xml-log'],
      ['luu xml loi','xml-luu-that-bai'],['thanh cong that bai xml','xml-luu-that-bai'],
      ['chua nhap du lieu bat buoc xml','xml-luu-that-bai'],['khong duoc nhap qua 10 ky tu','xml-luu-that-bai'],
      ['phai nhap du 5 ky tu','xml-luu-that-bai'],['ngay khong duoc lon hon ngay ra vien xml','xml-luu-that-bai'],
      ['tat ca xoa ma lk xml','xml-chon-bang-cot-dong'],['chon tat ca cot xml','xml-chon-bang-cot-dong'],
      ['tim kiem cot xml','xml-chon-bang-cot-dong'],['cong van 130 huong dan cot','xml-chon-bang-cot-dong'],
      ['nhap ngay gio xml','xml-sua-o'],['ma icd xml','xml-sua-o'],['o trong xml','xml-sua-o'],
      ['n o da sua','xml-sua-o'],['huy bo xml','xml-sua-o'],
      ['xac nhan luu xml','xml-luu'],['tien trinh luu xml','xml-luu'],
      ['chon nhieu benh nhan xml','xml-mo'],['drawer xml','xml-mo'],
      ['xoa du lieu xml','xml-chua-co-kb'],['them cot xml','xml-chua-co-kb'],
    ];
    const bad1921 = cases1921.filter(([q,id]) => xq.chatbotAnswerDetailed(q).intent?.id !== id)
      .map(([q,id]) => q + '!=' + id + ':' + (xq.chatbotAnswerDetailed(q).intent?.id || xq.chatbotAnswerDetailed(q).status));
    t('1.9.21 XML cau ngan/khong dau/viet tat vao dung intent', bad1921.length === 0, bad1921);
    const bang1921 = xq.chatbotAnswerDetailed('bang 5 xml la gi').text;
    const sua1921 = xq.chatbotAnswerDetailed('nhap ngay gio xml').text;
    const luu1921 = xq.chatbotAnswerDetailed('tien trinh luu xml').text;
    t('1.9.21 XML noi dung: du 15 bang, loai o, xac nhan/tien trinh, khong ghi chu noi bo',
      /Bảng 1: chỉ tiêu tổng hợp/.test(bang1921) && /Bảng 15: thông tin quản lý điều trị bệnh lao/.test(bang1921)
      && /Bảng 11: dữ liệu giấy chứng nhận nghỉ việc hưởng bảo hiểm xã hội/.test(bang1921)
      && /văn bản nhiều dòng/.test(sua1921) && /mã ICD\/YHCT chọn một hay nhiều mã/.test(sua1921)
      && /Hủy bỏ đóng cả cửa sổ cập nhật/.test(sua1921)
      && /Bạn có xác nhận lưu N ô chỉnh sửa/.test(luu1921) && /không thể đóng cửa sổ/.test(luu1921)
      && !/Knowledge Base|bản đồ|khảo sát|selector|route/i.test(bang1921 + sua1921 + luu1921));
  }
  { // 1.9.21: luong Duoc/vat tu theo HDSD - cau tu nhien tung nhom.
    const dq = load().api;
    const casesD = [
      ['quan ly thau thuoc','195-duoc-thau-thuoc'],['them moi thau','195-duoc-thau-thuoc'],
      ['sao chep phieu thau','195-duoc-thau-thuoc'],['khoa thuoc trong thau','195-duoc-thau-thuoc'],
      ['thau thuoc vt','195-duoc-thau-thuoc'],
      ['nhap kho ncc','duoc-nhap-nha-cung-cap'],['nhap vt tu ncc','duoc-nhap-nha-cung-cap'],
      ['xuat tra ncc','duoc-xuat-tra-nha-cung-cap'],['tao phieu xuat tra','duoc-xuat-tra-nha-cung-cap'],
      ['bo sung phieu nhap kho','duoc-ncc-bo-sung'],['xuat tra lo','duoc-ncc-xuat-tra-lo'],
      ['huy phieu nhap kho ncc','duoc-ncc-thao-tac-phieu'],['in phieu nhap kho','duoc-ncc-thao-tac-phieu'],
      ['du tru kho khac','duoc-nhap-xuat-kho-khac'],['hoan tra kho khac','duoc-nhap-xuat-kho-khac'],
      ['sao chep phieu du tru kho khac','duoc-kho-khac-thao-tac-phieu'],
      ['huy phieu hoan tra kho khac','duoc-kho-khac-thao-tac-phieu'],
      ['nhap khac vt','195-duoc-nhap-khac'],['in phieu nhap khac','195-duoc-nhap-khac'],
      ['xuat khac vt','duoc-xuat-khac-huy'],['yeu cau xuat thuoc','duoc-xuat-khac-huy'],
      ['duyet yeu cau du tru cho kho khac','duoc-duyet-du-tru-kho-khac'],
      ['duyet hoan tra kho khac','duoc-duyet-hoan-tra-kho-khac'],
      ['huy gui duyet dieu chinh kho','195-duoc-duyet-dieu-chinh-kho'],
      ['duyet dieu chinh kho thuoc','195-duoc-duyet-dieu-chinh-kho'],
      ['khoa lo vt','195-duoc-khoa-lo'],['mo khoa lo thuoc','195-duoc-khoa-lo'],
      ['tra cuu phieu nhap xuat','195-duoc-tra-cuu-phieu-nhap-xuat'],
      ['tra cuu nhap xuat ton','195-duoc-tra-cuu-nhap-xuat-ton'],
      ['tra cuu the kho','195-duoc-tra-cuu-the-kho'],
      ['duyet phat thuoc ngoai tru','duoc-duyet-phat-ngoai-tru'],
    ];
    const badD = casesD.filter(([q,id]) => dq.chatbotAnswerDetailed(q).intent?.id !== id)
      .map(([q,id]) => q + '!=' + id + ':' + (dq.chatbotAnswerDetailed(q).intent?.id || dq.chatbotAnswerDetailed(q).status));
    t('1.9.21 Duoc cau tu nhien/khong dau/NCC/VT tung nhom vao dung intent', badD.length === 0, badD);
    const thauD = dq.chatbotAnswerDetailed('quan ly thau thuoc').text;
    const nccD = dq.chatbotAnswerDetailed('nhap kho ncc').text;
    t('1.9.21 Duoc noi dung: thau du thao tac, NCC du truong bat buoc, khong ghi chu noi bo',
      /Kết thúc, Mở thầu, Lịch sử/.test(thauD) && /khóa thuốc, mở khóa thuốc, xóa thuốc/.test(thauD)
      && /Trong thầu/.test(nccD) && /Lưu phiếu \(F4\) hoặc Nhập kho/.test(nccD)
      && !/Knowledge Base|bản đồ|khảo sát|selector|route/i.test(thauD + nccD));
  }
  { // 1.9.22: danh muc dich vu chung mo cho nguoi thuong, ba nhom khoa giu nguyen.
    const dq = load().api;
    const okQ = ['thêm danh mục dịch vụ mới','them danh muc dich vu moi','sửa danh mục dịch vụ','thêm dịch vụ mới'];
    const badQ = okQ.filter(q => { const r = dq.chatbotAnswerDetailed(q);
      return r.status !== 'answered' || r.intent?.id !== '195-danh-muc-dich-vu-chung'
        || r.menuPath?.join('>') !== 'Danh mục>Danh mục dịch vụ>Danh mục dịch vụ'
        || !/Bước 1\./.test(r.text) || /liên hệ quản trị/.test(r.text); });
    t('1.9.22 thêm/sửa danh mục dịch vụ: hướng dẫn Bước + Highlight, không chặn quản trị', badQ.length === 0, badQ);
    const lockedQ = ['thêm danh mục chức năng hệ thống mới','cấu hình hệ thống danh mục dịch vụ','phân quyền danh mục dịch vụ'];
    t('1.9.22 ba nhóm khóa vẫn blocked', lockedQ.every(q => dq.chatbotAnswerDetailed(q).status === 'blocked'),
      lockedQ.map(q => dq.chatbotAnswerDetailed(q).status));
  }
  { // 1.9.23: danh muc + them/sua = khai danh muc, khong phai chi dinh benh nhan.
    const dq = load().api;
    const catQ = ['thêm danh mục xét nghiệm','them danh muc xet nghiem moi','sửa danh mục xét nghiệm',
      'thêm danh mục thuốc mới','them danh muc vat tu','thêm danh mục giường bệnh','them danh muc khoa phong'];
    const badCat = catQ.filter(q => { const r = dq.chatbotAnswerDetailed(q);
      return r.status !== 'answered' || r.intent?.id === 'h005-chi-dinh-cls'
        || /chọn đúng bệnh nhân|Chỉ định dịch vụ cận lâm sàng/.test(r.text); });
    t('1.9.23 thêm/sửa danh mục xét nghiệm/thuốc/vật tư/giường/khoa phòng: khai danh mục, không chỉ định', badCat.length === 0, badCat);
    const lab = dq.chatbotAnswerDetailed('thêm danh mục xét nghiệm');
    t('1.9.23 danh mục xét nghiệm vào Danh mục dịch vụ, chọn nhóm xét nghiệm',
      lab.intent?.id === '195-danh-muc-dich-vu-chung'
      && lab.menuPath?.join('>') === 'Danh mục>Danh mục dịch vụ>Danh mục dịch vụ'
      && /nhóm xét nghiệm/.test(lab.text), lab);
    const orderQ = ['chỉ định xét nghiệm cho bệnh nhân','chi dinh xet nghiem khi kham','thêm xét nghiệm cho bệnh nhân khám'];
    const badOrder = orderQ.filter(q => dq.chatbotAnswerDetailed(q).intent?.id !== 'h005-chi-dinh-cls');
    t('1.9.23 đối chứng chỉ định xét nghiệm cho bệnh nhân vẫn luồng chỉ định CLS', badOrder.length === 0, badOrder);
  }
  { // 1.9.24: chip bao dap an sai khong lap dap an cu.
    const x = load({ tabs:[HIS_TAB] });
    await x.api.askChatbot('thêm danh mục dịch vụ mới');
    const before = x.log().children.length;
    const sw = x.log().children.flatMap(c => c.all())
      .find(e => e.textContent === 'Không phải, tôi đang gặp lỗi');
    const firstChips = x.log().children.flatMap(c => c.all())
      .filter(e => String(e.className).includes('support-admin-hint'));
    sw?.click();
    await new Promise(r => setTimeout(r, 80));
    const after = x.log().children.slice(before);
    const txt = after.map(c => c.innerHTML || '').join('\n');
    const chips = after.flatMap(c => c.all()).filter(e => String(e.className).includes('read-error-hint'))
      .map(e => e.textContent);
    t('1.9.24 bam chip dang gap loi: hoi loi cu the, khong lap dap an, co chip Doc loi + Nho admin',
      Boolean(sw) && firstChips.length >= 1 && /Bạn đang gặp lỗi gì/.test(txt) && !/Bước 1\./.test(txt)
      && chips.includes('Đọc lỗi màn hình') && chips.includes('Nhờ admin hỗ trợ'),
      [txt, chips]);
    await x.api.askChatbot('lỗi zzzqqq wwwxxx không lưu được');
    const txt2 = x.log().children.map(c => c.innerHTML || '').join('\n');
    const queue = x.state.store.hisUnansweredQueueV1 || [];
    t('1.9.24 mo ta loi chua co huong dan: ghi nhan gui Admin, khong lap y dinh cu',
      /ghi nhận và gửi Admin/.test(txt2)
      && queue.some(i => /zzzqqq/.test(i.question || '')),
      [txt2.slice(-800), queue]);
  }
  { const dq = load().api;
    const flowQ = ['quy trình khám đến gửi BHXH','tu kham benh den duyet bao hiem','luồng khám BHYT','quy trình từ tiếp nhận đến gửi bảo hiểm'];
    const badFlow = flowQ.filter(q => { const r = dq.chatbotAnswerDetailed(q);
      return r.intent?.id !== 'quy-trinh-kham-bhxh' || !/Tiếp nhận/.test(r.text)
        || !/Duyệt bảo hiểm/.test(r.text) || !/cổng BHXH/.test(r.text); });
    t('1.9.24 quy trình khám đến gửi BHXH đủ các khâu', badFlow.length === 0, badFlow);
    const khoQ = ['chuyển kho nội bộ','điều chuyển thuốc giữa kho trạm','chuyen kho noi bo tram'];
    const badKho = khoQ.filter(q => { const r = dq.chatbotAnswerDetailed(q);
      return r.intent?.id !== 'duoc-chuyen-kho-noi-bo'
        || r.menuPath?.join('>') !== 'Dược>Điều chuyển giữa các kho>Nhập xuất từ kho khác'; });
    t('1.9.24 chuyển kho nội bộ trạm đúng menu bản đồ', badKho.length === 0, badKho);
  }
  { const dq = load().api;
    const cases = [['dự trù điểm trạm','duoc-du-tru-diem-tram'],['cấp thuốc điểm trạm','duoc-du-tru-diem-tram'],
      ['hoàn trả điểm trạm','duoc-hoan-tra-diem-tram'],['trả thuốc về trạm','duoc-hoan-tra-diem-tram'],
      ['sửa số lô thuốc','duoc-cap-nhat-lo-han'],['nhập kho theo quy cách','duoc-nhap-kho-quy-cach'],['nhập hộp vỉ viên','duoc-nhap-kho-quy-cach'],['chuyển thanh lý thuốc hết hạn','duoc-chuyen-thanh-ly'],['báo cáo mẫu 01/BH','bao-cao-01-bh'],['mẫu 02 BH','bao-cao-02-bh'],['mẫu 06/DM','bao-cao-06-dm'],['mẫu 03/DM','bao-cao-03-dm'],['thực hiện CLS','cls-thuc-hien-tong'],['trả kết quả CLS','cls-thuc-hien-tong'],['đổi hạn dùng vật tư','duoc-cap-nhat-lo-han'],['cập nhật lô hạn','duoc-cap-nhat-lo-han']];
    const bad = cases.filter(([q,id]) => dq.chatbotAnswerDetailed(q).intent?.id !== id);
    t('1.9.24 cấu hình LIS người thường bị chặn', dq.chatbotAnswerDetailed('cấu hình LIS').status === 'blocked');
    t('1.9.24 dự trù/hoàn trả điểm trạm + cập nhật lô hạn đúng ý định', bad.length === 0, bad);
  }
  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
