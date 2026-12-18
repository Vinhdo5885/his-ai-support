// Test kịch bản 1.9.5-test — chạy: node tests/test-scenarios-1.9.5.js
// Mock/DOM stub trong bộ nhớ, dữ liệu giả, không mạng. Đi qua đúng
// chatbotAnswerDetailed (cổng phân quyền/need-rules/vị trí menu/FAQ),
// không chỉ khớp pattern. KHÔNG chứng minh Chrome/HIS thật, form VNPT
// thật hay selector menu thật: bước form lấy từ HDSD, đường menu từ bản
// đồ 14/12/2026, chưa nghiệm thu form thật.
'use strict';
const fs = require('fs'), path = require('path');
const { load } = require('./harness.js');
let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 500)); }
}
function ask(a, q) { a.clearChatContext(); return a.chatbotAnswerDetailed(q); }
// Đáp án ngắn dùng được ngay: có Bước, mỗi dòng Bước <=140 ký tự, toàn
// đáp án <=1200 ký tự, không dòng/đoạn HDSD dài hay bảng markdown gốc,
// không gộp đường menu bằng mũi tên trong một Bước. Có menuPath thì kết
// quả phải mang đúng menuPath (nút điều hướng) và từng cấp menu là một
// Bước riêng đúng thứ tự (đối chiếu chính menuLevelSteps).
function answerProblems(a, it, r) {
  const bad = [];
  const text = r.text || '';
  const lines = text.split('\n');
  const steps = lines.filter((l) => /^Bước \d+\./.test(l));
  if (!steps.length) bad.push('không có Bước');
  for (const s of steps) if (s.length > 140) bad.push(`Bước ${s.length} ký tự: ${s}`);
  if (text.length > 1200) bad.push(`đáp án ${text.length} ký tự`);
  for (const l of lines) if (l.length > 260) bad.push(`dòng dài ${l.length}: ${l.slice(0, 80)}`);
  if (/\|\s*\*\*|\*\*Thông tin\*\*|Mô tả tóm tắt/.test(text)) bad.push('còn bảng/đoạn HDSD gốc');
  if (steps.some((s) => s.includes('→'))) bad.push('Bước còn gộp cấp menu bằng →');
  if (it.menuPath) {
    if ((r.menuPath || []).join('→') !== it.menuPath.join('→')) bad.push(`menuPath kết quả ${JSON.stringify(r.menuPath)}`);
    const bodies = steps.map((s) => s.replace(/^Bước \d+\. /, ''));
    let idx = -1;
    for (const e of a.menuLevelSteps(it.menuPath)) {
      const k = bodies.findIndex((s, i) => i > idx && s === e);
      if (k < 0) { bad.push(`thiếu Bước cấp menu riêng: ${e}`); break; }
      idx = k;
    }
  }
  return bad;
}

const a = load().api;
t('1.9.5 số intent sau gộp: 236 thường + 1 Admin, id không trùng',
  a.SCENARIOS_195.length === 236 && a.SCENARIOS_195_ADMIN.length === 1
  && new Set([...a.SCENARIOS_195, ...a.SCENARIOS_195_ADMIN].map((x) => x.id)).size === 237,
  [a.SCENARIOS_195.length, a.SCENARIOS_195_ADMIN.length]);

// Mỗi intent thường: đúng 2 examples, cả hai tới đúng id qua đường trả
// lời thật, đáp án đạt độ dài/menu ở trên.
for (const it of a.SCENARIOS_195) {
  const problems = [];
  if (it.examples?.length !== 2) problems.push(`examples=${it.examples?.length}`);
  for (const ex of it.examples || []) {
    const r = ask(a, ex);
    if (r.intent?.id !== it.id) problems.push(`"${ex}" -> ${r.intent?.id || `${r.kind}/${r.status}`}`);
    else problems.push(...answerProblems(a, it, r));
  }
  t(`1.9.5 ${it.id}: 2 examples đúng id, ngắn, tách cấp menu`, !problems.length, problems);
}

// Chức năng có ở cả điều trị ngoại trú và nội trú: ngữ cảnh trong câu
// quyết định phân hệ, không để pattern trần trả nhầm; ca đặc trưng
// (hòa hợp, danh sách, tủ trực, giường) không bị intent tạo/danh mục nuốt.
const CONTEXT = [
  ['tạo phiếu truyền dịch nội trú', '195-nt-tao-phieu-truyen-dich'],
  ['phiếu truyền dịch điều trị ngoại trú', '195-phieu-truyen-dich'],
  ['tạo phiếu truyền máu nội trú', '195-nt-tao-phieu-truyen-mau'],
  ['tao phieu truyen mau dieu tri ngoai tru', '195-phieu-truyen-mau'],
  ['Tạo phiếu truyền máu hòa hợp', '195-nt-truyen-mau-hoa-hop'],
  ['Danh sách phiếu truyền dịch nội trú', '195-nt-ds-phieu-truyen-dich'],
  ['Danh sách phiếu truyền máu nội trú', '195-nt-ds-phieu-truyen-mau'],
  ['Danh sách phiếu chăm sóc nội trú', '195-nt-ds-phieu-cham-soc'],
  ['tóm tắt bệnh án điều trị ngoại trú', '195-tom-tat-benh-an'],
  ['Tóm tắt hồ sơ bệnh án nội trú', '195-nt-tom-tat-benh-an'],
  ['bệnh án phục hồi chức năng điều trị ngoại trú', '195-benh-an-phuc-hoi-chuc-nang'],
  ['Nhập bệnh án phục hồi chức năng nội trú', '195-nt-benh-an-phuc-hoi-chuc-nang'],
  ['Nhập bệnh án phục hồi chức năng nhi', '195-nt-benh-an-phuc-hoi-chuc-nang-nhi'],
  ['thông tin tử vong điều trị ngoại trú', '195-thong-tin-tu-vong'],
  ['Thông tin tử vong nội trú', '195-nt-thong-tin-tu-vong'],
  ['phiếu chăm sóc cấp 2 3 điều trị ngoại trú', '195-phieu-cham-soc-cap-2-3'],
  ['Tạo phiếu chăm sóc cấp II, III nội trú', '195-nt-phieu-cham-soc-cap-2-3'],
  ['phiếu trả thuốc điều trị ngoại trú', '195-phieu-tra-thuoc'],
  ['Tạo phiếu trả thuốc, vật tư nội trú', '195-nt-tao-phieu-tra-thuoc'],
  ['Tổng hợp phiếu trả thuốc, vật tư tủ trực', '195-nt-tong-hop-phieu-tra-tu-truc'],
  ['Thêm mới giường', '195-nt-them-sua-giuong'],
  ['them moi danh muc giuong', '195-danh-muc-giuong'],
  // Đã gộp trùng thật: cách hỏi của bản gộp vẫn tới intent giữ lại.
  ['Tạo phiếu suất ăn cho bệnh nhân', '195-nt-dat-suat-an'],
  ['tao giay chung sinh noi tru', '195-nt-cap-giay-chung-sinh'],
  ['xem thông tin viện phí của bệnh nhân', '195-xem-vien-phi-benh-nhan'],
];
for (const [q, id] of CONTEXT) {
  const r = ask(a, q);
  t(`1.9.5 ngữ cảnh "${q}" -> ${id}`, r.intent?.id === id, r.intent?.id || r.status);
}

// Ba ca ý định cũ/need-rules từng nuốt kịch bản mới, và câu cũ tương ứng
// vẫn giữ nguyên ý định cũ.
const OLD = [
  ['kê thuốc vật tư kèm xét nghiệm', '195-cls-ke-thuoc-kem-xet-nghiem'],
  ['kê thuốc khi khám bệnh', 'h005-chi-dinh-thuoc-vat-tu'],
  ['benh an chi tiet dieu tri ngoai tru o dau', '195-benh-an-chi-tiet'],
  ['Thu tiền bán thuốc', '195-vp-thu-vien-phi-nha-thuoc'],
  ['thanh toán viện phí', 'bot22-thanh-toan'],
];
for (const [q, id] of OLD) {
  const r = ask(a, q);
  t(`1.9.5 không nuốt/phá câu cũ "${q}" -> ${id}`, r.intent?.id === id, r.intent?.id || r.status);
}

// Tra cứu thuốc bán theo ngày: tên chức năng và cách hỏi đời thường.
for (const q of ['Tra cứu thuốc bán theo ngày', 'xem thuốc bán hôm nay', 'thuoc ban hom nay']) {
  const r = ask(a, q);
  t(`1.9.5 "${q}" -> tra cứu thuốc bán theo ngày, có nút menu`,
    r.intent?.id === '195-nha-thuoc-tra-cuu-thuoc-ban-theo-ngay'
    && (r.menuPath || []).join('→') === 'Dược→Quản lý nhà thuốc→Tra cứu thuốc bán theo ngày',
    [r.intent?.id, r.menuPath]);
}

// Admin: người thường bị chặn (không id, không bước), phiên Admin mở
// đúng intent. Nội dung Admin vẫn dạng rõ trong source, Authenticator
// chỉ che giao diện — test này chỉ chứng minh cổng giao diện.
{
  const it = a.SCENARIOS_195_ADMIN[0];
  const adm = load({ admin: true }).api;
  for (const ex of it.examples) {
    const blocked = ask(a, ex);
    t(`1.9.5 Admin "${ex}": người thường bị chặn`,
      blocked.status === 'blocked' && !blocked.intent && !/^Bước /m.test(blocked.text || ''),
      [blocked.status, blocked.intent?.id, (blocked.text || '').slice(0, 80)]);
    const open = ask(adm, ex);
    const problems = open.intent?.id === it.id ? answerProblems(adm, it, open) : [`-> ${open.intent?.id || open.status}`];
    t(`1.9.5 Admin "${ex}": phiên Admin đúng id, ngắn, tách cấp menu`, !problems.length, problems);
  }
}

// Quét file kịch bản: không secret thật, không định danh bệnh nhân.
// Cổng nhạy cảm của câu hỏi báo giả trên văn bản hướng dẫn ("chọn bệnh
// nhân đang điều trị") nên quét mẫu cụ thể: khóa/token/chuỗi định danh
// dài/email/URL kèm tham số. Chữ "PIN/mật khẩu" trong câu dặn không
// chia sẻ không phải secret.
{
  const src = fs.readFileSync(path.join(__dirname, '..', 'extension', 'chatbot-scenarios-195.js'), 'utf8');
  const patterns = [
    [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, 'private key'],
    [/\b(ghp|gho|ghu|ghs|github_pat)_[A-Za-z0-9_]{10,}/, 'GitHub token'],
    [/\b(sk|AIza)[A-Za-z0-9_-]{15,}/, 'API key'],
    [/\bBearer\s+[A-Za-z0-9._-]{10,}/, 'Bearer token'],
    [/\beyJ[A-Za-z0-9_-]{10,}\./, 'JWT'],
    [/(api[_ -]?key|secret|access[_ -]?token|password)\s*[:=]\s*["'][^"']+["']/i, 'secret gán giá trị'],
    [/\b\d{9,}\b/, 'chuỗi số dài (CCCD/điện thoại/mã hồ sơ)'],
    [/\b\d{4}[-. ]\d{3}[-. ]\d{3,}\b/, 'số điện thoại/định danh có dấu tách'],
    [/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/, 'email'],
    [/https?:\/\/[^\s"']*[?&](token|key|secret|password)=/i, 'URL kèm secret'],
    [/\b(BHYT|CCCD|mã bệnh án|mã BA)\s*[:#]?\s*[A-Z0-9]{6,}\b/, 'mã định danh bệnh nhân cụ thể'],
  ];
  for (const [re, name] of patterns) {
    const m = src.match(re);
    t(`1.9.5 file kịch bản không có ${name}`, !m, m && m[0].slice(0, 40));
  }
}

console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
process.exit(fails.length ? 1 : 0);
