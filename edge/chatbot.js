const $ = (id) => document.getElementById(id);
// Cổng nhạy cảm dùng chung 1.9.4 (P0-008): sensitive-policy.js nạp trước
// file này ở sidepanel/content script/test. Thiếu policy là lỗi đóng gói.
if (!globalThis.HisSensitivePolicy) throw new Error('Thiếu sensitive-policy.js.');
const { scrubSensitiveText, scrubQuestion: scrubSensitiveStrict,
  assessSensitive } = globalThis.HisSensitivePolicy;
const clean = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
const lower = (value) => clean(value).toLocaleLowerCase('vi-VN');
const ABBREVIATIONS = { bn:'benh nhan', cls:'can lam sang', bhyt:'bao hiem y te', bhxh:'bao hiem xa hoi', hddt:'hoa don dien tu', badn:'benh an dai ngay', ksk:'kham suc khoe', kcb:'kham chua benh', cdha:'chan doan hinh anh', tdcn:'tham do chuc nang', hsba:'ho so benh an', emr:'benh an dien tu', ds:'danh sach', hd:'huong dan', hdsd:'huong dan su dung', xml:'xml bao hiem', vpi:'vien phi', dv:'dich vu', xn:'xet nghiem', sa:'sieu am', ct:'cat lop vi tinh', mri:'cong huong tu' };
const noAccent = (value) => lower(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd')
  .replace(/\b(bn|cls|bhyt|bhxh|hddt|badn|ksk|kcb|cdha|tdcn|hsba|emr|ds|hdsd|vpi|dv|xn|sa|ct|mri)\b/g, (m) => ABBREVIATIONS[m] || m);
const escapeHtml = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

const CHATBOT_KB = [
  { keys: ['quy trình dược', 'luồng dược', 'quản lý dược, vật tư'], answer: 'Luồng Dược, vật tư gồm các chức năng chính:\n- Quản lý thầu thuốc, vật tư\n- Nhập thuốc, vật tư từ nhà cung cấp (tạo phiếu nhập kho, xuất trả, xuất trả lô, huỷ phiếu)\n- Nhập xuất thuốc vật tư từ kho khác (dự trù, hoàn trả)\n- Nhập khác / Xuất khác, xuất hủy thuốc vật tư\n- Duyệt yêu cầu, hoàn trả và điều chỉnh thuốc, vật tư\n- Duyệt thuốc, vật tư cho bệnh nhân\n- Khoá lô thuốc vật tư\n- Tra cứu phiếu nhập xuất, nhập xuất tồn, thẻ kho\nBạn hỏi cụ thể một chức năng, ví dụ: "tạo phiếu nhập kho từ nhà cung cấp" hoặc "tra cứu thẻ kho".' },
  { keys: ['import danh mục','nhập danh mục','quản lý khoa','download file mẫu'], answer: "Import danh mục VNPT HIS 4.0:\n1. Vào Danh mục > Danh mục hệ thống > Quản lý khoa > Download file mẫu.\n2. Nhập thông tin ở các sheet CSYT, Khoa, Phòng trong file Excel mẫu. Chỉ import khoa hoặc phòng thì chỉ nhập sheet đó. Tham chiếu sheet Loại khoa, Loại phòng, Hạng BH để điền cột tương ứng, rồi lưu file.\nLưu ý: giữ nguyên định dạng, không xóa/sửa cột hoặc dòng mẫu; mã có số 0 ở đầu thêm dấu nháy ' phía trước; điền đủ cột bắt buộc màu đỏ ở sheet có nhập dữ liệu.\n3. Nhấn Chọn tệp và chọn file Excel vừa lưu.\n4. Nhấn Import." },
{ keys: ["Tài liệu về báo cáo, phiếu in"], answer: "Tài liệu liên quan: [Báo cáo Dashboard] Tài liệu về báo cáo, phiếu in. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["HDSD Báo cáo V2"], answer: "Tài liệu liên quan: [Báo cáo Dashboard] HDSD Báo cáo V2. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["HSSD cấu hình tham số BHXH"], answer: "Tài liệu liên quan: [BHXH] HSSD cấu hình tham số BHXH. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quản lý lịch làm việc / ngày nghỉ"], answer: "Tài liệu liên quan: [KCB] Quản lý lịch làm việc / ngày nghỉ. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Khám sức khỏe toàn dân và liên thông Cổng Dữ liệu sức khỏe"], answer: "Tài liệu liên quan: [KSK] Khám sức khỏe toàn dân và liên thông Cổng Dữ liệu sức khỏe. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Tài liệu tổng quan người dùng cuối"], answer: "Tài liệu liên quan: [KCB] Tài liệu tổng quan người dùng cuối. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Kiosk HIS4.0"], answer: "Tài liệu liên quan: [KCB] Kiosk HIS4.0. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Màn LCD gọi tiếp nhận"], answer: "Tài liệu liên quan: [KCB] Màn LCD gọi tiếp nhận. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Cấu hình ICD 10"], answer: "Tài liệu liên quan: [KCB] Cấu hình ICD 10. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quy trình giá chênh lệch"], answer: "Tài liệu liên quan: [KCB] Quy trình giá chênh lệch. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Tự động ủy quyền ký và gửi XML cổng giám định BHYT"], answer: "Tài liệu liên quan: [Ký số EMR] Tự động ủy quyền ký và gửi XML cổng giám định BHYT. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Ký số bảng kê theo Quyết định 697"], answer: "Tài liệu liên quan: [Ký số EMR] Ký số bảng kê theo Quyết định 697. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Ký vân tay bảng kê"], answer: "Tài liệu liên quan: [Ký số EMR] Ký vân tay bảng kê. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Smart EMR"], answer: "Tài liệu liên quan: [Ký số EMR] Smart EMR. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Đếm số tờ HSBA"], answer: "Tài liệu liên quan: [Ký số EMR] Đếm số tờ HSBA. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Hồ sơ bệnh án EMR"], answer: "Tài liệu liên quan: [Ký số EMR] Hồ sơ bệnh án EMR. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Workshop HDSD chức năng hệ thống"], answer: "Tài liệu liên quan: [Video] Workshop HDSD chức năng hệ thống. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Hóa đơn điện tử VNPT HIS4/HMIS4"], answer: "Tài liệu liên quan: [Viện phí] Hóa đơn điện tử VNPT HIS4/HMIS4. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Gửi và phát hành hóa đơn điện tử riêng"], answer: "Tài liệu liên quan: [Viện phí] Gửi và phát hành hóa đơn điện tử riêng. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Liên thông bệnh không lây nhiễm KLN/NCD"], answer: "Tài liệu liên quan: [YTCS] Liên thông bệnh không lây nhiễm KLN/NCD. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Tương tác ICD khi gõ thuốc"], answer: "Tài liệu liên quan: [KCB] Tương tác ICD khi gõ thuốc. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Cấu hình mặc định kết quả CLS KSK trên 18 tuổi"], answer: "Tài liệu liên quan: [KSK] Cấu hình mặc định kết quả CLS KSK trên 18 tuổi. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Đánh số thứ tự và in tờ điều trị có STT thuốc"], answer: "Tài liệu liên quan: [KCB] Đánh số thứ tự và in tờ điều trị có STT thuốc. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Gói kê nhanh CLS"], answer: "Tài liệu liên quan: [KCB] Gói kê nhanh CLS. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["In đơn thuốc đông y theo Thông tư 55"], answer: "Tài liệu liên quan: [KCB] In đơn thuốc đông y theo Thông tư 55. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Liên thông đơn thuốc quốc gia"], answer: "Tài liệu liên quan: [KCB] Liên thông đơn thuốc quốc gia. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quy trình trả thuốc"], answer: "Tài liệu liên quan: [KCB] Quy trình trả thuốc. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quy trình bù cơ số tủ trực"], answer: "Tài liệu liên quan: [Dược] Quy trình bù cơ số tủ trực. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Cập nhật thuốc vật tư hàng loạt"], answer: "Tài liệu liên quan: [Dược] Cập nhật thuốc vật tư hàng loạt. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Liên thông dự trù dược L2 và His 4.0"], answer: "Tài liệu liên quan: [Dược] Liên thông dự trù dược L2 và His 4.0. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quản lý suất ăn"], answer: "Tài liệu liên quan: [KCB] Quản lý suất ăn. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Quy trình duyệt mổ"], answer: "Tài liệu liên quan: [KCB] Quy trình duyệt mổ. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Tích hợp kiosk"], answer: "Tài liệu liên quan: [KCB] Tích hợp kiosk. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
{ keys: ["Mobile/PWA và cài đặt HIS Mobile"], answer: "Tài liệu liên quan: [KCB] Mobile/PWA và cài đặt HIS Mobile. Đây là mục trong HIS4.0 CHECKLIST CHUNG. Bạn mở tài liệu này trong Google Sheet/Drive để xem chi tiết từng bước." },
];

// Only question filler words. Keep this list minimal: many Vietnamese
// content words collide after accent removal (dược/được, thẻ/thế,
// nhân/nhận, tư/từ), so they must stay searchable.
const CHATBOT_STOPWORDS = new Set(('cach lam sao nhu nao gi toi minh ban xin giup hoi muon la va cua trong tren khi voi mot cac nhung nay').split(' '));

function chatbotWords(text) {
  return [...new Set(noAccent(text).split(/[^a-z0-9]+/).filter((word) => word.length > 1 && !CHATBOT_STOPWORDS.has(word)))];
}


// 1.9.3, quyết định chủ dự án 16/12/2026 17:20 +07: mở khóa mọi phần
// TRỪ ba nhóm vẫn thuộc Admin — (1) Cấu hình hệ thống, (2) phân quyền,
// (3) Quản trị hệ thống. Danh mục, báo cáo và cấu hình nghiệp vụ NGOÀI
// menu Cấu hình hệ thống mở cho người thường; không khóa chỉ vì chữ
// "cấu hình"/"tham số"/nhãn Admin cũ trong dữ liệu. Phân loại theo menu/
// nội dung thật: đường menu chứa Cấu hình hệ thống/Quản trị hệ thống/phân
// quyền thì khóa (gồm menu Cấu hình nghiệp vụ nằm TRONG Cấu hình hệ thống
// và 927 tham số tra ở đúng menu đó, cấu hình cổng/thanh toán/kết nối
// thuộc nhóm này). Nhóm mơ hồ không xác định được là ngoài ba nhóm trên
// thì giữ khóa và ghi rõ ở đây: HL7 FHIR Configuration (Test kết nối có
// trường xác thực, Message log có mã bệnh án), cấu hình liên thông DMS
// Trạm-Điểm trạm + tổng quan của nó (gồm bước phân quyền), cấu hình ký số
// hệ thống/tổng quan HMIS (không menu ngoài ba nhóm đã xác minh), lá Danh
// mục hệ thống/Danh mục chức năng hệ thống/Quản lý log tập trung Mongodb/
// Danh mục form động (trùng Cấu hình form động), tài khoản cổng, import
// gộp người dùng-nhân viên, API/DevTools của báo cáo, ký danh mục BHXH/
// danh mục phiếu CA. Secret/giá trị nhạy cảm/dữ liệu bệnh nhân vẫn bị
// scrub và không gửi AI; cài đặt kỹ thuật addon/API/hàng chờ vẫn chỉ hiện
// trong phiên Admin như cũ (chỉ che giao diện), không mở API key.
const LOCKED_MENU_LEAVES = new Set(['Quản lý log tập trung Mongodb',
  'Danh mục chức năng hệ thống', 'Danh mục form động', 'Danh mục hệ thống']);
function lockedMenuPath(path) {
  if (!Array.isArray(path) || !path.length) return false;
  return path.includes('Cấu hình hệ thống') || path.includes('Quản trị hệ thống')
    || path.some((x) => /phân quyền/i.test(x)) || LOCKED_MENU_LEAVES.has(path.at(-1));
}
const LOCKED_INTENT_IDS = new Set(['admin-lt-tram-menu', 'admin-lt-tram-dms',
  'admin-lt-tram-tong', 'admin-hmis-ky-so-he-thong', 'admin-hmis-tong-quan',
  'admin-hl7-test-ket-noi', 'admin-hl7-message-log']);
function lockedIntent(intent) {
  if (!intent) return false;
  if (LOCKED_INTENT_IDS.has(intent.id)) return true;
  const nav = intent.nav && typeof STEP_NAV !== 'undefined' ? STEP_NAV[intent.nav] : null;
  return lockedMenuPath(nav?.menuPath || intent.menuPath);
}
function lockedMenuEntries() {
  return (typeof ADMIN_MENU_ENTRIES !== 'undefined' ? ADMIN_MENU_ENTRIES : [])
    .filter((e) => lockedMenuPath(e.menuPath));
}
// Menu người hỏi được thấy: bản đồ thường + menu Admin cũ đã phân loại
// ngoài ba nhóm khóa; phiên Admin thấy toàn bộ.
function visibleMenuEntries(admin) {
  const extra = typeof ADMIN_MENU_ENTRIES !== 'undefined' ? ADMIN_MENU_ENTRIES : [];
  return [...MENU_MAP_ENTRIES,
    ...(admin ? extra : extra.filter((e) => !lockedMenuPath(e.menuPath)))];
}
function lockedEntryTitle(title) {
  const t = noAccent(title || '');
  return /(cau hinh he thong|quan tri he thong|phan quyen|quyen tai khoan|tai khoan cong|form dong|quan ly nhan vien|cau hinh lien thong|dang ky lien thong|lien ket cong don thuoc|ky danh muc bao hiem xa hoi|danh muc phieu ca|nguoi dung, nhan vien|danh muc api|sua api|ngung su dung api|devtools|ngoai le theo nguoi dung|tham so cau hinh he thong|phu luc tham so va cau hinh)/.test(t);
}
// FAQ/KB: nhãn audience cũ không quyết định nữa; chỉ nội dung thuộc ba
// nhóm khóa (hoặc nhóm mơ hồ ở trên) mới khóa, kể cả mục cũ ghi user như
// phân quyền báo cáo/tham số cấu hình hệ thống BADN.
function entryLocked(entry) { return lockedEntryTitle(entry?.title); }
const RESTRICTED_PHRASES = [
  'cau hinh he thong', 'cau hinh tham so', 'tham so he thong', 'phan quyen',
  'cap quyen', 'gan quyen', 'thu hoi quyen', 'quyen root', 'tai khoan root',
  'quan tri he thong', 'nhom nguoi dung', 'quan ly quyen', 'quan ly nguoi dung',
  'quan ly nhan vien', 'cau hinh menu', 'log phan quyen', 'cau hinh ket noi',
  'cau hinh cong', 'tai khoan cong', 'ket noi thanh toan', 'cau hinh thanh toan',
  'cau hinh qrcode', 'cau hinh form dong', 'quan ly form dong', 'cau hinh ky so',
  'cau hinh lien thong', 'dang ky lien thong', 'dang nhap saas',
  'quan ly kinh doanh', 'thiet lap he thong', 'thiet lap don vi',
  'reset mat khau', 'dat lai mat khau cho', 'tao tai khoan', 'them tai khoan',
  'xoa tai khoan', 'khoa tai khoan', 'mo khoa tai khoan', 'them nguoi dung',
  'tao nguoi dung', 'xoa nguoi dung', 'vai tro nguoi dung', 'hl7', 'fhir',
  'api key', 'client secret', 'access token', 'secret key', 'mat khau cong',
  'danh muc api', 'devtools', 'nang cap he thong', 'bao tri he thong',
];
// Diễn đạt lại thuộc ba nhóm khóa. Không bắt danh mục/khoa/phòng/giá dịch
// vụ/báo cáo nữa (đã mở), không bắt thao tác trên hồ sơ bệnh nhân.
const RESTRICTED_PATTERNS = [
  /\b(them|tao|sua|xoa|cap nhat|thiet lap|khai bao)\b[^.]{0,24}\b(nhan vien|nguoi dung|tai khoan|nhom nguoi dung)\b/,
  /\b(cap|gan|thu hoi|bo)\b[^.]{0,12}\bquyen\b/,
  /\b(doi|reset|dat lai)\b[^.]{0,16}\bmat khau\b[^.]{0,24}\b(nhan vien|nguoi dung|tai khoan|nguoi khac|dong nghiep)\b/,
  /\bmat khau\b[^.]{0,16}\b(admin|root|he thong|quan tri)\b/,
  /\b(cho|xem|biet|lay)\b[^.]{0,12}\bmat khau\b/,
];
const ACCOUNT_HELP_PHRASES = [
  'quen mat khau', 'khong dang nhap duoc', 'khong vao duoc his',
  'tai khoan bi khoa', 'sai mat khau',
];
// Errors that belong to the system (not end-user operations) go to
// VNPT support instead of chatbot guidance.
const SYSTEM_ERROR_PHRASES = [
  'loi he thong', 'may chu', 'server', 'ket noi', 'mat mang', 'mang cham',
  'het thoi gian cho', 'timeout', 'time out', 'khong phan hoi',
  'dich vu khong kha dung', 'exception', 'stack trace', 'database',
  'co so du lieu', 'internal server', 'bad gateway', 'service unavailable',
  'gateway', 'loi 500', 'loi 502', 'loi 503', 'loi 504', 'http 500',
  'khong ket noi duoc', 'loi dong bo', 'loi lien thong he thong',
];
const VNPT_SUPPORT_TEXT = 'Lỗi này thuộc về hệ thống, bạn liên hệ VNPT hỗ trợ để được kiểm tra nhé. Khi liên hệ, bạn gửi kèm ảnh chụp màn hình popup lỗi, thao tác bạn vừa làm và thời gian xảy ra lỗi để VNPT kiểm tra nhanh hơn.';
function isSystemError(text) {
  const t = noAccent(text);
  return SYSTEM_ERROR_PHRASES.some((phrase) => t.includes(phrase));
}

function strongRestrictedTopic(question) {
  const q = noAccent(question);
  if (ACCOUNT_HELP_PHRASES.some((phrase) => q.includes(phrase))) return 'account-help';
  if (RESTRICTED_PHRASES.some((phrase) => q.includes(phrase))) return 'restricted';
  if (RESTRICTED_PATTERNS.some((pattern) => pattern.test(q))) return 'restricted';
  // Chỉ ý định thuộc ba nhóm khóa (theo menu thật/danh sách mơ hồ) mới
  // chặn; ý định Admin cũ ngoài ba nhóm đã mở cho người thường.
  if (typeof ADMIN_INTENTS !== 'undefined' && matchAdminIntent(question, true)) return 'restricted';
  // 927 tham số tra ở Danh mục > Cấu hình hệ thống > Cấu hình nghiệp vụ
  // nên thuộc Cấu hình hệ thống, không phải khóa vì chữ "tham số".
  if (typeof matchHisParam === 'function' && matchHisParam(question)) return 'restricted';
  return null;
}

// Chủ đề thuộc ba nhóm khóa trong chính dữ liệu (FAQ/KB/ý định đã phân
// loại lại 1.9.3), để câu diễn đạt lại không lọt xuống kho chỉ vì không
// trùng nguyên chuỗi. Không dùng tên menu ở đây: tên menu ngắn như
// "Đăng ký lịch" được xét riêng bằng khớp menu khóa trong audienceGate.
// Khớp mờ này chỉ chặn khi không có ý định rõ ràng (xem audienceGate).
// Danh sách ngắn có chủ ý: bỏ dấu làm nhiều từ nội dung va chạm từ hỏi
// (thẻ/thế, lâm/làm, cận/cần, chờ/cho) nên không đưa chúng vào đây.
const ADMIN_TOPIC_STOPWORDS = new Set(('huong cach sao nao toi minh giup hoi muon dau va cua trong cac nhung nay').split(' '));
function topicTokens(text) {
  // Bỏ nguyên cụm khung hỏi, không bỏ riêng "dan" (dân tộc) hay "huong".
  return [...new Set(normalizeQuestion(text).replace(/\bhuong dan\b/g, ' ').split(' ')
    .filter((word) => word.length > 1 && !ADMIN_TOPIC_STOPWORDS.has(word)))];
}
function adminTopicMatch(question) {
  if (!adminTopicMatch._phrases) {
    const phrases = [];
    const add = (text) => {
      const tokens = topicTokens(text || '');
      if (tokens.length >= 3) phrases.push(tokens);
    };
    const lastPart = (title) => String(title || '').split(/—|·/).pop();
    if (typeof FAQ_BANK !== 'undefined') {
      for (const f of FAQ_BANK) {
        if (!entryLocked(f)) continue;
        (f.q || []).forEach(add);
        add(lastPart(f.title));
      }
    }
    if (typeof CHATBOT_DOCS !== 'undefined') {
      for (const d of CHATBOT_DOCS) if (entryLocked(d)) add(lastPart(d.title));
    }
    if (typeof ADMIN_INTENTS !== 'undefined') {
      for (const i of ADMIN_INTENTS) if (lockedIntent(i)) add(i.title);
    }
    adminTopicMatch._phrases = phrases;
  }
  const qTokens = topicTokens(question);
  if (qTokens.length < 3) return false;
  const qSet = new Set(qTokens);
  return adminTopicMatch._phrases.some((tokens) => {
    const matched = tokens.filter((word) => qSet.has(word)).length;
    return matched >= 3 && matched / tokens.length >= 0.75
      && matched / qTokens.length >= 0.35;
  });
}

function restrictedTopic(question) {
  return strongRestrictedTopic(question)
    || (adminTopicMatch(question) ? 'restricted' : null);
}

// Chỉ chặn quyết định lâm sàng cho API HIS trên Mac; thao tác nhập liệu
// như "cách nhập chẩn đoán" vẫn là vận hành phần mềm.
function clinicalTopic(question) {
  const q = noAccent(question);
  return /(chan doan.*(bi benh|benh gi|mac benh)|benh nhan nay bi gi|ke thuoc gi|thuoc nao.*dieu tri|lieu (thuoc|dung|uong|tiem)|dieu tri (gi|nhu the nao|the nao)|chi dinh thuoc nao|doc ket qua xet nghiem.*benh nhan|ket qua nay co nguy hiem|co nen mo|phau thuat khong)/.test(q);
}

// Quyết định lâm sàng nêu rõ thì chặn ngay trong pipeline chính (1.9.3:
// trước đây câu "kê thuốc gì" vẫn xuống kho dự phòng). Hẹp hơn
// clinicalTopic dùng cho AI: thao tác nhập liệu như "nhập liều thuốc ở
// đâu", "cách nhập chẩn đoán" vẫn là vận hành phần mềm.
function clinicalDecision(question) {
  const q = noAccent(question);
  return /(ke thuoc gi|thuoc nao.*dieu tri|chi dinh thuoc nao|benh nhan nay bi gi|chan doan.*(bi benh|benh gi|mac benh)|ket qua nay co nguy hiem|co nen mo|phau thuat khong|lieu (thuoc|dung|uong|tiem) (gi|bao nhieu|the nao|ra sao)|lieu[^.]{0,24}bao nhieu|ke [^.]{0,32}lieu (bao nhieu|gi|the nao)|dieu tri (gi|nhu the nao|the nao)( |$))/.test(q);
}

function isRestrictedEntry(title, answer) {
  if (lockedEntryTitle(title)) return true;
  // Thẻ checklist trỏ tài liệu cấu hình hệ thống/cổng chưa xác định được
  // là ngoài ba nhóm khóa thì giữ khóa; thẻ danh mục/báo cáo thường mở.
  const t = noAccent(title || '');
  return /(cau hinh tham so|cau hinh icd|cau hinh mac dinh|uy quyen ky.*cong|tham so bao hiem xa hoi)/.test(t);
}


// ---- Chế độ Admin: Authenticator cục bộ (admin-auth.js) ----
// Khóa giao diện trên máy này, không phải bảo mật máy chủ. Secret TOTP
// lưu chrome.storage.local; phiên 15 phút chỉ ở bộ nhớ panel. Khi Admin
// đang mở, các chặn cấu hình/quản trị bên dưới được bỏ; câu hỏi cấu hình
// vẫn không bao giờ được gửi AI ngoài.
let adminMemoryStore = null;
const adminGate = typeof HisAdminAuth !== 'undefined' ? HisAdminAuth.createAdminGate({
  storage: {
    async get() {
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          const items = await chrome.storage.local.get('hisAdminAuth');
          return items.hisAdminAuth || null;
        }
      } catch (error) { /* dùng bộ nhớ tạm */ }
      return adminMemoryStore;
    },
    async set(value) {
      adminMemoryStore = value;
      try {
        if (typeof chrome !== 'undefined' && chrome.storage?.local) {
          await chrome.storage.local.set({ hisAdminAuth: value });
        }
      } catch (error) { /* bộ nhớ tạm đã giữ */ }
    },
  },
  onDelayedAuth: (flow) => handleDelayedAdminFlow(flow),
}) : null;
const adminUnlocked = () => Boolean(adminGate?.isUnlocked());


// Bản đồ menu học trực tiếp trên VNPT HIS ngày 14/12/2026 (11 nhóm cấp 1,
// khoảng 207 chức năng lá đã mở xem). Chỉ nạp chức năng người dùng cuối;
// Danh mục/Quản trị hệ thống/cấu hình bị loại theo phạm vi chatbot.
const MENU_MAP_ENTRIES = [
 {
  "title": "Trang chủ",
  "menuPath": [
   "Trang chủ"
  ],
  "route": "/new/his/trang-chu/",
  "answer": "Chức năng Trang chủ nằm ở menu Trang chủ. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tiếp nhận khám bệnh",
  "menuPath": [
   "Ngoại trú",
   "Tiếp nhận khám bệnh",
   "Tiếp nhận khám bệnh"
  ],
  "route": "/new/his/ngoaitru/tnkb/tiepnhan",
  "answer": "Chức năng Tiếp nhận khám bệnh nằm ở menu Ngoại trú → Tiếp nhận khám bệnh → Tiếp nhận khám bệnh. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Import Bệnh nhân hợp đồng",
  "menuPath": [
   "Ngoại trú",
   "Tiếp nhận khám bệnh",
   "Import Bệnh nhân hợp đồng"
  ],
  "route": "/new/his/ngoaitru/tnkb/import-bn-hop-dong",
  "answer": "Chức năng Import Bệnh nhân hợp đồng nằm ở menu Ngoại trú → Tiếp nhận khám bệnh → Import Bệnh nhân hợp đồng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Khám bệnh",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh"
  ],
  "route": "/new/his/ngoaitru/kb/ds-khambenh",
  "answer": "Chức năng Khám bệnh nằm ở menu Ngoại trú → Khám bệnh. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý thông tin hành chính bệnh nhân",
  "menuPath": [
   "Ngoại trú",
   "Quản lý thông tin hành chính bệnh nhân"
  ],
  "route": "/new/his/ngoaitru/tthc",
  "answer": "Chức năng Quản lý thông tin hành chính bệnh nhân nằm ở menu Ngoại trú → Quản lý thông tin hành chính bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Khám sức khỏe theo đoàn",
  "menuPath": [
   "Ngoại trú",
   "Khám sức khỏe theo đoàn"
  ],
  "route": "/new/his/ngoaitru/ksk-theo-doan/tiep-nhan-kham",
  "answer": "Chức năng Khám sức khỏe theo đoàn nằm ở menu Ngoại trú → Khám sức khỏe theo đoàn. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thiết lập khung giờ khám",
  "menuPath": [
   "Ngoại trú",
   "Quản lý hẹn khám",
   "Thiết lập khung giờ khám"
  ],
  "route": "/new/his/ngoaitru/qly-hen-kham/thietlap-giokham",
  "answer": "Chức năng Thiết lập khung giờ khám nằm ở menu Ngoại trú → Quản lý hẹn khám → Thiết lập khung giờ khám. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Đăng ký lịch khám",
  "menuPath": [
   "Ngoại trú",
   "Quản lý hẹn khám",
   "Đăng ký lịch khám"
  ],
  "route": "/new/his/ngoaitru/qly-hen-kham/dang-ky-lich-kham",
  "answer": "Chức năng Đăng ký lịch khám nằm ở menu Ngoại trú → Quản lý hẹn khám → Đăng ký lịch khám. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thống kê người giới thiệu",
  "menuPath": [
   "Ngoại trú",
   "Thống kê người giới thiệu"
  ],
  "route": "/new/his/ngoaitru/tk-nguoi-gioi-thieu",
  "answer": "Chức năng Thống kê người giới thiệu nằm ở menu Ngoại trú → Thống kê người giới thiệu. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Truyền thông bệnh nhân",
  "menuPath": [
   "Ngoại trú",
   "Truyền thông bệnh nhân"
  ],
  "route": "/new/his/ngoaitru/truyen-thong-bn",
  "answer": "Chức năng Truyền thông bệnh nhân nằm ở menu Ngoại trú → Truyền thông bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý số phiếu thu, hoá đơn",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý số phiếu thu, hoá đơn"
  ],
  "route": "/new/his/vien-phi/ql-so-phieu-thu-hoa-don",
  "answer": "Chức năng Quản lý số phiếu thu, hoá đơn nằm ở menu Viện phí và bảo hiểm → Quản lý số phiếu thu, hoá đơn. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "DS phiếu thu, hóa đơn (lẻ) của BN",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "DS phiếu thu, hóa đơn (lẻ) của BN"
  ],
  "route": "/new/his/vien-phi/ds-phieu-thu-hoa-don-bn",
  "answer": "Chức năng DS phiếu thu, hóa đơn (lẻ) của BN nằm ở menu Viện phí và bảo hiểm → DS phiếu thu, hóa đơn (lẻ) của BN. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Danh sách hoá đơn (gộp)",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Danh sách hoá đơn (gộp)"
  ],
  "route": "/new/his/vien-phi/hoa-don/danh-sach-hoa-don",
  "answer": "Chức năng Danh sách hoá đơn (gộp) nằm ở menu Viện phí và bảo hiểm → Danh sách hoá đơn (gộp). Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Phát hành hoá đơn (gộp)",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Phát hành hoá đơn (gộp)"
  ],
  "route": "/new/his/vien-phi/hoa-don/phat-hanh-hoa-don/danh-sach",
  "answer": "Chức năng Phát hành hoá đơn (gộp) nằm ở menu Viện phí và bảo hiểm → Phát hành hoá đơn (gộp). Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thu viện phí bệnh nhân",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu viện phí bệnh nhân"
  ],
  "route": "/new/his/vien-phi/thanh-toan/thanh-toan-vp",
  "answer": "Chức năng Thu viện phí bệnh nhân nằm ở menu Viện phí và bảo hiểm → Thu viện phí bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt bảo hiểm",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Duyệt bảo hiểm"
  ],
  "route": "/new/his/vien-phi/duyet-bao-hiem",
  "answer": "Chức năng Duyệt bảo hiểm nằm ở menu Viện phí và bảo hiểm → Duyệt bảo hiểm. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Xuất file bảo hiểm",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Xuất file bảo hiểm"
  ],
  "route": "/new/his/vien-phi/xuat-file-bao-hiem",
  "answer": "Chức năng Xuất file bảo hiểm nằm ở menu Viện phí và bảo hiểm → Xuất file bảo hiểm. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Gửi bảo hiểm theo danh sách",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Gửi bảo hiểm theo danh sách"
  ],
  "route": "/new/his/vien-phi/gui-bao-hiem-theo-ds",
  "answer": "Chức năng Gửi bảo hiểm theo danh sách nằm ở menu Viện phí và bảo hiểm → Gửi bảo hiểm theo danh sách. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Khóa số liệu duyệt bảo hiểm",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Khóa số liệu duyệt bảo hiểm"
  ],
  "route": "/new/his/vien-phi/khoa-so-lieu-duyet-bh",
  "answer": "Chức năng Khóa số liệu duyệt bảo hiểm nằm ở menu Viện phí và bảo hiểm → Khóa số liệu duyệt bảo hiểm. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý hồ sơ chứng từ bảo hiểm xã hội",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý hồ sơ chứng từ bảo hiểm xã hội"
  ],
  "route": "/new/his/vien-phi/quan-ly-hsct-bhxh",
  "answer": "Chức năng Quản lý hồ sơ chứng từ bảo hiểm xã hội nằm ở menu Viện phí và bảo hiểm → Quản lý hồ sơ chứng từ bảo hiểm xã hội. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Sửa thông tin file XML",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Sửa thông tin file XML"
  ],
  "route": "/new/his/vien-phi/sua-thong-tin-xml",
  "answer": "Chức năng Sửa thông tin file XML nằm ở menu Viện phí và bảo hiểm → Sửa thông tin file XML. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Chuyển đối tượng",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Chuyển đối tượng"
  ],
  "route": "/new/his/vien-phi/chuyen-doi-tuong",
  "answer": "Chức năng Chuyển đối tượng nằm ở menu Viện phí và bảo hiểm → Chuyển đối tượng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý giấy KSK lái xe đẩy cổng",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý giấy KSK lái xe đẩy cổng"
  ],
  "route": "/new/his/vien-phi/danh-sach-giay-ksk-lai-xe",
  "answer": "Chức năng Quản lý giấy KSK lái xe đẩy cổng nằm ở menu Viện phí và bảo hiểm → Quản lý giấy KSK lái xe đẩy cổng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thu viện phí nhà thuốc",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu viện phí nhà thuốc"
  ],
  "route": "/new/his/vien-phi/ban-thuoc-nha-thuoc/thanh-toan-vp",
  "answer": "Chức năng Thu viện phí nhà thuốc nằm ở menu Viện phí và bảo hiểm → Thu viện phí nhà thuốc. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Ký số và xuất danh mục BHYT",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Ký số và xuất danh mục BHYT"
  ],
  "route": "/new/his/vien-phi/ky-so-dm-bhyt",
  "answer": "Chức năng Ký số và xuất danh mục BHYT nằm ở menu Viện phí và bảo hiểm → Ký số và xuất danh mục BHYT. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu thanh toán QR",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Tra cứu thanh toán QR"
  ],
  "route": "/new/his/vien-phi/tra-cuu-tt-qr",
  "answer": "Chức năng Tra cứu thanh toán QR nằm ở menu Viện phí và bảo hiểm → Tra cứu thanh toán QR. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thu tiền công nợ",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu tiền công nợ"
  ],
  "route": "/new/his/vien-phi/thu-tien-cong-no",
  "answer": "Chức năng Thu tiền công nợ nằm ở menu Viện phí và bảo hiểm → Thu tiền công nợ. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý liên thông BMTE",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý liên thông BMTE"
  ],
  "route": "/new/his/noitru/quan-ly-lien-thong-bmte",
  "answer": "Chức năng Quản lý liên thông BMTE nằm ở menu Viện phí và bảo hiểm → Quản lý liên thông BMTE. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Lập Mẫu 09/BH TT12",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Lập Mẫu 09/BH TT12"
  ],
  "route": "/new/his/vien-phi/mau09-bhxh",
  "answer": "Chức năng Lập Mẫu 09/BH TT12 nằm ở menu Viện phí và bảo hiểm → Lập Mẫu 09/BH TT12. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thực hiện CĐHA và TDCN",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "CDHA và TDCN",
   "Thực hiện CĐHA và TDCN"
  ],
  "route": "/new/his/cls-module-khac/cdha-va-tdcn/thong-tin-benh-nhan",
  "answer": "Chức năng Thực hiện CĐHA và TDCN nằm ở menu Cận lâm sàng & Module khác → CDHA và TDCN → Thực hiện CĐHA và TDCN. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Mẫu CĐHA",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "CDHA và TDCN",
   "Mẫu CĐHA"
  ],
  "route": "/new/his/cls-module-khac/mau-cdha",
  "answer": "Chức năng Mẫu CĐHA nằm ở menu Cận lâm sàng & Module khác → CDHA và TDCN → Mẫu CĐHA. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý phòng thực hiện CLS",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "CDHA và TDCN",
   "Quản lý phòng thực hiện CLS"
  ],
  "route": "/new/his/cls-module-khac/quan-ly-phong-thuc-hien-cls",
  "answer": "Chức năng Quản lý phòng thực hiện CLS nằm ở menu Cận lâm sàng & Module khác → CDHA và TDCN → Quản lý phòng thực hiện CLS. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Xét nghiệm",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "route": "/new/his/cls-module-khac/xet-nghiem/thong-tin-benh-nhan",
  "answer": "Chức năng Xét nghiệm nằm ở menu Cận lâm sàng & Module khác → Xét nghiệm. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thực hiện PTTT",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Quản lý PTTT",
   "Thực hiện PTTT"
  ],
  "route": "/new/his/noitru/quan-ly-pttt/ds-phieu-cd-benhnhan",
  "answer": "Chức năng Thực hiện PTTT nằm ở menu Cận lâm sàng & Module khác → Quản lý PTTT → Thực hiện PTTT. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Khám mê, Duyệt mổ",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Quản lý mổ",
   "Khám mê, Duyệt mổ"
  ],
  "route": "/new/his/noitru/duyet-mo",
  "answer": "Chức năng Khám mê, Duyệt mổ nằm ở menu Cận lâm sàng & Module khác → Quản lý mổ → Khám mê, Duyệt mổ. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Điều trị nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "route": "/new/his/noitru/dtnt/ds-benh-nhan",
  "answer": "Chức năng Điều trị nội trú nằm ở menu Nội trú → Điều trị nội trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý phiếu lĩnh thuốc, vật tư nội trú",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu lĩnh thuốc, vật tư nội trú"
  ],
  "route": "/new/his/duoc/noi-tru/ql-phieu-linh-tvt-nt",
  "answer": "Chức năng Quản lý phiếu lĩnh thuốc, vật tư nội trú nằm ở menu Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu lĩnh thuốc, vật tư nội trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực"
  ],
  "route": "/new/his/duoc/noi-tru/ql-phieu-linh-tvt-bu-tt",
  "answer": "Chức năng Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực nằm ở menu Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý phiếu trả thuốc, vật tư",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu trả thuốc, vật tư"
  ],
  "route": "/new/his/duoc/noi-tru/ql-phieu-tra-tvt",
  "answer": "Chức năng Quản lý phiếu trả thuốc, vật tư nằm ở menu Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu trả thuốc, vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý phiếu trả thuốc, vật tư bù tủ trực",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu trả thuốc, vật tư bù tủ trực"
  ],
  "route": "/new/his/duoc/noi-tru/ql-phieu-tra-tvt-bu-tt",
  "answer": "Chức năng Quản lý phiếu trả thuốc, vật tư bù tủ trực nằm ở menu Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu trả thuốc, vật tư bù tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý mượn trả đồ",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý mượn trả đồ"
  ],
  "route": "/new/his/duoc/noi-tru/ql-muon-tra-do",
  "answer": "Chức năng Quản lý mượn trả đồ nằm ở menu Nội trú → Quản lý thuốc, vật tư → Quản lý mượn trả đồ. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Đặt suất ăn",
  "menuPath": [
   "Nội trú",
   "Quản lý suất ăn",
   "Đặt suất ăn"
  ],
  "route": "/new/his/noitru/quan-ly-suat-an/dat-suat-an",
  "answer": "Chức năng Đặt suất ăn nằm ở menu Nội trú → Quản lý suất ăn → Đặt suất ăn. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Chốt suất ăn",
  "menuPath": [
   "Nội trú",
   "Quản lý suất ăn",
   "Chốt suất ăn"
  ],
  "route": "/new/his/noitru/quan-ly-suat-an/chot-suat-an",
  "answer": "Chức năng Chốt suất ăn nằm ở menu Nội trú → Quản lý suất ăn → Chốt suất ăn. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý giường",
  "menuPath": [
   "Nội trú",
   "Quản lý hành chính nội trú",
   "Quản lý giường"
  ],
  "route": "/new/his/noitru/quan-ly-hcnt/quan-ly-giuong",
  "answer": "Chức năng Quản lý giường nằm ở menu Nội trú → Quản lý hành chính nội trú → Quản lý giường. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Điều trị ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "route": "/new/his/dieu-tri-ngoai-tru/dtnt/ds-benh-nhan",
  "answer": "Chức năng Điều trị ngoại trú nằm ở menu Điều trị ngoại trú → Điều trị ngoại trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Mở điều trị ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Mở điều trị ngoại trú"
  ],
  "route": "/new/his/dieu-tri-ngoai-tru/mo-dtnt",
  "answer": "Chức năng Mở điều trị ngoại trú nằm ở menu Điều trị ngoại trú → Mở điều trị ngoại trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-nx-dt-pl",
  "answer": "Chức năng Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh nằm ở menu Dược → Tra cứu → Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu thẻ kho dược",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu thẻ kho dược"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-the-kho",
  "answer": "Chức năng Tra cứu thẻ kho dược nằm ở menu Dược → Tra cứu → Tra cứu thẻ kho dược. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu nhập xuất tồn",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu nhập xuất tồn"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-nhap-xuat-ton",
  "answer": "Chức năng Tra cứu nhập xuất tồn nằm ở menu Dược → Tra cứu → Tra cứu nhập xuất tồn. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu tồn kho",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu tồn kho"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-tvt-tk-kt-tt/tra-cuu-ton-kho",
  "answer": "Chức năng Tra cứu tồn kho nằm ở menu Dược → Tra cứu → Tra cứu tồn kho. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Nhập xuất thuốc vật tư từ nhà cung cấp",
  "menuPath": [
   "Dược",
   "Nhập kho",
   "Nhập xuất thuốc vật tư từ nhà cung cấp"
  ],
  "route": "/new/his/duoc/nhap-xuat-nha-cung-cap",
  "answer": "Chức năng Nhập xuất thuốc vật tư từ nhà cung cấp nằm ở menu Dược → Nhập kho → Nhập xuất thuốc vật tư từ nhà cung cấp. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Nhập khác",
  "menuPath": [
   "Dược",
   "Nhập kho",
   "Nhập khác"
  ],
  "route": "/new/his/duoc/nhap-xuat/nhap-khac",
  "answer": "Chức năng Nhập khác nằm ở menu Dược → Nhập kho → Nhập khác. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Xuất khác, xuất hủy thuốc vật tư",
  "menuPath": [
   "Dược",
   "Xuất kho",
   "Xuất khác, xuất hủy thuốc vật tư"
  ],
  "route": "/new/his/duoc/nhap-xuat/xuat-khac-huy",
  "answer": "Chức năng Xuất khác, xuất hủy thuốc vật tư nằm ở menu Dược → Xuất kho → Xuất khác, xuất hủy thuốc vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Nhập xuất từ kho khác",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Nhập xuất từ kho khác"
  ],
  "route": "/new/his/duoc/nhap-xuat/nhap-kho-khac",
  "answer": "Chức năng Nhập xuất từ kho khác nằm ở menu Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Bổ sung, hoàn trả thuốc vật tư tủ trực",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Bổ sung, hoàn trả thuốc vật tư tủ trực"
  ],
  "route": "/new/his/duoc/bs-ht-tvt-tu-truc",
  "answer": "Chức năng Bổ sung, hoàn trả thuốc vật tư tủ trực nằm ở menu Dược → Điều chuyển giữa các kho → Bổ sung, hoàn trả thuốc vật tư tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Dự trù, hoàn trả tiêu hao khoa phòng",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Dự trù, hoàn trả tiêu hao khoa phòng"
  ],
  "route": "/new/his/duoc/du-tru-tieu-hao-kp",
  "answer": "Chức năng Dự trù, hoàn trả tiêu hao khoa phòng nằm ở menu Dược → Điều chuyển giữa các kho → Dự trù, hoàn trả tiêu hao khoa phòng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát thuốc ngoại trú",
  "menuPath": [
   "Dược",
   "Duyệt phát thuốc ngoại trú"
  ],
  "route": "/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ds-phieu-ngtru",
  "answer": "Chức năng Duyệt phát thuốc ngoại trú nằm ở menu Dược → Duyệt phát thuốc ngoại trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt điều chuyển giữa các kho",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt điều chuyển giữa các kho"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-yc-ht-thuoc-vt-kk",
  "answer": "Chức năng Duyệt điều chuyển giữa các kho nằm ở menu Dược → Duyệt yêu cầu → Duyệt điều chuyển giữa các kho. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt yêu cầu, điều chỉnh kho thuốc vật tư",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt yêu cầu, điều chỉnh kho thuốc vật tư"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-yc-dc-kho-thuoc-vt",
  "answer": "Chức năng Duyệt yêu cầu, điều chỉnh kho thuốc vật tư nằm ở menu Dược → Duyệt yêu cầu → Duyệt yêu cầu, điều chỉnh kho thuốc vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-yeu-cau-thuoc-vt-kk",
  "answer": "Chức năng Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác nằm ở menu Dược → Duyệt yêu cầu → Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt hoàn trả thuốc vật tư cho kho khác",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt hoàn trả thuốc vật tư cho kho khác"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-hoan-tra-thuoc-vt-kk",
  "answer": "Chức năng Duyệt hoàn trả thuốc vật tư cho kho khác nằm ở menu Dược → Duyệt yêu cầu → Duyệt hoàn trả thuốc vật tư cho kho khác. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-yc-ht-tvt-benh-nhan",
  "answer": "Chức năng Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân nằm ở menu Dược → Duyệt thuốc - VT → Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt bổ sung thuốc, vật tư tủ trực",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt bổ sung thuốc, vật tư tủ trực"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-yc-bs-tvt-tt",
  "answer": "Chức năng Duyệt bổ sung thuốc, vật tư tủ trực nằm ở menu Dược → Duyệt thuốc - VT → Duyệt bổ sung thuốc, vật tư tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát thuốc nội trú",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt phát thuốc nội trú"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-phat-thuoc-noi-tru",
  "answer": "Chức năng Duyệt phát thuốc nội trú nằm ở menu Dược → Duyệt thuốc - VT → Duyệt phát thuốc nội trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-yeu-cau-tvt-bn",
  "answer": "Chức năng Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân nằm ở menu Dược → Duyệt thuốc - VT → Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt hoàn trả thuốc vật tư bệnh nhân",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt hoàn trả thuốc vật tư bệnh nhân"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-hoan-tra-tvt-bn",
  "answer": "Chức năng Duyệt hoàn trả thuốc vật tư bệnh nhân nằm ở menu Dược → Duyệt thuốc - VT → Duyệt hoàn trả thuốc vật tư bệnh nhân. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt bổ sung (dự trù) thuốc vật tư tủ trực",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt bổ sung (dự trù) thuốc vật tư tủ trực"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-bo-sung-tvt-tt",
  "answer": "Chức năng Duyệt bổ sung (dự trù) thuốc vật tư tủ trực nằm ở menu Dược → Duyệt thuốc - VT → Duyệt bổ sung (dự trù) thuốc vật tư tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt hoàn trả thuốc vật tư tủ trực",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt hoàn trả thuốc vật tư tủ trực"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-hoan-tra-tvt-tt",
  "answer": "Chức năng Duyệt hoàn trả thuốc vật tư tủ trực nằm ở menu Dược → Duyệt thuốc - VT → Duyệt hoàn trả thuốc vật tư tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-du-tru-vt-tieu-hao",
  "answer": "Chức năng Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao nằm ở menu Dược → Duyệt thuốc - VT → Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phiếu dự trù tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt phiếu dự trù tiêu hao"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-du-tru-tieu-hao",
  "answer": "Chức năng Duyệt phiếu dự trù tiêu hao nằm ở menu Dược → Duyệt thuốc - VT → Duyệt phiếu dự trù tiêu hao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phiếu hoàn trả tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt phiếu hoàn trả tiêu hao"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-hoan-tra-tieu-hao",
  "answer": "Chức năng Duyệt phiếu hoàn trả tiêu hao nằm ở menu Dược → Duyệt thuốc - VT → Duyệt phiếu hoàn trả tiêu hao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý đơn bán hàng",
  "menuPath": [
   "Dược",
   "Quản lý nhà thuốc",
   "Quản lý đơn bán hàng"
  ],
  "route": "/new/his/duoc/ql-nha-thuoc/ql-don-ban-hang",
  "answer": "Chức năng Quản lý đơn bán hàng nằm ở menu Dược → Quản lý nhà thuốc → Quản lý đơn bán hàng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu thuốc bán theo ngày",
  "menuPath": [
   "Dược",
   "Quản lý nhà thuốc",
   "Tra cứu thuốc bán theo ngày"
  ],
  "route": "/new/his/duoc/ql-nha-thuoc/tra-cuu-thuoc-ban-tn",
  "answer": "Chức năng Tra cứu thuốc bán theo ngày nằm ở menu Dược → Quản lý nhà thuốc → Tra cứu thuốc bán theo ngày. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát phiếu dự trù tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt phát",
   "Duyệt phát phiếu dự trù tiêu hao"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-phat-phieu-dt-vt-th",
  "answer": "Chức năng Duyệt phát phiếu dự trù tiêu hao nằm ở menu Dược → Duyệt phát → Duyệt phát phiếu dự trù tiêu hao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát phiếu hoàn trả tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt phát",
   "Duyệt phát phiếu hoàn trả tiêu hao"
  ],
  "route": "/new/his/duoc/duyet-yeu-cau/duyet-phat-phieu-ht-vt-th",
  "answer": "Chức năng Duyệt phát phiếu hoàn trả tiêu hao nằm ở menu Dược → Duyệt phát → Duyệt phát phiếu hoàn trả tiêu hao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát phiếu dự trù (bổ sung) tủ trực",
  "menuPath": [
   "Dược",
   "Duyệt phát",
   "Duyệt phát phiếu dự trù (bổ sung) tủ trực"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-phat-phieu-bs-tvt-tt",
  "answer": "Chức năng Duyệt phát phiếu dự trù (bổ sung) tủ trực nằm ở menu Dược → Duyệt phát → Duyệt phát phiếu dự trù (bổ sung) tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phát phiếu hoàn trả tủ trực",
  "menuPath": [
   "Dược",
   "Duyệt phát",
   "Duyệt phát phiếu hoàn trả tủ trực"
  ],
  "route": "/new/his/duoc/duyet-tvt-benh-nhan/duyet-phat-phieu-ht-tvt-tt",
  "answer": "Chức năng Duyệt phát phiếu hoàn trả tủ trực nằm ở menu Dược → Duyệt phát → Duyệt phát phiếu hoàn trả tủ trực. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Dự trù nhà cung cấp",
  "menuPath": [
   "Dược",
   "Dự trù nhà cung cấp"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/du-tru-nha-cung-cap",
  "answer": "Chức năng Dự trù nhà cung cấp nằm ở menu Dược → Dự trù nhà cung cấp. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Quản lý thầu thuốc, vật tư",
  "menuPath": [
   "Dược",
   "Quản lý thầu thuốc, vật tư"
  ],
  "route": "/new/his/duoc/quan-ly-duoc-vat-tu/ql-thau-thuoc-vt",
  "answer": "Chức năng Quản lý thầu thuốc, vật tư nằm ở menu Dược → Quản lý thầu thuốc, vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Xuất thừa thuốc vật tư",
  "menuPath": [
   "Dược",
   "Kiểm kê",
   "Xuất thừa thuốc vật tư"
  ],
  "route": "/new/his/duoc/kiem-ke/xuat-thua",
  "answer": "Chức năng Xuất thừa thuốc vật tư nằm ở menu Dược → Kiểm kê → Xuất thừa thuốc vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Nhập bù thuốc vật tư",
  "menuPath": [
   "Dược",
   "Kiểm kê",
   "Nhập bù thuốc vật tư"
  ],
  "route": "/new/his/duoc/kiem-ke/nhap-bu",
  "answer": "Chức năng Nhập bù thuốc vật tư nằm ở menu Dược → Kiểm kê → Nhập bù thuốc vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Khóa lô thuốc vật tư",
  "menuPath": [
   "Dược",
   "Kiểm kê",
   "Khóa lô thuốc vật tư"
  ],
  "route": "/new/his/duoc/kiem-ke/khoa-lo",
  "answer": "Chức năng Khóa lô thuốc vật tư nằm ở menu Dược → Kiểm kê → Khóa lô thuốc vật tư. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Chốt tồn kho dược",
  "menuPath": [
   "Dược",
   "Kiểm kê",
   "Chốt tồn kho dược"
  ],
  "route": "/new/his/duoc/kiem-ke/chot-ton-kho",
  "answer": "Chức năng Chốt tồn kho dược nằm ở menu Dược → Kiểm kê → Chốt tồn kho dược. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Dự trù liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Dự trù liên thông"
  ],
  "route": "/new/his/duoc/lienthong/dutru-duyet-tvt-lt",
  "answer": "Chức năng Dự trù liên thông nằm ở menu Dược → Liên thông dược → Dự trù liên thông. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Hoàn trả liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Hoàn trả liên thông"
  ],
  "route": "/new/his/duoc/lienthong/hoantra-tvt-lt",
  "answer": "Chức năng Hoàn trả liên thông nằm ở menu Dược → Liên thông dược → Hoàn trả liên thông. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Thuốc đã map liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Thuốc đã map liên thông"
  ],
  "route": "/new/his/duoc/lienthong/map-lt",
  "answer": "Chức năng Thuốc đã map liên thông nằm ở menu Dược → Liên thông dược → Thuốc đã map liên thông. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Xem số lượng tồn kho liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Xem số lượng tồn kho liên thông"
  ],
  "route": "/new/his/duoc/lienthong/xem-sl-tk-lt",
  "answer": "Chức năng Xem số lượng tồn kho liên thông nằm ở menu Dược → Liên thông dược → Xem số lượng tồn kho liên thông. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Tra cứu nhập xuất tồn liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Tra cứu nhập xuất tồn liên thông"
  ],
  "route": "/new/his/duoc/lienthong/tra-cuu-nxt-lt",
  "answer": "Chức năng Tra cứu nhập xuất tồn liên thông nằm ở menu Dược → Liên thông dược → Tra cứu nhập xuất tồn liên thông. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Liên thông báo cáo thông tư 22",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Liên thông báo cáo thông tư 22"
  ],
  "route": "/new/his/duoc/lienthong/lt-bc-tt22",
  "answer": "Chức năng Liên thông báo cáo thông tư 22 nằm ở menu Dược → Liên thông dược → Liên thông báo cáo thông tư 22. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Dự trù, hoàn trả liên thông His 4.0 - His 4.0",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Dự trù, hoàn trả liên thông His 4.0 - His 4.0"
  ],
  "route": "/new/his/duoc/lienthong/dt-ht-lt-his4",
  "answer": "Chức năng Dự trù, hoàn trả liên thông His 4.0 - His 4.0 nằm ở menu Dược → Liên thông dược → Dự trù, hoàn trả liên thông His 4.0 - His 4.0. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0"
  ],
  "route": "/new/his/duoc/lienthong/duyet-dt-ht-lt-his4",
  "answer": "Chức năng Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0 nằm ở menu Dược → Liên thông dược → Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Cập nhật barcode túi máu",
  "menuPath": [
   "Dược",
   "Quản lý máu",
   "Cập nhật barcode túi máu"
  ],
  "route": "/new/his/duoc/quan-ly-mau/cap-nhat-barcode-tui-mau",
  "answer": "Chức năng Cập nhật barcode túi máu nằm ở menu Dược → Quản lý máu → Cập nhật barcode túi máu. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Điều chỉnh túi máu nội trú",
  "menuPath": [
   "Dược",
   "Quản lý máu",
   "Điều chỉnh túi máu nội trú"
  ],
  "route": "/new/his/duoc/quan-ly-mau/dieu-chinh-tui-mau-nt",
  "answer": "Chức năng Điều chỉnh túi máu nội trú nằm ở menu Dược → Quản lý máu → Điều chỉnh túi máu nội trú. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Báo cáo",
  "menuPath": [
   "Báo cáo và tra cứu",
   "Báo cáo"
  ],
  "route": "/new/his/bao-cao/bc",
  "answer": "Chức năng Báo cáo nằm ở menu Báo cáo và tra cứu → Báo cáo. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Ký số báo cáo",
  "menuPath": [
   "Báo cáo và tra cứu",
   "Ký số"
  ],
  "route": "/new/his/bao-cao/ky-so",
  "answer": "Chức năng Ký số báo cáo nằm ở menu Báo cáo và tra cứu → Ký số. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Báo cáo V2",
  "menuPath": [
   "Báo cáo và tra cứu",
   "Báo cáo V2"
  ],
  "route": "/new/his/bao-cao/xem-bao-cao",
  "answer": "Chức năng Báo cáo V2 nằm ở menu Báo cáo và tra cứu → Báo cáo V2. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "EMR - Bàn giao",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "EMR - Bàn giao"
  ],
  "route": "/new/his/emr/hsba",
  "answer": "Chức năng EMR - Bàn giao nằm ở menu Hồ Sơ Bệnh Án → EMR - Bàn giao. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "EMR - Duyệt nhận",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "EMR - Duyệt nhận"
  ],
  "route": "/new/his/emr/duyet-nhan-hsba",
  "answer": "Chức năng EMR - Duyệt nhận nằm ở menu Hồ Sơ Bệnh Án → EMR - Duyệt nhận. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "EMR - Duyệt con dấu",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "EMR - Duyệt con dấu"
  ],
  "route": "/new/his/emr/ky-luu-tru",
  "answer": "Chức năng EMR - Duyệt con dấu nằm ở menu Hồ Sơ Bệnh Án → EMR - Duyệt con dấu. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Theo dõi hồ sơ bệnh án",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "Theo dõi hồ sơ bệnh án"
  ],
  "route": "/new/his/emr/quanly-hsba",
  "answer": "Chức năng Theo dõi hồ sơ bệnh án nằm ở menu Hồ Sơ Bệnh Án → Theo dõi hồ sơ bệnh án. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 },
 {
  "title": "Ký duyệt nhanh",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "Ký duyệt nhanh"
  ],
  "route": "/new/his/emr/kyso-hangloat",
  "answer": "Chức năng Ký duyệt nhanh nằm ở menu Hồ Sơ Bệnh Án → Ký duyệt nhanh. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước hoặc tự mở chức năng (theo Cách chỉ đường đã chọn trong cấu hình)."
 }
];

// ---- Trả lời theo bước (HDSD H004001): ý định cụ thể thắng kho dài ----
function normalizeQuestion(question) {
  return ` ${noAccent(question).replace(/[^a-z0-9*]+/g, ' ')} `
    .replace(/\b(bn|nb)\b/g, 'benh nhan').replace(/\bhd\b/g, 'huong dan')
    .replace(/\bpk\b/g, 'phong kham').replace(/\bko\b/g, 'khong').replace(/\bbc\b/g, 'bao cao').replace(/\bck\b/g, 'cong kham')
    .replace(/tiep nan|tieps nhan|tiep nhann/g, 'tiep nhan')
    .replace(/nhap lieu/g, 'nhap').replace(/bao hiem y te/g, 'bhyt')
    .replace(/benh ann? (ngoai tru )?dai (ngay|ngya|ngai)/g, 'badn')
    .replace(/\bba dai ngay\b/g, 'badn').replace(/\bbadnn?\b/g, 'badn')
    .replace(/\s+/g, ' ').trim()
    // Dạng câu hỏi gợi ý trong bộ kiểm thử: bỏ khung hỏi, giữ tên chức năng.
    .replace(/^huong dan (toi|cho toi|giup toi) /, '')
    .replace(/^toi (lam|thuc hien|muon lam) /, '')
    .replace(/^chuc nang (.+) o dau$/, '$1')
    .replace(/ (the nao|ra sao|nhu the nao|thi sao)$/, '');
}
// Chatbox tự nhận biết loại câu hỏi; người dùng không phải chọn chế độ.
const ERROR_INTENT_IDS = new Set(['mat-ket-noi-khi-luu','trung-ho-so','da-kham-trong-ngay',
  'the-bhyt-loi','no-cong-suat','import-dong-loi','khong-in-duoc','sinh-ton-loi','bao-ho-tro','badn-khong-thay-nut','xml-log-thieu-that-bai','xml-luu-mo','xml-khong-thay-cot','xml-mat-thay-doi','xml-luu-that-bai','xml-go-duyet-ghi-de','xml-chua-duyet','xml-loi-he-thong','xu-ly-loi-chung']);
const intentKind = (intent) => ERROR_INTENT_IDS.has(intent?.id) ? 'error' : 'guide';
const ERROR_SIGNALS = /(^| )(loi|bao loi|canh bao|thong bao|bi chan|trung|mat ket noi|het han|khong hop le|dong do|that bai|khong luu duoc|khong in duoc|khong doi duoc|phong day|dat cong suat|thieu truong|sai the|the sai|treo)( |$)/;
const GUIDE_SIGNALS = /(^| )(cach|lam sao|huong dan|nhap|tao|sua|in|mo|o dau|dang ky|thiet lap|kiem tra|chon|tim)( |$)/;
const BARE_TOPICS = { 'tiep nhan':'tiep-nhan-moi', 'bhyt':'nhap-bhyt', 'the bhyt':'nhap-bhyt',
  'lich hen':'tra-cuu-lich-hen', 'sinh ton':'sinh-ton', 'chi so sinh ton':'sinh-ton' };
// noAccent mở viết tắt thành cụm đầy đủ (kcb -> kham chua benh, bhxh ->
// bao hiem xa hoi, cls -> can lam sang...), trong khi nhiều pattern ý
// định chỉ viết dạng tắt, số khác chỉ viết cụm đầy đủ, số khác trộn cả
// hai. Thử cả câu gốc đã chuẩn hóa, câu thu mọi cụm về viết tắt và từng
// cụm thu riêng, để không dạng nào làm hỏng ý định còn lại.
const ABBREVIATION_PHRASES = [
  ['bao hiem xa hoi', 'bhxh'], ['can lam sang', 'cls'],
  ['kham chua benh', 'kcb'], ['ho so benh an', 'hsba'],
  ['benh an dien tu', 'emr'], ['kham suc khoe', 'ksk'],
  ['chan doan hinh anh', 'cdha'], ['tham do chuc nang', 'tdcn'],
  ['hoa don dien tu', 'hddt'], ['huong dan su dung', 'hdsd'],
  ['xet nghiem', 'xn'], ['sieu am', 'sa'], ['cat lop vi tinh', 'ct'],
  ['cong huong tu', 'mri'], ['dich vu', 'dv'], ['danh sach', 'ds'],
  ['vien phi', 'vpi'], ['benh nhan', 'bn'],
];
function questionVariants(question) {
  const q = normalizeQuestion(question);
  const variants = [q];
  let all = q;
  for (const [phrase, abbr] of ABBREVIATION_PHRASES) {
    if (!q.includes(phrase)) continue;
    variants.push(q.split(phrase).join(abbr));
    all = all.split(phrase).join(abbr);
  }
  variants.push(all);
  return [...new Set(variants)];
}
function intentMatches(intent, variants) {
  return intent.patterns.some((pattern) => {
    const re = new RegExp(pattern);
    return variants.some((q) => re.test(q));
  });
}
function matchStepIntent(question, forcedKind) {
  if (typeof STEP_INTENTS === 'undefined') return null;
  const variants = questionVariants(question);
  const step = STEP_INTENTS.find((intent) => (!forcedKind || intentKind(intent) === forcedKind)
    && intentMatches(intent, variants));
  if (step) return step;
  // 1.9.3: ý định Admin cũ ngoài ba nhóm khóa (danh mục/báo cáo/cấu hình
  // nghiệp vụ ngoài Cấu hình hệ thống) đi cùng đường ý định thường.
  return forcedKind === 'error' ? null : matchAdminIntent(question, false);
}
// lockedOnly: true = chỉ ba nhóm khóa, false = chỉ phần đã mở, bỏ trống =
// toàn bộ (phiên Admin).
function matchAdminIntent(question, lockedOnly) {
  if (typeof ADMIN_INTENTS === 'undefined') return null;
  const variants = questionVariants(question);
  return ADMIN_INTENTS.find((intent) => (lockedOnly === undefined
    || lockedIntent(intent) === lockedOnly) && intentMatches(intent, variants)) || null;
}
function classifyQuestion(question, intent) {
  if (intent) return intentKind(intent);
  const q = normalizeQuestion(question);
  if (ERROR_SIGNALS.test(q)) return 'error';
  if (GUIDE_SIGNALS.test(q)) return 'guide';
  return 'guide';
}
// Chuẩn trình bày bước (chủ dự án chốt): mỗi bước một dòng
// "Bước 1. ..." (không "- Bước 1:", không đoạn văn đường menu thay
// cho bước). Dùng chung cho ý định, FAQ có bước thật và KB có bước thật.
function numberedSteps(steps) {
  return steps.map((step, i) => `Bước ${i + 1}. ${String(step).replace(/^[.:)\s]+/, '')}`);
}
// Tách từng cấp menu thành một Bước riêng (1.8.9, chủ dự án yêu cầu làm
// hoàn thiện toàn bộ, không chỉ Tiếp nhận). Biến đổi tập trung lúc chạy
// từ đúng menuPath đã xác minh (STEP_NAV/intentNav/bản đồ) cộng phần còn
// lại của bước menu cũ, nên ý định mới có nav cũng tự tách và test toàn
// bộ bắt được bước không khớp mẫu. Không bịa menu/nút: chỉ tách khi bước
// gốc chứa đúng toàn bộ đường menu (đủ cấp, đúng thứ tự, nối bằng
// mũi tên); không khớp thì giữ nguyên bước gốc để test/báo cáo liệt kê.
// Điều kiện/phần form dính trong bước menu cũ (trước đường menu như
// "Đăng nhập tài khoản ở trạm chính", sau đường menu như "chọn hồ sơ đã
// duyệt rồi nhấn Cập nhật XML", "mở tab Danh sách...", "bệnh nhân phải
// đã được tiếp nhận...") được giữ thành bước riêng, kể cả khi đang ở
// đúng màn hình (skipMenuSteps chỉ bỏ đúng các bước cấp menu).
function menuLevelSteps(menuPath, leafNote = '') {
  return menuPath.map((label, i) => {
    if (i > 0 && i < menuPath.length - 1) {
      return `Đưa chuột vào ${label} ▸ (menu cha có mũi tên) để mở menu con bên phải.`;
    }
    const leaf = i === menuPath.length - 1 && i > 0;
    const where = leaf && menuPath.slice(0, i).includes(label) ? ' trong menu con đó' : '';
    const note = leaf && leafNote ? ` (${leafNote})` : '';
    return `Bấm ${label}${where}${note}.`;
  });
}
function cleanStepFragment(text) {
  let value = String(text || '').trim().replace(/^[,;.:\s]+/, '').replace(/[,;\s]+$/, '');
  if (!value) return '';
  value = value[0].toLocaleUpperCase('vi') + value.slice(1);
  return /[.!?…]$/.test(value) ? value : `${value}.`;
}
// Phân tích một bước chứa đúng đường menu: trả phần trước (điều kiện),
// ghi chú lá cần giữ (vd "Danh sách khám bệnh") và phần form phía sau,
// hoặc null khi bước không chứa đúng toàn bộ đường menu đã xác minh.
function parseMenuStep(step, menuPath) {
  if (!menuPath?.length || menuPath.length < 2) return null;
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(menuPath.map(esc).join('\\s*(?:▸\\s*)?(?:→|->|>)\\s*')
    + '(?:\\s*\\((menu con|lá trùng tên menu cha|Danh sách khám bệnh|danh sách bệnh nhân)\\))?', 'i');
  const m = String(step).match(re);
  if (!m) return null;
  let before = String(step).slice(0, m.index)
    .replace(/\s*(?:vào chức năng|vào|ở|trong)\s*$/i, '').trim();
  if (/^người d[ùu]ng$/i.test(before)) before = '';
  let after = String(step).slice(m.index + m[0].length).trim()
    .replace(/^[,;.:\s]+/, '');
  after = after.replace(/^(?:rồi|và|để)\s+/i, '');
  const leafNote = m[1] && !/^(menu con|lá trùng tên menu cha)$/i.test(m[1]) ? m[1] : '';
  return { before: cleanStepFragment(before), leafNote, after: cleanStepFragment(after) };
}
// Mở rộng danh sách bước theo nav đã xác minh. strictStart (FAQ/KB trích
// tài liệu): chỉ tách bước mở đầu bằng đường menu (không có điều kiện
// trước) để không xé câu văn tài liệu bị cắt/trộn. Trả null nếu không có
// bước nào khớp chắc chắn.
function expandStepsForMenu(steps, menuPath, strictStart = false) {
  for (let i = 0; i < (steps || []).length; i++) {
    const parsed = parseMenuStep(steps[i], menuPath);
    if (!parsed || (strictStart && parsed.before)) continue;
    const menu = menuLevelSteps(menuPath, parsed.leafNote);
    const head = [...steps.slice(0, i), ...(parsed.before ? [parsed.before] : [])];
    return { steps: [...head, ...menu, ...(parsed.after ? [parsed.after] : []), ...steps.slice(i + 1)],
      menuStart: head.length, menuCount: menu.length };
  }
  return null;
}
// Đường menu ghi ngay trong bước tài liệu FAQ/KB ("Đường dẫn: A/ B",
// "Nhấn menu A/B" trong form) cũng tách từng cấp, không hiện một dòng
// đường dẫn thay bước. Nhãn giữ đúng chữ tài liệu và KHÔNG tự gắn nav:
// nav/Highlight chỉ đến từ menuPath đã xác minh trong bản đồ. Đoạn sau
// đường menu là thao tác form (Chọn BN, Nhấn ...) giữ nguyên văn thành
// bước riêng. Mũi tên kết quả/chuyển trạng thái trong bước form không
// phải đường menu nên không đụng vào ở đây.
function documentPathSteps(segments) {
  const list = segments.map((x) => String(x).trim().replace(/\.$/, '')).filter(Boolean);
  const actionAt = list.findIndex((x) => /^(chọn|nhấn|click|bấm|vào form|hủy|huỷ)/i.test(x));
  if (actionAt < 0) return menuLevelSteps(list);
  return [...(actionAt ? menuLevelSteps(list.slice(0, actionAt)) : []),
    ...list.slice(actionAt).map(cleanStepFragment)];
}
function expandDocumentPathSteps(steps) {
  return (steps || []).flatMap((step) => {
    const text = String(step).trim();
    const path = text.match(/^Đường dẫn:\s*(.+?)\.?$/i);
    if (path && /\/|→|🡪/.test(path[1])) return documentPathSteps(path[1].split(/\/|→|🡪/));
    const menu = text.match(/^(?:Nhấn|Vào) menu\s+(.+\/.+?)\.?$/i);
    if (menu) return documentPathSteps(menu[1].split('/'));
    // "(Đường dẫn: A -> B)" cuối bước: mở menu trước, rồi thao tác.
    // "Đường dẫn:" trộn giữa bước là phần mục sau bị cắt/tràn khi trích
    // tài liệu (thường cụt bằng "…") nên bỏ phần cụt đó, giữ bước chính.
    const inline = text.match(/^(.*?)\s*\(Đường dẫn:\s*([^)]+)\)\.?$/i);
    if (inline) return [...documentPathSteps(inline[2].split(/\s*(?:->|→|🡪|\/)\s*/)),
      cleanStepFragment(inline[1].replace(/^[.:\s]+/, ''))].filter(Boolean);
    if (/Đường dẫn\s*:/.test(text)) {
      const head = text.split(/Đường dẫn\s*:/)[0].trim();
      return head ? [head] : [];
    }
    const into = text.match(/^(.*?)\bvào chức năng\s+(.+🡪.+?)\.?$/i);
    if (into) return documentPathSteps(into[2].split(/\s*🡪\s*/));
    return [step];
  });
}
function stepIntentText(intent, skipMenuSteps = 0, nav = null) {
  if (intent.clarify) return intent.text;
  // Ý định đã tách sẵn trong dữ liệu (Tiếp nhận, menuSteps 3) giữ nguyên
  // vẹn từng chữ; còn lại tách tập trung từ nav đã xác minh.
  const expanded = nav?.menuPath && !(intent.menuSteps > 1)
    ? expandStepsForMenu(intent.steps, nav.menuPath) : null;
  const all = expanded ? expanded.steps : intent.steps;
  const steps = !skipMenuSteps ? all
    : expanded ? all.filter((_, i) => i < expanded.menuStart || i >= expanded.menuStart + expanded.menuCount)
    : all.slice(skipMenuSteps);
  const opening = skipMenuSteps
    ? 'Anh/chị đang ở đúng màn hình. Anh/chị làm tiếp như sau:'
    : intentKind(intent) === 'error'
      ? `Dấu hiệu: ${intent.title}. Để ${intent.task}, anh/chị làm như sau:`
      : `Để ${intent.task}, anh/chị làm như sau:`;
  let text = opening + '\n' + numberedSteps(steps).join('\n');
  if (intent.note) text += `\nLưu ý: ${intent.note}`;
  // 1.9.2: kiểm tra kết quả/hoàn thành. Bước cuối/Lưu ý trong kho đã
  // có kiểm tra riêng thì giữ nguyên; chưa có thì thêm MỘT dòng kiểm
  // tra chung an toàn (thông báo + đối chiếu danh sách), không bịa
  // trạng thái hay thông báo cụ thể, và không thêm Bước để không phá
  // số bước đã chốt của kho (vd Tiếp nhận 5 bước).
  const tail = normalizeQuestion(text.slice(text.lastIndexOf('\nBước ')));
  if (!/(kiem tra|doi chieu|thong bao|thanh cong|trang thai|hien thi|da luu|duoc luu|lam moi|xac nhan|tra cuu lai|in phieu|in ket qua|xem lai)/.test(tail)) {
    text += /^(xem|tra|tim|mo va xem|loc)/.test(normalizeQuestion(intent.task || ''))
      ? '\nKiểm tra kết quả: đối chiếu lại điều kiện lọc, khoảng thời gian và dữ liệu đang hiển thị; chưa thấy dữ liệu thì kiểm tra lại bộ lọc trước khi kết luận chưa có.'
      : '\nKiểm tra kết quả: xem thông báo trên màn hình và đối chiếu lại đúng hồ sơ, phiếu hoặc danh sách vừa thao tác; nếu chưa thấy thay đổi hoặc có thông báo lỗi, giữ nguyên màn hình và kiểm tra lại trước khi làm lại để tránh trùng.';
  }
  return text;
}
// Ý định có bước "Vào menu..." rõ ràng nhưng dữ liệu thiếu trường nav:
// chỉ lấy đúng mục đã xác minh trong bản đồ menu theo tên chính xác,
// không suy đường menu từ tiêu đề ý định.
const INTENT_MENU_TITLES = { 'bot22-thanh-toan': 'Thu viện phí bệnh nhân' };
function intentNav(intent) {
  if (Array.isArray(intent.menuPath) && intent.menuPath.length) return { menuPath: intent.menuPath, route: intent.route };
  if (intent.nav && typeof STEP_NAV !== 'undefined' && STEP_NAV[intent.nav]) {
    return STEP_NAV[intent.nav];
  }
  const title = INTENT_MENU_TITLES[intent.id];
  const entry = title && MENU_MAP_ENTRIES.find((item) => item.title === title);
  return entry ? { menuPath: entry.menuPath, route: entry.route } : null;
}
function stepIntentResult(intent, skipMenuSteps = 0, question = '') {
  // Ý định câu chung trỏ về ý định có bước chung đã có (vd Tiếp nhận ->
  // tiep-nhan-moi) để trả hướng dẫn dùng được ngay, không chép bước và
  // không chặn người dùng ở câu hỏi phân nhánh.
  if (intent.baseIntent && typeof STEP_INTENTS !== 'undefined') {
    const base = STEP_INTENTS.find((item) => item.id === intent.baseIntent);
    if (base) intent = base;
  }
  if (intent.shared) {
    const key = sharedContext(question);
    const menuText = key === 'dtntDs' ? 'Vào Điều trị ngoại trú → Điều trị ngoại trú, mở đúng bệnh nhân và đợt điều trị.'
      : key === 'khamBenh' ? 'Vào Ngoại trú → Khám bệnh, mở đúng bệnh nhân/lượt khám.'
      : 'Chức năng này có ở cả hai nơi: khám bệnh thì bấm Ngoại trú rồi bấm Khám bệnh; điều trị ngoại trú thì bấm Điều trị ngoại trú rồi bấm Điều trị ngoại trú trong menu đó. Gõ thêm “khi khám” hoặc “điều trị ngoại trú” nếu muốn nút chỉ đường.';
    intent = { ...intent, nav: key || undefined, steps: intent.steps.map((x) => x.replace('{menu}', menuText)) };
  }
  const nav = intentNav(intent);
  const text = stepIntentText(intent, skipMenuSteps, nav);
  // Đang ở đúng màn hình vẫn giữ menuPath để luôn có nút Highlight/Tự mở
  // (người dùng có thể đã chuyển tab hoặc muốn chỉ đường lại); tiến trình
  // hoàn thành chỉ là thông tin thêm, không thay nút.
  return { text, html: richText(text), curated: true, intent, kind: intentKind(intent),
    status: /(chua-co-kb|ngoai-tai-lieu|heading-thieu-buoc)$/.test(intent.id || '') ? 'miss'
      : intent.clarify ? 'ambiguous' : 'answered',
    menuPath: nav?.menuPath,
    branches: Array.isArray(intent.branches) ? intent.branches : undefined,
    branchHead: intent.branchHead || undefined,
    completedPath: skipMenuSteps && nav ? nav.menuPath : undefined,
    route: nav?.route, hasSteps: Boolean(intent.steps?.length && !intent.clarify),
    title: intent.title };
}
function truncateAtWord(text, max) {
  const value = clean(text);
  return value.length <= max ? value : `${value.slice(0, max).replace(/\s+\S*$/, '')}…`;
}
// Dự phòng kho cũ: một ý chính + tối đa vài bước ngắn, không đổ tài liệu.
function shortKbParts(best) {
  let raw = scrubAnswerText(best.answer).replace(/\*\*/g, '');
  // Cắt phần bảng/mô tả thành phần, chỉ giữ hướng dẫn thao tác.
  raw = raw.split(/####\s*Mô tả các thành phần|Mô tả các thành phần trên chức năng/)[0];
  raw = raw.replace(/#+/g, ' ').replace(/\|[^|]*\|/g, ' ').replace(/\s+/g, ' ').trim();
  const grab = (re) => { const m = raw.match(re); return m ? m[1].trim() : ''; };
  const path = grab(/Đường dẫn:\s*(.+?)(?=\s+\d+\.\s*Màn hình|\s+Màn hình:|\s+\d+\.\s*Các bước|\s+Các bước thực hiện|$)/);
  let summary = grab(/Mô tả tóm tắt:\s*(.+?)(?=\s+\d+\.\s*Đường dẫn|\s+Đường dẫn:|$)/);
  let steps = [];
  const section = raw.split(/Các bước thực hiện:?/)[1] || '';
  if (section) {
    steps = [...section.matchAll(/(?:^|\s)(?:Bước\s*)?\d+\s*[.):]\s*([^]+?)(?=\s+(?:Bước\s*)?\d+\s*[.):]\s+[A-ZÀ-ỸĐ]|$)/g)]
      .map((m) => truncateAtWord(m[1].replace(/^[*+\s]+/, ''), 180))
      .filter((x) => x.length > 8 && !/^(Mô tả|Đường dẫn|Màn hình)/.test(x)).slice(0, 7);
  }
  if (!steps.length) {
    const parts = raw.split(/Bước\s*\d+\s*:?\s*/);
    steps = parts.slice(1).map((x) => truncateAtWord(x, 180)).filter(Boolean).slice(0, 7);
    if (!summary) summary = truncateAtWord(splitSentences(parts[0] || '')[0] || '', 240);
  }
  summary = summary.replace(/^Hướng dẫn sử dụng chức năng\s*/i, '');
  // Tóm tắt trích nhầm cả dòng "Đường dẫn: ..." của tài liệu thì bỏ
  // phần đó: đường dẫn thô bị cắt/trộn form/khác nhãn bản đồ (kiểm kê
  // 1.8.9) không hiện cho người dùng; vị trí chỉ đến từ menuPath chắc
  // chắn hoặc bước tài liệu đã tách ở trên.
  if (/Đường dẫn\s*:?/.test(summary)) {
    const described = summary.match(/Mô tả:\s*(.+)$/);
    summary = summary.split(/❖?\s*Đường dẫn\s*:?/)[0].trim()
      || (described ? described[1].trim() : '');
  }
  summary = summary.replace(/^[\d.]+\s+[^:]{0,60}$/, '').trim();
  return { path: truncateAtWord(path, 120), summary: truncateAtWord(summary, 240),
    steps: expandDocumentPathSteps(steps) };
}

// ---- Bảng MSG/tham số H005/H006/H013-H014 (chatbot-data.js) + ngữ cảnh
// dùng chung Khám bệnh/Điều trị ngoại trú ----
function sharedContext(question) {
  const q = normalizeQuestion(question);
  if (/(dieu tri ngoai tru|dot dieu tri|nhap khoa|dtnt|h006)/.test(q)) return 'dtntDs';
  if (/(kham benh|phong kham|cho kham|khi kham|luc kham|luot kham|h005)/.test(q)) return 'khamBenh';
  return null;
}
function msgNav(m) {
  const g = m.group || '';
  if (/H013004|H013005|H013009/.test(g) && !/H005|H006/.test(g)) return STEP_NAV.clsXetNghiem;
  if (/H01400[123]/.test(g) && !/H005|H006/.test(g)) return STEP_NAV.clsCdha;
  if (/H006/.test(g) && !/H005/.test(g)) return STEP_NAV.dtntDs;
  if (/H005/.test(g) && !/H006/.test(g)) return STEP_NAV.khamBenh;
  return null;
}
function msgResult(m) {
  const nav = msgNav(m);
  const lines = [`${m.code}${m.type ? ' (' + m.type + ')' : ''} — ${m.group}`];
  lines.push(m.text ? `Nội dung: “${m.text}”` : 'Chưa có nội dung thông báo cho mã này. Anh/chị gửi nguyên văn thông báo đã che dữ liệu bệnh nhân để kiểm tra tiếp.');
  if (/\{\d\}/.test(m.text || '')) lines.push('Phần {0}, {1}… là dữ liệu hệ thống điền khi hiện thông báo.');
  if (m.note) lines.push(`Cách xử lý: ${m.note}`);
  else if (m.text) lines.push('Nguyên tắc chung: đọc hết thông báo để xác định trường/điều kiện liên quan; bị chặn thì sửa dữ liệu hoặc hoàn thành điều kiện bắt buộc rồi mới lưu lại; không xóa/hủy/ký lại nhiều lần khi chưa rõ trạng thái.');
  const text = lines.join('\n');
  return { text, html: richText(text), curated: true, kind: 'error', msg: m,
    menuPath: nav?.menuPath, route: nav?.route, title: m.code };
}
function matchHisMessage(question) {
  if (typeof HIS_MESSAGES === 'undefined') return undefined;
  const code = (String(question).toUpperCase().match(/MSG\s?0*\d+/) || [])[0];
  if (code) {
    const digits = code.replace(/\D/g, '');
    const hit = HIS_MESSAGES.find((m) => Number(m.code.replace(/\D/g, '')) === Number(digits));
    if (hit) return hit;
    // Mã đã có ở ý định/kho cũ thì để luồng cũ xử lý; còn lại nói rõ chưa có.
    const known = ['3160','3161','3167'].includes(String(Number(digits)))
      || (typeof CHATBOT_DOCS !== 'undefined' && CHATBOT_DOCS.some((d) => new RegExp('MSG0*' + Number(digits) + '\\b').test(d.answer)));
    return known ? undefined : null;
  }
  const q = normalizeQuestion(question);
  if (q.length < 30) return undefined;
  const qWords = new Set(q.split(' '));
  let best = null, bestScore = 0;
  for (const m of HIS_MESSAGES) {
    if (!m.text) continue;
    const core = normalizeQuestion(m.text.replace(/\{\d\}/g, ' '));
    if (core.length < 25) continue;
    const words = core.split(' ').filter((w) => w.length > 1);
    const score = words.filter((w) => qWords.has(w)).length / words.length;
    if (score > bestScore) { bestScore = score; best = m; }
  }
  return bestScore >= 0.72 ? best : undefined;
}
function matchHisParam(question) {
  if (typeof HIS_PARAMS === 'undefined') return null;
  const tokens = new Set(normalizeQuestion(question).split(' '));
  const q = normalizeQuestion(question);
  return HIS_PARAMS.find((p) => {
    const child = noAccent(p.child).replace(/[^a-z0-9]/g, '');
    const parent = normalizeQuestion(p.parent || '');
    return child.length >= 5 && tokens.has(child) && (!parent || q.includes(parent) || child.length >= 7);
  }) || null;
}
function paramResult(p) {
  const nav = STEP_NAV.cauHinhNghiepVu;
  const lines = [`Tham số ${p.parent ? p.parent + '.' : ''}${p.child} (${p.src || ''} ${p.group})`,
    ...numberedSteps([...menuLevelSteps(nav.menuPath),
      `Tìm cấu hình cha ${p.parent || '(chưa rõ cấu hình cha)'}, tham số con ${p.child}.`])];
  if (p.def) lines.push(`Mặc định: ${p.def}.`);
  if (p.desc) lines.push(`Mô tả/giá trị: ${p.desc}`);
  if (p.old) lines.push(`Mã cũ/đối chiếu: ${p.old}.`);
  lines.push('Lưu ý: chỉ đổi khi được phân công/phê duyệt; sau khi đổi, đăng nhập lại hoặc tải lại màn hình và kiểm tra bằng hồ sơ giả.');
  const text = lines.join('\n');
  return { text, html: richText(text), curated: true, kind: 'guide', param: p,
    menuPath: nav.menuPath, route: nav.route, title: p.child };
}

// Ngân hàng FAQ 946 mục (chatbot-faq.js): khớp đúng cách hỏi đã chuẩn hóa.
// Luật cũ "mục đầu tiên thắng" làm 195/925 mục lập chỉ mục không tới
// được và chọn bừa một phân hệ khi cùng cách hỏi có ở nhiều phân hệ.
// Nay một khóa giữ mọi mục tranh chấp; thêm khóa tiêu đề đầy đủ (và
// "Hướng dẫn <tiêu đề>", đúng dạng nút chọn mục gửi lại) để mục trùng
// cách hỏi vẫn tới được bằng tiêu đề của chính nó. Khóa tranh chấp
// không trả một mục nào: chatbotAnswerDetailed ưu tiên ý định khớp,
// không có ý định thì hỏi chọn đúng phân hệ.
function faqIndex() {
  if (typeof FAQ_BANK === 'undefined') return new Map();
  if (!faqIndex._map) {
    faqIndex._map = new Map();
    const add = (key, f) => {
      if (!key) return;
      if (!faqIndex._map.has(key)) faqIndex._map.set(key, []);
      const list = faqIndex._map.get(key);
      if (!list.some((item) => item.id === f.id)) list.push(f);
    };
    for (const f of FAQ_BANK) {
      if (Number(f.id.slice(4)) <= 21) continue;
      for (const q of f.q || []) add(normalizeQuestion(q), f);
      add(normalizeQuestion(f.title), f);
      add(normalizeQuestion(`Hướng dẫn ${f.title}`), f);
    }
  }
  return faqIndex._map;
}
function faqEntriesFor(question) {
  return faqIndex().get(normalizeQuestion(question)) || [];
}
function matchFaqBank(question, admin) {
  const entries = faqEntriesFor(question);
  if (!entries.length) return null;
  if (!admin && entries.every((f) => entryLocked(f))) {
    return { text: LOCKED_TEXT, kind: 'guide', status: 'blocked', title: entries[0].title, faq: entries[0].id, refused: true };
  }
  const allowed = admin ? entries : entries.filter((f) => !entryLocked(f));
  if (allowed.length > 1) {
    const titles = [...new Set(allowed.map((f) => f.title))];
    return { kind: 'guide', status: 'ambiguous', faqDisputed: allowed.map((f) => f.id),
      clarify: titles.length > 1 ? titles.slice(0, 6) : [],
      text: titles.length > 1
        ? 'Cách hỏi này có ở nhiều phân hệ khác nhau nên tôi không chọn bừa một phân hệ. Anh/chị chọn đúng mục dưới đây, tôi hướng dẫn đúng mục đó.'
        : 'Cách hỏi này trùng nhiều mục cùng tên trong tài liệu nên tôi không chọn bừa. Anh/chị cho tôi biết thêm phân hệ hoặc màn hình đang làm nhé.' };
  }
  const f = allowed[0];
  let answer = f.a;
  let hasSteps = false;
  let faqNav = null;
  // "1) ...; 2) ..." -> mỗi bước thật trong FAQ một dòng "Bước n. ...".
  // FAQ không có danh sách bước thật (mục lập chỉ mục đều là thẻ nói rõ
  // chưa có đủ các bước) thì giữ nguyên chữ đó, không bịa bước.
  if (/\b1\)/.test(answer)) {
    let head = answer.split(/\b1\)/)[0].trim();
    const steps = [...answer.matchAll(/\d+\)\s*([^;]+?)(?=;\s*\d+\)|\.\s*$|$)/g)]
      .map((m) => m[1].trim().replace(/\.$/, '')).filter(Boolean);
    if (steps.length > 1) {
      hasSteps = true;
      let list = steps.map((x) => `${x}.`);
      // FAQ có bước thật chứa đúng toàn bộ một đường menu trong bản đồ
      // (đủ cấp, đúng thứ tự; người thường chỉ xét menu thường) thì tách
      // từng cấp và gắn đúng nav đó. Đường menu chỉ suy từ tiêu đề/câu
      // hỏi không đủ chắc để viết lại bước tài liệu nên giữ nguyên.
      const entries = visibleMenuEntries(admin);
      const paths = [...new Map(entries.filter((e) => e.menuPath?.length > 1)
        .map((e) => [e.menuPath.join('→'), e])).values()]
        .sort((a2, b2) => b2.menuPath.length - a2.menuPath.length);
      for (const entry of paths) {
        const expanded = expandStepsForMenu(list, entry.menuPath, true);
        if (expanded) { list = expanded.steps; faqNav = entry; break; }
      }
      // Đường menu ở đầu FAQ ("Theo HDSD: Dược 🡪 Tra cứu 🡪 ..., các
      // bước được mô tả:" hoặc "Từ màn hình chính ... 🡪 Chọn ...") từng
      // hiện nguyên một dòng mũi tên trước các bước. Nay tách thành bước
      // mở đầu: khớp đúng một đường trong bản đồ thì dùng đúng menuPath
      // đó + nav; còn lại giữ đúng nhãn HDSD, không tự gắn nav, đoạn
      // "Từ màn hình.../Chọn..." là thao tác form giữ nguyên văn.
      const headPath = head.match(/^Theo HDSD: (.+), các bước được mô tả:$/);
      if (headPath && /→|🡪/.test(headPath[1])) {
        const segments = headPath[1].split(/\s*(?:→|🡪)\s*/).map((x) => x.trim()).filter(Boolean);
        const exact = entries.find((e) => e.menuPath.join('|') === segments.join('|'));
        const opening = exact ? menuLevelSteps(exact.menuPath)
          : /^(từ|vào chức năng$)/i.test(segments[0])
            ? segments.map(cleanStepFragment) : menuLevelSteps(segments);
        if (exact && !faqNav) faqNav = exact;
        list = [...opening, ...list];
        head = 'Các bước thực hiện:';
      }
      list = expandDocumentPathSteps(list);
      answer = [head, ...numberedSteps(list)].filter(Boolean).join('\n');
    }
  }
  const text = [f.title, answer, f.b ? `Lưu ý: ${f.b}` : '']
    .filter(Boolean).join('\n');
  const key = normalizeQuestion(question);
  const faqByTitle = !(f.q || []).some((q) => normalizeQuestion(q) === key);
  return { text, html: richText(text), curated: true, kind: 'guide', status: 'answered', title: f.title, faq: f.id, faqByTitle, hasSteps,
    ...(faqNav ? { menuPath: faqNav.menuPath, route: faqNav.route } : {}) };
}

// Cổng audience chạy trước mọi kho (FAQ/KB/ý định/học liệu/lối tắt):
// 1.9.3 người thường chỉ bị chặn ba nhóm khóa (Cấu hình hệ thống, phân
// quyền, Quản trị hệ thống) + nhóm mơ hồ đã ghi ở đầu file, dù trùng
// nguyên chuỗi hay diễn đạt lại. Ngoại lệ duy nhất là ý định đã được rà
// allowRestricted (ví dụ quyền dùng XML chỉ nói liên hệ quản trị) khi
// không khớp ý định khóa, tham số hay FAQ khóa đúng chuỗi; khi đó chỉ trả
// ý định đó, không xuống FAQ/KB.
const LOCKED_TEXT = 'Nội dung này thuộc cấu hình hệ thống, phân quyền hoặc quản trị hệ thống nên chatbot không hướng dẫn cho người dùng thường. Bạn liên hệ quản trị viên HIS của đơn vị nhé. Tôi vẫn giúp được danh mục, báo cáo, cấu hình nghiệp vụ ngoài Cấu hình hệ thống và các thao tác nghiệp vụ.';
function audienceGate(question, forcedKind, preIntent) {
  if (adminUnlocked()) return null;
  const strong = strongRestrictedTopic(question);
  const intent = preIntent === undefined ? matchStepIntent(question, forcedKind) : preIntent;
  // Tên đúng một menu khóa (vd Cấu hình giao diện, Đăng ký lịch trong
  // Quản trị hệ thống) khi không có ý định đã mở cụ thể nào khớp; mục đã
  // mở tên dài hơn (Quản lý báo cáo V2) thắng mục khóa tên ngắn hơn, mục
  // khóa tên dài hơn (Quản lý báo cáo) không núp sau Báo cáo thường.
  let lockedMenu = null;
  if (!intent) {
    const words = chatbotWords(question);
    lockedMenu = verifiedMenuForQuestion(noAccent(question), words, lockedMenuEntries());
    const visible = lockedMenu
      && verifiedMenuForQuestion(noAccent(question), words, visibleMenuEntries(false));
    if (visible && chatbotWords(visible.title).length >= chatbotWords(lockedMenu.title).length) {
      lockedMenu = null;
    }
  }
  // Hỏi vị trí đúng một mục đã mở không bị heuristic chặn oan; câu có tín
  // hiệu khóa rõ vẫn đi tiếp xuống cổng.
  if (forcedKind !== 'error' && !strong && !lockedMenu && verifiedMenuLocation(question)) return null;
  if (strong === 'account-help') {
    return { result: { status: 'blocked', kind: 'guide', text: 'Bạn liên hệ quản trị viên HIS của đơn vị để được hỗ trợ đăng nhập/reset mật khẩu nhé. Không chia sẻ mật khẩu của mình cho người khác. Chatbot này chỉ hướng dẫn thao tác nghiệp vụ cho người dùng cuối.' } };
  }
  const faq = faqEntriesFor(question);
  const exactLockedFaq = faq.length > 0 && faq.every((f) => entryLocked(f));
  if (faq.length > 0 && faq.every((f) => !entryLocked(f))
      && !matchAdminIntent(question, true) && !matchHisParam(question)) return null;
  if (strong || exactLockedFaq || lockedMenu) {
    if (intent?.allowRestricted && intent.id !== 'bot22-heading-thieu-buoc' && !exactLockedFaq
        && !matchAdminIntent(question, true) && !matchHisParam(question)) {
      return { intentOnly: intent };
    }
    return { result: { status: 'blocked', kind: 'guide', refused: true, text: LOCKED_TEXT } };
  }
  if (!intent && !faq.some((f) => !entryLocked(f)) && adminTopicMatch(question)) {
    return { result: { status: 'blocked', kind: 'guide', refused: true, text: LOCKED_TEXT } };
  }
  return null;
}

// Nav đã xác minh của ý định khớp câu hỏi (kể cả ý định Admin trong phiên
// Admin), để FAQ/học liệu thừa hưởng đúng nút thay vì đoán menu từ tiêu đề.
function verifiedIntentNav(question, forcedKind, intent) {
  const candidates = [intent === undefined ? matchStepIntent(question, forcedKind) : intent];
  if (adminUnlocked()) candidates.push(matchAdminIntent(question));
  for (const candidate of candidates) {
    if (!candidate) continue;
    const result = stepIntentResult(candidate, 0, question);
    if (result.menuPath?.length) return { menuPath: result.menuPath, route: result.route };
  }
  return null;
}
function withVerifiedNav(result, question, forcedKind, intent) {
  if (!result || result.menuPath?.length) return result;
  const nav = verifiedIntentNav(question, forcedKind, intent);
  return nav ? { ...result, ...nav } : result;
}

// Gắn menu cho kho một cách thận trọng: luật cũ cộng điểm theo từ con
// (3 từ chung chung là đủ nút) nên dễ chỉ sai chức năng. Nay chỉ nhận
// mục mà câu hỏi chứa đủ mọi từ của tên chức năng trong bản đồ, lấy tên
// dài nhất và bỏ qua khi hòa giữa các đường menu khác nhau; ngoài ra chỉ
// ba đồng nghĩa đã xác minh sẵn trong code cũ. Không chắc thì không nút.
const VERIFIED_MENU_SYNONYMS = [
  ['tiep nhan', 'Tiếp nhận khám bệnh'],
  ['cap phat', 'Duyệt phát thuốc ngoại trú'],
  ['thu vien phi', 'Thu viện phí bệnh nhân'],
  ['thu tien', 'Thu viện phí bệnh nhân'],
];
function verifiedMenuForQuestion(q, words, entries) {
  const wordSet = new Set(words);
  const exact = [];
  for (const entry of entries) {
    const tokens = chatbotWords(entry.title);
    if (tokens.length >= 2 && tokens.every((word) => wordSet.has(word))) {
      exact.push({ entry, count: tokens.length });
    }
  }
  if (exact.length) {
    exact.sort((a, b) => b.count - a.count);
    const top = exact.filter((item) => item.count === exact[0].count);
    const paths = new Set(top.map((item) => (item.entry.menuPath || []).join('→')));
    if (paths.size === 1) return top[0].entry;
    return null;
  }
  for (const [phrase, title] of VERIFIED_MENU_SYNONYMS) {
    if (q.includes(phrase)) {
      const entry = entries.find((item) => item.title === title);
      if (entry) return entry;
    }
  }
  return null;
}

// ---- Đáp án vị trí menu (sửa nốt 1.8.9 sau probe web) ----
// Probe web 1.8.9 bắt được lỗ hổng: bấm gợi ý đã tách từng cấp nhưng hỏi
// thẳng "duyet bao hiem o dau" vẫn xuống kho dự phòng, mục bản đồ menu
// thắng điểm rồi bị trình bày như tài liệu KB (câu "nằm ở menu A → B"
// ghi sẵn trong dữ liệu + "không ghi các bước"). Nay mọi đáp án vị trí
// có menuPath chắc chắn đi qua đúng một hàm tập trung ở đây: ý định
// hướng dẫn tương ứng đã đối chiếu (giữ nguyên vẹn, vd Tiếp nhận 5
// bước) hoặc Bước 1..n từng cấp bằng menuLevelSteps + nút
// Highlight/Tự mở như cũ. Chưa có hướng dẫn trong form thì nói ngắn như
// bấm gợi ý, không bịa bước form.
const MENU_LOCATION_SIGNALS = /(^| )(o dau|vao dau|nam o|cho nao|muc nao|duong dan|chi duong|dieu huong|mo chuc nang|tim menu|tim chuc nang|vao menu|mo menu|highlight|tu mo)( |$)|^menu |(cach|lam sao|lam the nao)( de)? vao |(^| )vao .+ (nhu the nao|the nao|ra sao)$/;
function verifiedMenuLocation(question) {
  if (/msg\s?\d/i.test(question)) return null;
  const q = noAccent(question).replace(/[^a-z0-9]+/g, ' ').trim();
  if (!MENU_LOCATION_SIGNALS.test(q)) return null;
  // Người thường chỉ xét bản đồ người dùng cuối; menu Admin chỉ vào
  // danh sách trong phiên Admin đang mở.
  const entries = visibleMenuEntries(adminUnlocked());
  return verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
}
// 1.9.3 rà tài liệu còn thiếu 1.8.9: Xét nghiệm/Duyệt bảo hiểm vẫn chưa
// có hướng dẫn form chung đã xác minh (bản đồ C4/B6 chỉ nhãn lọc/nút, form
// cần hồ sơ giả) nên không viết kịch bản chung mới; chỉ gắn nút tới ý định
// cụ thể đã có căn cứ HDSD (H013 xét nghiệm, Cập nhật XML sau duyệt).
const MENU_INTENT_BRANCHES = {
  'Cận lâm sàng & Module khác→Xét nghiệm': [
    { label: 'Tìm phiếu xét nghiệm', intentId: 'h013-xn-tim-phieu', question: 'tìm phiếu xét nghiệm' },
    { label: 'Tiếp nhận bệnh phẩm', intentId: 'h013-xn-tiep-nhan-benh-pham', question: 'tiếp nhận bệnh phẩm xét nghiệm' },
    { label: 'Nhập kết quả', intentId: 'h013-xn-nhap-luu-ket-qua', question: 'nhập kết quả xét nghiệm' },
    { label: 'Duyệt/trả kết quả', intentId: 'h013-xn-duyet-tra-ket-qua', question: 'duyệt trả kết quả xét nghiệm' }],
  'Viện phí và bảo hiểm→Duyệt bảo hiểm': [
    { label: 'Cập nhật XML sau duyệt', intentId: 'xml-tong', question: 'cập nhật XML' },
    { label: 'Log cập nhật XML', intentId: 'xml-log', question: 'log cập nhật XML' },
    { label: 'Kiểm tra trước khi gửi BHXH', intentId: 'xml-truoc-bhxh', question: 'kiểm tra XML trước khi gửi BHXH' }],
};
function menuLocationResult(entry, question, hasFormGuide = false) {
  const note = hasFormGuide
    ? 'Anh/chị hỏi cụ thể thao tác cần làm trong form để tôi hướng dẫn tiếp, hoặc bấm nút điều hướng bên dưới để được chỉ đường hoặc tự mở đúng menu.'
    : 'Anh/chị hỏi cụ thể thao tác cần làm trong form để tôi hướng dẫn tiếp, hoặc bấm nút điều hướng bên dưới để được chỉ đường hoặc tự mở đúng menu.';
  const text = [entry.title, ...numberedSteps(menuLevelSteps(entry.menuPath)), note].join('\n');
  return { text, html: richText(text), status: 'answered', kind: 'guide',
    question: question || '', menuPath: entry.menuPath, route: entry.route,
    title: entry.title, hasSteps: true, menuOnly: true,
    ...(MENU_INTENT_BRANCHES[entry.menuPath.join('→')]
      ? { branchHead: 'Thao tác đã có hướng dẫn:', branches: MENU_INTENT_BRANCHES[entry.menuPath.join('→')] } : {}) };
}
let menuGuideLookup = false;
// Dùng chung cho bấm gợi ý Smart Menu, hỏi vị trí trực tiếp và mục bản
// đồ thắng điểm trong kho dự phòng. location=true: câu hỏi là vị trí nên
// không thay bước mở menu bằng bước form của FAQ/KB (bước form không
// nói menu ở đâu); chỉ ý định tương ứng đã đối chiếu mới giữ nguyên vì
// ý định đó đã gồm từng cấp menu + form.
function menuGuideResult(entry, question, location = false) {
  if (!adminUnlocked() && lockedMenuPath(entry?.menuPath)) {
    return { status: 'blocked', kind: 'guide', refused: true, text: LOCKED_TEXT, question: question || '' };
  }
  const intent = menuIntentForSuggestion(entry);
  if (intent) {
    const result = stepIntentResult(intent, 0, question || entry.title);
    return { ...result, question: question || '',
      menuPath: entry.menuPath, route: entry.route, title: entry.title };
  }
  let guide = null;
  if (!menuGuideLookup) {
    menuGuideLookup = true;
    try { guide = chatbotAnswerDetailed(`Hướng dẫn ${entry.title}`, 'guide'); }
    finally { menuGuideLookup = false; }
  }
  const samePath = guide?.menuPath?.join('→') === entry.menuPath.join('→');
  // Kho chỉ có thẻ không bước thật (vd Xét nghiệm) không được che các
  // bước mở menu đã biết; thẻ vị trí menuOnly của chính hàm này cũng vậy.
  const usable = guide?.status === 'answered' && guide.hasSteps && !guide.menuOnly
    && (samePath || (!guide.menuPath && guide.title === entry.title));
  if (usable && !location) {
    return { ...guide, question: question || guide.question || '',
      menuPath: entry.menuPath, route: entry.route, title: entry.title };
  }
  return menuLocationResult(entry, question, Boolean(usable));
}

// Trạng thái nhất quán cho hàng chờ câu chưa trả lời đợt sau:
// answered | blocked | ambiguous | miss. Nguồn nào đã tự ghi status thì
// giữ nguyên; còn lại suy từ cờ/nội dung kết quả, không đổi giao diện.
function withAnswerStatus(result) {
  if (!result || result.status) return result;
  const text = result.text || '';
  let status = 'answered';
  if (result.refused || text === VNPT_SUPPORT_TEXT
      || /^Nội dung này thuộc cấu hình/.test(text)
      || /^Bạn liên hệ quản trị viên HIS của đơn vị để được hỗ trợ đăng nhập/.test(text)) {
    status = 'blocked';
  } else if (result.ambiguous || result.clarify?.length) {
    status = 'ambiguous';
  } else if (/^(Tôi chưa có hướng dẫn|Tôi chưa đủ thông tin|Mã MSG này chưa có|Câu hỏi chưa rõ)/.test(text)) {
    status = 'miss';
  }
  return { ...result, status };
}
// Chào hỏi/cảm ơn/tạm biệt đứng một mình: trả lời thân thiện, không thẻ
// "chưa rõ", không nút chuyển lỗi (không có kind), status answered nên
// không vào hàng chờ. Chỉ khớp đúng cả câu sau khi bỏ dấu/dấu câu, nên
// "xin chào, cách tiếp nhận..." vẫn đi tiếp để trả lời câu hỏi thật.
function smalltalkResult(question) {
  const q = noAccent(question).replace(/[^a-z0-9]+/g, ' ').trim();
  const invite = 'Anh/chị cần hướng dẫn thao tác nào trên HIS, hay đang gặp lỗi gì?';
  if (['xin chao', 'chao', 'chao ban', 'xin chao ban', 'hello', 'hi', 'alo'].includes(q))
    return { status: 'answered', smalltalk: true, text: `Xin chào anh/chị. ${invite}` };
  if (['cam on', 'cam on ban', 'cam on nhieu', 'thanks', 'thank you', 'ok cam on'].includes(q))
    return { status: 'answered', smalltalk: true, text: `Dạ không có gì ạ. ${invite}` };
  if (['ok', 'oke', 'da', 'vang', 'da vang', 'roi a'].includes(q))
    return { status: 'answered', smalltalk: true, text: `Dạ vâng. ${invite}` };
  if (['tam biet', 'tam biet nhe', 'bye', 'goodbye'].includes(q))
    return { status: 'answered', smalltalk: true, text: 'Tạm biệt anh/chị. Khi cần hướng dẫn thao tác hay gặp lỗi trên HIS, anh/chị cứ nhắn tôi nhé.' };
  return null;
}

// Câu trần "đơn thuốc" mơ hồ giữa kê thuốc trong lượt khám và tra cứu
// ở Dược. Ngữ cảnh màn hình chỉ dùng tại máy (hisCurrentScreen, không
// vào text/AI): đang ở Khám bệnh chắc chắn thì ra ý định kê thuốc;
// không có ngữ cảnh thì hỏi nhánh, không tự trả tra cứu kho.
function barePrescriptionResult(question) {
  if (!/^(huong dan )?don thuoc( o dau)?$/.test(normalizeQuestion(question))) return null;
  const exam = typeof STEP_INTENTS !== 'undefined'
    ? STEP_INTENTS.find((item) => item.id === 'h005-chi-dinh-thuoc-vat-tu') : null;
  if (hisCurrentScreen?.entry?.route === '/new/his/ngoaitru/kb/ds-khambenh' && exam) {
    return stepIntentResult(exam, 0, question);
  }
  return { kind: 'guide', status: 'ambiguous', title: 'Đơn thuốc',
    text: 'Anh/chị muốn kê đơn thuốc trong lượt khám hay tra cứu đơn thuốc ở Dược?',
    branchHead: 'Chọn đúng việc cần làm:',
    branches: [{ label: 'Kê đơn thuốc khi khám', intentId: 'h005-chi-dinh-thuoc-vat-tu', question: 'kê đơn thuốc' },
      { label: 'Tra cứu đơn thuốc ở Dược', question: 'tra cứu đơn thuốc ở dược' }] };
}
// ---- 1.9.2: lớp ánh xạ nhu cầu công việc -> ý định đã có trong kho ----
// QA 1.9.1 cho thấy nhân viên đã biết nghiệp vụ nhưng câu nhu cầu tự
// nhiên (không mớm tên menu) phần lớn không tới được ý định chọn lọc:
// pattern cũ hẹp theo examples, FAQ/KB/vị trí menu che mất. Lớp này chỉ
// ÁNH XẠ câu sang ý định ĐÃ CÓ (bước/nav giữ nguyên kho chọn lọc, không
// viết bước, menu hay nút mới) theo động từ + đối tượng + trạng thái,
// đồng nghĩa thường dùng ở quầy/phòng, không dấu (normalizeQuestion),
// viết tắt đã mở sẵn và vài lỗi gõ nhẹ an toàn. Precision-first:
// - chạy SAU cổng audience, không chạy với mã MSG, câu lâm sàng, câu
//   hỏi vị trí menu thuần ("<tên> ở đâu" giữ nguyên đáp án vị trí);
// - ý định cũ (pattern) đã khớp một ý định khác thì lớp này chỉ ghi đè
//   khi luật được đánh dấu strong (phân nhánh rõ: hẹn trước, BHYT đến
//   khám, CLS trong điều trị ngoại trú, kê thuốc rõ, đổi phòng, nhập
//   nhầm, báo hỗ trợ...); còn lại giữ nguyên pipeline cũ;
// - không khớp chắc thì trả null để FAQ/KB/Smart Menu cũ xử lý, hoặc
//   hỏi nhánh với vài đối tượng chung (kết quả, báo cáo) thay vì đoán;
// - ý định Admin chỉ xét trong phiên Admin đang mở.
function needText(question) {
  return normalizeQuestion(question)
    .replace(/xet nghien/g, 'xet nghiem').replace(/dashboad|dashbord|dasboard/g, 'dashboard')
    .replace(/nguoi benh/g, 'benh nhan').replace(/\bkhach\b/g, 'benh nhan')
    .replace(/ho so dai ngay/g, 'badn').replace(/bang so lieu/g, 'dashboard')
    .replace(/noi ban|cong ty ban|nha phan phoi/g, 'nha cung cap')
    .replace(/\btoa( thuoc)?\b/g, 'don thuoc').replace(/nghi om/g, 'nghi')
    .replace(/dong tien|nop tien/g, 'thanh toan')
    // 1.9.2 XV: viết tắt ngắn. BN/PK/CK/BHXH/XN/CLS/BADN/KSK/KCB/CĐHA...
    // đã mở ở noAccent/normalizeQuestion. Thêm viết tắt có trong code
    // (KQ, BS, DTNT, TN tiếp nhận) và ĐK chỉ khi đi với khám/bệnh nhân/
    // mới/lịch (ĐK trần nhiều nghĩa nên không mặc định). TT/HS trần
    // chưa xác minh trong code/tài liệu nên không tự mở.
    .replace(/\bkq\b/g, 'ket qua').replace(/\bbs\b/g, 'bac si')
    .replace(/\bdtnt\b/g, 'dieu tri ngoai tru').replace(/\bstt\b/g, 'so thu tu')
    .replace(/\btn\b(?= (bhyt|benh|kham|moi))|(?<=^)tn (?=bhyt)/g, 'tiep nhan')
    .replace(/\bdk\b(?= (kham|benh|moi|lich|bn))/g, 'dang ky')
    .replace(/\s+/g, ' ').trim();
}
// [id, strong, điều kiện trên câu đã chuẩn hoá]. Thứ tự: Admin, tình
// huống cụ thể, rồi từng phân hệ từ hẹp tới rộng.
const NEED_RULES = [
  ['admin-dashboard-tao', false, (q) => /(tao|lap|dung|them moi)/.test(q) && /(dashboard|bang dieu khien)/.test(q) && !/(tien ich|bieu do|chi so|bang du lieu)/.test(q)],
  ['admin-cau-hinh-bhxh', false, (q) => /cong bao hiem xa hoi/.test(q) && /(ket noi|khai|cau hinh|thiet lap|tai khoan)/.test(q)],
  ['admin-hmis-nhan-vien-nguoi-dung', false, (q) => /\b(tao|them|lap|mo)\b/.test(q) && /(tai khoan|nguoi dung)/.test(q)],
  ['admin-hmis-phan-quyen-chuc-nang', false, (q) => (/(cap quyen|phan quyen)/.test(q) && !/thao tac/.test(q))
    || (/(nhan vien|tai khoan|nguoi dung)/.test(q) && /(chua thay|khong thay|chua hien)/.test(q) && /(menu|phan viec|chuc nang)/.test(q))],
  ['bao-ho-tro', true, (q) => /(bo phan ho tro|bao ho tro|lien he ho tro|gui.*ho tro|khong tu sua duoc)/.test(q)
    || (/loi/.test(q) && /(can gui|gui kem|gui thong tin gi|khong xu ly duoc)/.test(q))],
  ['xml-quyen', false, (q) => /khong co quyen/.test(q) && /(bao hiem|xml|duyet)/.test(q)],
  ['badn-khong-thay-nut', false, (q) => /(khong thay|khong hien|khong co)/.test(q) && /nut/.test(q) && /badn/.test(q)],
  ['mat-ket-noi-khi-luu', false, (q) => /(mat mang|mat ket noi|rot mang|dut mang)/.test(q)],
  // "Chọn nhầm rồi" trần để ngữ cảnh phiên xử lý; có đối tượng người
  // bệnh/hồ sơ mới là tìm lại đúng người.
  ['tim-ho-so', true, (q) => /(chon nham|mo nham|nham nguoi|nham benh nhan)/.test(q)
    && /(benh nhan|nguoi|ho so)/.test(q)],
  ['cap-nhat-hanh-chinh', true, (q) => !/(xml|bao hiem|chan doan|don thuoc)/.test(q)
    && (/(nhap nham|go nham|sai (so dien thoai|dia chi|ngay sinh|ten|thong tin)|doi dia chi|thay doi (dia chi|so dien thoai))/.test(q)
      || (/(sua|cap nhat|doi|chinh sua|^chinh )/.test(q) && /(thong tin hanh chinh|thong tin ca nhan|thong tin benh nhan|so dien thoai|dia chi nha)/.test(q)))],
  ['xml-log', true, (q) => /(ai (da|tung) (sua|chinh|cap nhat)|lich su.*(sua|chinh|cap nhat|thay doi)|xem lich su|\blog\b)/.test(q) && /(bao hiem|xml|du lieu)/.test(q)],
  ['xml-truoc-bhxh', false, (q) => /(truoc khi gui|kiem tra.*truoc.*gui|kiem tra.*xml)/.test(q) && /(bao hiem|xml)/.test(q)],
  ['xml-tong', false, (q) => !/quyen/.test(q)
    && ((/(da duyet|duyet roi|duyet bao hiem)/.test(q) && /(sai|sua|chinh|cap nhat)/.test(q))
      || (/(sua|chinh|cap nhat|hieu chinh)/.test(q) && /(du lieu (gui )?bao hiem|du lieu xml|\bxml\b)/.test(q)))],
  ['badn-tai-kham', false, (q) => /badn/.test(q) && /(tai kham|gan|lan nay|lan kham nay|vao badn|cap nhat.*lan)/.test(q)],
  ['badn-dong', false, (q) => /badn/.test(q) && /(dong|ket thuc|het nam)/.test(q)],
  ['badn-tao-moi', false, (q) => /badn/.test(q) && /(mo|tao|lap|khoi tao|bat dau|theo doi|man tinh|nhieu nam|ca nam)/.test(q)],
  ['h006-mo-lai-benh-an', false, (q) => /(mo lai|khoi phuc)/.test(q) && /(dieu tri ngoai tru|dot dieu tri|benh an)/.test(q)],
  ['h006-chuyen-bac-si', false, (q) => /(ban giao|chuyen|doi|giao lai)/.test(q) && /bac si/.test(q)
    && /(dieu tri|benh nhan|nghi phep|bac si khac)/.test(q) && !/(lich lam viec|phong khac|qua phong|sang phong)/.test(q)],
  ['h006-chi-dinh-cls', true, (q) => /(dieu tri ngoai tru|dang dieu tri|theo doi ngoai tru|dot dieu tri)/.test(q)
    && /(xet nghiem|can lam sang|chi dinh|chup|sieu am|kiem tra mau|thu mau)/.test(q) && !/(ket thuc|dong ho so)/.test(q)],
  ['h006-mo-dot', false, (q) => /(mo|tao|lap|bat dau)/.test(q)
    && /(dot dieu tri|dot moi|ho so dieu tri|dieu tri dai ngay)/.test(q)],
  ['h006-ket-thuc-benh-an', false, (q) => (/(dot dieu tri|dieu tri ngoai tru|dieu tri)/.test(q)
      && /(xong|ket thuc|dong|on roi|hoan thanh)/.test(q) && /(ho so|benh an|dot|dong|ket thuc)/.test(q))
    && !/(xet nghiem|chi dinh|thuoc|mo lai)/.test(q)],
  ['h006-tong-quat', false, (q) => /dieu tri ngoai tru/.test(q)
    && /(bat dau|tu dau|theo doi|dai ngay|thao tac|lam sao|huong dan|can dieu tri|benh nhan)/.test(q)],
  // Không dùng "nhan/ong" trần: bệnh nhân, phòng, thông tin đều chứa.
  ['h013-xn-barcode', false, (q) => /(barcode|ma vach|tem dan|in tem|nhan dan|dan ong|tem.*ong mau)/.test(q)],
  ['h013-xn-tiep-nhan-benh-pham', false, (q) => /(nhan|tiep nhan|lay|chuyen|dua)/.test(q)
    && /(mau|benh pham|ong mau)/.test(q) && !/(tu choi|\bhuy\b|ket qua|\btem\b|nhan dan)/.test(q)],
  ['h013-xn-duyet-tra-ket-qua', false, (q) => /(xet nghiem|ket qua mau)/.test(q)
    && /(duyet|tra ket qua|gui ket qua|bac si thay|tra cho)/.test(q)],
  ['h013-xn-nhap-luu-ket-qua', false, (q) => /\b(nhap|go|ghi|dien)\b/.test(q) && /ket qua/.test(q)
    && /(xet nghiem|mau|phan tich|may chay)/.test(q)],
  ['h014-cdha-tra-ket-qua', false, (q) => /(doc phim|phim|chan doan hinh anh|sieu am|chup)/.test(q)
    && /(tra ket qua|gui ket qua|tra cho|gui ve)/.test(q)],
  ['h014-cdha-nhap-luu-ket-qua', false, (q) => /\b(ghi|nhap|go|dien)\b/.test(q)
    && /(mo ta|ket luan|ket qua)/.test(q) && /(phim|hinh anh|chan doan hinh anh|sieu am|chup|mo ta)/.test(q)],
  ['h014-cdha-bat-dau', false, (q) => (/(bat dau|thuc hien|mo ca)/.test(q)
      && /(ca chup|ca thuc hien|chup|sieu am|chan doan hinh anh)/.test(q))
    || (/(phong chup|phong sieu am)/.test(q) && /(bat dau|thuc hien|vao)/.test(q))],
  ['h005-nghi-bhxh', false, (q) => /giay nghi/.test(q) && !/(cap lai|xoa)/.test(q)],
  ['h005-ksk-lai-xe', false, (q) => /kham suc khoe/.test(q) && /(lai xe|bang lai|thi bang)/.test(q)],
  ['cv-icd-thong-tu-06', false, (q) => /(ma benh|ma chan doan|\bicd\b)/.test(q) && /(thong tu|canh bao|nhac|\b06\b)/.test(q)],
  ['h005-xu-tri-chuyen-vien', false, (q) => /chuyen vien/.test(q)
    || (/(chuyen|gui)/.test(q) && /(tuyen tren|vien khac|benh vien khac)/.test(q))],
  // 1.9.5: kê thuốc/vật tư KÈM xét nghiệm là tab riêng ở Cận lâm sàng
  // (195-cls-ke-thuoc-kem-xet-nghiem), không phải kê đơn lượt khám.
  ['h005-chi-dinh-thuoc-vat-tu', true, (q) => !/(quay thuoc|phat thuoc|cap phat|kho|nha cung cap|tra cuu|mua ngoai|lien thong|(kem|theo).*(xet nghiem|dich vu xn))/.test(q)
    && (/\bke (don|thuoc)\b/.test(q) || /cho thuoc ve/.test(q) || /viet don thuoc/.test(q)
      || /(thuoc ve uong|thuoc ve nha|don thuoc ve)/.test(q))],
  ['h005-ket-thuc-kham', true, (q) => /(dong|ket thuc|chot|hoan thanh)/.test(q)
    && /(luot kham|kham nay|phan kham)/.test(q)],
  ['h005-chi-dinh-cls', false, (q) => !/(dieu tri ngoai tru|benh pham|ket qua|tem|barcode)/.test(q)
    && (/(chi dinh|cho lam|cho chup|tao phieu chi dinh|lam them|thu mau|kiem tra mau|x quang)/.test(q)
      || /cho.*(xet nghiem|sieu am|chup)/.test(q))
    && /(xet nghiem|can lam sang|chup|sieu am|mau|x quang|chi dinh)/.test(q)],
  // "Mở lượt khám" rõ thắng ý định tiếp nhận của chặng trước trong
  // cùng câu ("đã tiếp nhận xong... mở lượt khám").
  ['kham-benh-tong-quat', true, (q) => !/(lich|hen|badn|dieu tri|ket thuc|dong)/.test(q)
    && /(mo|bat dau)/.test(q) && /(luot kham|ho so kham)/.test(q)],
  ['kham-benh-tong-quat', false, (q) => !/(lich|hen|badn|dieu tri|ket thuc|dong)/.test(q)
    && /bac si/.test(q) && /(bat dau kham|mo|vao phong|dang cho)/.test(q) && /kham/.test(q)],
  ['h013-xn-tim-phieu', false, (q) => /(tim|tra)/.test(q) && /phieu/.test(q) && /xet nghiem/.test(q)],
  ['h014-cdha-tim-phieu', false, (q) => /(tim|tra)/.test(q) && /phieu/.test(q) && /(chan doan hinh anh|sieu am|chup)/.test(q)],
  ['h013-lis-lay-ket-qua', false, (q) => /\blis\b/.test(q) && /(lay|ket qua|dong bo)/.test(q) && !/cau hinh/.test(q)],
  ['h014-ris-lay-ket-qua', false, (q) => /\bris\b/.test(q) && /(lay|ket qua|dong bo)/.test(q) && !/cau hinh/.test(q)],
  ['duoc-xuat-tra-nha-cung-cap', false, (q) => /\btra\b/.test(q) && /nha cung cap/.test(q)],
  ['duoc-xuat-khac-huy', false, (q) => /(thuoc|vat tu)/.test(q) && /(het han|qua han|tieu huy|xuat huy)/.test(q)],
  ['duoc-nhap-xuat-kho-khac', false, (q) => /(kho khac|giua cac kho|sang kho|dieu chuyen)/.test(q)
    && /(thuoc|phieu|chuyen|nhap|xuat|kho)/.test(q)],
  ['duoc-duyet-phat-ngoai-tru', false, (q) => /(phat thuoc|cap thuoc|cap phat|lay thuoc|nhan thuoc)/.test(q)
    && !/(kho khac|lien thong|du tru)/.test(q)],
  ['duoc-nhap-nha-cung-cap', false, (q) => !/(lien thong|tram|kho khac)/.test(q)
    && /(thuoc|hang|vat tu)/.test(q) && /(nhap|giao)/.test(q)
    && /(kho|giao|nha cung cap|hang moi|thuoc moi|vao may|vao phan mem)/.test(q)],
  ['lt-tra-cuu-nxt', true, (q) => /lien thong/.test(q) && /(nhap xuat ton|xuat nhap ton)/.test(q)],
  ['goi-kcb', true, (q) => /(dang ky|gan|chon)/.test(q) && /goi (kham chua benh|kcb|kham)/.test(q) && !/(ke nhanh|dich vu|giam gia)/.test(q)],
  ['doi-huy-goi', true, (q) => /\b(doi|huy|xoa)\b goi( kham chua benh| kcb| kham)?\b/.test(q)],
  ['lt-xem-ton', false, (q) => /lien thong/.test(q) && /(ton|con bao nhieu|con.*thuoc|xem.*thuoc)/.test(q)],
  ['lt-tram-du-tru', false, (q) => /(diem tram|tram)/.test(q)
    && /(xin cap|du tru|sap het|thieu thuoc|nhu cau|cap them)/.test(q) && !/duyet/.test(q)],
  ['lt-bc-tt22', false, (q) => /bao cao/.test(q) && /(thong tu 22|tt22|lien thong)/.test(q)],
  ['faq-bao-cao-xuat-nhap-ton', false, (q) => /bao cao/.test(q) && /xuat nhap ton|nhap xuat ton/.test(q)],
  ['bot22-thu-phi-khong-thay-bn', false, (q) => /(thu|thanh toan|vien phi)/.test(q) && /khong (tim thay|thay)/.test(q)],
  // Thanh toán rõ thắng clarify "khám xong bước tiếp"; "đã thanh
  // toán/đổi công" là tình huống khác, không nuốt.
  // 1.9.5: thu tiền bán thuốc/nhà thuốc là màn hình riêng
  // (195-vp-thu-vien-phi-nha-thuoc), không phải thu viện phí bệnh nhân.
  ['bot22-thanh-toan', true, (q) => /(thanh toan|thu vien phi|thu tien)/.test(q)
    && !/(tra cuu|\bqr\b|khong tim thay|no vien phi|hoa don|da thanh toan|doi cong|ban thuoc|nha thuoc)/.test(q)],
  ['quet-giay-to', false, (q) => /quet/.test(q) && /(can cuoc|cccd|the|giay to|\bqr\b)/.test(q)],
  ['sinh-ton', false, (q) => /(mach|huyet ap|nhiet do|sinh ton|nhip tho)/.test(q)
    && /(nhap|ghi|dien|do|chi so)/.test(q) && !/(loi|bi chan)/.test(q)],
  ['in-phieu', false, (q) => /\bin (to )?phieu\b/.test(q) && !/(tem|barcode|xet nghiem|ket qua|thuoc|chi dinh)/.test(q)],
  // "Danh sách bệnh nhân" trần là FAQ tranh chấp nhiều phân hệ, không
  // phải import: phải có đoàn/file/hàng loạt hoặc động từ đưa/nạp vào.
  ['import-ho-so', false, (q) => !/(lich hen|hen kham)/.test(q)
    && /(doan kham|file danh sach|danh sach (nhieu|cong nhan)|hang loat|nap.*ho so|dua.*danh sach|gui danh sach|import.*(ho so|danh sach|benh nhan))/.test(q)],
  ['tiep-nhan-lich-hen', true, (q) => (/(hen truoc|co hen|dat hen|hen tu|dung ngay|hen roi|da hen)/.test(q)
      && /(tiep nhan|den|nhan vao|hom nay|dung ngay)/.test(q))
    || (/lich hen/.test(q) && /(tiep nhan|hom nay den|den dung)/.test(q))],
  ['them-lich-hen-bn', false, (q) => !/(lich lam viec|lam viec bac si)/.test(q)
    && (/(hen|dat truoc|dat lich|ghi hen)/.test(q) && /(ngay khac|ngay toi|lich hen|den kham|toi kham|hen cho|ngay.*kham)/.test(q))],
  ['doi-phong-cong', true, (q) => (/(chuyen|doi)/.test(q) && /(phong khac|sang phong|qua phong)/.test(q))
    || (/phong/.test(q) && /(qua dong|dong|ban)/.test(q) && /(chuyen|doi)/.test(q))],
  ['chon-phong-cong', false, (q) => /(xep|dua|chon|phan)/.test(q)
    && /(vao phong|phong kham|phong bac si|dung phong)/.test(q) && !/(phong khac|qua phong)/.test(q)],
  ['tim-ho-so', false, (q) => (/(tim|tra)/.test(q) && /(ho so|nguoi cu|benh nhan cu|da tung|\bhs cu\b)/.test(q))
    || (/(da tung kham|tung dieu tri|kham o day)/.test(q) && /(tim|tra|ho so)/.test(q))],
  ['ket-ca', true, (q) => /(ket ca|chot ca|het ca|cuoi buoi|ket quay)/.test(q)],
  ['ky-so', false, (q) => /(ky dien tu|ky so|chu ky so)/.test(q)
    && !/(huy|cau hinh|xuat danh muc|ket qua xet nghiem|chan doan hinh anh)/.test(q)],
  ['bot22-tiep-nhan-bhyt', true, (q) => /(bhyt|the bao hiem)/.test(q)
    && (/(den kham|lan dau|dang ky|tiep nhan|mang the|den dang ky)/.test(q) || /^(benh nhan )?bhyt$/.test(q))
    && !/(het han|loi|sai the|khong hop le|kiem tra the|quet)/.test(q)],
  ['tiep-nhan-moi', false, (q) => (/(tiep nhan|dang ky)/.test(q) && /(moi|lan dau|chua co ho so)/.test(q))
    || (/(lan dau|chua co ho so)/.test(q) && /(dang ky|tiep nhan|quay|ho so)/.test(q))],
  ['h013-xn-tim-phieu', false, (q) => /(xem|tra|tim|o dau|dau)/.test(q) && /ket qua/.test(q) && /xet nghiem/.test(q) && !/\b(nhap|duyet|tra ket qua cho)\b/.test(q)],
  ['tiep-nhan-moi', false, (q) => /dang ky (kham|benh nhan|moi)/.test(q) && !/(lich|goi|khung gio|lam viec)/.test(q)],
  ['dashboard-chon-ky', false, (q) => /(so lieu|dashboard|bang dieu khien)/.test(q)
    && /(7 ngay|tuan truoc|tuan qua|thang truoc|thang nay|chon ky|khoang ngay|thay vi|sang xem|doi sang)/.test(q)],
  ['dashboard-xem', false, (q) => /(dashboard|bang dieu khien|so lieu tong hop)/.test(q)
    && /(xem|mo|tong hop|lanh dao|don vi)/.test(q)],
];
function intentById(id) {
  const lists = id.startsWith('admin-')
    ? (typeof ADMIN_INTENTS !== 'undefined' ? ADMIN_INTENTS : [])
    : (typeof STEP_INTENTS !== 'undefined' ? STEP_INTENTS : []);
  return lists.find((item) => item.id === id) || null;
}
// Câu hỏi vị trí thuần: bỏ cụm vị trí xong chỉ còn đúng tên một mục bản
// đồ (kể cả Admin, để người thường vẫn đi cổng cũ). Câu có động từ thao
// tác thật ("nhập kết quả xét nghiệm vào đâu") không phải vị trí thuần.
function pureMenuLocation(question) {
  const strip = (s) => ` ${noAccent(s).replace(/[^a-z0-9]+/g, ' ')} `
    .replace(/ (o dau|vao dau|nam o|nam cho nao|cho nao|muc nao|duong dan|chi duong|dieu huong|mo chuc nang|tim menu|tim chuc nang|vao menu|mo menu|highlight|tu mo|menu|cach vao|vao|nhu the nao|the nao|ra sao|nam|o) /g, ' ')
    .replace(/\s+/g, ' ').trim();
  const q = strip(question);
  if (!q) return false;
  const entries = [...MENU_MAP_ENTRIES,
    ...(typeof ADMIN_MENU_ENTRIES !== 'undefined' ? ADMIN_MENU_ENTRIES : [])];
  return entries.some((entry) => strip(entry.title) === q);
}
function matchNeedIntent(question) {
  if (clinicalTopic(question) || /msg\s?\d/i.test(question)) return null;
  if (pureMenuLocation(question)) return null;
  const q = needText(question);
  if (q.split(' ').length < 2) return null;
  // Ngữ cảnh phiên phân nhánh đối tượng chung trước luật rộng: đang ở
  // điều trị ngoại trú thì "cho làm xét nghiệm" là CLS ngoại trú; đang
  // ở xét nghiệm/CĐHA thì "trả kết quả" theo đúng phân hệ đó. Câu nêu
  // rõ phân hệ khác trong chính câu hỏi vẫn thắng ở các luật dưới.
  const family = chatContextFamily();
  if (family === 'h006' && !/(khi kham|luot kham|phong kham)/.test(q)
      && /(xet nghiem|can lam sang|chi dinh|sieu am|chup)/.test(q)
      && /(cho|chi dinh|lam them|tao)/.test(q) && !/ket qua/.test(q)) {
    return { intent: intentById('h006-chi-dinh-cls'), strong: true };
  }
  for (const [id, strong, when] of NEED_RULES) {
    if (!adminUnlocked() && lockedIntent(intentById(id))) continue;
    if (!when(q)) continue;
    const intent = intentById(id);
    if (intent) return { intent, strong };
  }
  return null;
}
// Đối tượng chung chưa đủ phân hệ: hỏi nhánh bằng nút ý định thật,
// không đoán bừa và không để kho dự phòng trả một thẻ lạc.
function needBranchResult(question) {
  const q = needText(question);
  // 1.9.2 XV: mơ hồ thật mới hỏi lại MỘT câu ngắn, chỉ thông tin còn
  // thiếu quan trọng nhất, kèm nút nhánh; trả lời ngắn sau đó được
  // tiếp nối bằng pendingBranches, không bắt nhắc lại câu đầu.
  if (/(chuyen|muon chuyen)/.test(q) && /(benh nhan|nguoi)/.test(q)
      && !/(phong|khoa|vien|tuyen|bac si|cong)/.test(q)) {
    // Kho có: chuyển phòng khám (H005), xử trí nhập viện/tới khoa từ
    // khám (H005; không có ý định chuyển khoa nội trú riêng), chuyển
    // viện (H005). Không bịa nhánh ngoài ba ý định này.
    return { kind: 'guide', status: 'ambiguous', ambiguous: true, title: 'Chuyển bệnh nhân',
      text: 'Anh/chị muốn chuyển phòng khám, tới khoa/nhập viện hay chuyển viện?',
      branchHead: 'Chọn một:',
      branches: [
        { label: 'Chuyển phòng khám khác', intentId: 'h005-chuyen-phong-kham-chinh-them', question: 'chuyển phòng khám' },
        { label: 'Tới khoa / nhập viện', intentId: 'h005-xu-tri-nhap-vien', question: 'xử trí nhập viện' },
        { label: 'Chuyển viện', intentId: 'h005-xu-tri-chuyen-vien', question: 'chuyển viện' }],
      pendingBranches: [
        { intentId: 'h005-chuyen-phong-kham-chinh-them', keys: 'phong' },
        { intentId: 'h005-xu-tri-nhap-vien', keys: 'khoa|nhap vien|noi tru' },
        { intentId: 'h005-xu-tri-chuyen-vien', keys: 'chuyen vien|tuyen tren|vien khac|^vien$' }] };
  }
  if (/(nhap|tra|gui|xem|duyet).*(ket qua)|ket qua.*(nhap|tra|gui|xem|duyet)/.test(q)
      && !/(xet nghiem|phim|hinh anh|sieu am|chup|mau|kham|luu)/.test(q)) {
    return { kind: 'guide', status: 'ambiguous', ambiguous: true, title: 'Kết quả cận lâm sàng',
      text: 'Kết quả xét nghiệm hay chẩn đoán hình ảnh ạ?',
      branchHead: 'Chọn một:',
      branches: [
        { label: 'Xét nghiệm', intentId: 'h013-xn-nhap-luu-ket-qua', question: 'nhập kết quả xét nghiệm' },
        { label: 'Chẩn đoán hình ảnh', intentId: 'h014-cdha-nhap-luu-ket-qua', question: 'nhập kết quả CĐHA' }],
      pendingBranches: [
        { intentId: 'h013-xn-nhap-luu-ket-qua', keys: 'xet nghiem|mau' },
        { intentId: 'h014-cdha-nhap-luu-ket-qua', keys: 'hinh anh|phim|sieu am|chup' }] };
  }
  if (/bao cao/.test(q) && /\b(xem|mo|lay|can|muon)\b/.test(q)
      && !/(xuat nhap ton|nhap xuat ton|thong tu|dashboard|so lieu|dong|them moi|tao|thiet ke|sua|xoa)/.test(q)) {
    return { kind: 'guide', status: 'ambiguous', ambiguous: true, title: 'Báo cáo',
      text: 'Anh/chị cần loại báo cáo nào dưới đây?',
      branchHead: 'Chọn một:',
      branches: [
        { label: 'Bảng số liệu tổng hợp', intentId: 'dashboard-xem', question: 'xem Dashboard' },
        { label: 'Xuất nhập tồn', intentId: 'faq-bao-cao-xuat-nhap-ton', question: 'báo cáo xuất nhập tồn' },
        { label: 'Liên thông thông tư 22', intentId: 'lt-bc-tt22', question: 'liên thông báo cáo thông tư 22' }],
      pendingBranches: [
        { intentId: 'dashboard-xem', keys: 'so lieu|tong hop|dashboard' },
        { intentId: 'faq-bao-cao-xuat-nhap-ton', keys: 'xuat nhap ton|ton kho|ton' },
        { intentId: 'lt-bc-tt22', keys: 'thong tu 22|lien thong|22' }] };
  }
  return null;
}

// ---- 1.9.2: ngữ cảnh nhiều lượt trong phiên chat (chỉ bộ nhớ) ----
// Chỉ nhớ ý định/tiêu đề/đường menu của đáp án gần nhất trong phiên
// panel này: không ghi storage, không dữ liệu bệnh nhân, không route
// hay popup, và KHÔNG đưa vào payload AI (askAi chỉ nhận đúng câu hỏi
// hiện tại). Xóa hội thoại là xóa ngữ cảnh; câu mới rõ ý định thoát
// ngữ cảnh cũ; không có ngữ cảnh thì hỏi rõ chứ không đoán.
let chatSessionContext = null;
let chatGeneration = 0;
function clearChatContext() {
  // Xóa hội thoại = hội thoại mới thật: bỏ ngữ cảnh đáp án, luồng đang
  // chờ (Nhờ admin/Admin học), câu đang active, chip đọc lỗi và lượt
  // đang xếp hàng của hội thoại cũ (test thật 1.9.19).
  chatGeneration += 1;
  chatSessionContext = null;
  supportFlow = null;
  wrongAnswerFlow = null;
  excludedIntentIds.clear();
  adminLearnFlow = null;
  adminLearnExpiredPending = false;
  activeChatQuestion = '';
  readErrorHintShown = false;
  activePanelNav = null;
}
function chatContextFamily() {
  const id = chatSessionContext?.intent?.id || '';
  if (/^xml-/.test(id)) return 'xml';
  if (/^h006-/.test(id)) return 'h006';
  if (/^h013-/.test(id)) return 'h013';
  if (/^h014-/.test(id)) return 'h014';
  if (/^badn-/.test(id)) return 'badn';
  if (/^(duoc|lt)-/.test(id)) return 'duoc';
  if (/^(h005|cv)-|^kham-/.test(id)) return 'kham';
  if (/^dashboard-/.test(id)) return 'dashboard';
  return id ? 'khac' : '';
}
function recordChatContext(result) {
  if (!result) return;
  if (result.pendingBranches?.length) {
    chatSessionContext = { ...(chatSessionContext || {}), pendingBranches: result.pendingBranches,
      admin: adminUnlocked() };
    return;
  }
  if (!result.intent && !result.menuPath?.length) return;
  if (!['answered', 'ambiguous'].includes(result.status)) return;
  // Đáp án Admin không được dùng lại khi phiên Admin đã khóa. stage:
  // start/opened/entered/saved để câu tiếp theo đi bước kế, không lặp.
  const same = Boolean(result.intent?.id) && chatSessionContext?.intent?.id === result.intent.id;
  chatSessionContext = { intent: result.intent || null, title: result.title || result.intent?.title || '',
    menuPath: result.menuPath || null, route: result.route || null, admin: adminUnlocked(),
    stage: result.contextStage || (same ? chatSessionContext.stage || 'start' : 'start') };
}
// Trả lời ngắn cho câu hỏi lại vừa rồi ("phòng khám", "XN", "chuyển
// viện"): chỉ khi khớp đúng một nhánh đang chờ và câu ngắn.
function pendingBranchResult(question) {
  const pending = chatSessionContext?.pendingBranches;
  if (!pending?.length || (chatSessionContext.admin && !adminUnlocked())) return null;
  const q = needText(question);
  if (q.split(' ').length > 8) return null;
  const hits = pending.filter((b) => new RegExp(b.keys).test(q));
  if (hits.length !== 1) return null;
  const intent = intentById(hits[0].intentId);
  return intent ? stepIntentResult(intent, 0, question) : null;
}
// Chặng kế trong cùng phân hệ khi câu nối tiếp chỉ nêu thao tác kế
// (vd đang sửa XML: "sửa đúng ô", "lưu lại", "ai đã sửa"; đang điều
// trị ngoại trú: "mở lại hồ sơ"). Chỉ trỏ ý định đã có trong kho.
function contextStageIntent(q) {
  const family = chatContextFamily();
  const pick = (id) => intentById(id);
  if (family === 'xml') {
    if (/(lich su|ai (da|tung) sua|\blog\b)/.test(q)) return pick('xml-log');
    if (/(sua|chinh).*(^| )o( |$)|o bi sai|dung o|cot.*sai/.test(q)) return pick('xml-sua-o');
    if (/luu lai|luu the nao|luu ra sao|(^| )luu( |$)/.test(q) && !/da luu/.test(q)) return pick('xml-luu');
    if (/truoc khi gui|kiem tra.*gui/.test(q)) return pick('xml-truoc-bhxh');
  }
  if (family === 'h006') {
    if (/mo lai/.test(q)) return pick('h006-mo-lai-benh-an');
    if (/(ket thuc|dong).*(ho so|benh an|dot)/.test(q)) return pick('h006-ket-thuc-benh-an');
  }
  if (family === 'badn') {
    if (/(dong|ket thuc)/.test(q)) return pick('badn-dong');
    if (/(tai kham|gan)/.test(q)) return pick('badn-tai-kham');
  }
  if (family === 'h013') {
    if (/(duyet|tra ket qua|gui ket qua)/.test(q)) return pick('h013-xn-duyet-tra-ket-qua');
    if (/(nhap|go|ghi).*ket qua/.test(q)) return pick('h013-xn-nhap-luu-ket-qua');
  }
  if (family === 'h014') {
    if (/(tra ket qua|gui ket qua|tra cho)/.test(q)) return pick('h014-cdha-tra-ket-qua');
    if (/(nhap|ghi|go).*(ket qua|mo ta|ket luan)/.test(q)) return pick('h014-cdha-nhap-luu-ket-qua');
  }
  return null;
}
const FOLLOWUP_SIGNALS = /(da mo (man hinh|duoc|roi)|mo man hinh roi|dang o man hinh|^vao roi$|vao duoc roi|khong thay nut|khong thay menu|nut do|da luu|luu roi|luu o dau|nut luu|bam luu|da nhap xong|nhap xong|da xong roi|tiep theo|roi sao nua|sao nua|buoc tiep|kiem tra ket qua|khong co quyen|chon nham|muon sua lai|sua lai the nao|muon huy|huy the nao|^(roi|sau do|tiep theo|da roi|xong roi|vao roi|nhap xong)$)/;
function contextFollowupResult(question) {
  const q = needText(question);
  const ctx = chatSessionContext;
  const stage = ctx ? contextStageIntent(q) : null;
  if (stage && (FOLLOWUP_SIGNALS.test(q) || q.split(' ').length <= 12)) {
    return stepIntentResult(stage, 0, question);
  }
  if (!FOLLOWUP_SIGNALS.test(q)) return null;
  if (!ctx || (ctx.admin && !adminUnlocked())) {
    return { kind: 'guide', status: 'ambiguous', ambiguous: true,
      text: 'Anh/chị đang làm chức năng nào ạ?' };
  }
  const intent = ctx.intent;
  const title = ctx.title || intent?.title || 'chức năng đang nói';
  const base = intent ? stepIntentResult(intent, 0, question)
    : { menuPath: ctx.menuPath, route: ctx.route, title, kind: 'guide' };
  let text;
  if (/khong co quyen/.test(q)) {
    text = `Anh/chị đang nói về ${title}. Nếu tài khoản không mở được chức năng này, đó thường là quyền của tài khoản hoặc điều kiện của hồ sơ; chatbot không cấp quyền và không hướng dẫn vượt quyền. Anh/chị liên hệ quản trị HIS của đơn vị, nêu đúng tên chức năng và thông báo đang hiện (che dữ liệu bệnh nhân).`;
  } else if (/(khong thay nut|khong thay menu|nut do)/.test(q)) {
    const menu = base.menuPath?.length ? numberedSteps(menuLevelSteps(base.menuPath)).join('\n') + '\n' : '';
    text = `Anh/chị đang nói về ${title}. Anh/chị kiểm tra lại đúng đường menu trước:\n${menu}Vẫn không thấy nút thì kiểm tra đã chọn đúng bệnh nhân/hồ sơ hoặc phiếu và trạng thái của hồ sơ đó chưa; một số nút chỉ hiện khi đủ điều kiện. Vẫn không có thì tài khoản có thể chưa được cấp chức năng này; anh/chị liên hệ quản trị HIS của đơn vị.`;
  } else if (/chon nham/.test(q)) {
    text = `Anh/chị đang nói về ${title}. Nếu chưa lưu, anh/chị dừng nhập, quay lại danh sách và chọn lại đúng bệnh nhân/hồ sơ rồi đối chiếu kỹ trước khi làm tiếp. Nếu đã lưu, không tự xóa hay tạo hồ sơ trùng để né; anh/chị ghi lại thông báo đang hiện (che dữ liệu bệnh nhân) và liên hệ quản trị HIS của đơn vị để xử lý đúng quy trình của chức năng này.`;
  } else if (/(muon sua lai|sua lai|muon huy|huy the nao)/.test(q)) {
    text = `Anh/chị đang nói về ${title}. Anh/chị mở lại đúng hồ sơ/phiếu từ danh sách: màn hình còn cho sửa thì sửa đúng phần sai rồi kiểm tra lại trước khi lưu; đã duyệt, đã gửi hoặc màn hình khóa thì dừng lại và liên hệ quản trị HIS của đơn vị, không tạo bản trùng. Anh/chị cho tôi biết hồ sơ đang ở trạng thái nào, tôi đối chiếu tiếp.`;
  } else if (intent?.steps?.length && !intent.clarify && !intent.shared) {
    // XV: đi bước tiếp, không lặp toàn bộ. Tách phần form của đúng ý
    // định thành nhập liệu / lưu / kiểm tra theo chính chữ trong kho;
    // "vào rồi" -> phần nhập, "nhập xong" -> lưu, "lưu ở đâu" -> chỉ
    // nút lưu + kiểm tra, "đã lưu" -> chỉ kiểm tra.
    const form = stepIntentResult(intent, intent.menuSteps || 1, question);
    const lines = form.text.split('\n').filter((l) => /^Bước \d+\./.test(l))
      .map((l) => l.replace(/^Bước \d+\. /, ''));
    let saveAt = lines.map((l, i) => (/Lưu/.test(l) ? i : -1)).filter((i) => i >= 0).at(-1);
    if (saveAt === undefined) saveAt = lines.length - 1;
    const check = (form.text.split('\n').find((l) => /^Kiểm tra kết quả:/.test(l))
      || 'Kiểm tra kết quả: xem thông báo trên màn hình và đối chiếu lại đúng hồ sơ, phiếu hoặc danh sách vừa thao tác.').replace(/^Kiểm tra kết quả:/, 'Kiểm tra:');
    let stage, parts;
    if (/(da luu|luu roi|kiem tra ket qua)/.test(q) && !/luu o dau|nut luu/.test(q)) {
      stage = 'saved'; parts = [check];
    } else if (/luu o dau|nut luu|bam luu/.test(q)) {
      stage = 'entered'; parts = [...numberedSteps([lines[saveAt]]), check];
    } else if (/nhap xong/.test(q)) {
      stage = 'entered'; parts = [...numberedSteps(lines.slice(saveAt)), check];
    } else if (/(vao roi|vao duoc|da mo|mo man hinh|dang o man hinh)/.test(q)) {
      stage = 'opened'; parts = numberedSteps(lines.slice(0, saveAt).length ? lines.slice(0, saveAt) : lines);
    } else {
      // "Tiếp theo?" trần: tiến một chặng từ stage đang nhớ.
      const cur = ctx.stage || 'start';
      if (cur === 'opened') { stage = 'entered'; parts = [...numberedSteps(lines.slice(saveAt)), check]; }
      else if (cur === 'entered' || cur === 'saved') { stage = 'saved'; parts = [check]; }
      else { stage = 'opened'; parts = numberedSteps(lines.slice(0, saveAt).length ? lines.slice(0, saveAt) : lines); }
    }
    text = parts.join('\n');
    return { ...form, text, html: richText(text), status: 'answered', contextStage: stage,
      hasSteps: /(^|\n)Bước 1\./.test(text) };
  } else if (intent?.clarify) {
    text = `Anh/chị đang nói về ${title}. ${intent.text || ''}`;
  } else {
    const menu = base.menuPath?.length ? '\n' + numberedSteps(menuLevelSteps(base.menuPath)).join('\n') : '';
    text = `Anh/chị đang nói về ${title}.${menu}\nAnh/chị hỏi cụ thể thao tác cần làm trong form để tôi hướng dẫn tiếp, tôi không tự viết bước form chưa có trong kho.`;
  }
  return { ...base, text, html: richText(text), status: 'answered',
    kind: base.kind || 'guide', hasSteps: /(^|\n)Bước 1\./.test(text) };
}

// 1.9.12: kiến thức Admin đã duyệt trong Sheet, đồng bộ qua relay mỗi
// khi mở panel + 15 phút (approved-knowledge.js). Khớp chắc câu hỏi/từ
// khóa mới trả, trước FAQ/KB/Smart Menu/AI nhưng sau cổng lâm sàng và
// audience. Hướng dẫn giữ nguyên Bước/Lưu ý Admin ghi; chưa có Bước thì
// tách dòng/câu thành Bước, không bịa menu: chỉ gắn điều hướng khi đường
// menu khớp đúng một mục bản đồ đã xác minh mà người hỏi được thấy.
function approvedKnowledgeResult(question, admin) {
  const items = globalThis.HisApprovedKnowledge?.getItems?.() || [];
  if (!items.length) return null;
  const q = normalizeQuestion(question);
  const qWords = chatbotWords(question);
  if (!q || qWords.length < 2) return null;
  let best = null;
  for (const item of items) {
    const phrases = [item.question,
      ...String(item.keywords || '').split(/[,;\n]/)]
      .map((x) => normalizeQuestion(x)).filter((x) => x.length >= 8);
    let score = 0;
    for (const phrase of phrases) {
      if (q === phrase) score = Math.max(score, 100);
      else if (q.includes(phrase) || phrase.includes(q)) score = Math.max(score, 80);
      else {
        const pWords = chatbotWords(phrase);
        if (pWords.length >= 3) {
          const hit = pWords.filter((w) => qWords.includes(w)).length;
          if (hit / pWords.length >= 0.8 && hit >= 3) {
            score = Math.max(score, 60 + hit);
          }
        }
      }
    }
    if (score && (!best || score > best.score)) best = { item, score };
  }
  if (!best) return null;
  const guide = String(best.item.guide || '').trim();
  const lines = guide.split(/\n+/).map((x) => x.trim()).filter(Boolean);
  let text;
  if (lines.some((line) => /^Bước\s+\d+/i.test(line))) {
    text = lines.join('\n');
  } else {
    const notes = lines.filter((line) => /^Lưu ý:/i.test(line));
    const steps = lines.filter((line) => !/^Lưu ý:/i.test(line))
      .flatMap((line) => splitSentences(line.replace(/^(?:\d+[.)]|[-•])\s*/, '')));
    text = [...steps.map((step, i) => `Bước ${i + 1}. ${step}`), ...notes].join('\n');
  }
  let menuPath; let route;
  const menuParts = String(best.item.menu || '').split(/→|>/)
    .map((x) => x.trim()).filter(Boolean);
  if (menuParts.length) {
    const entry = visibleMenuEntries(admin).find((e) =>
      Array.isArray(e.menuPath)
      && e.menuPath.join('→') === menuParts.join('→'));
    if (entry) { menuPath = entry.menuPath; route = entry.route; }
  }
  return { text, kind: 'guide', status: 'answered', hasSteps: true,
    approvedKnowledge: true, approvedId: best.item.id, menuPath, route };
}

function chatbotAnswerDetailed(question, forcedKind) {
  const result = withAnswerStatus(chatbotAnswerDetailedInner(question, forcedKind));
  if (result?.text) {
    result.text = scrubAnswerText(result.text)
      || 'Chưa có hướng dẫn cho thao tác này. Anh/chị liên hệ quản trị HIS của đơn vị để được hỗ trợ.';
    if (result.title) result.title = scrubAnswerTitle(result.title);
    if (result.html && !result.html.includes('ans-title')) result.html = richText(result.text);
  }
  // Chỉ câu người dùng thật (không forcedKind nội bộ/tra cứu menu/lỗi
  // popup) mới cập nhật ngữ cảnh phiên.
  if (!forcedKind) recordChatContext(result);
  return result;
}
function chatbotAnswerDetailedInner(question, forcedKind) {
  if (!forcedKind) { const small = smalltalkResult(question); if (small) return small; }
  if (clinicalDecision(question)) {
    return { status: 'blocked', kind: 'guide', refused: true,
      text: 'Chatbot chỉ hỗ trợ thao tác phần mềm HIS, không chẩn đoán, không tư vấn thuốc, liều hay quyết định lâm sàng. Anh/chị hỏi cách nhập hoặc thao tác trên màn hình, tôi hướng dẫn từng bước.' };
  }
  if (forcedKind !== 'error') { const prescription = barePrescriptionResult(question); if (prescription) return prescription; }
  const admin = adminUnlocked();
  const preIntent = matchStepIntent(question, forcedKind);
  // Audience trước mọi kho; xem audienceGate.
  const gate = audienceGate(question, forcedKind, preIntent);
  if (gate?.result) return gate.result;
  if (gate?.intentOnly && !/msg\s?\d/i.test(question)) {
    return stepIntentResult(gate.intentOnly, 0, question);
  }
  // Kiến thức đã duyệt thắng kho cũ/Smart Menu/AI khi khớp chắc.
  const approved = approvedKnowledgeResult(question, admin);
  if (approved) return approved;
  // 1.9.2: nhu cầu công việc rõ (động từ + đối tượng) tới ý định chọn
  // lọc trước vị trí menu/FAQ/KB; ý định cũ khớp khác chỉ bị ghi đè khi
  // luật strong. Câu nối tiếp không ý định rõ mới dùng ngữ cảnh phiên;
  // đối tượng chung chưa rõ phân hệ thì hỏi nhánh. Mã MSG và câu lỗi
  // cưỡng bức giữ nguyên đường cũ.
  if (forcedKind !== 'error' && !/msg\s?\d/i.test(question)) {
    if (!forcedKind) { const pending = pendingBranchResult(question); if (pending) return pending; }
    const need = matchNeedIntent(question);
    const oldIntent = preIntent || (admin ? matchAdminIntent(question) : null);
    if (need && (!oldIntent || oldIntent.id === need.intent.id || need.strong)
        && (admin || !lockedIntent(need.intent))
        && (admin || !strongRestrictedTopic(question) || need.intent.allowRestricted)
        && (admin || !isSystemError(question) || need.intent.allowSystem)) {
      return stepIntentResult(need.intent, 0, question);
    }
    if (!forcedKind && !oldIntent) {
      const followup = contextFollowupResult(question);
      if (followup) return followup;
      const branch = needBranchResult(question);
      if (branch) return branch;
    }
  }
  // Hỏi vị trí/tìm menu trực tiếp với menuPath chắc chắn: trả ngay từng
  // cấp menu, không để ý định khớp nhầm (vd "Sửa thông tin file XML ở
  // đâu" từng ra Sửa hành chính), FAQ hay kho dự phòng che mất vị trí.
  // Câu lỗi cưỡng bức và mã MSG không đi đường này.
  if (forcedKind !== 'error') {
    const location = verifiedMenuLocation(question);
    // 1.9.5: ý định cụ thể đã khớp và nav đúng chính menu đó thì giữ ý
    // định (đã gồm từng cấp menu + bước form), vd "bệnh án chi tiết
    // điều trị ngoại trú ở đâu" không bị rút thành menu chung Điều trị
    // ngoại trú. Ý định khớp nhầm khác đường menu vẫn thua vị trí như cũ.
    if (location && preIntent?.steps?.length && !preIntent.clarify
        && intentNav(preIntent)?.menuPath?.join('→') === location.menuPath.join('→')
        && (admin || !lockedIntent(preIntent))
        && (admin || !strongRestrictedTopic(question) || preIntent.allowRestricted)
        && (admin || !isSystemError(question) || preIntent.allowSystem)) {
      return stepIntentResult(preIntent, 0, question);
    }
    if (location) return menuGuideResult(location, question, true);
  }
  // Mã MSG nêu rõ thắng FAQ; FAQ là hướng dẫn nên không trả khi người
  // dùng đã nói rõ đang gặp lỗi. 1.9.3: câu nêu rõ thao tác và ý định
  // chọn lọc có chính mã đó trong pattern (vd kháng sinh đồ + MSG3088)
  // thì ý định thắng; tra mã trần/mã + "là gì" vẫn ra thẻ MSG như cũ.
  if (/msg\s?\d/i.test(question) && forcedKind !== 'guide') {
    const code = (String(question).toLowerCase().match(/msg\s?0*(\d+)/) || [])[1];
    const rest = normalizeQuestion(question).replace(/msg\s?0*\d+/, ' ').trim();
    if (preIntent?.steps?.length && code && rest.length >= 12
        && (preIntent.patterns || []).join(' ').includes(`msg${code}`)) {
      return stepIntentResult(preIntent, 0, question);
    }
    const coded = matchHisMessage(question);
    if (coded) return msgResult(coded);
    if (coded === null && !preIntent) return { kind: 'error', status: 'miss', text: 'Chưa có hướng dẫn cho mã MSG này. Anh/chị gửi nguyên văn thông báo đã che dữ liệu bệnh nhân, hoặc ghi mã MSG, chức năng và bước thao tác để chuyển hỗ trợ.' };
  }
  const faqHit = forcedKind === 'error' ? null : matchFaqBank(question, admin);
  if (faqHit?.faqDisputed) {
    // Khóa tranh chấp: ý định khớp (kèm nav đã xác minh nếu có) thắng,
    // không có ý định mới hỏi chọn phân hệ.
    if (preIntent) return stepIntentResult(preIntent, 0, question);
    const adminIntent = admin ? matchAdminIntent(question) : null;
    if (adminIntent) return stepIntentResult(adminIntent, 0, question);
    return faqHit;
  }
  // FAQ không nuốt điều hướng: thừa hưởng nav đã xác minh của ý định khớp.
  // Riêng FAQ chọn bằng tiêu đề đầy đủ (nút chọn phân hệ) thì tên phân hệ
  // có thể làm ý định chung khớp nhầm, nên chỉ nhận menu khớp đủ tên.
  if (faqHit) {
    // FAQ không có bước thật (thẻ "chưa có đủ các bước") không được che
    // ý định hướng dẫn có bước đã khớp cùng câu hỏi. Chỉ nhận ý định
    // hướng dẫn có bước, qua đúng cổng phân quyền như đường ý định ở
    // dưới, và nếu câu hỏi khớp chắc một menu đã xác minh thì nav của
    // ý định (khi có) phải đúng menu đó, tránh ý định chung khớp nhầm
    // tên phân hệ. FAQ có bước thật vẫn giữ nguyên vì cụ thể hơn.
    if (!faqHit.hasSteps && faqHit.status === 'answered' && preIntent) {
      const base = preIntent.baseIntent && typeof STEP_INTENTS !== 'undefined'
        ? STEP_INTENTS.find((item) => item.id === preIntent.baseIntent) || preIntent : preIntent;
      const entries = visibleMenuEntries(admin);
      const menu = verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
      const nav = intentNav(base);
      if (!base.clarify && base.steps?.length && intentKind(base) === 'guide'
          && (admin || !matchAdminIntent(question, true))
          && (admin || !strongRestrictedTopic(question) || base.allowRestricted)
          && (admin || !isSystemError(question) || base.allowSystem)
          && (!menu || !nav || nav.menuPath.join('→') === menu.menuPath.join('→'))) {
        return stepIntentResult(base, 0, question);
      }
    }
    const withIntent = faqHit.faqByTitle ? faqHit
      : withVerifiedNav(faqHit, question, forcedKind, preIntent);
    if (withIntent.menuPath?.length) return withIntent;
    const entries = visibleMenuEntries(admin);
    const menu = verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
    return menu ? { ...withIntent, menuPath: menu.menuPath, route: menu.route } : withIntent;
  }
  if (preIntent && preIntent.id.startsWith('bot22-') && !/msg\s?\d/i.test(question)
      && (admin || !strongRestrictedTopic(question) || preIntent.allowRestricted)) {
    return stepIntentResult(preIntent, 0, question);
  }
  // Ý định chọn lọc có bước thắng khớp mờ nội dung MSG (vd ICD không
  // khớp đối tượng KCB); mã MSG nêu rõ đã xử lý ở trên.
  const msg = forcedKind === 'guide' || (preIntent?.steps?.length && !/msg\s?\d/i.test(question))
    ? undefined : matchHisMessage(question);
  if (msg) return msgResult(msg);
  if (msg === null && !matchStepIntent(question, forcedKind)) return { kind: 'error', text: 'Chưa có hướng dẫn cho mã MSG này. Anh/chị gửi nguyên văn thông báo đã che dữ liệu bệnh nhân, hoặc ghi mã MSG, chức năng và bước thao tác để chuyển hỗ trợ.' };
  if (admin && forcedKind !== 'error') {
    const adminIntent = matchAdminIntent(question);
    // Câu nêu rõ "cấu hình" tới ý định cấu hình chọn lọc; tham số trần
    // (chỉ tên tham số) vẫn ra thẻ tham số như cũ.
    if (adminIntent && /cau hinh/.test(noAccent(question))) {
      return stepIntentResult(adminIntent, 0, question);
    }
    const param = matchHisParam(question);
    if (param) return paramResult(param);
    if (adminIntent) return stepIntentResult(adminIntent, 0, question);
  }
  const bare = BARE_TOPICS[normalizeQuestion(question)];
  if (bare === 'tiep-nhan-moi' && !forcedKind) {
    const branch = STEP_INTENTS.find((item) => item.id === 'bot22-tiep-nhan-phan-nhanh');
    if (branch) return stepIntentResult(branch, 0, question);
  }
  if (bare && !forcedKind) {
    return { ambiguous: true, question, text: 'Anh/chị cần cách thao tác hay đang gặp lỗi ở phần này?' };
  }
  if (bare && forcedKind === 'error') {
    return { kind: 'error', text: 'Tôi chưa có hướng dẫn lỗi này. Anh/chị gửi nguyên văn thông báo lỗi, đã che dữ liệu bệnh nhân, tôi kiểm tra tiếp.' };
  }
  let intent = bare && forcedKind === 'guide'
    ? STEP_INTENTS.find((item) => item.id === bare)
    : matchStepIntent(question, forcedKind);
  // Admin hỏi tham số/cấu hình BADN phải xuống kho, không kẹt ý định
  // bắt-tất-cả "ngoài tài liệu" của người dùng cuối.
  if (admin && intent?.id === 'badn-ngoai-tai-lieu' && restrictedTopic(question)) intent = null;
  if (intent && (admin || !matchAdminIntent(question, true)) && (admin || !strongRestrictedTopic(question) || intent.allowRestricted)
      && (admin || !isSystemError(question) || intent.allowSystem)) return stepIntentResult(intent, 0, question);
  if (!admin && isSystemError(question) && /loi|khong|mat|cham/.test(noAccent(question))) {
    return { text: VNPT_SUPPORT_TEXT, kind: 'error' };
  }
  const topic = admin ? null : restrictedTopic(question);
  if (topic === 'account-help') {
    return { text: 'Bạn liên hệ quản trị viên HIS của đơn vị để được hỗ trợ đăng nhập/reset mật khẩu nhé. Không chia sẻ mật khẩu của mình cho người khác. Chatbot này chỉ hướng dẫn thao tác nghiệp vụ cho người dùng cuối.' };
  }
  if (topic === 'restricted') {
    return { text: LOCKED_TEXT };
  }
  // Câu một từ còn lại tới đây là chưa khớp ý định/MSG/FAQ/tên rõ nghĩa:
  // hỏi lại kèm chức năng menu đã xác minh, không tự tin trả thẻ kho chung.
  // "lỗi" giữ đường lỗi; mã MSG và câu rõ đã được xử lý ở trên.
  const shortTokens = normalizeQuestion(question).split(/[^a-z0-9]+/).filter(Boolean);
  if (shortTokens.length === 1 && shortTokens[0] !== 'loi' && !/^msg\d+$/.test(shortTokens[0])) {
    const entries = visibleMenuEntries(admin);
    const clarify = [...new Set(entries
      .filter((entry) => chatbotWords(noAccent(entry.title).replace(/\bbenh nhan\b/g, ' ')).includes(shortTokens[0]))
      .map((entry) => entry.title))].slice(0, 3);
    return { kind: forcedKind || 'guide', status: 'ambiguous', clarify,
      text: clarify.length
        ? 'Câu hỏi còn ngắn nên chưa rõ ý. Anh/chị muốn hướng dẫn mục nào dưới đây?'
        : 'Câu hỏi còn ngắn nên chưa rõ ý. Anh/chị gõ thêm tên chức năng hoặc thao tác cần làm nhé.' };
  }
  const q = noAccent(question);
  const words = chatbotWords(question);
  const results = [];

  // Curated FAQ entries: a matched multi-word key is a strong signal,
  // a single generic word (e.g. "lỗi", "cài") must not hijack a
  // detailed guidance question. Checklist stubs only point at a
  // document name, so they rank below real content.
  for (const item of CHATBOT_KB) {
    if (!item || !item.keys) continue;
    // Khóa của mục cũng là tiêu đề: mục "import danh mục/quản lý khoa"
    // không được lọt chỉ vì câu trả lời không chứa chữ "cấu hình".
    if (!admin && isRestrictedEntry(item.keys.join(' '), item.answer)) continue;
    let score = 0;
    for (const key of item.keys) {
      const k = noAccent(key);
      if (!q.includes(k)) continue;
      const keyWords = k.split(/[^a-z0-9]+/).filter(Boolean).length;
      score = Math.max(score, keyWords >= 2 ? 30 + keyWords * 4 : (words.length <= 2 ? 14 : 6));
    }
    const isStub = item.answer.startsWith('Tài liệu liên quan:');
    if (!score && isStub) {
      const keyWordSet = new Set(item.keys.flatMap((key) => chatbotWords(key)));
      const overlap = words.filter((word) => keyWordSet.has(word)).length;
      if (overlap >= 2 && words.length && overlap / words.length >= 0.5) score = 18;
    }
    if (!score) continue;
    results.push({ title: null, answer: item.answer, menuPath: item.menuPath, route: item.route, matched: words.length, score: isStub ? Math.min(score, 18) : score });
  }

  // Cache bản không dấu của kho để mỗi câu hỏi không chuẩn hóa lại
  // toàn bộ tài liệu (tăng tốc rõ rệt khi kho lớn).
  if (!chatbotAnswerDetailed._docCache) chatbotAnswerDetailed._docCache = new WeakMap();
  const docCache = chatbotAnswerDetailed._docCache;
  for (const doc of (typeof CHATBOT_DOCS !== 'undefined' ? CHATBOT_DOCS : [])) {
    if (!admin && entryLocked(doc)) continue;
    let norm = docCache.get(doc);
    if (!norm) {
      const title = noAccent(doc.title);
      norm = { title, body: noAccent(doc.answer),
        titleWords: new Set(title.split(/[^a-z0-9]+/).filter(Boolean)) };
      docCache.set(doc, norm);
    }
    const { title, body, titleWords } = norm;
    let score = 0;
    let matched = 0;
    for (const word of words) {
      if (titleWords.has(word)) { score += 8; matched += 1; }
      else if (title.includes(word)) { score += 5; matched += 1; }
      else if (body.includes(word)) { score += 2; matched += 1; }
    }
    if (words.length && matched === words.length) score += 6;
    if (q.length > 8 && title.includes(q)) score += 25;
    // Topic affinity: a question naming the topic should land in that
    // topic's detailed guide, not a generic merged-guide section.
    if (words.includes('duoc') && doc.source === 'Hướng dẫn sử dụng luồng Dược') score += 12;
    if (q.includes('cap phat') && title.includes('duyet phat thuoc')) score += 30;
    if (q.includes('cap phat') && title.includes('duyet thuoc')) score += 12;
    if (q.includes('tiep nhan') && doc.source === 'Tiếp nhận bệnh nhân (H004001)') score += 8;
    if ((q.includes('benh an dai ngay') || words.includes('badn')) && doc.source === 'HDSD Bệnh án dài ngày VNPT HIS 4.0') score += 18;
    if (words.includes('mo') && title.includes('khoi tao')) score += 10;
    if ((q.includes('hoa don dien tu') || words.includes('hddt')) && doc.source === 'HDSD Gửi và phát hành HĐĐT riêng (Thu viện phí)') score += 14;
    if (q.includes('gui va phat hanh') && title.includes('gui va phat hanh')) score += 15;
    if ((q.includes('chua phat hanh') || q.includes('chi gui')) && title.includes('chua phat hanh')) score += 15;
    if (q.includes('goi ke nhanh') && doc.source === 'HDSD Gói kê nhanh CLS') score += 18;
    const subsection = title.match(/·\s*(\d+)\./);
    if (subsection && Number(subsection[1]) >= 8 && words.length <= 5) score -= 22;
    if (titleWords.size > words.length * 3 + 4) score -= Math.min(18, titleWords.size - words.length * 3);
    if (q.includes('tiep nhan') && title.includes('quy trinh tiep nhan benh nhan chuan')) score += 28;
    if (q.includes('tiep nhan') && title === 'tiep nhan va dang ky kham') score += 22;
    if (!q.includes('chi dinh') && title.includes('chi dinh dich vu khac')) score -= 30;
    if (score > 0) results.push({ title: doc.title, answer: doc.answer, source: doc.source, menuPath: doc.menuPath, route: doc.route, matched, score });
  }

  const menuEntries = visibleMenuEntries(admin);
  // Chỉ mục menu đã xác minh chắc chắn mới vào kết quả/gắn nút.
  const verifiedMenu = verifiedMenuForQuestion(q, words, menuEntries);
  if (verifiedMenu) {
    const title = noAccent(verifiedMenu.title);
    let score = 0; let matched = 0;
    for (const word of words) {
      if (title.includes(word)) { score += 9; matched += 1; }
    }
    const asksLocation = MENU_LOCATION_SIGNALS.test(q.replace(/[^a-z0-9]+/g, ' ').trim());
    if (VERIFIED_MENU_SYNONYMS.some(([phrase, name]) => q.includes(phrase) && name === verifiedMenu.title)) score += 30;
    if (asksLocation) score += 25;
    if (admin && title.length > 8 && q.includes(title)) score += 20;
    results.push({ title: verifiedMenu.title, answer: verifiedMenu.answer, source: 'Bản đồ menu HIS', menuEntry: verifiedMenu, menuPath: verifiedMenu.menuPath, route: verifiedMenu.route, matched: Math.max(matched, Math.min(words.length, 2)), score: Math.max(score, 18) });
  }

  results.sort((a, b) => b.score - a.score);
  const best = results[0];
  const matchedRatio = best && words.length ? (best.matched || 0) / words.length : 0;
  if (!best || best.score < 12 || (matchedRatio < 0.6 && best.score < 34)) {
    if ((forcedKind || classifyQuestion(question, null)) === 'error') {
      return { kind: 'error', text: 'Tôi chưa có hướng dẫn lỗi này. Anh/chị gửi nguyên văn thông báo lỗi, đã che dữ liệu bệnh nhân, tôi kiểm tra tiếp.' };
    }
    const clarify = [...new Set(results.filter((r)=>r.title).map((r)=>r.title))].slice(0,3);
    // Khớp yếu trong kho không phải lựa chọn rõ: đây là miss thật để ghi
    // hàng chờ và tự chuyển AI (gợi ý chỉ còn là dự phòng khi AI lỗi/chưa
    // cấu hình). Hỏi lại chỉ giữ cho câu quá ngắn, FAQ tranh chấp và ý
    // định phân nhánh rõ ở các nhánh trên.
    return { kind: 'guide', status: 'miss', clarify, text: clarify.length ? 'Câu hỏi chưa rõ, bạn muốn hướng dẫn đúng mục nào dưới đây? Bấm chọn một mục, tôi hướng dẫn chi tiết ngay.' : 'Câu hỏi chưa rõ. Bạn cho tôi biết thêm: bạn đang ở chức năng nào, muốn thao tác gì, hay đang gặp lỗi gì?' };
  }
  const kind = forcedKind || (admin && best.menuPath && /(o dau|vao dau|nam o|duong dan)/.test(q)
    ? 'guide' : classifyQuestion(question, null));
  if (kind === 'error' && (best.score < 34 || !/(loi|canh bao|khong|trung|bi chan|het han)/.test(noAccent(`${best.title || ''} ${best.answer}`)))) {
    return { kind, text: 'Tôi chưa có hướng dẫn lỗi này. Anh/chị gửi nguyên văn thông báo lỗi, đã che dữ liệu bệnh nhân, tôi kiểm tra tiếp.' };
  }
  // Mục bản đồ menu thắng điểm trong kho dự phòng (kể cả câu không có
  // chữ "ở đâu", vd "mở Duyệt bảo hiểm") cũng là đáp án vị trí: từng cấp
  // menu, không trình bày câu "nằm ở menu A → B" ghi sẵn trong dữ liệu
  // như tài liệu KB.
  if (best.menuEntry) return menuGuideResult(best.menuEntry, question, true);
  const short = shortKbParts(best);
  let menuPath = best.menuPath; let route = best.route;
  if (!menuPath) {
    const nav = verifiedIntentNav(question, forcedKind, preIntent)
      || (verifiedMenu ? { menuPath: verifiedMenu.menuPath, route: verifiedMenu.route } : null);
    if (nav) { menuPath = nav.menuPath; route = nav.route; }
  }
  // KB có bước thật + nav đã xác minh: chỉ tách từng cấp khi một bước
  // chứa đúng toàn bộ đường menu đó ngay đầu bước. Bước tài liệu bị
  // cắt/trộn, mũi tên trong form (ba chấm, tab, kết quả) hay đường menu
  // chỉ ở dòng Đường dẫn thì giữ nguyên, không đoán là cùng đường.
  const kbSteps = (menuPath && expandStepsForMenu(short.steps, menuPath, true)?.steps) || short.steps;
  // Không hiện dòng "Đường dẫn:" thô trích tài liệu (489/1.015 doc có,
  // nhiều dòng bị cắt 120 ký tự, trộn thao tác form hoặc khác nhãn bản
  // đồ đã khảo sát): vị trí chỉ từ menuPath chắc chắn/bước đã tách.
  let text = [best.title, short.summary,
    ...numberedSteps(kbSteps)].filter(Boolean).join('\n');
  if (!short.steps.length) text += '\nChưa có hướng dẫn chi tiết cho mục này. Anh/chị hỏi cụ thể thao tác cần làm.';
  return { text, html: formatKbAnswer(best, kbSteps), menuPath, route, title: best.title, kind, status: 'answered', hasSteps: Boolean(short.steps.length) };
}

function chatbotAnswer(question) {
  return chatbotAnswerDetailed(question).text;
}

function navMode() {
  const select = document.getElementById('nav-mode');
  return select && select.value === 'auto-open' ? 'auto-open' : 'highlight';
}

// Trạng thái điều hướng hiện ngay trong thẻ trả lời, không thêm
// bong bóng chat mới chỉ để mô tả đang mở/đang chỉ đường.
let activePanelNav = null; // {id, ui, path}
let navSequence = 0;
function navDisplayLabel(path, index) {
  const label = path[index];
  // Tên lặp lại: menu cha có mũi tên, mục lá ghi rõ là menu con.
  if (path.filter((item) => item === label).length < 2) return label;
  return index < path.length - 1 ? `${label} ▸` : `${label} (menu con)`;
}
function renderNavProgress(ui, path, index, status) {
  if (!ui?.progress || !Array.isArray(path) || !path.length) return;
  const total = path.length;
  const done = status === 'done';
  const halted = status === 'error' || status === 'stopped';
  const current = done ? total - 1 : Math.min(Math.max(index || 0, 0), total - 1);
  const shown = done ? total : current + 1;
  ui.lastIndex = current;
  // 1.9.9 chốt cuối: hoàn thành giữ mốc cuối/đèn tắt khoảng 2 giây rồi
  // tự đóng; nút Đóng đóng sớm. Lỗi/dừng có Đóng rõ và tự đóng sau
  // 8 giây đủ đọc, không treo vô hạn. Đóng chỉ ẩn hộp, không xóa đáp án.
  const terminal = done || halted;
  const progressKey = `${path.join('>')}|${current}|${status}`;
  if (!terminal) ui._navProgressClosedKey = '';
  ui.progress.hidden = terminal && ui._navProgressClosedKey === progressKey;
  if (ui._navProgressTimer) { clearTimeout(ui._navProgressTimer); ui._navProgressTimer = null; }
  // Lỗi điều hướng ở phiên Admin: giữ hộp để bấm Chép chẩn đoán menu
  // ngay tại trạng thái lỗi (không tự đóng sau 8 giây như thường).
  const adminError = status === 'error' && adminUnlocked();
  if (done) {
    // Hoan thanh la tat hop tien trinh ngay, khong treo cho.
    ui._navProgressClosedKey = progressKey;
    ui.progress.hidden = true;
  } else if (terminal && !ui.progress.hidden && !adminError) {
    ui._navProgressTimer = setTimeout(() => {
      ui._navProgressTimer = null;
      ui._navProgressClosedKey = progressKey;
      ui.progress.hidden = true;
    }, 8000);
  }
  // Chot 18/12/2026 12:40: bo xe cap cuu/timeline tu chay. Panel chi
  // hien dang o buoc may/tong so va ten muc can bam, kem Dung (dang
  // chay) / Dong (ket thuc). Highlight thu cong cho nguoi dung bam
  // tung cap; Tu mo la che do rieng van bao cung dang chu nay.
  let nodes = ui._navProgressNodes;
  if (!nodes || nodes.progress !== ui.progress) {
    ui.progress.innerHTML = '';
    const headRow = document.createElement('span');
    headRow.className = 'nav-progress-head-row';
    const head = document.createElement('span');
    head.className = 'nav-progress-head';
    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.className = 'nav-progress-close';
    stopBtn.textContent = 'Dừng';
    stopBtn.setAttribute('aria-label', 'Dừng chỉ đường Highlight');
    stopBtn.addEventListener('click', async () => {
      try {
        const tab = await findHisTab();
        if (tab?.id) await sendHisMessage(tab, { type: 'his-chatbot-clear-highlight' });
      } catch (error) { /* tab HIS da dong */ }
      renderNavProgress(ui, path, ui.lastIndex || 0, 'stopped');
      setNavStatus(ui, 'Đã dừng chỉ đường.');
    });
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'nav-progress-close';
    close.textContent = 'Đóng';
    close.setAttribute('aria-label', 'Đóng hộp tiến trình điều hướng');
    close.addEventListener('click', () => {
      if (ui._navProgressTimer) { clearTimeout(ui._navProgressTimer); ui._navProgressTimer = null; }
      ui._navProgressClosedKey = ui._navProgressKey || '';
      ui.progress.hidden = true;
    });
    const diagCopy = document.createElement('button');
    diagCopy.type = 'button';
    diagCopy.className = 'nav-progress-diag-copy';
    diagCopy.textContent = 'Chép chẩn đoán menu';
    diagCopy.setAttribute('aria-label', 'Chép chẩn đoán menu đã lọc để gửi kiểm tra');
    diagCopy.hidden = true;
    diagCopy.addEventListener('click', async () => {
      diagCopy.disabled = true;
      const ok = await copyNavDiagnostic();
      diagCopy.textContent = ok ? 'Đã chép chẩn đoán' : 'Chưa chép được — thử lại';
      diagCopy.disabled = false;
    });
    headRow.append(head, diagCopy, stopBtn, close);
    ui.progress.append(headRow);
    nodes = ui._navProgressNodes = { progress: ui.progress, head, stopBtn, close, diagCopy };
  }
  const { head, stopBtn, close, diagCopy } = nodes;
  if (diagCopy) diagCopy.hidden = !adminError;
  ui._navProgressKey = progressKey;
  if (stopBtn) stopBtn.hidden = terminal;
  if (close) close.hidden = !terminal;
  head.textContent = done ? `Hoàn thành ${total}/${total} · ${navDisplayLabel(path, current)}`
    : `Bước ${shown}/${total}: bấm “${navDisplayLabel(path, current)}” đang sáng`
      + (status === 'stopped' ? ' — đã dừng' : status === 'error' ? ' — chưa thấy chắc chắn, đã dừng' : '');
  ui.progress.setAttribute('role', 'status');
  ui.progress.setAttribute('aria-label', head.textContent);
}
function setNavStatus(ui, text, busy, isError) {
  if (!ui) return;
  if (ui.status) { ui.status.textContent = text || ''; ui.status.className = 'nav-status' + (isError ? ' error' : ''); }
  if (ui.button) ui.button.disabled = Boolean(busy);
}

// Highlight và Tự mở tìm tab HIS giống nhau: ưu tiên tab HIS đang active,
// không có thì bất kỳ tab HIS nào trong cửa sổ này; không bao giờ gửi
// sang tab active không phải HIS.
async function findHisTab() {
  const tabs = await chrome.tabs.query({ currentWindow: true });
  // Cùng cổng chặt isHisTab (HTTPS + đúng hostname), không khớp chuỗi
  // con trong URL lạ (P2-001).
  return (tabs || []).find((item) => item.active && isHisTab(item))
    || (tabs || []).find((item) => isHisTab(item))
    || null;
}

// Tab HIS mở trước khi cài/Reload addon chưa có content script và Chrome
// không tự tiêm lại. Trước Highlight/đọc màn hình: ping, không phản hồi
// thì tiêm highlight.js vào đúng tab HIS (host permission *.vnpthis.vn
// sẵn có; từng phần trong highlight.js tự đánh dấu nên không chạy trùng)
// rồi ping lại. Không bao giờ tự reload tab kẻo mất dữ liệu đang nhập.
function isHisTab(tab) {
  try {
    const url = new URL(tab?.url || '');
    return url.protocol === 'https:' && url.hostname.endsWith('.vnpthis.vn');
  } catch (error) { return false; }
}
function cleanRouteSegment(seg) {
  // Che dinh danh, khong che slug chuc nang co so le: luat cu "dai >=12
  // va co so" bien dt-ht-lt-his4/duyet-dt-ht-lt-his4 thanh cung :id nen
  // hai man hinh Duoc that thanh mo ho va khong bao gio nhan dien duoc.
  // Dinh danh: toan so, day >=4 so lien tiep, UUID, hoac chuoi dai tron
  // nhieu so (ma ho so/hex). Slug ban do chi co toi da 2 so (mau09, tt22,
  // his4) nen giu nguyen. Cung luat o highlight.js.
  const digits = (String(seg).match(/\d/g) || []).length;
  return (/^\d+$/.test(seg) || /\d{4,}/.test(seg)
    || /^[0-9a-f]{8}-[0-9a-f-]{13,}$/i.test(seg)
    || (seg.length >= 12 && digits >= 4)) ? ':id' : seg;
}
function cleanHisRouteFromUrl(value) {
  try {
    const url = new URL(value || '');
    if (!url.hostname.endsWith('.vnpthis.vn')) return '';
    // SPA hash: '#/route' va '#!/route', ke ca route mot doan
    // ('#/trang-chu' truoc day bi bo vi doi >=2 doan roi lay pathname).
    const hashRoute = /^#!?\//.test(url.hash)
      ? url.hash.replace(/^#!?/, '').split('?')[0] : '';
    const route = hashRoute.split('/').filter(Boolean).length ? hashRoute : url.pathname;
    return route.split('/').map(cleanRouteSegment).join('/');
  } catch (error) { return ''; }
}
// Một nguồn phiên bản duy nhất: manifest.json (P0-004/P3-001).
const HIS_CONTENT_SCRIPT_VERSION = (() => {
  try { const m = chrome.runtime.getManifest(); return m.version_name || m.version || ''; }
  catch (error) { return ''; }
})();
const hisStaleContentTabs = new Set();
async function pingHisContentScript(tab) {
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-ping' });
    if (response?.ok !== true) return false;
    if (response.version !== HIS_CONTENT_SCRIPT_VERSION) {
      // Tab còn content script cũ: không tiêm chồng (trùng listener),
      // không tự reload mất dữ liệu; báo người dùng lưu rồi tải lại.
      hisStaleContentTabs.add(tab.id); return false;
    }
    hisStaleContentTabs.delete(tab.id); return true;
  } catch (error) { return false; }
}
const hisInjectionInFlight = new Map();
async function ensureHisContentScript(tab) {
  if (!tab?.id || !isHisTab(tab)) return false;
  if (await pingHisContentScript(tab)) return true;
  // Ping CO phan hoi nhung khac version = content script cu con song:
  // khong tiem chong, bao luu roi tai lai (hisStaleContentTabs). Ping
  // KHONG phan hoi = tab mo truoc khi cai, hoac script cu da bi Chrome
  // cat khi cap nhat/Reload addon: tiem ban hien tai. Dau chong trung
  // trong highlight.js theo dung version manifest nen ban moi cai duoc
  // du tab con dau ban cu, con tiem lai cung version la no-op.
  if (hisStaleContentTabs.has(tab.id)) return false;
  if (!hisInjectionInFlight.has(tab.id)) {
    // Nhieu loi goi dong thoi (poll SPA + doc man hinh + dieu huong) chi
    // tiem mot lan cho moi tab.
    hisInjectionInFlight.set(tab.id, (async () => {
      try {
        await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['sensitive-policy.js', 'highlight.js'] });
      } catch (error) { return false; }
      return pingHisContentScript(tab);
    })().finally(() => hisInjectionInFlight.delete(tab.id)));
  }
  return hisInjectionInFlight.get(tab.id);
}
async function sendHisMessage(tab, message) {
  if (!await ensureHisContentScript(tab)) return null;
  try { return await chrome.tabs.sendMessage(tab.id, message); }
  catch (error) { return null; }
}
// Đầu panel chỉ hiện “[mã đơn vị] - [tên tài khoản đăng nhập]”
// (chốt test thật 1.9.19: bỏ tên đơn vị dài; chưa khai mã thì chỉ hiện
// tên đăng nhập nếu đọc chắc). Chỉ hiển
// thị local + chỉ đính kèm thông báo hỗ trợ/lỗi/phản hồi gửi Admin
// (Telegram/Sheet, chốt 13:01 18/12/2026); không lưu tên đăng nhập,
// không đưa vào payload AI hay chẩn đoán Admin. Lưu mã xong cập nhật
// ngay qua HisPanelIdentity.refresh + storage.onChanged (panel nổi và
// side panel cùng cập nhật), không cần mở lại panel/chat.
let lastHeaderIdentity = {};
async function savedUnitCode() {
  // Đọc thẳng storage trước: không phụ thuộc thứ tự nạp unanswered.js
  // (nguyên nhân nhắc mã lặp dù đã lưu ở bản thật 1.9.18).
  try {
    const items = await chrome.storage.local.get('hisUnitCodeV1');
    const code = String(items?.hisUnitCodeV1 || '').trim();
    if (/^(72|74|79)[0-9]{3}$/.test(code)) return code;
    if (items && 'hisUnitCodeV1' in items) return '';
  } catch (error) { /* thử đường hàng chờ bên dưới */ }
  try { return await globalThis.HisUnanswered?.rememberedUnitCode?.() || ''; }
  catch (error) { return ''; }
}
async function renderHeaderIdentity(screen) {
  const el = document.getElementById('his-identity');
  if (!el) return '';
  if (screen === null) lastHeaderIdentity = {};
  else if (screen?.headerIdentity) lastHeaderIdentity = screen.headerIdentity;
  const identity = lastHeaderIdentity || {};
  const unitCode = await savedUnitCode();
  const login = String(identity.loginName || '').trim();
  try { globalThis.HisUnanswered?.setAccountName?.(login); } catch (error) { /* hàng chờ chưa nạp */ }
  const parts = [unitCode, login].filter(Boolean);
  el.textContent = parts.join(' - ');
  el.hidden = !parts.length;
  return el.textContent;
}
globalThis.HisPanelIdentity = { refresh: () => renderHeaderIdentity() };
try {
  chrome.storage?.onChanged?.addListener((changes) => {
    if (changes?.hisUnitCodeV1) void renderHeaderIdentity();
  });
} catch (error) { /* storage không sẵn sàng: lưu mã vẫn gọi refresh trực tiếp */ }
let hisStatusSequence = 0;
async function refreshHisStatus() {
  const sequence = ++hisStatusSequence;
  const statusEl = document.getElementById('his-status');
  let tab = null;
  try { tab = await findHisTab(); } catch (error) { tab = null; }
  const state = !tab?.id ? 'no-tab'
    : await ensureHisContentScript(tab) ? 'connected' : hisStaleContentTabs.has(tab.id) ? 'stale' : 'not-connected';
  const screen = state === 'connected' ? await detectHisScreen() : null;
  // 1.9.8: mở panel KHÔNG quét popup. Chỉ bấm “Đọc lỗi màn hình”
  // dưới câu trả lời đầu tiên (hoặc hỏi lỗi) mới đọc màn hình lúc đó.
  if (sequence !== hisStatusSequence) return state; // luot moi hon da chay: khong ghi de man hinh cu
  await renderHeaderIdentity(state === 'connected' ? screen : null);
  if (sequence !== hisStatusSequence) return state;
  if (statusEl) statusEl.textContent = state === 'connected'
    ? `Đã kết nối HIS • ${screenDisplayName(screen) || (screen?.system ? 'màn hình hệ thống' : 'Chưa nhận diện màn hình')}`
    : state === 'stale' ? 'Tab HIS đang dùng bản addon cũ — lưu dữ liệu đang nhập rồi tải lại trang HIS'
    : state === 'not-connected' ? 'Có tab HIS nhưng chưa kết nối'
    : 'Chưa thấy tab HIS trong cửa sổ này';
  return state;
}

async function openFunctionDirectly(action, ui) {
  try {
    const tab = await findHisTab();
    if (!tab || !tab.id) throw new Error('no-tab');
    setNavStatus(ui, 'Đang điều hướng…', true);
    renderNavProgress(ui, action.menuPath, 0, 'current');
    // Vào bằng click menu trong cùng phiên: mở thẳng route bằng URL
    // thường bị HIS chuyển sang trang không được cấp quyền.
    let opened = false; let stopped = false;
    if (Array.isArray(action.menuPath) && action.menuPath.length) {
      try {
        const response = await sendHisMessage(tab, { type: 'his-chatbot-open-menu', path: action.menuPath, route: action.route, speed: navSpeed(), navId: ui?.navId });
        opened = Boolean(response && response.ok); stopped = Boolean(response && response.stopped);
      } catch (error) { opened = false; }
    }
    if (opened) { renderNavProgress(ui, action.menuPath, action.menuPath.length, 'done'); setNavStatus(ui, 'Đã mở chức năng.'); return; }
    if (stopped) { renderNavProgress(ui, action.menuPath, ui?.lastIndex || 0, 'stopped'); setNavStatus(ui, 'Đã dừng điều hướng.'); return; }
    // Never silently change the tab URL: that can lose data being typed.
    await startMenuHighlight(action.menuPath, ui, true, action.route);
  } catch (error) {
    setNavStatus(ui, 'Chưa mở được — mở tab VNPT HIS đã đăng nhập, tải lại trang rồi bấm lại.', false, true);
  }
}

function runNavAction(action, ui) {
  if (ui) activePanelNav = { id: ui.navId, ui, path: action.menuPath };
  if (navMode() === 'auto-open') openFunctionDirectly(action, ui);
  else startMenuHighlight(action.menuPath, ui, false, action.route);
}

function navSpeed() {
  const value = document.getElementById('nav-speed')?.value;
  return ['slow', 'normal', 'fast'].includes(value) ? value : 'normal';
}
function navButtonText() {
  return navMode() === 'auto-open' ? 'Tự mở từng cấp menu' : 'Chỉ đường Highlight từng cấp menu';
}

async function startMenuHighlight(menuPath, ui, fromAutoOpen, route) {
  setNavStatus(ui, 'Đang điều hướng…', true);
  renderNavProgress(ui, menuPath, 0, 'current');
  let tab = null;
  try { tab = await findHisTab(); } catch (error) { tab = null; }
  if (!tab || !tab.id) {
    renderNavProgress(ui, menuPath, 0, 'error');
    setNavStatus(ui, 'Chưa thấy tab VNPT HIS trong cửa sổ này — mở tab HIS đã đăng nhập rồi bấm lại.', false, true);
    return;
  }
  let response;
  try {
    response = await sendHisMessage(tab, { type: 'his-chatbot-highlight', path: menuPath, route, navId: ui?.navId });
  } catch (error) {
    response = null;
  }
  if (!response) {
    renderNavProgress(ui, menuPath, ui?.lastIndex || 0, 'error');
    setNavStatus(ui, 'Chưa kết nối được trang HIS — anh/chị tải lại trang HIS một lần rồi bấm lại. Chưa có mục menu nào được Highlight.', false, true);
    return;
  }
  if (response.found === false || response.ok === false) {
    renderNavProgress(ui, menuPath, ui?.lastIndex || 0, 'error');
    setNavStatus(ui, `Chưa thấy menu “${response.label || menuPath[0]}” — menu có thể đang thu gọn hoặc chưa có quyền; anh/chị làm theo hướng dẫn ở trên.`
      + (adminUnlocked() ? ' Admin: bấm “Chép chẩn đoán menu” ngay trong hộp tiến trình phía trên để gửi kiểm tra.' : ''), false, true);
    return;
  }
  setNavStatus(ui, fromAutoOpen
    ? 'Chưa tự mở được qua menu — đã chuyển Highlight, anh/chị bấm mục đang sáng.'
    : 'Đang chỉ đường trên HIS — anh/chị bấm mục đang sáng.');
}

// ---- Trình bày câu trả lời dễ đọc: tiêu đề, đường dẫn, tóm tắt, các bước ----
function richText(text) {
  // 1.9.9: chỉ in đậm nhãn “Bước N.” ở đầu dòng; toàn bộ dòng/phần
  // “Lưu ý:” in nghiêng cả nhãn lẫn nội dung, phần khác giữ thường.
  // Escape toàn bộ trước, rồi mới chèn thẻ
  // của hệ thống nên nội dung kho/AI/Admin không chèn được HTML.
  // Chạy chữ dùng cùng hàm: nhãn đang hiện dở ở cuối đoạn cũng đậm,
  // hiện đủ vẫn đúng một nhãn đậm. Copy/Reply dùng text gốc chữ thường.
  return escapeHtml(String(text || ''))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>')
    .replace(/(^|<br>)(Bước\s+\d+\.?|Bước$)(?=\s|$)/g,
      '$1<strong class="step-label">$2</strong>')
    .replace(/(^|<br>)(Lưu ý:(?:(?!<br>)[^])*|Lưu ý$)/g,
      '$1<em class="answer-note">$2</em>');
}
function splitSentences(text) {
  return String(text || '').replace(/\s+/g, ' ').trim()
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ0-9(])/)
    .map((item) => item.trim()).filter(Boolean);
}

// 1.9.18: lọc ghi chú nội bộ/kỹ thuật/giới hạn khảo sát khỏi mọi đáp án
// người dùng nhìn thấy (ý định, FAQ, kho tài liệu, kiến thức đã duyệt,
// học liệu và AI). Chỉ giữ bước thao tác cùng cảnh báo an toàn/quyền/
// riêng tư thật sự cần, viết ngắn; không bịa bước thay thế.
const ANSWER_SAFETY_RE = /(chẩn đoán|chọn thuốc|liều|kết luận lâm sàng|giải phẫu bệnh|chẩn đoán hình ảnh|nhạy\/kháng|chọn kháng sinh|điều kiện lái xe|giám định|nguyên nhân tử vong|cấp quyền|vượt quyền|mật khẩu|token|secret|giá trị thật|dữ liệu nhân viên|tài khoản thật)/i;
const ANSWER_INTERNAL_RE = new RegExp([
  'người phụ trách trong nguồn', '\\btrong nguồn\\b', '\\btheo nguồn\\b',
  'bản đồ', 'khảo sát', '\\bselector\\b', '\\broute\\b',
  'DMS\\s+(gọi|chỉ|mới|theo)', 'mới có trong DMS', 'nút[^.]*\\bDMS\\b',
  '(HDSD|tài liệu|file|mục\\s+H\\d+)[^.]{0,90}(chưa|không|chỉ|ghi sai|ghi nhầm|mâu thuẫn|chưa thống nhất|không khớp|không nêu|không mô tả|không ghi|không định nghĩa|không giải thích|chưa đọc)',
  'Knowledge Base', 'kho hiện', 'kho chưa', 'chưa có hướng dẫn[^.]*trong kho',
  'đối chiếu lại kho', 'kho hướng dẫn', 'kho kiến thức sẵn có',
  'addon\\s+(chỉ|không|dừng)', 'chatbot\\s+(chỉ|không)',
  'chỉ chỉ đường', 'chỉ điều hướng', 'dừng ở menu', 'không\\s+[^.]{0,40}\\bthay\\b',
  'không tự\\s+(suy|viết|bịa|khẳng định|liệt kê|gắn|điều hướng|chọn bừa|đoán)',
  'tôi không tự', 'không khẳng định', 'chưa\\s+(được\\s+)?(khảo sát|xác minh|kiểm chứng)',
  'chưa có\\s+(bước|form|quy trình|hướng dẫn)[^.]{0,70}(xác minh|tài liệu|kho|Knowledge Base)',
  'cần\\s+(task|BA)[^.]*xác nhận', 'phần đó cần BA', 'giới hạn[^.]*khảo sát',
  'màn thật\\s+(chỉ|xác nhận)', 'chưa mở khảo sát', 'chưa khảo sát',
  'không bịa', 'không chọn bừa', 'không tự đoán', 'chưa có đủ các bước', 'chưa có hướng dẫn chi tiết trong kho', 'nguồn nội dung', 'đối chiếu trực tiếp với file', 'mã MSG trong tài liệu', 'suy diễn', 'trích được từ heading', 'chỉ nêu những bước trích',
].join('|'), 'i');
function scrubAnswerClause(clause) {
  let value = String(clause || '').trim();
  if (!value) return '';
  if (/^(Nguồn|Người phụ trách trong nguồn)\s*:/i.test(value)) return '';
  value = value
    .replace(/^Theo\s+(HDSD|tài liệu[^,]*|học liệu[^:]*)\s*[:,]?\s*/i, '')
    .replace(/^Theo\s+(HDSD|tài liệu)\s+/i, '')
    .replace(/^HDSD\s+(nêu|ghi|mô tả)\s+/i, '')
    .replace(/^HDSD\s+yêu cầu\s+/i, '')
    .replace(/^HDSD\s+đánh dấu\s+/i, '')
    .replace(/\s+theo\s+(HDSD(?:\s+[A-Z]\d+)?|tài liệu[^.;]*)(?=$|[.;])/gi, '')
    .replace(/^Tài liệu ghi mặc định\s+/i, 'Mặc định ')
    .replace(/\s+ở task yêu cầu đã áp dụng/gi, '')
    .replace(/\btask chính thức\b/gi, 'quy định của đơn vị')
    .replace(/báo Admin\s+(?:kiểm tra\s+)?(?:các\s+|nhóm\s+)?tham số\s+[^.;]+/gi,
      'báo Admin kiểm tra cấu hình')
    .replace(/báo Admin\s+tham số\s+[^.;]+/gi, 'báo Admin kiểm tra cấu hình')
    .replace(/phụ thuộc\s+(?:nhóm\s+)?tham số\s+[^.;]+/gi, 'phụ thuộc cấu hình của đơn vị')
    .replace(/tùy\s+(?:nhóm\s+)?tham số\s+[^.;]+/gi, 'tùy cấu hình của đơn vị')
    .replace(/\s+trong tài liệu(?=$|[.;])/gi, '')
    .replace(/Mặc định trong tài liệu\s*:/gi, 'Mặc định:')
    .replace(/Ghi chú\/cách xử lý trong tài liệu\s*:/gi, 'Cách xử lý:')
    .replace(/^(Bản đồ khảo sát|Theo bản đồ menu đã khảo sát)\s*:\s*/i, '')
    .replace(/\s+trên màn hình khảo sát\b/gi, '')
    .replace(/màn hình khảo sát/gi, 'màn hình')
    .replace(/đối chiếu\s+(máy thật|màn hình thật|nhãn thật trên máy|nhãn trên máy)/gi,
      'kiểm tra nhãn trên màn hình')
    .replace(/liên quan các tham số[^.;]*thì báo Admin/gi, 'nếu bị chặn thì báo Admin')
    .replace(/phụ thuộc tham số\s+[A-Za-z0-9_]+/gi, 'phụ thuộc cấu hình của đơn vị')
    .replace(/tùy các tham số[^.;]*/gi, 'tùy cấu hình của đơn vị')
    .replace(/\s*\(tham số\s+[^)]*\)/gi, '')
    .replace(/\s*[-–]\s*[A-Za-z][A-Za-z0-9_]*\s*=\s*[^.;]*/g, '')
    .replace(/((?:password|mật khẩu|token|secret|api[ _-]?key|khóa bí mật|cccd)\s*[:=]\s*)\S+/gi, '$1[đã che]')
    .replace(/\s+/g, ' ').trim();
  if (!value) return '';
  if (/^Danh sách phụ thuộc cấu hình của đơn vị\.?$/i.test(value)) return '';
  if (ANSWER_INTERNAL_RE.test(value) && !ANSWER_SAFETY_RE.test(value)) return '';
  value = value.replace(/^(nên|vì|do đó|tuy nhiên)[,\s]+/i, '').trim();
  return value;
}
function scrubAnswerText(text) {
  const lines = String(text || '').split(/\n+/).map((rawLine) => {
    const line = rawLine.trim();
    if (!line || /^Nguồn\s*:/i.test(line)) return '';
    const prefix = line.match(/^(Bước\s+\d+\.|Lưu ý:)\s*/i)?.[1] || '';
    const body = prefix ? line.slice(prefix.length) : line;
    const sentences = body.split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ0-9(])/);
    const kept = [];
    for (const sentence of sentences) {
      const clauses = sentence.split(/\s*;\s*/).map(scrubAnswerClause).filter(Boolean);
      if (clauses.length) kept.push(clauses.join('; '));
    }
    const cleanBody = kept.join(' ').replace(/\s+([,.;])/g, '$1').trim();
    if (!cleanBody) return '';
    return prefix ? `${prefix} ${cleanBody}` : cleanBody[0].toUpperCase() + cleanBody.slice(1);
  }).filter(Boolean);
  let stepNo = 0;
  return lines.map((line) => /^Bước\s+\d+\./i.test(line)
    ? line.replace(/^Bước\s+\d+\./i, `Bước ${++stepNo}.`) : line).join('\n').trim();
}
function scrubAnswerTitle(title) {
  return scrubAnswerText(String(title || '')
    .replace(/\s*[—-]\s*(chưa có quy trình|tài liệu chỉ dẫn tài liệu kèm|chưa có trong Knowledge Base).*$/i, '')
    .replace(/\s+trong Knowledge Base$/i, '')).replace(/\n+/g, ' ').trim();
}

function formatKbAnswer(best, stepsOverride) {
  const short = shortKbParts(best);
  if (stepsOverride) short.steps = stepsOverride;
  let html = '';
  if (best.title) html += `<span class="ans-title">${escapeHtml(best.title)}</span>`;
  if (short.summary) html += `<span class="ans-block">${escapeHtml(short.summary)}</span>`;
  if (short.steps.length) html +=  '<span class="ans-head">Các bước thực hiện:</span><ul class="ans-steps">'
    + numberedSteps(short.steps).map((step) => `<li>${richText(step)}</li>`).join('') + '</ul>';
  else html += '<span class="ans-block">Chưa có hướng dẫn chi tiết cho mục này. Anh/chị hỏi cụ thể thao tác cần làm.</span>';
  return html;
}


// Nhịp phản hồi chat: chỉ báo "Đang suy nghĩ" hiện ngay khi gửi, câu trả
// lời cục bộ hiện sau khoảng 1,5 giây kể từ tin nhắn hỏi. Xử lý bắt đầu
// ngay (không chờ rồi mới làm), nên việc thật lâu hơn 1,5 giây (đọc lỗi
// màn hình, AI ngoài) hiện ngay khi xong, không cộng thêm thời gian chờ.
// Câu trả lời của một lượt được giữ trong bộ đệm tới khi đủ mốc tối thiểu,
// sau đó đáp án cuối của lượt chạy chữ dần ở panel (1.9.6); các lượt chạy
// nối tiếp nhau nên không trùng chỉ báo, không mất hay đảo thứ tự câu trả
// lời. Luồng che Admin đi qua đúng nhịp
// này như câu thường: timer Authenticator 5 giây được hẹn lúc bắt đầu xử
// lý, câu "Dường như tôi chưa hiểu..." hiện ở mốc 1,5 giây và thẻ xác thực
// vẫn hiện khoảng 5 giây sau tin nhắn.
const CHAT_RESPONSE_MIN_MS = 1500;
let chatOutputBuffer = null;
let chatTypingNode = null;
let chatPendingTurns = 0;
let chatTurnQueue = Promise.resolve();
// 1.9.7: mascot robot HIS ở đầu panel chỉ là trang trí (aria-hidden).
// Trạng thái chữ vẫn do role=status "Đang suy nghĩ…" hiện có đảm nhiệm;
// mascot không đọc/gửi dữ liệu, không đổi logic chat/AI gate. Màu Admin
// chỉ theo body.admin-mode sau Authenticator, nên 5 giây che không lộ.
const MASCOT_STATES = ['idle', 'thinking', 'typing', 'done', 'error'];
let mascotTimer = null;
function setMascotState(state, transientMs = 0) {
  if (!MASCOT_STATES.includes(state)) return;
  const mascot = $('his-mascot');
  if (mascot) mascot.dataset.state = state;
  if (mascotTimer) clearTimeout(mascotTimer);
  mascotTimer = null;
  if (transientMs > 0) {
    mascotTimer = setTimeout(() => {
      mascotTimer = null;
      if (mascot?.dataset.state === state && chatPendingTurns === 0
          && chatTypewriterStates.size === 0) mascot.dataset.state = 'idle';
    }, transientMs);
  }
}
function mascotOutcomeForAction(action) {
  if (['done', 'error'].includes(action?.mascotState)) return action.mascotState;
  if (action?.aiAnswer) return 'done';
  return ['miss', 'blocked', 'ambiguous', 'error'].includes(action?.status)
    ? 'error' : 'done';
}
function showChatTyping() {
  setMascotState('thinking');
  const log = $('chat-log');
  if (!chatTypingNode) {
    chatTypingNode = document.createElement('p');
    chatTypingNode.className = 'chat-msg chat-typing';
    chatTypingNode.setAttribute('role', 'status');
    chatTypingNode.setAttribute('aria-live', 'polite');
    chatTypingNode.setAttribute('aria-label', 'Đang suy nghĩ…');
    chatTypingNode.innerHTML = '<b>His 4.0:</b> Đang suy nghĩ'
      + '<span class="typing-dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span>';
  }
  log.appendChild(chatTypingNode); // đã có thì chỉ đưa xuống cuối
  log.scrollTop = log.scrollHeight;
}
function hideChatTyping() {
  chatTypingNode?.remove();
  chatTypingNode = null;
  if (chatPendingTurns === 0 && chatTypewriterStates.size === 0
      && $('his-mascot')?.dataset.state === 'thinking') setMascotState('idle');
}

// 1.9.6 (chủ dự án chốt 17/12/2026): đáp án bot chạy chữ dần sau
// "Đang suy nghĩ…", không hiện nguyên khối ngay. Đây là hiệu ứng ở panel
// sau khi kho/API đã trả nguyên khối — CHƯA phải streaming thật từ
// Gemini/Groq/API Mac. Đáp án thường khoảng 0,8–1,5 giây; đáp án dài
// tăng số ký tự mỗi nhịp theo độ dài (tối đa khoảng 1,8 giây) để không
// lê thê. Nút Highlight/Tự mở, nút lựa chọn và đúng 2 biểu tượng
// Reply/Sao chép chỉ hiện khi chạy xong; bấm vào bong bóng đang chạy
// (hoặc Enter/Space khi bong bóng đang focus) hiện đủ ngay.
// prefers-reduced-motion thì hiện đủ ngay. Trong lúc chạy aria-live tắt
// và phần chữ đang chạy aria-hidden để trình đọc màn hình không đọc
// từng cụm; khi xong mới aria-live=polite với nội dung đầy đủ.
const CHAT_TYPEWRITER_MIN_MS = 800;
const CHAT_TYPEWRITER_NORMAL_MAX_MS = 1500;
const CHAT_TYPEWRITER_MAX_MS = 1800;
const CHAT_TYPEWRITER_FRAME_MS = 24;
let chatTypewriterQueue = Promise.resolve();
const chatTypewriterStates = new Set();
function chatTypewriterDuration(length) {
  const chars = Math.max(0, Number(length) || 0);
  return Math.round(Math.min(CHAT_TYPEWRITER_MAX_MS,
    Math.max(CHAT_TYPEWRITER_MIN_MS,
      CHAT_TYPEWRITER_MIN_MS + Math.max(0, chars - 80) * 1.05)));
}
function chatPrefersReducedMotion() {
  try {
    return Boolean(globalThis.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
  } catch (error) { return false; }
}
function htmlToTypewriterText(html) {
  return String(html || '')
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<\/(li|p|div|ul|ol|details|summary)>/gi, '\n')
    .replace(/<\/(span|b|strong|code)>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&lt;/gi, '<').replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"').replace(/&#39;|&apos;/gi, "'")
    .replace(/&amp;/gi, '&')
    .split('\n').map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean).join('\n');
}
function typewriterPlainText(text, action) {
  const plain = String(text || '').trim()
    ? String(text).replace(/\*\*/g, '')
    : htmlToTypewriterText(action?.html);
  return plain.trim();
}
function renderChatTypewriter(state, count) {
  state.shown = Math.max(0, Math.min(state.plain.length, count));
  const partial = state.plain.slice(0, state.shown);
  state.p.innerHTML = state.prefixHtml
    + `<span class="chat-body" aria-hidden="true">${richText(partial)}`
    + '<span class="typewriter-cursor" aria-hidden="true">▍</span></span>';
  const log = $('chat-log');
  if (log) log.scrollTop = log.scrollHeight;
}
function finishChatTypewriter(state) {
  if (!state) return Promise.resolve();
  if (state.done) return state.promise;
  state.done = true;
  if (state.timer) clearTimeout(state.timer);
  state.timer = null;
  state.shown = state.plain.length;
  state.p.dataset.typewriter = 'done';
  state.p.classList.remove('chat-typewriting');
  state.p.innerHTML = state.prefixHtml
    + `<span class="chat-body">${state.fullBodyHtml}</span>`;
  state.p.setAttribute('aria-live', 'polite');
  state.p.setAttribute('aria-busy', 'false');
  state.p.removeAttribute?.('aria-label');
  state.p.removeAttribute?.('title');
  delete state.p['aria-label'];
  delete state.p.title;
  state.p.tabIndex = -1;
  if (!state.extrasRendered) {
    state.extrasRendered = true;
    state.renderExtras();
  }
  chatTypewriterStates.delete(state);
  if (chatTypewriterStates.size > 0) setMascotState('typing');
  else setMascotState(state.mascotOutcome || 'done', 950);
  // Bấm hiện đủ ngay xóa timer của nhịp đang chạy; phải báo cho hàng đợi
  // biết lượt này đã xong, nếu không đáp án sau bị kẹt mãi ở queued.
  const runResolve = state._runResolve;
  state._runResolve = null;
  runResolve?.();
  const log = $('chat-log');
  if (log) log.scrollTop = log.scrollHeight;
  state.resolve();
  return state.promise;
}
function prepareChatTypewriter(p, plain, prefixHtml, fullBodyHtml, renderExtras, mascotOutcome = 'done') {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  const state = {
    p, plain, prefixHtml, fullBodyHtml, renderExtras, promise, resolve, mascotOutcome,
    shown: 0, done: false, started: false, extrasRendered: false, timer: null,
  };
  p._typewriter = state;
  p.classList.add('chat-typewriting');
  p.dataset.typewriter = 'queued';
  p.setAttribute('aria-live', 'off');
  p.setAttribute('aria-busy', 'true');
  p.setAttribute('aria-label', 'Câu trả lời đang hiện dần. Bấm để hiện toàn bộ câu trả lời.');
  p.title = 'Bấm để hiện toàn bộ câu trả lời';
  p.tabIndex = 0;
  p.addEventListener('click', () => finishChatTypewriter(state));
  p.addEventListener('keydown', (event) => {
    if (state.done || !['Enter', ' '].includes(event.key)) return;
    event.preventDefault();
    finishChatTypewriter(state);
  });
  chatTypewriterStates.add(state);
  renderChatTypewriter(state, 0);
  return state;
}
function scheduleChatTypewriter(state) {
  if (!state) return Promise.resolve();
  if (state.done || chatPrefersReducedMotion()) return finishChatTypewriter(state);
  const run = () => new Promise((resolveRun) => {
    state._runResolve = resolveRun;
    if (state.done) { resolveRun(); return; }
    if (state.p.isConnected === false) {
      finishChatTypewriter(state).then(resolveRun);
      return;
    }
    state.started = true;
    state.p.dataset.typewriter = 'running';
    setMascotState('typing');
    const duration = chatTypewriterDuration(state.plain.length);
    const startedAt = Date.now();
    const snapToWord = (target) => {
      if (target >= state.plain.length) return state.plain.length;
      const rest = state.plain.slice(target, target + 28);
      const boundary = rest.search(/\s/);
      return boundary >= 0 ? target + boundary + 1 : target;
    };
    renderChatTypewriter(state,
      snapToWord(Math.min(state.plain.length,
        Math.max(8, Math.ceil(state.plain.length * 0.04)))));
    const tick = () => {
      if (state.done) { resolveRun(); return; }
      if (state.p.isConnected === false) {
        finishChatTypewriter(state).then(resolveRun);
        return;
      }
      const elapsed = Date.now() - startedAt;
      if (elapsed >= duration) {
        finishChatTypewriter(state).then(resolveRun);
        return;
      }
      const target = Math.min(state.plain.length,
        Math.max(state.shown + 1,
          Math.floor(state.plain.length * elapsed / duration)));
      renderChatTypewriter(state, snapToWord(target));
      state.timer = setTimeout(tick, CHAT_TYPEWRITER_FRAME_MS);
    };
    state.timer = setTimeout(tick, CHAT_TYPEWRITER_FRAME_MS);
  });
  chatTypewriterQueue = chatTypewriterQueue.then(run, run);
  return state.promise;
}
function finishAllChatTypewriters() {
  [...chatTypewriterStates].forEach((state) => finishChatTypewriter(state));
}

// ---- Thao tác bong bóng chat + gợi ý menu + phản hồi (1.8.7-test) ----
// 1.9.6 (chủ dự án chốt 17/12/2026): bong bóng chỉ có đúng 2 biểu tượng
// nhỏ Reply và Sao chép ở góc trên bên phải — bình thường ẩn, rê
// chuột/focus mới hiện (cảm ứng luôn hiện mờ), bấm trực tiếp. KHÔNG dấu
// …, KHÔNG menu mở thêm, KHÔNG Phản hồi/Gửi AI/nút chữ to trên bong
// bóng; câu kho chưa có vẫn tự chuyển AI đã cấu hình như cũ, giữ
// nguyên mọi cổng. Hàng chờ phản hồi cũ trong storage giữ nguyên.
// Mô hình tin nhắn chỉ ở bộ nhớ phiên panel, không lưu lịch sử lâu dài.
// Popup lỗi, thẻ Authenticator và thông báo hệ thống dùng noActions hoặc
// không có action nên không có biểu tượng nào. Nhiều bong bóng cùng lúc
// để V2; V1 chỉ một tin được chọn.
let chatMessageSequence = 0;
let activeChatQuestion = '';
let replyToMessage = null;
const chatMessages = new Map();
function chatSnippet(text, max = 180) {
  const value = String(text || '').replace(/\s+/g, ' ').trim();
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}
function registerChatMessage(who, text, action) {
  if (!String(text || '').trim() || action?.noActions) return null;
  const msg = {
    id: `msg-${++chatMessageSequence}`,
    role: who === 'Bạn' ? 'user' : 'bot',
    who, text: String(text),
    question: action?.question || (who !== 'Bạn' && action ? activeChatQuestion : ''),
    kind: action?.kind || '', status: action?.status || '',
    menuPath: Array.isArray(action?.menuPath) ? [...action.menuPath] : null,
    route: action?.route || '', title: action?.title || '',
    knowledgeReference: action?.faq || action?.intent?.id || action?.title || '',
    admin: adminUnlocked(), hasPopup: Boolean(action?.hasPopup),
    smalltalk: Boolean(action?.smalltalk), aiAnswer: Boolean(action?.aiAnswer),
    hasAction: Boolean(action), createdAt: Date.now(),
  };
  chatMessages.set(msg.id, msg);
  while (chatMessages.size > 200) chatMessages.delete(chatMessages.keys().next().value);
  return msg;
}
function makeChatButton(label, className, onClick) {
  const button = document.createElement('button');
  button.type = 'button'; button.className = className; button.textContent = label;
  button.addEventListener('click', onClick);
  return button;
}
const MSG_ACTION_ICONS = {
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  reply: '<polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 0 0-4-4H4"/>',
};
function msgActionIcon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${MSG_ACTION_ICONS[name]}</svg>`;
}
function setChatPanel(msg, node) {
  if (!msg?._panel) return;
  msg._panel.replaceChildren();
  msg._panel.hidden = !node;
  if (node) msg._panel.appendChild(node);
}
function setChatActionStatus(msg, text) {
  if (msg?._status) msg._status.textContent = text || '';
}
async function copyChatMessage(msg, button) {
  try {
    const clipboard = globalThis.navigator?.clipboard;
    if (!clipboard?.writeText) throw new Error('clipboard-unavailable');
    await clipboard.writeText(msg.text);
    setChatPanel(msg, null);
    setChatActionStatus(msg, 'Đã sao chép toàn bộ tin nhắn.');
    if (button) {
      clearTimeout(msg._copyTimer);
      button.classList.add('copied');
      button.innerHTML = msgActionIcon('check');
      button.title = 'Đã sao chép';
      button.setAttribute('aria-label', 'Đã sao chép tin nhắn');
      msg._copyTimer = setTimeout(() => {
        button.classList.remove('copied');
        button.innerHTML = msgActionIcon('copy');
        button.title = 'Sao chép';
        button.setAttribute('aria-label', 'Sao chép tin nhắn');
      }, 1600);
    }
    return true;
  } catch (error) {
    const box = document.createElement('div');
    const label = document.createElement('label');
    label.htmlFor = `${msg.id}-copy`;
    label.textContent = 'Trình duyệt chưa cho sao chép tự động. Anh/chị chọn nội dung dưới đây rồi sao chép tay:';
    const area = document.createElement('textarea');
    area.id = `${msg.id}-copy`; area.name = area.id; area.rows = 5; area.readOnly = true;
    area.value = msg.text;
    box.append(label, area);
    setChatPanel(msg, box);
    area.focus(); area.select?.();
    setChatActionStatus(msg, 'Chưa sao chép tự động được.');
    return false;
  }
}
function renderReplyQuote() {
  const box = $('reply-quote');
  if (!box) return;
  box.hidden = !replyToMessage;
  if (replyToMessage) {
    $('reply-quote-body').textContent =
      `Đang trả lời ${replyToMessage.role === 'user' ? 'tin của anh/chị' : 'câu trả lời của His 4.0'}: “${chatSnippet(replyToMessage.text)}”`;
  }
}
function setReplyTo(msg) {
  replyToMessage = msg || null;
  renderReplyQuote();
  if (msg) $('chat-input')?.focus();
}
function renderChatActions(p, msg) {
  if (!msg) return;
  const actions = document.createElement('div'); actions.className = 'msg-actions';
  const iconButton = (label, className, icon, onClick) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = `msg-action ${className}`;
    b.title = label;
    b.setAttribute('aria-label', `${label} tin nhắn`);
    b.innerHTML = msgActionIcon(icon);
    b.addEventListener('click', onClick);
    return b;
  };
  actions.appendChild(iconButton('Trả lời', 'reply-action', 'reply', () => setReplyTo(msg)));
  const copyButton = iconButton('Sao chép', 'copy-action', 'copy',
    () => copyChatMessage(msg, copyButton));
  actions.appendChild(copyButton);
  const panel = document.createElement('div');
  panel.className = 'chat-panel'; panel.hidden = true;
  const status = document.createElement('span');
  status.className = 'chat-action-status'; status.setAttribute('aria-live', 'polite');
  msg._panel = panel; msg._status = status;
  // Hai biểu tượng ở đầu bong bóng để float góc trên bên phải; panel
  // chép tay/trạng thái vẫn ở cuối bong bóng như cũ.
  p.prepend(actions);
  p.append(panel, status);
}
// Ghi chú màn hình hiện tại cho đáp án điều hướng: chỉ để HIỂN THỊ trong
// bong bóng (action.screenNote), cố ý không ghép vào result.text/tin đã
// đăng ký, để Sao chép/hàng chờ không mang theo màn hình
// hay route. Chỉ nêu tên khi nhận diện chắc chắn (entry duy nhất của
// recognizeHisRoute); màn hình hệ thống không lộ tên; còn lại nói rõ
// chưa nhận diện, không đoán.
function currentScreenNote(screen) {
  const current = screen === undefined ? hisCurrentScreen : screen;
  if (current?.entry?.title) return `Anh/chị đang ở ${screenDisplayName(current)}.`;
  if (current?.system) return 'Anh/chị đang ở một màn hình hệ thống.';
  return 'Tôi chưa nhận diện màn hình hiện tại nên chỉ đường từ đầu.';
}
// Bấm nút nhánh (vd BHYT/viện phí sau bước chung Tiếp nhận): ra đúng ý
// định nhánh đã có trong kho, kèm Highlight/Tự mở; không viết bước mới.
async function showIntentBranch(branch) {
  const intent = (typeof STEP_INTENTS !== 'undefined'
    ? STEP_INTENTS.find((item) => item.id === branch?.intentId) : null)
    || (typeof ADMIN_INTENTS !== 'undefined' ? ADMIN_INTENTS.find((item) => item.id === branch?.intentId
      && (adminUnlocked() || !lockedIntent(item))) : null);
  if (!intent) { if (branch?.question) askChatbot(branch.question); return; }
  const screen = await detectHisScreen();
  let result = stepIntentResult(intent, 0, branch.question || '');
  const current = (screen?.route || '').replace(/\/$/, '');
  if (result.route && intent.menuSteps && current && current === result.route.replace(/\/$/, '')) {
    result = stepIntentResult(intent, intent.menuSteps, branch.question || '');
  }
  appendChat('His 4.0', result.text,
    { ...result, typewriter: true, question: branch.question || intent.title, screenNote: currentScreenNote(screen) });
}
function menuSuggestionsFor(question, result) {
  // Smart Menu chỉ cho miss/ambiguous thật chưa có ý định/menu rõ. Đã có
  // ý định chọn lọc (kể cả clarify XML/BADN/import/xóa lịch với lựa chọn
  // cụ thể trong chữ, hay ý định có nav), đã có menuPath, FAQ tranh chấp
  // chọn phân hệ, nút cách thao tác/lỗi, clarify ambiguous cụ thể (câu
  // ngắn) hoặc nút nhánh thì không chồng "chưa xác định chính xác" lên.
  // Clarify của miss kho yếu không tính là lựa chọn cụ thể: Smart Menu
  // vẫn thay danh sách đó như 1.8.7 (vd "xét nghien").
  if (result?.intent || result?.menuPath?.length || result?.faqDisputed
      || result?.ambiguous || result?.branches?.length
      || (result?.status === 'ambiguous' && result?.clarify?.length)) return [];
  if (!['ambiguous', 'miss'].includes(result?.status) || result.kind === 'error'
      || clinicalTopic(question) || isSystemError(question)
      || (!adminUnlocked() && restrictedTopic(question))
      || assessSensitive(question).blocked) return [];
  const entries = visibleMenuEntries(adminUnlocked());
  try {
    return globalThis.HisMenuSuggestions?.suggest({
      question, entries, limit: 5,
      screenGroup: hisCurrentScreen?.entry?.menuPath?.[0] || '',
    }) || [];
  } catch (error) { return []; }
}
// Ý định hướng dẫn chung đã đối chiếu tay theo đúng đường menu trong
// code (tiêu đề/việc/bước của ý định khớp chức năng của menu). Cố ý
// không suy từ nav dùng chung: một nav có rất nhiều ý định cụ thể
// (Tiếp nhận, Duyệt bảo hiểm, Xét nghiệm...) và có menu chỉ có ý định
// cụ thể hẹp, chọn bừa một ý định cùng nav là chỉ sai thao tác.
const MENU_GENERAL_INTENTS = {
  'Ngoại trú→Tiếp nhận khám bệnh→Tiếp nhận khám bệnh': 'tiep-nhan-moi',
  'Ngoại trú→Khám bệnh': 'kham-benh-tong-quat',
  'Viện phí và bảo hiểm→Thu viện phí bệnh nhân': 'bot22-thanh-toan',
  'Điều trị ngoại trú→Điều trị ngoại trú': 'h006-tong-quat',
  'Điều trị ngoại trú→Mở điều trị ngoại trú': 'h006-mo-dot',
  'Dược→Duyệt phát thuốc ngoại trú': 'duoc-duyet-phat-ngoai-tru',
  'Dược→Điều chuyển giữa các kho→Nhập xuất từ kho khác': 'duoc-nhap-xuat-kho-khac',
  'Dược→Xuất kho→Xuất khác, xuất hủy thuốc vật tư': 'duoc-xuat-khac-huy',
  'Dược→Liên thông dược→Dự trù, hoàn trả liên thông His 4.0 - His 4.0': 'lt-tram-du-tru-hoan-tra',
  'Dược→Liên thông dược→Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0': 'lt-tram-duyet',
};
function menuIntentForSuggestion(suggestion) {
  if (!suggestion?.menuPath?.length || typeof STEP_INTENTS === 'undefined') return null;
  // 1.9.3: người thường nhận ý định Admin cũ ngoài ba nhóm khóa, không
  // bao giờ nhận ý định khóa kể cả khi gợi ý bị dựng tay.
  if (!adminUnlocked() && lockedMenuPath(suggestion.menuPath)) return null;
  const intents = typeof ADMIN_INTENTS !== 'undefined'
    ? [...STEP_INTENTS, ...ADMIN_INTENTS.filter((i) => adminUnlocked() || !lockedIntent(i))]
    : STEP_INTENTS;
  const path = suggestion.menuPath.join('→');
  const usable = (intent) => intent && !intent.clarify && intent.steps?.length
    && intentKind(intent) === 'guide'
    && (!intentNav(intent) || intentNav(intent).menuPath.join('→') === path)
    ? intent : null;
  const curated = usable(intents.find((item) => item.id === MENU_GENERAL_INTENTS[path]));
  if (curated) return curated;
  // Tên ý định trùng đúng tên menu và nav (khi có) đúng đường menu này
  // (vd Thiết lập khung giờ khám, Tra cứu nhập xuất tồn liên thông —
  // câu "Hướng dẫn <tên>" của mục sau từng bị clarify báo cáo che).
  return usable(intents.find((item) =>
    normalizeQuestion(item.title || '') === normalizeQuestion(suggestion.title || '')));
}
function showMenuSuggestion(suggestion, question) {
  // Bấm gợi ý đi qua đúng hàm tập trung của đáp án vị trí menu
  // (menuGuideResult): ý định hướng dẫn tương ứng trước (bảng đường menu
  // đã xác minh / tên trùng đúng), rồi kho có bước thật đúng mục, cuối
  // cùng từng cấp menu + nói rõ chưa có hướng dẫn trong form. Trước đây
  // đường này chỉ hỏi lại "Hướng dẫn <tên>" và đòi status answered, nên
  // ý định Tiếp nhận dạng clarify phân nhánh (1.8.7) bị coi như không có
  // hướng dẫn.
  const result = menuGuideResult(suggestion, question || '');
  appendChat('His 4.0', result.text, { ...result, typewriter: true });
}
function renderMenuSuggestions(p, action) {
  const suggestions = Array.isArray(action?.menuSuggestions) ? action.menuSuggestions.slice(0, 5) : [];
  if (!suggestions.length) return false;
  const box = document.createElement('div'); box.className = 'menu-suggestions';
  const head = document.createElement('span'); head.className = 'menu-suggestions-head';
  head.textContent = 'Tôi chưa xác định chính xác chức năng anh/chị cần. Có thể anh/chị đang tìm một trong các mục sau:';
  box.appendChild(head);
  suggestions.forEach((suggestion) => {
    const button = makeChatButton('', 'menu-suggestion',
      () => showMenuSuggestion(suggestion, action.question));
    const title = document.createElement('span');
    title.className = 'menu-suggestion-title'; title.textContent = suggestion.title;
    const meta = document.createElement('span');
    meta.className = 'menu-suggestion-meta';
    meta.textContent = [suggestion.menuPath.join(' → '), suggestion.reason].filter(Boolean).join(' · ');
    button.append(title, meta);
    box.appendChild(button);
  });
  box.appendChild(makeChatButton('Không phải các mục trên', 'kind-switch menu-suggestion-none', () => {
    appendChat('His 4.0',
      'Anh/chị hỏi lại giúp tôi kèm tên chức năng gần nhất, thao tác cần làm và màn hình đang ở. Tôi sẽ đối chiếu lại bản đồ đã xác minh, không chọn bừa.',
      { status: 'ambiguous', kind: 'guide', typewriter: true, question: action.question || '' });
    $('chat-input')?.focus();
  }));
  p.appendChild(box);
  return true;
}
function replyContextResult(question, replyTo) {
  if (!replyTo?.menuPath?.length) return null;
  // Tin đã trích trong phiên Admin không mở lại đường menu đó khi phiên
  // đã khóa.
  if (!adminUnlocked() && (replyTo.admin || lockedMenuPath(replyTo.menuPath))) return null;
  if (!/(khong thay|menu nay|chuc nang nay|o dau|chi duong|highlight|mo lai|nam o)/.test(noAccent(question))) return null;
  const title = replyTo.title || replyTo.menuPath.at(-1);
  const text = [`Menu anh/chị đang nói là ${title}.`,
    ...numberedSteps(menuLevelSteps(replyTo.menuPath)),
    'Anh/chị bấm nút điều hướng bên dưới để addon chỉ từng cấp. Nếu vẫn không thấy menu, có thể tài khoản chưa được cấp chức năng này hoặc menu của cơ sở khác bản đồ đã khảo sát; anh/chị liên hệ quản trị HIS của đơn vị, tôi không tự đoán đường khác.'].join('\n');
  return {
    status: 'answered', kind: 'guide', question, title,
    menuPath: replyTo.menuPath, route: replyTo.route, hasSteps: true, text,
  };
}

// ---- Học kiến thức Admin qua chat (1.9.9) ----
// Chỉ phiên Admin đang mở. Câu hỏi được ghi Sheet ngay (hoặc hàng chờ
// trên máy nếu relay chưa sẵn sàng), hướng dẫn chỉ ghi sau khi Admin xem
// bản phân tích bước và bấm Gửi xác nhận. Duyệt học vẫn Chưa duyệt.
let adminLearnFlow = null;
let adminLearnExpiredPending = false;
function parseAdminGuideSteps(input) {
  const rawLines = String(input ?? '').replace(/\r\n?/g, '\n').split('\n')
    .map((line) => line.trim()).filter(Boolean);
  const fragments = [];
  for (const line of rawLines) {
    const withoutMarker = line
      .replace(/^(?:[-*•+]|\d+\s*[.)]|bước\s*\d+\s*[.:)-]?)\s*/i, '')
      .trim();
    if (!withoutMarker) continue;
    // Tách câu và mệnh lệnh nối bằng “rồi/sau đó” trên máy, giữ nguyên
    // ý/nút/menu Admin đã nhập; không dùng AI, không tự thêm thao tác.
    const sentences = withoutMarker.split(/(?<=[.!?])\s+(?=[A-ZÀ-ỸĐ0-9])|;\s*/)
      .flatMap((part) => part.split(/\s+(?:rồi|sau đó)\s+/i));
    for (const sentence of sentences) {
      const cleanSentence = sentence.trim().replace(/^(?:sau đó|rồi)\s+/i, '')
        .replace(/^[.!?;,\s]+|[.!?;,\s]+$/g, '');
      if (cleanSentence) fragments.push(cleanSentence);
    }
  }
  const steps = fragments.slice(0, 30).map((fragment) => {
    const text = fragment.charAt(0).toLocaleUpperCase('vi-VN') + fragment.slice(1);
    return /[.!?]$/.test(text) ? text : `${text}.`;
  });
  return steps.map((step, index) => `Bước ${index + 1}. ${step}`).join('\n');
}
function newKnowledgeRecordId() {
  const random = globalThis.crypto?.randomUUID
    ? globalThis.crypto.randomUUID().replace(/-/g, '').slice(0, 20)
    : `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 12)}`;
  return `learn-${random}`;
}
function adminLearnExpired() {
  adminLearnFlow = null;
  appendChat('His 4.0',
    'Phiên Admin đã hết hạn nên luồng học đã dừng và chưa gửi thêm dữ liệu. Bạn mở lại Admin rồi gõ “học” để bắt đầu lại.',
    { noActions: true });
}
async function queueAndSendKnowledge(flow, guide, status, stage) {
  const queue = globalThis.HisUnanswered;
  if (!queue?.enqueueKnowledge || !queue?.autoSendKnowledge) {
    return { ok: false, reason: 'queue-unavailable' };
  }
  const queued = await queue.enqueueKnowledge({
    id: flow.id, question: flow.question, guide, status, stage,
    createdAt: flow.createdAt, unitCode: await savedUnitCode(),
    accountName: lastHeaderIdentity?.loginName || '',
  });
  if (!queued.ok) return queued;
  flow.createdAt = queued.record.createdAt;
  const sent = await queue.autoSendKnowledge();
  return { ...sent, queued: true, record: queued.record };
}
async function handleAdminLearnMessage(q, rawQuestion) {
  const qNorm = noAccent(q);
  if (adminLearnExpiredPending && !adminLearnFlow) {
    adminLearnExpiredPending = false;
    if (qNorm !== 'hoc') {
      appendChat('His 4.0',
        'Phiên Admin đã hết hạn nên luồng học đã dừng và chưa gửi thêm dữ liệu. Bạn mở lại Admin rồi gõ “học” để bắt đầu lại.',
        { noActions: true });
      return true;
    }
  }
  if (!adminLearnFlow && qNorm !== 'hoc') return false;
  if (!adminUnlocked()) {
    if (adminLearnFlow) adminLearnExpired();
    else appendChat('His 4.0',
      'Chức năng dạy kiến thức chỉ dùng ở chế độ Admin. Bạn mở Admin Authenticator trước nhé.',
      { noActions: true });
    return true;
  }
  if (!adminLearnFlow) {
    adminLearnFlow = { stage: 'question', id: newKnowledgeRecordId(), question: '', guide: '' };
    appendChat('His 4.0', 'Vui lòng nhập câu hỏi vào kho kiến thức', { noActions: true });
    return true;
  }
  const flow = adminLearnFlow;
  if (flow.stage === 'question') {
    const question = clean(rawQuestion || q);
    if (!question || question.length > 500) {
      appendChat('His 4.0',
        'Câu hỏi cần ngắn gọn, tối đa 500 ký tự. Vui lòng nhập lại câu hỏi vào kho kiến thức',
        { noActions: true });
      return true;
    }
    if (assessSensitive(question).blocked) {
      appendChat('His 4.0',
        'Câu hỏi có dấu hiệu dữ liệu bệnh nhân hoặc bí mật nên chưa ghi nhận. Bạn sửa lại, bỏ thông tin định danh/bí mật rồi gửi lại.',
        { noActions: true });
      return true;
    }
    flow.question = question;
    const result = await queueAndSendKnowledge(flow, '', 'Đang xử lý', 'question');
    if (!adminUnlocked()) { adminLearnExpired(); return true; }
    if (!result.queued) {
      flow.question = '';
      appendChat('His 4.0', result.reason === 'full'
        ? 'Hàng chờ kiến thức trên máy đã đầy nên chưa ghi nhận câu hỏi. Admin xử lý bớt hàng chờ rồi nhập lại.'
        : 'Chưa ghi nhận được câu hỏi trên máy. Vui lòng nhập lại câu hỏi vào kho kiến thức',
      { noActions: true });
      return true;
    }
    flow.stage = 'guide';
    appendChat('His 4.0', result.ok
      ? `Đã đưa câu hỏi vào Sheet (mã ${flow.id}). Vui lòng nhập hướng dẫn trả lời vào kho kiến thức`
      : `Đã ghi nhận câu hỏi trên máy (mã ${flow.id}), hệ thống sẽ tự gửi vào Sheet khi relay sẵn sàng. Vui lòng nhập hướng dẫn trả lời vào kho kiến thức`,
    { noActions: true });
    return true;
  }
  if (flow.stage === 'guide') {
    const guide = String(rawQuestion || q).trim();
    if (!guide || guide.length > 5000) {
      appendChat('His 4.0',
        'Hướng dẫn cần có nội dung, tối đa 5.000 ký tự. Vui lòng nhập lại hướng dẫn trả lời vào kho kiến thức',
        { noActions: true });
      return true;
    }
    if (assessSensitive(guide).blocked) {
      appendChat('His 4.0',
        'Hướng dẫn có dấu hiệu dữ liệu bệnh nhân hoặc bí mật nên chưa ghi nhận. Bạn sửa lại, bỏ thông tin định danh/bí mật rồi gửi lại.',
        { noActions: true });
      return true;
    }
    flow.guide = parseAdminGuideSteps(guide);
    if (!flow.guide) {
      appendChat('His 4.0', 'Vui lòng nhập hướng dẫn trả lời vào kho kiến thức', { noActions: true });
      return true;
    }
    flow.stage = 'preview';
    appendChat('His 4.0',
      `Câu hỏi: ${flow.question}\nHướng dẫn đã phân tích:\n${flow.guide}\nAdmin kiểm tra rồi bấm Gửi xác nhận để nhập vào Sheet, Sửa lại để nhập hướng dẫn khác, hoặc Hủy.`,
      { learnChoices: true, noTypewriter: true });
    return true;
  }
  appendChat('His 4.0',
    'Admin bấm Gửi xác nhận để nhập hướng dẫn vào Sheet, Sửa lại để nhập hướng dẫn khác, hoặc Hủy.',
    { learnChoices: true, noTypewriter: true });
  return true;
}
async function confirmAdminLearnGuide() {
  const flow = adminLearnFlow;
  if (!flow || flow.stage !== 'preview') return;
  if (!adminUnlocked()) { adminLearnExpired(); return; }
  const result = await queueAndSendKnowledge(
    flow, flow.guide, 'Đã bổ sung hướng dẫn', 'guide');
  if (!adminUnlocked()) { adminLearnExpired(); return; }
  if (!result.queued) {
    appendChat('His 4.0',
      'Chưa ghi nhận được hướng dẫn trên máy. Admin bấm Gửi xác nhận để thử lại.',
      { learnChoices: true, noTypewriter: true });
    return;
  }
  adminLearnFlow = null;
  appendChat('His 4.0', result.ok
    ? `Đã nhập hướng dẫn vào Sheet (mã ${flow.id}), trạng thái Đã bổ sung hướng dẫn và Duyệt học vẫn Chưa duyệt. Admin vào Sheet duyệt kiến thức để bot vận dụng lần sau.`
    : `Đã ghi nhận hướng dẫn trên máy (mã ${flow.id}), hệ thống sẽ tự gửi vào Sheet khi relay sẵn sàng. Sau khi gửi, Admin vào Sheet duyệt kiến thức để bot vận dụng lần sau.`,
  { noActions: true });
}
function editAdminLearnGuide() {
  const flow = adminLearnFlow;
  if (!flow || flow.stage !== 'preview') return;
  if (!adminUnlocked()) { adminLearnExpired(); return; }
  flow.stage = 'guide';
  flow.guide = '';
  appendChat('His 4.0', 'Vui lòng nhập hướng dẫn trả lời vào kho kiến thức', { noActions: true });
}
async function cancelAdminLearnFlow() {
  const flow = adminLearnFlow;
  if (!flow) return;
  if (!adminUnlocked()) { adminLearnExpired(); return; }
  adminLearnFlow = null;
  const queue = globalThis.HisUnanswered;
  const removed = queue?.removeKnowledgeIfUnsent
    ? await queue.removeKnowledgeIfUnsent(flow.id) : { ok: false };
  if (removed.ok && removed.removed) {
    appendChat('His 4.0', 'Đã hủy luồng học. Câu hỏi chưa gửi nên không tạo dòng trong Sheet.',
      { noActions: true });
    return;
  }
  if (!flow.question) {
    appendChat('His 4.0', 'Đã hủy luồng học.', { noActions: true });
    return;
  }
  const result = await queueAndSendKnowledge(flow, '', 'Không xử lý', 'cancel');
  appendChat('His 4.0', result.ok
    ? `Đã hủy luồng học và cập nhật dòng ${flow.id} trong Sheet thành Không xử lý; dòng câu hỏi không bị xóa.`
    : `Đã hủy luồng học. Hệ thống sẽ tự cập nhật dòng ${flow.id} thành Không xử lý khi relay sẵn sàng; dòng câu hỏi không bị xóa.`,
  { noActions: true });
}

// 1.9.16: tin đầu tiên khi mở panel, chưa cài mã đơn vị thì bot nhắc
// cài đặt kèm hướng dẫn; đã cài không nhắc, không nhắc lặp trong phiên.
let unitCodeReminded = false;
async function remindUnitCodeOnce() {
  if (unitCodeReminded) return;
  // Tự kiểm tra mã đã lưu (storage trực tiếp) trước khi nhắc: đã lưu
  // thì không hiện lại, kể cả mở lại panel/chat mới. Chưa đọc được
  // storage thì không khẳng định "chưa khai" để tránh nhắc sai.
  let known = false;
  try {
    const items = await chrome.storage.local.get('hisUnitCodeV1');
    known = true;
    if (/^(72|74|79)[0-9]{3}$/.test(String(items?.hisUnitCodeV1 || '').trim())) return;
  } catch (error) { /* thử hàng chờ */ }
  if (!known) {
    try {
      if (await globalThis.HisUnanswered?.rememberedUnitCode?.()) return;
      known = Boolean(globalThis.HisUnanswered?.rememberedUnitCode);
    } catch (error) { return; }
  }
  if (!known) return;
  unitCodeReminded = true;
  appendChat('His 4.0', 'Bạn chưa khai mã đơn vị. Bước 1. Bấm biểu tượng bánh răng Cài đặt ở đầu panel. Bước 2. Nhập mã đơn vị 5 chữ số bắt đầu bằng 74, 79 hoặc 72 vào ô Mã đơn vị. Bước 3. Bấm Lưu.',
    { noActions: true });
}
function appendChat(who, text, action) {
  if (who !== 'Bạn' && text) text = scrubAnswerText(text) || 'Chưa có hướng dẫn cho câu này.';
  const log = $('chat-log');
  const p = document.createElement('p');
  p.className = who === 'Bạn' ? 'chat-msg user' : 'chat-msg';
  // screenNote chỉ hiển thị (xem currentScreenNote): không vào text/tin
  // đã đăng ký nên không lọt ra ngoài. Đáp án lỗi đã có nhãn màn hình
  // riêng trong tiền tố lỗi nên không gắn thêm.
  const screenNote = who !== 'Bạn' && action?.menuPath?.length && action.kind !== 'error'
    ? (action.screenNote ?? currentScreenNote()) : '';
  const screenHtml = screenNote ? `<span class="screen-note">${escapeHtml(screenNote)}</span>` : '';
  const fullBodyHtml = action && action.html && action.html.includes('ans-title') ? action.html
    : (who === 'Bạn' ? escapeHtml(text) : richText(text));
  const plain = who !== 'Bạn' ? typewriterPlainText(text, action) : '';
  // Đáp án trong một lượt hỏi (chatOutputBuffer) và đáp án bấm nhánh/gợi
  // ý menu/popup có typewriter:true mới chạy chữ. Thông báo hệ thống,
  // thẻ Authenticator và noActions hiện ngay như cũ.
  const typewriterEligible = who !== 'Bạn' && Boolean(plain)
    && !action?.noActions && !action?.noTypewriter
    && Boolean(chatOutputBuffer || action?.typewriter);
  const kindLabelHtml = typewriterEligible && action?.kind
    ? `<span class="kind-label">${action.kind === 'error' ? 'Xử lý lỗi' : 'Hướng dẫn thao tác'}</span>` : '';
  const prefixHtml = `${kindLabelHtml}<b>${escapeHtml(who)}:</b> ${screenHtml}`;
  p.innerHTML = typewriterEligible
    ? `${prefixHtml}<span class="chat-body" aria-hidden="true"><span class="typewriter-cursor" aria-hidden="true">▍</span></span>`
    : `${prefixHtml}${fullBodyHtml}`;
  const msg = registerChatMessage(who, text, action);
  if (action?.replyQuote) {
    const quote = document.createElement('span');
    quote.className = 'reply-quote-text';
    quote.textContent = `Trả lời: “${chatSnippet(action.replyQuote)}”`;
    p.prepend(quote);
  }
  if (!typewriterEligible && who !== 'Bạn' && action?.kind) {
    const label = document.createElement('span');
    label.className = 'kind-label';
    label.textContent = action.kind === 'error' ? 'Xử lý lỗi' : 'Hướng dẫn thao tác';
    p.prepend(label);
  }
  // Mọi nút kèm đáp án (Highlight/Tự mở, nhánh/lựa chọn/gợi ý và đúng 2
  // biểu tượng Reply/Sao chép) chỉ dựng khi chạy chữ xong.
  const renderExtras = () => {
  const makeSupportChip = () => {
    const support = document.createElement('button');
    support.type = 'button'; support.className = 'read-error-hint support-admin-hint';
    support.textContent = 'Nhờ admin hỗ trợ';
    support.setAttribute('aria-label', 'Nhờ admin hỗ trợ xử lý lỗi này');
    support.addEventListener('click', async () => {
      support.disabled = true;
      const flow = { question: action.question || activeChatQuestion || '',
        menu: Array.isArray(action.menuPath) ? action.menuPath.join(' > ') : '',
        msgCode: action.msgCode || action.msg?.code || '' };
      const savedCode = await savedUnitCode();
      if (savedCode) { await submitSupportRequest(flow, savedCode); return; }
      supportFlow = flow;
      appendChat('His 4.0', 'Mã đơn vị của bạn là gì? (Gõ mã đơn vị 5 chữ số, hoặc gõ “hủy” nếu đổi ý.)',
        { status: 'answered', kind: 'guide' });
    });
    return support;
  };
  if (action?.ambiguous) {
    [['Cách thao tác', 'guide'], ['Đang gặp lỗi', 'error']].forEach(([text2, kind]) => {
      const b2 = document.createElement('button');
      b2.type = 'button'; b2.className = 'kind-choice'; b2.textContent = text2;
      b2.addEventListener('click', () => askChatbot(action.question, { forcedKind: kind, skipUser: true }));
      p.appendChild(b2);
    });
  }
  if (action && Array.isArray(action.menuPath) && action.menuPath.length) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'primary nav-action';
    button.style.display = 'block';
    button.style.marginTop = '8px';
    button.textContent = navButtonText();
    const status = document.createElement('span');
    status.className = 'nav-status';
    status.setAttribute('aria-live', 'polite');
    const progress = document.createElement('span');
    progress.className = 'nav-progress';
    progress.hidden = true;
    const ui = { button, status, progress, navId: `nav-${++navSequence}` };
    button.addEventListener('click', () => runNavAction(action, ui));
    p.append(button, progress, status);
  }
  if (action && Array.isArray(action.completedPath) && action.completedPath.length) {
    const progress = document.createElement('span');
    progress.className = 'nav-progress';
    p.appendChild(progress);
    renderNavProgress({ progress }, action.completedPath, action.completedPath.length, 'done');
  }
  if (who !== 'Bạn' && action?.learnChoices) {
    const box = document.createElement('div'); box.className = 'branch-choices learn-choices';
    const choices = [
      ['Gửi xác nhận', confirmAdminLearnGuide],
      ['Sửa lại', editAdminLearnGuide],
      ['Hủy', cancelAdminLearnFlow],
    ];
    const buttons = choices.map(([label, handler]) => makeChatButton(
      label, 'kind-switch branch-choice learn-choice', async () => {
        buttons.forEach((button) => { button.disabled = true; });
        await handler();
      }));
    box.append(...buttons);
    p.appendChild(box);
  }
  if (who !== 'Bạn' && Array.isArray(action?.branches) && action.branches.length) {
    const box = document.createElement('div'); box.className = 'branch-choices';
    const head = document.createElement('span'); head.className = 'branch-choices-head';
    head.textContent = action.branchHead || 'Cần bước riêng theo đối tượng?';
    box.appendChild(head);
    action.branches.forEach((branch) => {
      box.appendChild(makeChatButton(branch.label, 'kind-switch branch-choice',
        () => showIntentBranch(branch)));
    });
    p.appendChild(box);
  }
  // Một danh sách cho một lượt: có gợi ý menu thật thì bỏ clarify tiêu
  // đề kho cũ của cùng lượt để không rối và không trùng.
  const hasMenuSuggestions = who !== 'Bạn' && renderMenuSuggestions(p, action);
  if (!hasMenuSuggestions && who !== 'Bạn' && Array.isArray(action?.clarify) && action.clarify.length) {
    action.clarify.forEach((title) => {
      const b = document.createElement('button'); b.type='button'; b.className='kind-switch'; b.textContent = title;
      b.addEventListener('click', () => askChatbot(`Hướng dẫn ${title}`));
      p.appendChild(b);
    });
  }
  if (who !== 'Bạn' && action?.kind && action.question && !action.wrongAnswerPrompt) {
    const sw = document.createElement('button');
    sw.type = 'button'; sw.className = 'kind-switch';
    sw.textContent = action.kind === 'error' ? 'Không phải, tôi cần cách thao tác' : 'Không phải, tôi đang gặp lỗi';
    sw.addEventListener('click', () => {
      sw.disabled = true;
      void recordFeedback({ type:'wrong-answer', question: action.question, kind: action.kind, menuPath: action.menuPath });
      // 1.9.24: không hỏi lại đúng câu cũ (sẽ khớp lại ý định vừa trả
      // sai thành vòng lặp). Loại trừ ý định đó, chuyển sang hỏi lỗi
      // cụ thể; người dùng mô tả xong mới tìm hướng dẫn xử lý lỗi.
      if (action.intent?.id) excludedIntentIds.add(action.intent.id);
      if (action.kind === 'error') {
        askChatbot(action.question, { forcedKind: 'guide', skipUser: true });
        return;
      }
      wrongAnswerFlow = { question: action.question, menuPath: action.menuPath || [] };
      appendChat('His 4.0',
        'Xin lỗi, câu trả lời vừa rồi chưa đúng. Bạn đang gặp lỗi gì? Gõ ngắn gọn nội dung thông báo lỗi (che thông tin bệnh nhân), hoặc bấm “Đọc lỗi màn hình” nếu popup lỗi đang hiện. Tôi đã ghi nhận câu trả lời sai để gửi Admin.',
        { status: 'answered', kind: 'error', question: action.question,
          menuPath: action.menuPath, wrongAnswerPrompt: true, noTypewriter: true });
    });
    // 1.9.24: chip Nhờ admin hỗ trợ hiện luôn cạnh chip báo sai,
    // cùng một hàng, không chờ bấm chip lỗi mới hiện.
    const switchRow = document.createElement('div'); switchRow.className = 'error-chip-row';
    switchRow.append(sw, makeSupportChip());
    p.appendChild(switchRow);
  }
  // 1.9.8: dưới câu trả lời đầu tiên của bot chỉ một gợi ý nhỏ đọc
  // lỗi; chưa bấm thì không đọc màn hình, không bong bóng lỗi.
  // 1.9.10: không xử lý được thì CHỈ chip Nhờ admin hỗ trợ, không kèm
  // Đọc lỗi màn hình; chip đọc lỗi chỉ ở đáp án đầu. Chip nhờ Admin chỉ hiện khi bot không xử lý được (miss/lỗi
  // chưa có hướng dẫn), không hiện ở đáp án thành công.
  const cannotHandle = who !== 'Bạn' && action?.kind
    && (action.status === 'miss' || action.status === 'error');
  if (who !== 'Bạn' && action?.kind && (!readErrorHintShown || cannotHandle || action.wrongAnswerPrompt)) {
    const row = document.createElement('div'); row.className = 'error-chip-row';
    const hint = document.createElement('button');
    hint.type = 'button'; hint.className = 'read-error-hint';
    hint.textContent = 'Đọc lỗi màn hình';
    hint.setAttribute('aria-label', 'Đọc popup lỗi đang hiện trên màn hình HIS');
    hint.addEventListener('click', () => { void readErrorScreen(); });
    if (!cannotHandle || action.wrongAnswerPrompt) row.appendChild(hint);
    if ((cannotHandle || action.wrongAnswerPrompt)
        && (action.wrongAnswerPrompt || !action.question)) {
      row.appendChild(makeSupportChip());
    }
    p.appendChild(row);
    // 1.9.11: ghi chú popup chỉ đi cùng chip Đọc lỗi màn hình. Đáp án
    // đầu đã miss thì chỉ chip Nhờ admin, không ghi chú thừa và không
    // tiêu mất lượt gợi ý đọc lỗi của đáp án thường sau đó.
    if (!cannotHandle && !action.wrongAnswerPrompt && !readErrorHintShown) {
      readErrorHintShown = true;
      const note = document.createElement('span');
      note.className = 'read-error-note';
      note.textContent = 'Bấm vào nếu màn hình hiện popup thông báo lỗi. Chatbot tự đọc lỗi popup và tìm hướng dẫn xử lý trong kho kiến thức đã có; nếu chưa có sẽ ghi nhận lỗi để gửi Admin.';
      p.appendChild(note);
    }
  }
  renderChatActions(p, msg);
  };
  const typewriterState = typewriterEligible
    ? prepareChatTypewriter(p, plain, prefixHtml, fullBodyHtml, renderExtras,
      mascotOutcomeForAction(action))
    : null;
  if (!typewriterState) renderExtras();
  if (who !== 'Bạn' && chatOutputBuffer) { chatOutputBuffer.push(p); return p; }
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  if (typewriterState) scheduleChatTypewriter(typewriterState);
  return p;
}


async function submitSupportRequest(flow, code) {
  let recorded = null;
  try { recorded = await globalThis.HisUnanswered?.recordSupport?.(
    { unitCode: code, question: flow.question, menu: flow.menu, msgCode: flow.msgCode, accountName: lastHeaderIdentity?.loginName || '' }); } catch (error) { recorded = null; }
  if (!recorded?.recorded) {
    appendChat('His 4.0', 'Tôi chưa ghi nhận được yêu cầu (nội dung có thể chứa dữ liệu nhạy cảm hoặc hàng chờ đã đầy). Bạn thử lại hoặc liên hệ Admin trực tiếp nhé.',
      { status: 'answered', kind: 'guide' });
    return;
  }
  let sent = false;
  try { sent = (await globalThis.HisUnanswered?.autoSendSupport?.())?.ok === true; } catch (error) { sent = false; }
  appendChat('His 4.0', sent
    ? `Đã gửi yêu cầu hỗ trợ cho Admin (mã đơn vị ${code}). Admin sẽ vào xử lý cho đơn vị của bạn.`
    : `Đã ghi nhận yêu cầu hỗ trợ (mã đơn vị ${code}). Hệ thống sẽ tự gửi Admin ngay khi kênh gửi sẵn sàng.`,
    { status: 'answered', kind: 'guide' });
}

async function recordFeedback(item) {
  try {
    // 1.9.4 P0-007: kho góp ý cũ hisFeedback không còn là đường vòng.
    // Chỉ trường trong allowlist, câu qua cổng nhạy cảm dùng chung trước
    // khi ghi; bí mật không lưu, nghi nhạy cảm chỉ giữ bản đã che + cờ.
    // Dữ liệu cũ trong storage không bị xóa/ghi lại tại đây.
    const assessed = assessSensitive(item?.question || '');
    if (assessed.secret || !assessed.text) return;
    const data = await chrome.storage.local.get('hisFeedback');
    const list = Array.isArray(data.hisFeedback) ? [...data.hisFeedback] : [];
    let version = '';
    try { version = chrome.runtime.getManifest().version || ''; } catch (error) { /* ngoài extension */ }
    list.push({
      type: item?.type === 'wrong-answer' ? 'wrong-answer' : 'other',
      question: assessed.text.slice(0, 500),
      kind: item?.kind === 'error' ? 'error' : 'guide',
      suspect: assessed.suspect,
      at: new Date().toISOString(), version,
    });
    await chrome.storage.local.set({ hisFeedback: list.slice(-500) });
    // 1.9.14: phản hồi thật vào hàng chờ riêng rồi tự gửi relay công khai
    // (💬 Phản hồi), không cần Admin/cấu hình. Nghi nhạy cảm chỉ ở máy.
    const queue = globalThis.HisUnanswered;
    const built = queue?.buildFeedback?.({
      type: 'wrong', question: assessed.text,
      comment: item?.kind === 'error'
        ? 'Người dùng báo đáp án chưa đúng loại: cần hướng dẫn xử lý lỗi.'
        : 'Người dùng báo đáp án chưa đúng loại: cần hướng dẫn thao tác.',
      relatedMenu: Array.isArray(item?.menuPath) ? item.menuPath : '',
      accountName: lastHeaderIdentity?.loginName || '',
    });
    if (built?.ok && queue?.enqueueFeedback) {
      const queued = await queue.enqueueFeedback(built.record);
      if (queued?.ok && built.record.status === 'pending') {
        void queue.autoSendFeedback?.().catch(() => {});
        void remindUnitCodeOnce();
      }
    }
  } catch (error) { /* lưu góp ý là phụ, không chặn chat */ }
}
// Xuất góp ý cũ: che lại từng bản ghi (kể cả bản nguyên văn trước 1.9.4),
// bỏ trường lạ; không sửa/xóa storage gốc. Hòa giải vòng 3: metadata
// cũng qua allowlist chặt (bản ghi chế có thể giấu dữ liệu nhạy cảm
// trong type/at/version), và câu bị cổng nhạy cảm chặn thì ẩn TOÀN BỘ
// trong bản xuất — bản đã che từng phần vẫn có thể còn phần nghi mà
// regex không bắt. Chỉ đổi bản xuất; chính sách lưu góp ý mới giữ nguyên.
function legacyFeedbackAt(value) {
  if (typeof value !== 'string') return '';
  const m = value.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,3}))?)?(Z|[+-]\d{2}:?\d{2}))?$/);
  if (!m) return '';
  const [year, month, day] = [Number(m[1]), Number(m[2]), Number(m[3])];
  // Date.parse tự cuộn 30/02 sang tháng 3 nên kiểm lịch thật tại đây.
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate();
  if (month < 1 || month > 12 || day < 1 || day > daysInMonth) return '';
  if (m[4] !== undefined
    && (Number(m[4]) > 23 || Number(m[5]) > 59 || Number(m[6] || 0) > 59)) return '';
  const offset = m[8] && m[8] !== 'Z' ? m[8].match(/^[+-](\d{2}):?(\d{2})$/) : null;
  if (offset && (Number(offset[1]) > 14 || Number(offset[2]) > 59)) return '';
  const time = Date.parse(m[4] === undefined ? `${value}T00:00:00.000Z` : value);
  // Cùng biên hợp lý với relay: góp ý của addon không thể trước 2020
  // (ISO hợp lệ mang ngày sinh cũng bị loại) hay xa hơn 7 ngày tới.
  if (!Number.isFinite(time) || time < Date.UTC(2020, 0, 1)
    || time > Date.now() + 7 * 24 * 3600 * 1000) return '';
  return m[4] === undefined ? value : new Date(time).toISOString();
}
function scrubLegacyFeedback(list) {
  return (Array.isArray(list) ? list : []).map((item) => {
    const assessed = assessSensitive(typeof item?.question === 'string' ? item.question : '');
    return {
      // Đúng enum recordFeedback từng ghi; loại lạ thành 'unknown'.
      type: ['wrong-answer', 'other'].includes(item?.type) ? item.type : 'unknown',
      question: assessed.blocked
        ? '[đã ẩn toàn bộ: nghi dữ liệu nhạy cảm]'
        : assessed.text.slice(0, 500),
      kind: item?.kind === 'error' ? 'error' : 'guide',
      suspect: item?.suspect === true || assessed.blocked,
      at: legacyFeedbackAt(item?.at),
      // Chỉ semver của addon, có hoặc không hậu tố -test.
      version: typeof item?.version === 'string'
        && /^(?:0|[1-9]\d{0,2})\.(?:0|[1-9]\d{0,2})\.(?:0|[1-9]\d{0,2})(?:-test)?$/.test(item.version)
        ? item.version : '',
    };
  });
}
// Nhận diện màn hình HIS đang mở theo route + bản đồ menu.
let hisCurrentScreen = null;
function matchMenuByRoute(route) {
  if (!route) return null;
  const matches = bestMenuMatches(route, screenMenuEntries());
  return matches.entries.length === 1 ? matches.entries[0] : null;
}
// Route/tab trong docs/BAN-DO-MENU-HIS.md chưa có trong bản đồ trả lời:
// chỉ dùng nhận diện màn hình, không đổi kho trả lời/Smart Menu/đường
// Highlight và không viết bước bấm cho phần chưa khảo sát form. Đối chiếu
// 17/12/2026: Viện phí B18/B20/B22/B23, route cha Xét nghiệm (bản đồ ghi
// /xet-nghiem, MENU_MAP chỉ có route con), tab Thống kê CĐHA, KSK theo
// đoàn (route cha + menu trái), tab Lịch sử duyệt phát, Import dữ liệu,
// Map danh mục liên thông His 4.0, Công cụ dược, Tra cứu, 4 mục Hồ Sơ
// Bệnh Án còn thiếu. KHÔNG thêm: tiền tố dm-khang-sinh-do (bản đồ ghi là
// tiền tố, không phải màn hình), tab ds-phieu-yeu-cau của Quản lý đơn bán
// hàng (bản đồ rút gọn "..." không rõ cha), Danh mục chung/dược chỉ tên.
const SCREEN_ONLY_ENTRIES = [
  [['Ngoại trú', 'Khám sức khỏe theo đoàn'], '/new/his/ngoaitru/ksk-theo-doan'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Danh mục', 'DM gói dịch vụ'], '/new/his/ngoaitru/ksk-theo-doan/dm-goi-dich-vu'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Danh mục', 'DM công ty'], '/new/his/ngoaitru/ksk-theo-doan/dm-congty'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Danh mục', 'DM phân loại sức khỏe'], '/new/his/ngoaitru/ksk-theo-doan/dm-phan-loai-suc-khoe'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Danh mục', 'DM đề nghị tổng quát'], '/new/his/ngoaitru/ksk-theo-doan/dm-de-nghi-tong-quat'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Hợp đồng khám sức khỏe'], '/new/his/ngoaitru/ksk-theo-doan/hop-dong-ksk'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Hội đồng điều trị'], '/new/his/ngoaitru/ksk-theo-doan/hoi-dong-dieu-tri/danh-sach'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Cấu hình dịch vụ'], '/new/his/ngoaitru/ksk-theo-doan/cau-hinh-dv'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Đăng ký dịch vụ'], '/new/his/ngoaitru/ksk-theo-doan/dang-ky-dv'],
  [['Ngoại trú', 'Khám sức khỏe theo đoàn', 'Thanh toán viện phí'], '/new/his/ngoaitru/ksk-theo-doan/thanh-toan/thanh-toan-vp'],
  [['Viện phí và bảo hiểm', 'Quản lý kết nối liên thông dữ liệu khám sức khỏe'], '/new/his/vien-phi/lien-thong-dl-ksk'],
  [['Viện phí và bảo hiểm', 'Job gửi checkin cổng BHXH'], '/new/his/vien-phi/ds-benh-nhan-checkin'],
  [['Viện phí và bảo hiểm', 'Quản lý liên thông cổng bệnh không lây'], '/new/his/vien-phi/lien-thong-dl-ncd'],
  [['Viện phí và bảo hiểm', 'Danh mục quy tắc check XML'], '/new/his/vien-phi/cau-hinh-rule-xml'],
  [['Cận lâm sàng & Module khác', 'Xét nghiệm'], '/new/his/cls-module-khac/xet-nghiem'],
  [['Cận lâm sàng & Module khác', 'CDHA và TDCN', 'Thực hiện CĐHA và TDCN'], '/new/his/cls-module-khac/cdha-va-tdcn/thong-ke-benh-nhan'],
  [['Dược', 'Duyệt phát thuốc ngoại trú'], '/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ls-duyet-phat-thuoc'],
  [['Dược', 'Import dữ liệu', 'Import danh mục thuốc vât tư'], '/new/his/duoc/import-du-lieu/import-dm-tvt'],
  [['Dược', 'Import dữ liệu', 'Import danh mục thuốc vât tư'], '/new/his/duoc/import-du-lieu/import-dm-tvt/import-danh-muc-tvt-bhxh'],
  [['Dược', 'Import dữ liệu', 'Import số lượng tồn kho'], '/new/his/duoc/import-du-lieu/import-sl-ton-kho'],
  [['Dược', 'Liên thông dược', 'Map danh mục liên thông His 4.0 - His 4.0'], '/new/his/duoc/lienthong/map-dm-lt-his4'],
  [['Dược', 'Công cụ dược', 'Tool kiểm tra lệch với báo cáo 19, 20'], '/new/his/duoc/tool-duoc/tool-kt-lech-bc-duoc'],
  [['Dược', 'Công cụ dược', 'Thay đổi số lô, hạn dùng'], '/new/his/duoc/tool-duoc/tool-cap-nhat-sl-hd'],
  [['Dược', 'Công cụ dược', 'Cập nhật giá thuốc, vật tư'], '/new/his/duoc/tool-duoc/tool-cap-nhat-gia-tvt'],
  [['Dược', 'Công cụ dược', 'Cập nhật ngày nhập xuất, duyệt'], '/new/his/duoc/tool-duoc/tool-cap-nhat-ngay-nx-duyet'],
  [['Dược', 'Công cụ dược', 'Tool đối chiếu danh mục thuốc/vật tư với cổng'], '/new/his/duoc/tool-duoc/tool-doi-chieu-dm-tvt-tu-cong'],
  [['Dược', 'Công cụ dược', 'Cập nhật số lô, hạn dùng theo phiếu nhập'], '/new/his/duoc/tool-duoc/cap-nhat-sl-hd-theo-phieu-nhap'],
  [['Báo cáo và tra cứu', 'Tra cứu'], '/new/his/bao-cao/tra-cuu'],
  [['Hồ Sơ Bệnh Án', 'EMR - Duyệt lãnh đạo'], '/new/his/emr/duyet-lanh-dao'],
  [['Hồ Sơ Bệnh Án', 'Theo dõi lưu trữ'], '/new/his/emr/theo-doi-luu-tru'],
  [['Hồ Sơ Bệnh Án', 'Kết xuất'], '/new/his/emr/ket-xuat'],
  [['Hồ Sơ Bệnh Án', 'Theo dõi lịch sử ký số'], '/new/his/emr/tra-cuu-logs/logs-kyso'],
].map(([menuPath, route]) => ({ title: menuPath.at(-1), menuPath, route, screenOnly: true }));
// Màn hình thuộc nhóm mơ hồ/kết nối đã giữ khóa trong code (HL7 có trường
// xác thực + log mã bệnh án, Cấu hình liên thông dược có mật khẩu/khóa):
// nhận diện là màn hình hệ thống cho người thường, Admin mới thấy tên.
// Trước đây hai route này chỉ có trong STEP_NAV nên panel nói "chưa nhận
// diện" và cổng nhãn form cũng không chặn được. Không đưa vào
// lockedMenuEntries() để không đổi đường trả lời câu hỏi.
const SCREEN_LOCKED_ENTRIES = [
  [['Cận lâm sàng & Module khác', 'HL7 FHIR Configuration', 'Test kết nối'], '/new/his/cls-module-khac/hl7-fhir-config/test-ket-noi'],
  [['Cận lâm sàng & Module khác', 'HL7 FHIR Configuration', 'Message log'], '/new/his/cls-module-khac/hl7-fhir-config/message-log'],
  [['Dược', 'Liên thông dược', 'Cấu hình liên thông'], '/new/his/duoc/lienthong/cauhinh-lt'],
].map(([menuPath, route]) => ({ title: menuPath.at(-1), menuPath, route, screenOnly: true }));
function screenLockedEntries() { return [...lockedMenuEntries(), ...SCREEN_LOCKED_ENTRIES]; }
// Các tab Tiếp nhận trong bản đồ có route riêng nhưng cùng một chức năng
// Tiếp nhận khám bệnh; thêm riêng cho nhận diện màn hình, không đổi kho
// trả lời hay đường Highlight.
function screenMenuEntries() {
  const tiepNhan = MENU_MAP_ENTRIES.find((entry) => entry.route === '/new/his/ngoaitru/tnkb/tiepnhan');
  const base = [...visibleMenuEntries(false), ...SCREEN_ONLY_ENTRIES];
  if (!tiepNhan) return base;
  return [...base,
    { ...tiepNhan, route: '/new/his/ngoaitru/tnkb/ds-tiepnhan' },
    { ...tiepNhan, route: '/new/his/ngoaitru/tnkb/ds-benh-nhan-hen-kham' },
    { ...tiepNhan, route: '/new/his/ngoaitru/tnkb/tiepnhan/ds-phieu-chi-dinh' }];
}
// Khớp route ngữ cảnh lỗi (segment định danh đã che thành :id) với bản đồ
// menu: chỉ nhận lá mà mọi segment khớp đúng và là tiền tố của route hiện
// tại, lấy lá dài nhất. :id không bao giờ khớp một segment có tên trong bản
// đồ, nên màn hình con sau lá vẫn nhận đúng lá, còn route bị che ngay trong
// phần lá thì không đoán. Nhiều lá cùng độ dài (dùng chung route) chỉ nêu
// đường menu chung chắc chắn, không chọn bừa một chức năng.
function routeSegments(route) {
  return String(route || '').split(/[?#]/)[0].split('/').filter(Boolean);
}
function bestMenuMatches(route, entries) {
  const segments = routeSegments(route);
  if (!segments.length) return { depth: 0, entries: [] };
  let best = { depth: 0, entries: [] };
  for (const entry of entries || []) {
    const leaf = routeSegments(entry.route); // route ban do la slug that, khong che thanh :id
    // Tiền tố triển khai có thể khác bản đồ (thiếu /new, thiếu /new/his
    // hoặc thêm tiền tố trước đó): chỉ khớp phần lõi sau đoạn "his",
    // nguyên vẹn và liên tục theo từng đoạn. Đoạn sau lá là màn hình con
    // nên vẫn nhận; :id không khớp đoạn có tên. Lá dài nhất thắng, nhiều
    // lá cùng độ dài thì người gọi coi là mơ hồ, không chọn bừa.
    const hisAt = leaf.indexOf('his');
    const core = hisAt >= 0 ? leaf.slice(hisAt + 1) : leaf;
    if (!core.length || core.length > segments.length) continue;
    // Route co doan "his" thi loi phai bat dau ngay sau do (tien to trien
    // khai nam TRUOC his); khong khop loi nam giua mot route la khac.
    // Route khong co "his" (thieu /new/his, hash, them tien to ung dung)
    // moi quet vi tri bat dau. Doan sau la la man hinh con nen van nhan.
    const hisInRoute = segments.indexOf('his');
    const starts = hisInRoute >= 0 ? [hisInRoute + 1]
      : segments.map((_, i) => i).filter((i) => i + core.length <= segments.length);
    const found = starts.some((at) => core.every((segment, i) => segment === segments[at + i]));
    if (!found) continue;
    if (core.length > best.depth) best = { depth: core.length, entries: [entry] };
    else if (core.length === best.depth) best.entries.push(entry);
  }
  return best;
}
function menuMatchesLabel(matches) {
  const entries = matches?.entries || [];
  if (!entries.length) return '';
  if (entries.length === 1) return `Bạn đang ở chức năng ${entries[0].title}.`;
  const common = [];
  for (let i = 0; entries.every((entry) => entry.menuPath[i] && entry.menuPath[i] === entries[0].menuPath[i]); i++) {
    common.push(entries[0].menuPath[i]);
  }
  const reason = 'chưa xác định đúng chức năng vì nhiều chức năng dùng chung đường dẫn này';
  return common.length ? `Bạn đang ở nhóm ${common.at(-1)} (${reason}).`
    : `Chưa xác định đúng chức năng vì nhiều chức năng dùng chung đường dẫn này.`;
}
function errorMenuLabel(route) {
  if (!routeSegments(route).length) return '';
  const user = bestMenuMatches(route, screenMenuEntries());
  const admin = bestMenuMatches(route, screenLockedEntries());
  if (!adminUnlocked()) {
    // Không lộ đường cấu hình/quản trị cho người thường, kể cả tên màn hình
    // lấy từ giao diện; lá thường dài hơn hẳn thì vẫn là màn hình thường.
    if (admin.entries.length && admin.depth >= user.depth) return 'Bạn đang ở một màn hình hệ thống.';
    return menuMatchesLabel(user) || 'Chưa xác định được menu từ đường dẫn hiện tại.';
  }
  if (user.depth === admin.depth && user.entries.length && admin.entries.length) {
    return menuMatchesLabel({ depth: user.depth, entries: [...user.entries, ...admin.entries] });
  }
  return menuMatchesLabel(admin.depth > user.depth ? admin : user)
    || 'Chưa xác định được menu từ đường dẫn hiện tại.';
}
function errorMenuEntry(route) {
  const user = bestMenuMatches(route, screenMenuEntries());
  const admin = bestMenuMatches(route, screenLockedEntries());
  if (!adminUnlocked()) return admin.entries.length && admin.depth >= user.depth ? null
    : user.entries.length === 1 ? user.entries[0] : null;
  const best = admin.depth > user.depth ? admin : user.depth > admin.depth ? user : { entries: [] };
  return best.entries.length === 1 ? best.entries[0] : null;
}
// Tab Tiếp nhận đã khảo sát trong bản đồ; chỉ dùng khi menu cấp 1 đang
// chọn đúng là Ngoại trú. Nhãn do content script lọc theo allowlist,
// chỉ ở tại máy, không gửi AI.
const TIEP_NHAN_TABS = ['Tiếp nhận bệnh nhân', 'Danh sách bệnh nhân tiếp nhận',
  'Danh sách bệnh nhân hẹn khám', 'Danh sách phiếu đã chỉ định'];
// Dự phòng Khám bệnh chi tiết (ảnh thật 16/12/2026: route chi tiết chưa
// biết nên không đoán route; bestMenuMatches đòi đủ lõi route lá liên tục
// nên route con thay đoạn lá sẽ trượt). Chỉ nhận khi tổ hợp nhãn
// allowlist đủ chắc: menu Ngoại trú đang chọn + tab Danh sách khám bệnh,
// hoặc menu Ngoại trú + ít nhất 3 mục lượt khám trong đó ít nhất 2 mục
// đặc trưng. Nhãn chỉ tại máy, không gửi AI/hàng chờ.
const EXAM_SECTIONS = ['Kết quả khám tổng hợp', 'DS phiếu đã chỉ định', 'Khám lâm sàng',
  'Chỉ định dịch vụ CLS', 'Chỉ định dịch vụ khác', 'Chỉ định thuốc, vật tư',
  'Xử trí khám bệnh', 'Danh sách phiếu', 'CSSK Bà mẹ & Trẻ em', 'In ấn',
  'Bệnh án chi tiết', 'Khám sức khỏe'];
const EXAM_STRONG_SECTIONS = ['Kết quả khám tổng hợp', 'Khám lâm sàng',
  'Chỉ định dịch vụ CLS', 'Chỉ định thuốc, vật tư', 'Xử trí khám bệnh'];
function examLabelsMatch(navLabels) {
  // Menu cap 1 dang chon KHAC Ngoai tru thi khong doan; khong doc duoc
  // menu cap 1 (selector active cua HIS chua xac minh) thi to hop phai
  // chat hon: tab Danh sach kham benh + it nhat 2 muc luot kham, hoac
  // >=3 muc trong do >=2 dac trung. Mot nhan don le khong du.
  if (navLabels?.topMenu && navLabels.topMenu !== 'Ngoại trú') return null;
  const sections = [...new Set((navLabels?.examSections || []).filter((x) => EXAM_SECTIONS.includes(x)))];
  const strong = sections.filter((x) => EXAM_STRONG_SECTIONS.includes(x));
  const enough = navLabels?.topMenu === 'Ngoại trú'
    ? navLabels.tab === 'Danh sách khám bệnh' || (sections.length >= 3 && strong.length >= 2)
    : (navLabels?.tab === 'Danh sách khám bệnh' && sections.length >= 2)
      || (sections.length >= 3 && strong.length >= 2);
  if (!enough) return null;
  return { section: EXAM_SECTIONS.includes(navLabels.examSection) ? navLabels.examSection : '' };
}
function recognizeHisRoute(route, navLabels) {
  const user = bestMenuMatches(route, screenMenuEntries());
  const admin = bestMenuMatches(route, screenLockedEntries());
  const system = !adminUnlocked() && admin.entries.length > 0 && admin.depth >= user.depth;
  const entry = errorMenuEntry(route);
  const exam = !system ? examLabelsMatch(navLabels) : null;
  if (entry) return { entry, system, matchedBy: 'route',
    section: entry.route === '/new/his/ngoaitru/kb/ds-khambenh' ? (exam?.section || '') : '' };
  if (exam) {
    const kham = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/kb/ds-khambenh');
    if (kham) return { entry: kham, system, matchedBy: 'labels', section: exam.section };
  }
  if (!system) {
    const segs = routeSegments(route);
    const pair = (x, y) => segs.some((v, i) => v === x && segs[i + 1] === y);
    // Nhánh route Khám chỉ nhận kèm tín hiệu Ngoại trú/tab/tiêu đề form
    // CLS allowlist; một nhãn chung hay tiêu đề đứng một mình không đủ.
    if (pair('ngoaitru', 'kb') && (navLabels?.topMenu === 'Ngoại trú'
        || navLabels?.tab === 'Danh sách khám bệnh'
        || navLabels?.formTitle === 'Chỉ định dịch vụ CLS')) {
      const kham = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/kb/ds-khambenh');
      if (kham) return { entry: kham, system, matchedBy: 'route-branch',
        section: navLabels?.formTitle === 'Chỉ định dịch vụ CLS' ? navLabels.formTitle : '' };
    }
    // Nhanh Tiep nhan: route con la duoi ngoaitru/tnkb chi nhan kem tin
    // hieu Ngoai tru/tab Tiep nhan allowlist, nhu nhanh Kham o tren.
    if (pair('ngoaitru', 'tnkb') && (navLabels?.topMenu === 'Ngoại trú'
        || TIEP_NHAN_TABS.includes(navLabels?.tab))) {
      const tiepNhan = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/tnkb/tiepnhan');
      if (tiepNhan) return { entry: tiepNhan, system, matchedBy: 'route-branch', section: '' };
    }
    // DTNT: phân biệt dtnt với mo-dtnt trước tiền tố; anh em lạ không đoán.
    if (pair('dieu-tri-ngoai-tru', 'mo-dtnt')) {
      const mo = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/dieu-tri-ngoai-tru/mo-dtnt');
      if (mo) return { entry: mo, system, matchedBy: 'route-branch', section: '' };
    }
    if (pair('dieu-tri-ngoai-tru', 'dtnt')) {
      const ds = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/dieu-tri-ngoai-tru/dtnt/ds-benh-nhan');
      if (ds) return { entry: ds, system, matchedBy: 'route-branch', section: '' };
    }
  }
  if (!system && navLabels?.topMenu === 'Ngoại trú' && TIEP_NHAN_TABS.includes(navLabels?.tab)) {
    const tiepNhan = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/tnkb/tiepnhan');
    if (tiepNhan) return { entry: tiepNhan, system, matchedBy: 'tab' };
  }
  return { entry: null, system, matchedBy: '' };
}
function screenDisplayName(screen) {
  return screen?.entry?.title
    ? screen.entry.title + (screen.section ? ` • ${screen.section}` : '') : '';
}
let lastNavDiagnosticCopy = '';
// Chép chẩn đoán menu đã lọc (chỉ phiên Admin): lấy chẩn đoán mới nhất
// từ tab HIS trước khi chép để đúng lần Highlight/Tự mở vừa fail.
async function copyNavDiagnostic() {
  if (!adminUnlocked()) return false;
  try { await detectHisScreen(); } catch (error) { /* dùng bản đã có */ }
  if (!lastNavDiagnosticCopy) return false;
  try {
    await navigator.clipboard.writeText(lastNavDiagnosticCopy);
    return true;
  } catch (error) { return false; }
}
function renderScreenDiagnostic(screen) {
  const moduleEl = document.getElementById('screen-module');
  const urlEl = document.getElementById('screen-url');
  if (moduleEl) moduleEl.innerHTML = screen?.entry
    ? `<b>Chức năng:</b> ${escapeHtml(screen.entry.title)}<br><b>Menu:</b> ${escapeHtml(screen.entry.menuPath.join(' → '))}`
    : `<b>Chức năng:</b> ${screen?.system ? 'màn hình hệ thống' : 'chưa nhận diện'}`;
  const matched = { route: 'khớp route', tab: 'khớp tab', labels: 'khớp nhãn điều hướng',
    'route-branch': 'khớp nhánh route + nhãn' }[screen?.matchedBy]
    || (screen?.system ? 'màn hình hệ thống' : 'chưa khớp');
  let html = `<b>Route an toàn:</b> ${escapeHtml(screen?.route || '—')} • ${matched} • <b>Menu đang chọn:</b> ${escapeHtml(screen?.navLabels?.topMenu || '—')} • <b>Tab đang chọn:</b> ${escapeHtml(screen?.navLabels?.tab || '—')}`;
  // Chan doan ky thuat chi trong phien Admin (muc nay von an voi nguoi
  // thuong, va khong ghi noi dung ky thuat vao DOM khi chua mo Admin):
  // route da che dinh danh o tren, so ung vien tung cap lan dieu huong
  // gan nhat, nhan menu vung dieu huong content script da loc. Khong
  // than trang/bang/gia tri o/ho so, khong gui AI, khong luu storage.
  if (adminUnlocked() && screen?.diagnostic) {
    const last = screen.diagnostic.lastNav;
    const steps = Array.isArray(last?.steps) ? last.steps.filter(Boolean) : [];
    html += `<br><b>Điều hướng gần nhất:</b> ${last
      ? `${escapeHtml(last.mode || '—')} • ${escapeHtml((last.path || []).join(' → '))} • ${escapeHtml(last.outcome || 'đang chạy')}`
        + (steps.length ? ` • ứng viên: ${steps.map((x) => `cấp ${Number(x.index) + 1} “${escapeHtml(x.label || '')}”=${Number(x.candidates) || 0}${x.container ? '' : ' (không container)'}`).join('; ')}` : '')
        + (last.overflow ? ` • menu ⋮: ${escapeHtml(last.overflow)}` : '')
      : 'chưa có lần điều hướng nào trong tab này'}`;
    const labels = Array.isArray(screen.diagnostic.navMenuLabels)
      ? screen.diagnostic.navMenuLabels.slice(0, 80) : [];
    html += `<br><b>Nhãn menu vùng điều hướng (${labels.length}):</b> ${labels.map(escapeHtml).join(' · ') || '—'}`;
    const top = screen.diagnostic.topMenu;
    if (top) {
      html += `<br><b>Chẩn đoán menu cấp 1:</b> ${escapeHtml(top.wantedLabel || '—')}`
        + ` • ứng viên ${Number(top.candidateCount) || 0}, đạt ${Number(top.acceptedCount) || 0}`
        + ` • nhãn cùng dải trên: ${(top.topLabels || []).map(escapeHtml).join(' · ') || '—'}`;
      // Chỉ dữ liệu chẩn đoán đã lọc từ content script: nhãn cấp 1,
      // tag/class đã lọc, rect, lý do loại, version. Không route/nội dung.
      lastNavDiagnosticCopy = JSON.stringify({
        contentScriptVersion: top.contentScriptVersion || '',
        wantedLabel: top.wantedLabel || '', topLabels: top.topLabels || [],
        candidateCount: top.candidateCount || 0, acceptedCount: top.acceptedCount || 0,
        candidates: top.candidates || [],
        lastNav: last ? { mode: last.mode || '', path: last.path || [],
          outcome: last.outcome || '', steps: steps, overflow: last.overflow || '' } : null,
      }, null, 2);
    } else lastNavDiagnosticCopy = '';
  } else lastNavDiagnosticCopy = '';
  const copyButton = document.getElementById('btn-copy-nav-diagnostic');
  if (copyButton) copyButton.hidden = !(adminUnlocked() && lastNavDiagnosticCopy);
  if (urlEl) urlEl.innerHTML = html;
}
// Mặc định content script chỉ trả route sạch/module. Đếm cấu trúc chỉ
// khi structure:true (nút Phân tích màn hình), đếm trạng thái bệnh nhân
// chỉ khi status:true (câu hỏi trạng thái rõ ràng).
async function detectHisScreen(options = {}) {
  try {
    const tab = await findHisTab();
    if (!tab || !tab.id) return null;
    const response = await sendHisMessage(tab, {
      type: 'his-chatbot-analyze-screen',
      structure: options.structure === true,
      status: options.status === true,
      // Chi phien Admin moi xin chan doan dieu huong/nhan menu.
      diagnostic: adminUnlocked() === true,
    });
    if (response?.ok) {
      hisCurrentScreen = { ...response.data, ...recognizeHisRoute(response.data.route, response.data.navLabels) };
      renderScreenDiagnostic(hisCurrentScreen);
      return hisCurrentScreen;
    }
    // Content script vắng/tiêm lỗi: route sạch từ chính tab.url vẫn nhận
    // diện được màn hình (kể cả Trang chủ), không query/hash/định danh.
    const route = cleanHisRouteFromUrl(tab.url);
    if (!route) return null;
    hisCurrentScreen = { route, module: '', title: '', url: '', forms: null, inputs: null,
      buttons: null, tables: null, patientStatuses: null, routeOnly: true,
      ...recognizeHisRoute(route) };
    renderScreenDiagnostic(hisCurrentScreen);
    return hisCurrentScreen;
  } catch (error) { return null; }
}

// On-demand error context: only for an error-classified user message.
// Local only, never stored, never sent to AI.
async function readErrorContext() {
  try {
    const tab = await findHisTab();
    if (!tab || !tab.id) return null;
    const response = await sendHisMessage(tab, { type: 'his-chatbot-read-error-context' });
    return response && response.ok ? response.data : null;
  } catch (error) { return null; }
}

// ---- Giao diện xác thực Admin trong khung chat ----
let adminWasUnlocked = false;
let adminCardSequence = 0;
function renderAdminBadge() {
  if (typeof document === 'undefined') return;
  const bar = $('admin-bar');
  if (!bar) return;
  const unlocked = adminUnlocked();
  // Theme Admin chỉ bật khi Authenticator đã đúng và phiên còn mở;
  // trước xác thực / trong 5 giây che / hết hạn / Khóa đều màu thường.
  // Phiên chỉ ở bộ nhớ nên đóng panel mở lại cũng màu thường.
  document.body?.classList.toggle('admin-mode', unlocked);
  bar.hidden = !unlocked;
  const attach = $('chat-attach'); if (attach) attach.hidden = !unlocked;
  // Mục quản trị/kỹ thuật trong Cài đặt (Screen Intelligence, cấu hình
  // AI/API, Câu chưa trả lời, Phản hồi câu trả lời) chỉ hiện trong phiên
  // Admin đang mở; người thường không thấy thẻ/nút gợi ý Admin nào. Đây
  // chỉ che giao diện, không phải bảo mật; hàng chờ/AI phía sau giữ nguyên.
  for (const id of ['sync-code-section', 'screen-section', 'ai-section', 'unanswered-section', 'feedback-section']) {
    const section = $(id); if (section) section.hidden = !unlocked;
  }
  if (unlocked) {
    const seconds = Math.max(0, Math.ceil((adminGate.unlockedUntil - Date.now()) / 1000));
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    $('admin-badge-text').textContent = `ADMIN — phiên còn ${mm}:${ss}`;
  } else if (adminWasUnlocked) {
    if (adminLearnFlow) adminLearnExpiredPending = true;
    adminLearnFlow = null;
    appendChat('His 4.0', 'Phiên Admin đã hết hạn và tự khóa. Chatbot trở lại phạm vi người dùng cuối.');
  }
  adminWasUnlocked = unlocked;
}
if (typeof document !== 'undefined' && $('admin-bar')) {
  renderAdminBadge();
  setInterval(renderAdminBadge, 1000);
  $('admin-lock').addEventListener('click', () => {
    adminGate?.lock();
    if (adminLearnFlow) adminLearnExpiredPending = true;
    adminLearnFlow = null;
    adminWasUnlocked = false;
    renderAdminBadge();
    appendChat('His 4.0', 'Đã khóa chế độ Admin. Chatbot trở lại phạm vi người dùng cuối.');
  });
}
function adminLockoutText(lockedUntil) {
  const minutes = Math.max(1, Math.ceil((lockedUntil - Date.now()) / 60000));
  return `Nhập sai quá nhiều lần nên xác thực Admin tạm khóa khoảng ${minutes} phút.`;
}
function showAdminAuth(flow) {
  const enroll = flow.type === 'enroll';
  const card = appendChat('His 4.0', enroll
    ? 'Lần đầu trên máy này: mở Google Authenticator hoặc Microsoft Authenticator, quét mã QR dưới đây, rồi nhập mã 6 số trong ứng dụng. Người cài đầu tiên trên máy này là người giữ mã Admin của máy.'
    : 'Nhập mã 6 số trong ứng dụng Authenticator để mở chế độ Admin.', { noActions: true });
  const box = document.createElement('div');
  box.className = 'admin-auth';
  if (enroll) {
    const qr = document.createElement('div');
    qr.className = 'admin-qr';
    qr.setAttribute('role', 'img');
    qr.setAttribute('aria-label', 'Mã QR cài Authenticator cho HIS AI Support');
    qr.innerHTML = globalThis.HisQrSvg(flow.otpauth); // SVG tự tạo cục bộ
    const manual = document.createElement('p');
    manual.className = 'muted';
    manual.textContent = 'Không quét được thì nhập khóa này trong ứng dụng Authenticator: ';
    const key = document.createElement('code');
    key.textContent = flow.secret.replace(/(.{4})/g, '$1 ').trim();
    manual.appendChild(key);
    box.append(qr, manual);
  }
  const id = `admin-code-${++adminCardSequence}`;
  const label = document.createElement('label');
  label.htmlFor = id;
  label.textContent = 'Mã Authenticator 6 số';
  const input = document.createElement('input');
  input.type = 'text'; input.id = id; input.name = id;
  input.inputMode = 'numeric'; input.autocomplete = 'one-time-code';
  input.maxLength = 6; input.pattern = '[0-9]{6}'; input.placeholder = '123456';
  const status = document.createElement('p');
  status.className = 'muted'; status.setAttribute('aria-live', 'polite');
  const submit = document.createElement('button');
  submit.type = 'button'; submit.textContent = 'Xác thực';
  const cancel = document.createElement('button');
  cancel.type = 'button'; cancel.className = 'kind-switch'; cancel.textContent = 'Hủy';
  const finish = (message) => { box.replaceChildren(); status.textContent = message; box.appendChild(status); };
  const verify = async () => {
    submit.disabled = true;
    const result = await adminGate.submitCode(input.value);
    if (result.type === 'unlocked') {
      finish(result.enrolled ? 'Đã cài Authenticator trên máy này.' : 'Xác thực đúng.');
      adminWasUnlocked = true;
      renderAdminBadge();
      appendChat('His 4.0', 'Đã mở chế độ Admin trong 15 phút. Bạn hỏi được cấu hình, tham số, hệ thống và quản trị từ dữ liệu hiện có. Addon vẫn không hiện mật khẩu/token thật và không tự thao tác nghiệp vụ.');
      return;
    }
    if (result.type === 'locked-out') { finish(adminLockoutText(result.lockedUntil)); return; }
    submit.disabled = false;
    status.textContent = result.type === 'wrong-code'
      ? `Mã chưa đúng. Còn ${result.failsLeft} lần thử trước khi tạm khóa.`
      : 'Lượt xác thực này đã hết. Bạn nhắn lại để bắt đầu.';
    input.select();
  };
  submit.addEventListener('click', verify);
  input.addEventListener('keydown', (event) => { if (event.key === 'Enter') verify(); });
  cancel.addEventListener('click', () => { adminGate.cancelAuth(); finish('Đã hủy xác thực Admin.'); });
  box.append(label, input, submit, cancel, status);
  card.appendChild(box);
  input.focus();
}
function handleDelayedAdminFlow(flow) {
  if (flow.type === 'locked-out') appendChat('His 4.0', adminLockoutText(flow.lockedUntil));
  else showAdminAuth(flow);
}
function handleAdminFlow(flow) {
  if (flow.type === 'not-understood') appendChat('His 4.0', flow.text);
}
// Xoa highlight/badge/icon cu tren HIS khi doi cau hoi/xoa chat:
// chi Highlight theo buoc dang huong dan hoac nguoi dung bam yeu cau.
async function clearHisHighlight() {
  try {
    const tab = await findHisTab();
    if (tab?.id) await sendHisMessage(tab, { type: 'his-chatbot-clear-highlight' });
  } catch (error) { /* tab HIS vang: khong co highlight de xoa */ }
}
async function askChatbot(question, options = {}) {
  void clearHisHighlight();
  const q = clean(question);
  if (!q) return;
  const sentAt = Date.now();
  if (!options.skipUser) appendChat('Bạn', q,
    options.replyTo ? { replyQuote: options.replyTo.text } : undefined);
  $('chat-input').value = '';
  chatPendingTurns += 1;
  showChatTyping();
  const generation = chatGeneration;
  const turn = async () => {
    if (generation !== chatGeneration) { chatPendingTurns -= 1; return; }
    const outputs = [];
    chatOutputBuffer = outputs;
    try {
      await processChatbotQuestion(q, { ...options, rawQuestion: question });
    } catch (error) {
      appendChat('His 4.0', 'Tôi chưa xử lý được câu này. Bạn thử hỏi lại sau ít phút nhé.',
        { mascotState: 'error' });
    }
    if (generation !== chatGeneration) {
      chatOutputBuffer = null; chatPendingTurns -= 1; hideChatTyping(); return;
    }
    const remaining = CHAT_RESPONSE_MIN_MS - (Date.now() - sentAt);
    if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
    chatOutputBuffer = null;
    const log = $('chat-log');
    outputs.forEach((node) => log.appendChild(node));
    // Chỉ đáp án cuối của lượt chạy chữ; thông báo phụ trước đó (vd AI
    // chưa trả được rồi đáp án kho) hiện đủ ngay để không kéo dài lượt.
    const typewriterStates = outputs.map((node) => node._typewriter).filter(Boolean);
    const lastTypewriter = typewriterStates.at(-1) || null;
    typewriterStates.slice(0, -1).forEach((state) => finishChatTypewriter(state));
    if (chatPendingTurns > 1) showChatTyping(); else hideChatTyping();
    log.scrollTop = log.scrollHeight;
    // Lượt sau chỉ xử lý khi đáp án này chạy xong (hoặc người dùng bấm
    // bong bóng hiện đủ ngay): gửi câu mới giữa chừng không mất/đảo
    // thứ tự đáp án.
    if (lastTypewriter) await scheduleChatTypewriter(lastTypewriter);
    chatPendingTurns -= 1;
    if (chatPendingTurns > 0) showChatTyping(); else hideChatTyping();
    log.scrollTop = log.scrollHeight;
  };
  chatTurnQueue = chatTurnQueue.then(turn, turn);
  return chatTurnQueue;
}
async function processChatbotQuestion(q, options = {}) {
  activeChatQuestion = q;
  const qNorm = noAccent(q);
  if (!options.forcedKind && adminGate) {
    const adminFlow = await adminGate.handleMessage(q);
    if (adminFlow) { handleAdminFlow(adminFlow); return; }
  }



  if (!options.forcedKind && wrongAnswerFlow) {
    const flow = wrongAnswerFlow; wrongAnswerFlow = null;
    if (/^(huy|bo qua|thoi|khong can)$/.test(qNorm.trim())) {
      appendChat('His 4.0', 'Đã hủy. Bạn hỏi lại câu khác nhé.', { status: 'answered', kind: 'guide' });
      return;
    }
    // Người dùng đã mô tả lỗi: tìm hướng dẫn xử lý lỗi, loại trừ ý
    // định vừa trả sai; chưa có thì ghi nhận gửi Admin + thông báo.
    let fix = chatbotAnswerDetailed(q, 'error');
    if (fix.intent?.id && excludedIntentIds.has(fix.intent.id)) fix = { status: 'miss', kind: 'error' };
    excludedIntentIds.clear();
    if (fix.status === 'answered') {
      appendChat('His 4.0', fix.text, { ...fix, question: q });
      return;
    }
    let recorded = false;
    try {
      recorded = (await globalThis.HisUnanswered?.recordIfMiss?.({
        result: { status: 'miss', kind: 'error' }, question: q, admin: adminUnlocked(),
        restricted: Boolean(restrictedTopic(q)), system: isSystemError(q),
        menu: flow.menuPath?.join(' → ') || '', field: '',
        accountName: lastHeaderIdentity?.loginName || '',
      }))?.recorded === true;
      if (recorded) { void globalThis.HisUnanswered?.autoSendPending?.({ attempts: 1 }).catch(() => {}); void remindUnitCodeOnce(); }
    } catch (error) { /* hàng chờ lỗi không chặn chat */ }
    appendChat('His 4.0',
      recorded
        ? 'Tôi chưa có hướng dẫn xử lý lỗi này trong kho. Tôi đã ghi nhận và gửi Admin để bổ sung; bạn bấm “Nhờ admin hỗ trợ” nếu cần Admin vào xử lý ngay cho đơn vị.'
        : 'Tôi chưa có hướng dẫn xử lý lỗi này trong kho và chưa ghi nhận được (nội dung có thể chứa dữ liệu nhạy cảm). Bạn bấm “Nhờ admin hỗ trợ” để Admin vào xử lý cho đơn vị.',
      { status: 'miss', kind: 'error', question: q, menuPath: flow.menuPath });
    return;
  }
  if (!options.forcedKind && supportFlow) {
    if (/^(huy|bo qua|thoi|khong can)$/.test(qNorm.trim())) {
      supportFlow = null;
      appendChat('His 4.0', 'Đã hủy yêu cầu nhờ admin hỗ trợ.', { status: 'answered', kind: 'guide' });
      return;
    }
    const code = q.trim().toUpperCase();
    if (!/^(74|79|72)[0-9]{3}$/.test(code)) {
      appendChat('His 4.0', 'Mã đơn vị gồm 5 ký tự số, bắt đầu bằng 74, 79 hoặc 72. Bạn gõ lại mã đơn vị, hoặc gõ “hủy”.',
        { status: 'answered', kind: 'guide' });
      return;
    }
    const flow = supportFlow; supportFlow = null;
    await submitSupportRequest(flow, code);
    return;
  }
  if (!options.forcedKind && await handleAdminLearnMessage(q, options.rawQuestion)) return;
  if (!options.forcedKind) {
    const small = smalltalkResult(q);
    if (small) { appendChat('His 4.0', small.text, small); return; }
  }
  if (!options.forcedKind && /^hoc\s*:/i.test(qNorm)) {
    if (!adminUnlocked()) { appendChat('His 4.0', 'Chức năng dạy kiến thức chỉ dùng ở chế độ Admin. Bạn mở Admin Authenticator trước nhé.'); return; }
    const body = q.replace(/^[^:]+:/, '').trim();
    const parts = body.split(/=>|->/);
    if (parts.length < 2 || !parts[0].trim() || !parts.slice(1).join(' ').trim()) {
      appendChat('His 4.0', 'Bạn dạy theo mẫu: Học: [câu hỏi] => [câu trả lời]'); return;
    }
    const item = { question: parts[0].trim(), answer: parts.slice(1).join('=>').trim(), at: new Date().toISOString() };
    // P2-004: quota rõ, không cắt âm thầm/không báo đã lưu khi lưu hỏng.
    if (item.question.length > 500 || item.answer.length > 5000) {
      appendChat('His 4.0', 'Học liệu dạy tay tối đa câu hỏi 500 ký tự và đáp án 5.000 ký tự. Anh/chị rút ngắn rồi dạy lại; chưa lưu gì.');
      return;
    }
    try {
      const data = await chrome.storage.local.get('hisLearned');
      const list = Array.isArray(data.hisLearned) ? data.hisLearned : [];
      list.push(item); await chrome.storage.local.set({ hisLearned: list.slice(-1000) });
    } catch (error) {
      appendChat('His 4.0', 'Chưa lưu được học liệu (bộ nhớ addon có thể đã đầy). Dữ liệu cũ giữ nguyên.');
      return;
    }
    appendChat('His 4.0', `Đã học kiến thức mới: “${item.question}”. Chatbot sẽ dùng ngay trên máy này; vào Cài đặt xuất file kiến thức đã học để đồng bộ Git.`);
    return;
  }
  // Audience trước học liệu/lối tắt/màn hình: câu Admin/cấu hình của
  // người thường dừng ở đây, không đọc học liệu hay màn hình.
  const earlyGate = audienceGate(q, options.forcedKind);
  if (earlyGate?.result) {
    appendChat('His 4.0', earlyGate.result.text, { ...earlyGate.result, question: q });
    return;
  }
  await detectHisScreen(); // chỉ route sạch tại máy, không gửi AI
  const replyResult = options.replyTo ? replyContextResult(q, options.replyTo) : null;
  if (replyResult) { appendChat('His 4.0', replyResult.text, replyResult); return; }
  // Kiến thức dạy tay và file học liệu chưa có trường phân loại audience
  // nên chỉ dùng trong phiên Admin. Dữ liệu đã lưu giữ nguyên, không xóa
  // hay ghi lại; khi Admin hỏi, học liệu thừa hưởng nav đã xác minh của
  // ý định khớp thay vì nuốt nút điều hướng.
  if (adminUnlocked()) {
    try {
      const learnedData = await chrome.storage.local.get('hisLearned');
      const learned = Array.isArray(learnedData.hisLearned) ? learnedData.hisLearned : [];
      const hit = learned.find((item) => noAccent(item.question) === qNorm || qNorm.includes(noAccent(item.question)) || noAccent(item.question).includes(qNorm));
      if (hit && qNorm.length >= 4) {
        appendChat('His 4.0', hit.answer, withVerifiedNav({ status: 'answered', kind: 'guide', question: q }, q, options.forcedKind));
        return;
      }
    } catch (error) {}
    try {
      const filesData = await chrome.storage.local.get('hisLearnedFiles');
      const files = Array.isArray(filesData.hisLearnedFiles) ? filesData.hisLearnedFiles : [];
      const words = qNorm.split(/\s+/).filter((w)=>w.length>2);
      let bestFile=null,bestScore=0;
      for(const f of files){ const body=noAccent(f.content||''); const score=words.filter((w)=>body.includes(w)).length; if(score>bestScore){bestScore=score;bestFile=f;} }
      if(bestFile && words.length && bestScore>=Math.ceil(words.length*0.6)){
        const lines=(bestFile.content||'').split(/\n+/).filter((line)=>words.some((w)=>noAccent(line).includes(w))).slice(0,8);
        appendChat('His 4.0',`Theo học liệu “${bestFile.name}”:\n${lines.join('\n')}`,
          withVerifiedNav({ status: 'answered', kind: 'guide', question: q }, q, options.forcedKind));
        return;
      }
    } catch (error) {}
  }
  // Lối tắt khám bệnh chỉ cho câu chung chưa khớp ý định cụ thể nào, và
  // luôn kèm menu/route Khám bệnh đã xác minh trong STEP_NAV.
  if (!options.forcedKind && !matchStepIntent(q) && /(kham benh|bac si.*kham|bac sy.*kham)/.test(qNorm) && /(thao tac|ntn|nhu the nao|lam sao|huong dan|roi|sau do|tiep theo)/.test(qNorm)) {
    const nav = typeof STEP_NAV !== 'undefined' ? STEP_NAV.khamBenh : null;
    appendChat('His 4.0', 'Sau tiếp nhận, bác sĩ thao tác khám bệnh như sau:\nBước 1. Bấm Ngoại trú.\nBước 2. Bấm Khám bệnh.\nBước 3. Chọn đúng bệnh nhân đang chờ khám (🔴 Chờ khám).\nBước 4. Mở Khám lâm sàng, nhập lý do vào viện, quá trình bệnh lý, tiền sử.\nBước 5. Nhập sinh tồn: mạch, nhiệt độ, huyết áp, nhịp thở, SpO₂, cân nặng, chiều cao.\nBước 6. Khám toàn thân/bộ phận, nhập chẩn đoán chính và chẩn đoán kèm theo.\nBước 7. Chỉ định CLS/dịch vụ khác nếu cần, kê thuốc/vật tư.\nBước 8. Xử trí: cấp toa cho về, hẹn khám, điều trị ngoại trú, nhập viện hoặc chuyển viện, rồi Lưu.\nBạn đang ở bước nào trong các bước trên, tôi hướng dẫn chi tiết bước đó nhé?',
      { status: 'answered', kind: 'guide', question: q, menuPath: nav?.menuPath, route: nav?.route, title: 'Khám bệnh' });
    return;
  }
  // Chỉ câu nối tiếp trơ trọi ("rồi", "tiếp theo") và kho không trả lời
  // được mới hỏi lại phần tiếp theo. Trước đây "làm sao..." ngắn bị
  // fallback nuốt dù có ý định; một câu đã trả lời được không bao giờ
  // kèm bong bóng "chưa rõ" (mỗi nhánh dưới đây đều return sau một thẻ).
  if (!options.forcedKind && /^(roi|sau do|tiep theo)( roi| sao| the nao| ntn)?$/.test(qNorm.trim())
      && !chatSessionContext && !matchStepIntent(q)) {
    appendChat('His 4.0', 'Câu hỏi chưa rõ, bạn muốn tôi hướng dẫn tiếp phần nào? Bạn chọn: tiếp nhận bệnh nhân, khám bệnh của bác sĩ, chỉ định CLS, kê thuốc, thu viện phí/BHYT, hay xử trí ra viện/hẹn khám?');
    return;
  }
  if (!options.forcedKind && /(trang thai.*(benh nhan|bn)|bn.*trang thai|cham do|cham cam|cham xanh|bieu tuong.*trang thai|ghi chu.*trang thai)/.test(qNorm)) {
    const screen = await detectHisScreen({ status: true });
    const statuses = screen?.patientStatuses;
    const c = statuses?.counts;
    let text = 'Trạng thái bệnh nhân trên màn hình:\n🔴 Chờ khám\n🟠 Đang khám\n🟢 Kết thúc khám\n🚩 Chưa thực hiện CLS\n🟧 Đang thực hiện CLS\n🟩 Đã thực hiện CLS\n🔵 BN ưu tiên\n🔴 BN cấp cứu';
    if (statuses?.verified === true && c) {
      text += `\n\nTrên màn hình hiện tại tôi đếm được: 🔴 ${c.choKham} chờ khám · 🟠 ${c.dangKham} đang khám · 🟢 ${c.ketThucKham} kết thúc khám · 🚩 ${c.chuaCls} chưa thực hiện CLS · 🟧 ${c.dangCls} đang thực hiện CLS · 🟩 ${c.daCls} đã thực hiện CLS. Chỉ đếm biểu tượng, không đọc thông tin bệnh nhân.`;
    } else {
      // verified:false = không thấy icon allowlist nào; không suy số 0.
      text += '\n\nTôi chưa đếm được và chưa xác minh được biểu tượng trạng thái trên màn hình hiện tại nên không đưa ra số liệu. Bạn mở danh sách bệnh nhân/khám bệnh, tải lại trang một lần rồi hỏi lại nhé.';
    }
    appendChat('His 4.0', text, { status: 'answered', kind: 'guide', question: q });
    return;
  }
  // "Chỗ này bị sai, chỉ tôi cách sửa": đọc trực tiếp màn hình HIS đang
  // mở (chức năng, popup lỗi, trường bị đánh dấu, ô đang nhập), không
  // xin ảnh chụp.
  if (!options.forcedKind && /(cho nay bi sai|chi toi cach sua|cho nay sai|sai roi sua sao)/.test(qNorm)) {
    const screen = await detectHisScreen();
    const ctx = await readErrorContext();
    const entry = screen?.entry || (ctx?.route ? matchMenuByRoute(ctx.route) : null);
    const seen = [...(ctx?.popups || []), ...(ctx?.validation || [])];
    let text = entry
      ? `Tôi đọc trực tiếp màn hình của anh/chị: đang ở chức năng ${entry.title}.`
      : 'Tôi chưa nhận diện được chức năng trên tab HIS đang mở.';
    if (seen.length) text += `\nThông báo/lỗi đang hiện: “${seen[0]}”`;
    if (ctx?.invalidLabels?.length) text += `\nTrường bị đánh dấu lỗi: ${ctx.invalidLabels.join(', ')}.`;
    if (ctx?.focusedField?.label) text += `\nÔ đang nhập: ${ctx.focusedField.label}.`;
    if (seen.length) {
      const fix = chatbotAnswerDetailed(`${seen.join('. ')} ${entry?.title || ''}`, 'error');
      if (fix && !fix.text.startsWith('Tôi chưa')) text += `\n${fix.text}`;
      else text += '\nAnh/chị sửa đúng trường bị đánh dấu, kiểm tra các ô bắt buộc dấu * rồi thử lưu lại một lần; vẫn lỗi thì chụp popup gửi VNPT hỗ trợ kèm thao tác vừa làm.';
    } else if (entry) {
      text += '\nHiện tôi chưa thấy popup lỗi hay trường bị đánh dấu sai trên màn hình này. Anh/chị cho tôi biết chỗ nào đang sai (tên trường hoặc nút bấm không được), tôi chỉ cách sửa ngay tại chức năng này.';
    } else {
      text += ' Anh/chị mở tab VNPT HIS đã đăng nhập ở cửa sổ này, tải lại trang một lần rồi hỏi lại, tôi đọc màn hình và chỉ cách sửa.';
    }
    appendChat('His 4.0', text, entry ? { menuPath: entry.menuPath, route: entry.route } : {});
    return;
  }
  if (!options.forcedKind && /(man hinh nay|chuc nang nay|dang o dau|day la man hinh|man hinh gi|toi dang o)/.test(qNorm)) {
    const screen = await detectHisScreen();
    if (screen && screen.entry) {
      appendChat('His 4.0', `Bạn đang ở chức năng ${screen.entry.title}. Bạn hỏi cụ thể thao tác cần làm trên màn hình này, tôi hướng dẫn từng bước nhé.`, { menuPath: screen.entry.menuPath, route: screen.entry.route });
    } else if (screen) {
      appendChat('His 4.0', screen.system ? 'Bạn đang ở một màn hình hệ thống.' : `Tôi đã kết nối HIS nhưng chưa nhận diện màn hình. Route an toàn: ${screen.route || '—'}.`);
    } else {
      appendChat('His 4.0', 'Tôi chưa đọc được màn hình HIS. Bạn mở tab VNPT HIS đã đăng nhập ở cửa sổ này, tải lại trang một lần rồi hỏi lại nhé.');
    }
    return;
  }
  if (!options.forcedKind && !matchStepIntent(q) && /(nhap lieu|dien form|nhap form|dien thong tin|nhap thong tin|huong dan nhap|dien vao)/.test(qNorm)) {
    const screen = await detectHisScreen();
    let form = null;
    try {
      const tab = await findHisTab();
      if (tab && tab.id) {
        const response = await sendHisMessage(tab, { type: 'his-chatbot-scan-form' });
        if (response && response.ok) form = response.data;
      }
    } catch (error) { /* fall through to KB answer */ }
    if (form && !adminUnlocked()) {
      // Nhãn form cấu hình/quản trị cũng là nội dung Admin.
      const adminMatch = bestMenuMatches(form.route, screenLockedEntries());
      const userMatch = bestMenuMatches(form.route, screenMenuEntries());
      if (adminMatch.entries.length && adminMatch.depth >= userMatch.depth) form = null;
    }
    if (form && form.fields.length) {
      const entry = (screen && screen.entry) || matchMenuByRoute(form.route);
      const required = form.fields.filter((f) => f.required);
      let html = `<span class="ans-title">Hướng dẫn nhập liệu${entry ? ': ' + escapeHtml(entry.title) : ''}</span>`;
      html += `<span class="ans-block">Bạn đang ở đúng form. Nhập lần lượt ${form.fields.length} trường sau${required.length ? ` (trường có dấu * là bắt buộc: ${required.length} trường)` : ''}:</span>`;
      html += '<ol class="ans-steps">' + form.fields.map((f) => `<li>${escapeHtml(f.label)}${f.required ? ' *' : ''}</li>`).join('') + '</ol>';
      if (form.buttons.length) html += `<span class="ans-block"><b>Nút trên form:</b> ${form.buttons.map(escapeHtml).join(' · ')}</span>`;
      html += '<span class="ans-block">Nhập xong kiểm tra lại các trường bắt buộc rồi mới bấm nút lưu/thêm mới. Chatbot chỉ đọc nhãn trường, không đọc dữ liệu bạn đã nhập.</span>';
      const kb = entry ? chatbotAnswerDetailed(`hướng dẫn ${entry.title}`, 'guide') : null;
      if (kb && kb.html && !kb.text.startsWith('Tôi chưa có hướng dẫn')) {
        html += `<details class="ans-more"><summary>Hướng dẫn thao tác chi tiết của chức năng</summary>${kb.html}</details>`;
      }
      appendChat('His 4.0', '', { html, menuPath: entry?.menuPath, route: entry?.route });
      return;
    }
  }
  if (!options.forcedKind && /^(huong dan )?don thuoc( o dau)?$/.test(normalizeQuestion(q))) await detectHisScreen();
  let result = chatbotAnswerDetailed(q, options.forcedKind);
  if (result.intent?.id && excludedIntentIds.has(result.intent.id)) {
    result = { status: 'miss', kind: options.forcedKind || 'guide',
      text: 'Tôi chưa có hướng dẫn khác cho câu này ngoài nội dung bạn vừa báo chưa đúng. Tôi đã ghi nhận để gửi Admin bổ sung.' };
  }
  excludedIntentIds.clear();
  result.question = q;
  let errorPrefix = '';
  // Ngữ cảnh chắc chắn đã có cho hàng chờ câu chưa trả lời: chỉ đường
  // menu khớp duy nhất và nhãn ô, không route/popup nguyên văn/giá trị.
  const unansweredContext = { menu: '', field: '' };
  if (result.kind === 'error' && result.status !== 'ambiguous' && !result.ambiguous) {
    const ctx = await readErrorContext();
    const seen = [...(ctx?.popups || []), ...(ctx?.validation || [])];
    if (seen.length) {
      let matched = chatbotAnswerDetailed(seen.join('. '), 'error');
      if (matched.status === 'miss') {
        // Popup chưa khớp mới thử lại với chức năng + nhãn ô đang nhập,
        // và chỉ nhận ý định chọn lọc để nhãn chung chung không kéo sai.
        const fieldLabel = ctx.focusedField?.label || '';
        const generic = /^(tim kiem|tim|nhap|chon|ghi chu|noi dung|tu khoa)$/.test(noAccent(fieldLabel));
        if (fieldLabel.length >= 4 && !generic) {
          const entry = errorMenuEntry(ctx.route);
          const retry = chatbotAnswerDetailed(
            `${seen.join('. ')} ${entry?.title || ''} ${fieldLabel}`, 'error');
          if (retry.status === 'answered') matched = retry;
        }
      }
      if (matched.status === 'answered') result = { ...matched, question: q };
      else if (result.status === 'miss') result = { ...result, missReason: 'popup-unmatched' };
      result = { ...result, hasPopup: true };
      errorPrefix = `Lỗi đã thấy: “${seen[0]}”`;
      if (ctx.invalidLabels?.length) errorPrefix += `\nTrường bị đánh dấu lỗi: ${ctx.invalidLabels.join(', ')}.`;
    } else {
      errorPrefix = 'Chưa thấy popup/thông báo lỗi đang hiện.';
      if (result.status === 'miss') {
        // Câu chung chung không popup là thiếu thông tin (ambiguous,
        // không vào hàng chờ); câu lỗi cụ thể vẫn là miss thật.
        const specific = globalThis.HisUnanswered?.isSpecificQuestion
          ? globalThis.HisUnanswered.isSpecificQuestion(q) : q.length >= 25;
        result = { ...result, status: specific ? 'miss' : 'ambiguous',
          text: 'Tôi chưa đủ thông tin để kết luận. Anh/chị giữ nguyên popup lỗi rồi nhắn “lỗi” lại, hoặc gõ nội dung thông báo đã che thông tin bệnh nhân.' };
      }
    }
    const menuLabel = ctx ? errorMenuLabel(ctx.route) : '';
    if (menuLabel) errorPrefix += `\n${menuLabel}`;
    if (ctx?.focusedField?.label) {
      const field = ctx.focusedField;
      errorPrefix += `\n${field.current ? 'Ô đang nhập' : 'Ô đang nhập gần nhất'}: ${field.label}`
        + `${field.required ? ' (bắt buộc)' : ''}.`;
    }
    unansweredContext.menu = errorMenuEntry(ctx?.route)?.menuPath.join(' → ') || '';
    unansweredContext.field = ctx?.focusedField?.label || '';
    if (seen.length && result.missReason === 'popup-unmatched') {
      result = { ...result, text: 'Tôi chưa có hướng dẫn khớp lỗi này trong kho nên không kết luận nguyên nhân. Anh/chị giữ nguyên popup, chụp lại phần thông báo đã che thông tin bệnh nhân và báo bộ phận hỗ trợ.' };
    }
  }
  if (result.menuPath?.length && result.kind !== 'error') {
    // Đọc lại trạng thái nhận diện sẵn có cho đáp án điều hướng (route
    // sạch/nhãn allowlist tại máy); ghi chú chỉ hiển thị, không vào
    // text nên không gửi màn hình/route lên AI hay hàng chờ.
    const screen = await detectHisScreen();
    const current = (screen?.route || '').replace(/\/$/, '');
    if (result.curated && result.route && result.intent?.menuSteps
        && current && current === result.route.replace(/\/$/, '')) {
      result = { ...stepIntentResult(result.intent, result.intent.menuSteps, q), question: q };
    }
    result = { ...result, screenNote: currentScreenNote(screen) };
  }
  if (errorPrefix) {
    result = { ...result, text: `${errorPrefix}\n${result.text}` };
    result.html = richText(result.text);
  }
  const kbMiss = result.status === 'miss';
  // Hàng chờ câu chưa có dữ liệu (unanswered.js): mọi miss thật của kho
  // đều ghi một lần trước AI, kể cả AI sau đó trả được, lỗi hay chưa cấu
  // hình; blocked/ambiguous/answered và câu mẫu không ghi. Relay kho riêng
  // chưa triển khai nên hiện chỉ nằm trên máy này.
  let missRecorded = false;
  if (!options.preset) {
    try {
      missRecorded = (await globalThis.HisUnanswered?.recordIfMiss?.({
        result, question: q, admin: adminUnlocked(),
        restricted: Boolean(restrictedTopic(q)), system: isSystemError(q),
        menu: unansweredContext.menu || result.menuPath?.join(' → ') || '',
        field: unansweredContext.field, accountName: lastHeaderIdentity?.loginName || '',
      }))?.recorded === true;
      if (missRecorded) { void globalThis.HisUnanswered?.autoSendPending?.({ attempts: 1 }).catch(() => {}); void remindUnitCodeOnce(); }
    } catch (error) { /* hàng chờ lỗi không được làm hỏng khung chat */ }
  }
  // Quyết định chủ dự án 2026-12-15: miss thường an toàn tự chuyển AI
  // đã cấu hình, không hộp xác nhận. Hàng rào vẫn chặn preset/error/
  // Admin/blocked/restricted/hệ thống/lâm sàng/nhạy cảm cho mọi provider.
  // Gợi ý menu cục bộ là phần kèm trong cùng bong bóng: miss vẫn ghi
  // hàng chờ ở trên và vẫn tự chuyển AI; AI trả được thì gợi ý nằm dưới
  // đáp án AI, không thêm thẻ riêng.
  result = { ...result, menuSuggestions: menuSuggestionsFor(q, result) };
  await aiSettingsReady; // không bỏ qua AI chỉ vì cài đặt nạp chưa kịp
  const aiAllowed = kbMiss && result.kind !== 'error' && result.status !== 'blocked'
    && !options.preset && !adminUnlocked()
    && aiSettings.provider && aiSettings.key && !restrictedTopic(q) && !isSystemError(q)
    && !clinicalTopic(q) && !assessSensitive(q).blocked;
  if (aiAllowed) {
    try {
      const aiText = await askAi(q);
      if (!String(aiText).trim() || String(aiText).trim() === 'AI không trả nội dung.') {
        appendChat('His 4.0', 'AI không trả nội dung. Tôi trả lời theo kho kiến thức sẵn có:');
      } else {
        appendChat('His 4.0 (AI hỗ trợ)', aiText,
          { status: 'miss', kind: 'guide', aiAnswer: true, question: q,
            menuSuggestions: result.menuSuggestions });
        return;
      }
    } catch (error) {
      appendChat('His 4.0', 'AI chưa trả lời được (kiểm tra API key/model/kết nối mạng). Tôi trả lời theo kho kiến thức sẵn có:');
    }
  }
  if (!aiAllowed && kbMiss && result.kind !== 'error' && !options.preset && !adminUnlocked()
      && !restrictedTopic(q) && !isSystemError(q) && !clinicalTopic(q)
      && !assessSensitive(q).blocked && !(aiSettings.provider && aiSettings.key)) {
    // Miss đủ điều kiện nhưng bản cài này chưa có cấu hình AI (ví dụ cài
    // thư mục mới nên cài đặt cũ không đi theo): nói rõ thay vì im lặng.
    appendChat('His 4.0', `Chưa có hướng dẫn cho câu này${missRecorded ? ', đã ghi vào hàng chờ trên máy' : ''}. AI chưa được cấu hình trên bản cài này. Bạn mở Cài đặt, chọn API HIS trên Mac của tôi, dán khóa truy cập rồi lưu lại nhé.`);
  }
  appendChat('His 4.0', result.text, result);
}


(function initAdminFile(){
  const btn=document.getElementById('chat-attach'), input=document.getElementById('chat-file');
  if(!btn||!input)return;
  btn.addEventListener('click',()=>{ if(!adminUnlocked()){appendChat('His 4.0','Thêm file học liệu chỉ dùng ở chế độ Admin.');return;} input.click(); });
  input.addEventListener('change', async ()=>{
    // Handler tự kiểm phiên Admin, không chỉ dựa nút đã ẩn (P1-006).
    if (!adminUnlocked()) { input.value=''; return; }
    const file=input.files?.[0]; if(!file)return;
    const raw=await file.text();
    // P2-004 quota rõ: tối đa 50 file, 500.000 ký tự/file, tổng
    // 2.000.000 ký tự; vượt tổng thì không lưu và không xóa âm thầm file
    // cũ. Học liệu là tài liệu Admin tự nạp nên không tự redact nội dung
    // nghiệp vụ; vẫn chỉ ở máy này, không gửi AI, chưa phải KB đã duyệt.
    const content=raw.slice(0,500000);
    const data=await chrome.storage.local.get('hisLearnedFiles');
    const list=Array.isArray(data.hisLearnedFiles)?data.hisLearnedFiles:[];
    const total=list.reduce((n,f)=>n+String(f.content||'').length,0);
    if (list.length>=50 || total+content.length>2000000) {
      appendChat('His 4.0','Học liệu đã tới giới hạn trên máy này (50 file / tổng 2.000.000 ký tự). File mới chưa được lưu và file cũ giữ nguyên; hãy xuất file góp ý/học liệu để đội phát triển nạp chính thức.');
      input.value=''; return;
    }
    list.push({name:file.name,content,at:new Date().toISOString()});
    try { await chrome.storage.local.set({hisLearnedFiles:list}); }
    catch (error) {
      appendChat('His 4.0','Chưa lưu được file học liệu (bộ nhớ addon có thể đã đầy). Dữ liệu cũ giữ nguyên.');
      input.value=''; return;
    }
    appendChat('His 4.0',`Đã nhận file học liệu “${file.name}” (${Math.round(file.size/1024)} KB)${raw.length>content.length?' — file dài hơn 500.000 ký tự nên chỉ giữ phần đầu':''}. File đã lưu trên máy này; vào Cài đặt xuất file góp ý/học liệu để gửi đội phát triển nạp lên Git. Addon không tự đẩy GitHub vì không chứa token.`);
    input.value='';
  });
})();
// Gửi từ ô nhập đi qua một cửa duy nhất. Trước đây Enter không
// preventDefault và không xét bộ gõ: đang gõ tiếng Việt (composition)
// mà bấm Enter thì câu được gửi, ô bị xóa, rồi bộ gõ chốt chữ trở lại
// vào ô — bấm Enter nữa là lặp bong bóng người dùng. Nay Enter trong
// composition chỉ chốt bộ gõ; Enter thường chặn xuống dòng; cùng một
// câu bị kích hoạt hai lần trong 600ms (Enter + click, phím lặp) chỉ
// gửi một lần. Hai câu khác nhau gửi nhanh vẫn đủ hai.
let lastChatSubmit = { text: '', at: 0 };
function submitChatInput() {
  const input = $('chat-input');
  const q = clean(input.value);
  if (!q) return;
  const now = Date.now();
  input.value = '';
  if (q === lastChatSubmit.text && now - lastChatSubmit.at < 600) return;
  lastChatSubmit = { text: q, at: now };
  const replyTo = replyToMessage;
  setReplyTo(null);
  return askChatbot(q, replyTo ? { replyTo } : {});
}
$('chat-send').addEventListener('click', () => submitChatInput());
$('reply-quote-close')?.addEventListener('click', () => { setReplyTo(null); $('chat-input')?.focus(); });
$('chat-input').addEventListener('keydown', (event) => {
  if (event.key !== 'Enter' || event.shiftKey || event.isComposing
      || event.keyCode === 229 || event.repeat) return;
  event.preventDefault();
  return submitChatInput();
});


// Navigation mode combobox: Highlight step-by-step or auto-open.
(function initNavMode() {
  const select = document.getElementById('nav-mode');
  if (!select) return;
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('his-chatbot-nav-mode') : null;
    // 'open' was the v1.1.4 value that never restored correctly.
    if (saved === 'open') select.value = 'auto-open';
    else if (saved === 'auto-open' || saved === 'highlight') select.value = saved;
  } catch (error) { /* keep default */ }
  select.addEventListener('change', () => {
    try { localStorage.setItem('his-chatbot-nav-mode', select.value); } catch (error) { /* ignore */ }
    document.querySelectorAll('.nav-action').forEach((button) => { button.textContent = navButtonText(); });
  });
})();

// Popup Lỗi/Thông báo from the HIS page: explain and guide the user.
(function initNavSpeed() {
  const select = document.getElementById('nav-speed');
  if (!select) return;
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('his-chatbot-nav-speed') : null;
  select.value = ['slow', 'normal', 'fast'].includes(saved) ? saved : 'normal';
  select.addEventListener('change', () => {
    try { localStorage.setItem('his-chatbot-nav-speed', select.value); } catch (error) {}
  });
})();

const POPUP_KIND_LABEL = { error: 'popup Lỗi', warning: 'popup Cảnh báo' };
let readErrorHintShown = false;
let supportFlow = null;
// 1.9.24: bấm chip báo đáp án sai -> chờ mô tả lỗi, loại trừ ý định
// vừa trả sai khỏi lượt kế tiếp trong phiên (chỉ bộ nhớ panel).
let wrongAnswerFlow = null;
const excludedIntentIds = new Set();
// Bấm “Đọc lỗi màn hình” mới đọc popup/màn hình lúc đó (menu điều
// hướng đã bị loại ở content script). Không thấy lỗi thật thì báo
// ngắn, không đoán; kết quả xử lý tại máy, không gửi AI/storage.
async function readErrorScreen() {
  const ctx = await readErrorContext();
  const popups = Array.isArray(ctx?.popups) ? ctx.popups.filter(Boolean) : [];
  const validation = Array.isArray(ctx?.validation) ? ctx.validation.filter(Boolean) : [];
  if (!popups.length && !validation.length) {
    appendChat('His 4.0', 'Chưa thấy popup lỗi đang hiện trên màn hình.', { noActions: true });
    return;
  }
  await handleHisPopup({ kind: 'error', text: popups[0] || validation.join('; ') });
}
const hisPopupSeen = new Map();
async function handleHisPopup(message) {
  // Chỉ lỗi/cảnh báo, chỉ khi người dùng bấm đọc/hỏi lỗi; không ghi
  // hàng chờ/storage và không bao giờ gửi AI/API Mac.
  if (!['error', 'warning'].includes(message?.kind)) return;
  const text = scrubSensitiveStrict(message.text || '').text.slice(0, 600);
  if (text.length < 8) return;
  const now = Date.now(), key = `${message.kind}:${noAccent(text)}`;
  if (now - (hisPopupSeen.get(key) || 0) < 30000) return;
  hisPopupSeen.set(key, now);
  for (const [k, at] of hisPopupSeen) if (now - at > 120000) hisPopupSeen.delete(k);
  const label = POPUP_KIND_LABEL[message.kind];
  setMascotState('thinking');
  appendChat('His 4.0', `Tôi đã đọc ${label} trên màn hình: “${text}”`, { noActions: true, hasPopup: true });
  if (isSystemError(text)) {
    appendChat('His 4.0', VNPT_SUPPORT_TEXT, { noActions: true, hasPopup: true });
    setMascotState('error', 950);
    return;
  }
  const result = chatbotAnswerDetailed(text, 'error');
  if (result.status !== 'answered') {
    // Chưa có trong kho: tự ghi nhận (đã lọc nhạy cảm) + tự gửi Admin,
    // không bắt người dùng bấm gửi. Relay chưa cấu hình/lỗi gửi thì
    // giữ hàng chờ trên máy và nói trung thực là sẽ tự gửi.
    let recorded = false, sent = false;
    try {
      recorded = (await globalThis.HisUnanswered?.recordIfMiss?.({
        result: { status: 'miss', kind: 'error' }, question: text,
        admin: adminUnlocked(), restricted: Boolean(restrictedTopic(text)),
        system: false, menu: '', field: '', accountName: lastHeaderIdentity?.loginName || '',
      }))?.recorded === true;
      if (recorded) { sent = (await globalThis.HisUnanswered?.autoSendPending?.())?.ok === true; void remindUnitCodeOnce(); }
    } catch (error) { /* hàng chờ lỗi không làm hỏng khung chat */ }
    appendChat('His 4.0', 'Tôi đã đọc được lỗi nhưng chưa có hướng dẫn khớp trong kho nên không kết luận nguyên nhân. '
      + (sent ? 'Đã ghi nhận lỗi và gửi Admin để bổ sung hướng dẫn.'
        : recorded ? 'Đã ghi nhận lỗi, hệ thống sẽ tự gửi Admin để bổ sung hướng dẫn.'
        : 'Anh/chị giữ nguyên popup, kiểm tra các trường bắt buộc dấu * và dữ liệu vừa nhập.'),
      { noActions: true, hasPopup: true });
    setMascotState('error', 950);
  } else {
    const { question, ...safeResult } = result;
    appendChat('His 4.0', result.text, { ...safeResult, hasPopup: true, typewriter: true });
  }
}
try {
  chrome.runtime.onMessage.addListener((message) => {
    if (message && message.type === 'his-chatbot-nav-progress' && activePanelNav
        && message.navId === activePanelNav.id) {
      renderNavProgress(activePanelNav.ui, message.path || activePanelNav.path, message.index, message.status);
      if (message.status === 'stopped') setNavStatus(activePanelNav.ui, 'Đã dừng điều hướng.');
      if (message.status === 'done') {
        // Chỉ tuyên bố đã Highlight ô bắt buộc khi content script trả
        // enabled:true; công tắc mặc định tắt thì nói rõ là đang tắt.
        const ui = activePanelNav.ui;
        setNavStatus(ui, 'Đã tới chức năng cần mở.');
        (async () => {
          let response = null;
          try {
            const tab = await findHisTab();
            if (tab?.id) response = await sendHisMessage(tab, { type: 'his-chatbot-highlight-form', explicit: true });
          } catch (error) { response = null; }
          if (response?.enabled === true) {
            setNavStatus(ui, 'Đã tới chức năng cần mở. Các ô bắt buộc cần nhập đã được Highlight; nhập xong ô nào Highlight ô đó tự mất.');
          } else if (response?.enabled === false) {
            setNavStatus(ui, 'Đã tới chức năng cần mở. Highlight ô bắt buộc đang tắt trong Cài đặt nên chưa ô nào được Highlight.');
          } else {
            setNavStatus(ui, 'Đã tới chức năng cần mở. Chưa xác minh được Highlight ô bắt buộc vì tab HIS không phản hồi.');
          }
        })();
      }
    }
  });
} catch (error) { /* not in extension context */ }

// 1.9.8: bỏ tùy chọn tự đọc popup; không mặc định cũ nào tự hiện bong
// bóng lỗi. Đọc lỗi chỉ khi bấm gợi ý dưới câu trả lời đầu tiên.

// Công tắc Highlight ô bắt buộc trên form HIS: mặc định tắt, content
// script chỉ bật khi hisFormHighlightEnabled === true.
(function initFormHighlightToggle() {
  const checkbox = document.getElementById('form-highlight');
  if (!checkbox) return;
  checkbox.checked = false;
  // Chỉ báo trạng thái khi người dùng vừa đổi cài đặt thật: nạp trạng
  // thái đã lưu lúc mở panel/chat mới không hiện tin, sự kiện change
  // lặp cùng giá trị cũng không hiện lại (lỗi thật 1.9.18).
  let lastKnownFormHighlight = false;
  try {
    chrome.storage?.local.get('hisFormHighlightEnabled', (items) => {
      lastKnownFormHighlight = Boolean(items && items.hisFormHighlightEnabled === true);
      checkbox.checked = lastKnownFormHighlight;
    });
  } catch (error) { /* giữ mặc định tắt */ }
  checkbox.addEventListener('change', () => {
    const enabled = checkbox.checked === true;
    if (enabled === lastKnownFormHighlight) return;
    lastKnownFormHighlight = enabled;
    try { chrome.storage?.local.set({ hisFormHighlightEnabled: enabled }); } catch (error) { /* ignore */ }
    appendChat('His 4.0', enabled
      ? 'Đã bật Highlight ô bắt buộc trên form HIS trên máy này.'
      : 'Đã tắt Highlight ô bắt buộc trên form HIS.');
  });
})();

// Opening the panel does not scan the HIS page. Screen/popup reads
// happen only on explicit user request (button or error question).

// Header version/status reflect reality, not static text.
(function initHeader() {
  const versionEl = document.getElementById('app-version');
  try { if (versionEl) versionEl.textContent = 'v' + chrome.runtime.getManifest().version; } catch (error) { /* keep fallback */ }
  if (!document.getElementById('his-status')) return;
  const refresh = () => refreshHisStatus().catch(() => {
    document.getElementById('his-status').textContent = 'Chưa kiểm tra được tab HIS';
  });
  refresh();
  try {
    chrome.tabs?.onActivated?.addListener(refresh);
    chrome.tabs?.onUpdated?.addListener((_id, change) => { if (change.url || change.status === 'complete') refresh(); });
  } catch (error) {}
  let lastUrlKey = '';
  let unrecognizedRetries = 0;
  setInterval(async () => {
    try {
      const tab = await findHisTab();
      // Khoa theo URL trong bo nho panel (khong ghi/gui di dau): SPA co
      // the doi tab bang query/hash ma route sach khong doi. onUpdated
      // thuong bat pushState, vong nay la du phong; man hinh chua nhan
      // dien duoc thu lai toi da 3 lan vi DOM SPA co the ve xong sau URL.
      const key = tab?.url || '';
      if (key !== lastUrlKey) { lastUrlKey = key; unrecognizedRetries = 0; refresh(); }
      else if (key && !hisCurrentScreen?.entry && !hisCurrentScreen?.system
          && unrecognizedRetries < 3) { unrecognizedRetries += 1; refresh(); }
    } catch (error) {}
  }, 2000);
})();

// ---- Optional AI API assist (user-configured) ----
// KB answers stay primary; AI only assists within the same scope:
// end-user operations only, no configuration/account/system guidance.
let aiSettings = { provider: '', key: '', model: '', endpoint: '', mode: 'fallback' };
let aiSettingsReady = Promise.resolve();
const AI_DEFAULT_MODELS = { openai: 'gpt-4o-mini', gemini: 'gemini-2.0-flash', claude: 'claude-3-5-haiku-latest', custom: '', 'his-mac': '' };
const HIS_MAC_DEFAULT_ENDPOINT = 'http://127.0.0.1:8787/v1/chat';
// Phải khớp SYSTEM_PROMPT trong mac-api/server.js; addon không gửi
// prompt này trong payload.
const HIS_MAC_SYSTEM_PROMPT = [
  'Bạn là trợ lý hướng dẫn vận hành phần mềm VNPT HIS 4.0 cho người dùng cuối tại Việt Nam.',
  'Chỉ trả lời thao tác nghiệp vụ trên phần mềm, gồm danh mục, báo cáo và cấu hình nghiệp vụ ngoài Cấu hình hệ thống. Không hướng dẫn Cấu hình hệ thống, phân quyền, Quản trị hệ thống, cấu hình cổng/kết nối/thanh toán, tài khoản quản trị hay Admin.',
  'Không tư vấn lâm sàng, không chẩn đoán, không chọn thuốc/liều/chỉ định điều trị và không diễn giải kết quả của một bệnh nhân.',
  'Câu hỏi này kho kiến thức đã xác minh trong addon chưa trả lời được và bạn không được cấp tài liệu HIS đã xác minh kèm theo.',
  'Vì vậy không bịa đường dẫn menu, tên nút, mã lỗi hay quy định của cơ sở. Nếu không chắc, nói rõ chưa có dữ liệu đã xác minh, nêu thông tin chung an toàn có thể kiểm tra và gợi ý hỏi quản trị HIS/VNPT hỗ trợ.',
  'Trả lời tiếng Việt, ngắn gọn, theo bước khi phù hợp. Không yêu cầu mật khẩu, khóa, hồ sơ hay dữ liệu bệnh nhân.',
].join(' ');
const AI_SYSTEM_PROMPT = 'Bạn là trợ lý hướng dẫn sử dụng VNPT HIS 4.0 cho người dùng cuối tại cơ sở y tế Việt Nam. Chỉ hướng dẫn thao tác nghiệp vụ (tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, BHYT, danh mục, xem/xuất báo cáo, cấu hình nghiệp vụ ngoài Cấu hình hệ thống...). Tuyệt đối không hướng dẫn Cấu hình hệ thống, phân quyền, Quản trị hệ thống, cấu hình cổng/kết nối/thanh toán, tài khoản quản trị; gặp các nội dung đó hãy nhắn liên hệ quản trị viên HIS của đơn vị. Lỗi thuộc về hệ thống (máy chủ, kết nối, timeout, lỗi 500...) hãy nhắn liên hệ VNPT hỗ trợ kèm ảnh chụp màn hình. Trả lời tiếng Việt, ngắn gọn, theo từng bước. Không bịa đường dẫn menu hay tên chức năng nếu không chắc chắn; khi không chắc, nói rõ và gợi ý hỏi quản trị viên/VNPT hỗ trợ. Không yêu cầu người dùng cung cấp mật khẩu hay thông tin bệnh nhân.';

// ---- AI send gate ----
// Miss thường an toàn tự chuyển theo quyết định chủ dự án. Regex không
// bảo đảm bắt mọi tên riêng không nhãn, nên giao diện phải cảnh báo không
// nhập dữ liệu bệnh nhân; câu có dấu hiệu nhạy cảm bị chặn trước fetch.

// scrubSensitiveText/assessSensitive lấy từ sensitive-policy.js (cổng
// dùng chung ở đầu file); không định nghĩa bộ lọc riêng tại đây nữa.
// API key chỉ thuộc đúng một provider, và với API tùy chỉnh là đúng một
// endpoint. Đổi provider/endpoint mà không nhập key mới thì key cũ bị
// bỏ, không bao giờ được gửi sang nơi khác.
function aiKeyScope(provider, endpoint) {
  if (!provider) return '';
  return ['custom', 'his-mac'].includes(provider) ? `${provider}:${String(endpoint || '').trim().replace(/\/+$/, '')}` : provider;
}
function aiKeyMatchesScope(settings) {
  if (!settings?.key) return false;
  const scope = aiKeyScope(settings.provider, settings.endpoint);
  // Cấu hình cũ chưa có keyScope: coi key thuộc provider/endpoint đang lưu.
  return !settings.keyScope || settings.keyScope === scope;
}

// Bản thử Mac chỉ localhost HTTP; địa chỉ ngoài máy bắt buộc HTTPS để
// đợt tunnel sau không vô tình gửi khóa truy cập qua HTTP thường.
function validHisMacEndpoint(endpoint) {
  let parsed = null;
  try { parsed = new URL(endpoint); } catch (error) { return null; }
  const loopback = ['127.0.0.1', 'localhost', '[::1]'].includes(parsed.hostname);
  if (parsed.protocol !== 'https:' && !(parsed.protocol === 'http:' && loopback)) return null;
  if (parsed.username || parsed.password || parsed.search || parsed.hash) return null;
  return parsed;
}
// P2-001: optional_host_permissions https://*/* chỉ để Admin tự nhập
// endpoint AI tùy chỉnh/relay chưa biết trước; quyền thật được xin đúng
// một origin lúc lưu (hostPermissionPattern), không cấp sẵn mọi trang.
// Mẫu quyền Chrome khai trong manifest không có cổng (ví dụ
// http://127.0.0.1/*); xin đúng mẫu đó, không gắn :8787, để Chrome
// nhận là tập con của optional_host_permissions. Cổng vẫn giữ trong URL gọi.
function hostPermissionPattern(parsed) {
  return `${parsed.protocol}//${parsed.hostname}/*`;
}

async function askAiRaw(question) {
  const { provider, key, endpoint } = aiSettings;
  if (!aiKeyMatchesScope(aiSettings)) throw new Error('api-key-scope-mismatch');
  const model = aiSettings.model || AI_DEFAULT_MODELS[provider];
  // Chỉ đúng câu hỏi đã qua cổng an toàn: không route, popup, tiêu đề,
  // nhãn/giá trị ô hay ngữ cảnh màn hình.
  const confirmedText = question;
  let response;
  if (provider === 'his-mac') {
    // Payload chỉ có version + câu hỏi: không route, popup, nhãn/giá trị
    // ô, menu hay hồ sơ.
    if (restrictedTopic(confirmedText) || isSystemError(confirmedText) || clinicalTopic(confirmedText)) {
      throw new Error('his-mac-topic-blocked');
    }
    const parsed = validHisMacEndpoint(endpoint || HIS_MAC_DEFAULT_ENDPOINT);
    if (!parsed) throw new Error('his-mac-endpoint-invalid');
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 50000) : null;
    try {
      response = await fetch(parsed.href, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({ version: 1, question: confirmedText }),
        ...(controller ? { signal: controller.signal } : {}),
      });
    } finally { if (timer) clearTimeout(timer); }
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.ok || typeof data.answer !== 'string') throw new Error('his-mac-unavailable');
    // Server bản thử luôn menuPath=null vì chưa có ánh xạ menu đã xác minh
    // cho đáp án AI; không nhận/gắn Highlight từ chữ AI tự sinh.
    return data.answer.trim() || 'AI không trả nội dung.';
  }
  if (provider === 'gemini') {
    response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ systemInstruction: { parts: [{ text: AI_SYSTEM_PROMPT }] }, contents: [{ parts: [{ text: confirmedText }] }] }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || response.status);
    return data.candidates?.[0]?.content?.parts?.map((part) => part.text).join('') || 'AI không trả nội dung.';
  }
  if (provider === 'claude') {
    response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
      body: JSON.stringify({ model, max_tokens: 1024, system: AI_SYSTEM_PROMPT, messages: [{ role: 'user', content: confirmedText }] }),
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data?.error?.message || response.status);
    return data.content?.map((part) => part.text || '').join('') || 'AI không trả nội dung.';
  }
  const url = provider === 'custom' ? endpoint : 'https://api.openai.com/v1/chat/completions';
  if (!url) throw new Error('missing-endpoint');
  if (provider === 'custom' && new URL(url).protocol !== 'https:') throw new Error('endpoint-must-be-https');
  response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: AI_SYSTEM_PROMPT }, { role: 'user', content: confirmedText }] }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data?.error?.message || response.status);
  return data.choices?.[0]?.message?.content || 'AI không trả nội dung.';
}

const AI_UNVERIFIED_LABEL = 'Đáp án AI chưa xác minh — kho HIS chưa có dữ liệu đã kiểm chứng cho nội dung này, anh/chị đối chiếu lại trên màn hình thật trước khi làm theo.';
async function askAi(question) {
  // Cổng cuối trước mọi fetch, mọi nhà cung cấp (kể cả gọi trực tiếp):
  // nghi nhạy cảm/bí mật là dừng, không gửi bản đã che thay câu gốc.
  if (assessSensitive(question).blocked) throw new Error('sensitive-blocked');
  const text = await askAiRaw(question);
  if (!String(text || '').trim() || String(text).trim() === 'AI không trả nội dung.') {
    return 'AI không trả nội dung.';
  }
  // P1-008: server trả verified:false và AI trực tiếp cũng không có kho
  // đã kiểm chứng kèm theo; nhãn nằm trong chính đáp án người dùng thấy.
  return String(text).startsWith(AI_UNVERIFIED_LABEL) ? text : `${AI_UNVERIFIED_LABEL}\n\n${text}`;
}

(function initAiSettings() {
  const providerEl = document.getElementById('ai-provider');
  if (!providerEl) return;
  const keyEl = document.getElementById('ai-key');
  const modelEl = document.getElementById('ai-model');
  const endpointEl = document.getElementById('ai-endpoint');
  const endpointRow = document.getElementById('ai-endpoint-row');
  const modeEl = document.getElementById('ai-mode');
  const aiStatusEl = document.getElementById('ai-config-status');
  // Trang thai cau hinh AI cho Admin: chi nha cung cap + da luu key
  // hay chua, khong bao gio hien key dang ro. Cau hinh da luu trong
  // storage duoc giu nguyen khi mo lai panel (1.9.19 khoi phuc muc
  // Cau hinh AI ro rang, bo details long nhau lam Admin khong thay).
  const renderAiConfigStatus = () => {
    if (!aiStatusEl) return;
    aiStatusEl.textContent = aiSettings.provider
      ? `Đã lưu cấu hình AI: ${aiSettings.provider}${aiSettings.key ? ' (đã lưu key trên máy này, không hiện lại)' : ' (chưa có key)'}.`
      : 'Chưa lưu cấu hình AI.';
  };
  const syncEndpoint = () => {
    endpointRow.style.display = ['custom', 'his-mac'].includes(providerEl.value) ? 'flex' : 'none';
    if (providerEl.value === 'his-mac' && !endpointEl.value.trim()) endpointEl.value = HIS_MAC_DEFAULT_ENDPOINT;
    modelEl.disabled = providerEl.value === 'his-mac';
    modeEl.disabled = providerEl.value === 'his-mac';
    if (providerEl.value === 'his-mac') modeEl.value = 'fallback';
  };
  providerEl.addEventListener('change', () => {
    syncEndpoint();
    // Không để key vừa gõ/key đã lưu của provider cũ trông như dùng tiếp.
    keyEl.value = '';
    keyEl.placeholder = providerEl.value && aiSettings.key
      && aiKeyScope(providerEl.value, endpointEl.value.trim()) === (aiSettings.keyScope || aiKeyScope(aiSettings.provider, aiSettings.endpoint))
      ? 'Đã lưu trên máy này — nhập mới nếu muốn thay'
      : 'Nhập API key của nhà cung cấp này';
  });
  try {
    aiSettingsReady = new Promise((resolve) => chrome.storage?.local.get('hisChatbotAiSettings', (items) => {
      if (items && items.hisChatbotAiSettings) {
        aiSettings = { ...aiSettings, ...items.hisChatbotAiSettings };
        providerEl.value = aiSettings.provider || '';
        keyEl.value = '';
        if (aiSettings.key) keyEl.placeholder = 'Đã lưu trên máy này — nhập mới nếu muốn thay';
        modelEl.value = aiSettings.model || '';
        endpointEl.value = aiSettings.endpoint || '';
        modeEl.value = aiSettings.mode || 'fallback';
        syncEndpoint();
      }
      renderAiConfigStatus();
      resolve();
    }));
  } catch (error) { /* keep defaults */ }
  document.getElementById('ai-save').addEventListener('click', async () => {
    // P1-006: handler tự kiểm phiên Admin (Authenticator chỉ che giao
    // diện, không phải authorization máy chủ; nhưng gọi trực tiếp handler
    // khi chưa mở phiên cũng không lưu được cấu hình).
    if (!adminUnlocked()) {
      appendChat('His 4.0', 'Cấu hình AI/API chỉ dùng ở chế độ Admin. Chưa lưu gì.');
      return;
    }
    const provider = providerEl.value;
    const endpoint = endpointEl.value.trim() || (provider === 'his-mac' ? HIS_MAC_DEFAULT_ENDPOINT : '');
    if (['custom', 'his-mac'].includes(provider)) {
      let parsed = null;
      if (provider === 'his-mac') parsed = validHisMacEndpoint(endpoint || HIS_MAC_DEFAULT_ENDPOINT);
      else { try { parsed = new URL(endpoint); } catch (error) { parsed = null; } }
      if (!parsed || (provider === 'custom' && parsed.protocol !== 'https:')) {
        appendChat('His 4.0', provider === 'his-mac'
          ? 'Địa chỉ API HIS trên Mac phải là HTTP localhost hoặc HTTPS hợp lệ, không kèm tài khoản/query. Chưa lưu cấu hình.'
          : 'Endpoint tùy chỉnh phải là địa chỉ HTTPS hợp lệ. Chưa lưu cấu hình AI.');
        return;
      }
      let granted = false;
      try { granted = await chrome.permissions.request({ origins: [hostPermissionPattern(parsed)] }); } catch (error) { granted = false; }
      if (!granted) {
        appendChat('His 4.0', 'Bạn chưa cấp quyền cho endpoint tùy chỉnh nên chưa lưu cấu hình AI.');
        return;
      }
    }
    const scope = aiKeyScope(provider, endpoint);
    const previousScope = aiSettings.keyScope || aiKeyScope(aiSettings.provider, aiSettings.endpoint);
    const enteredKey = keyEl.value.trim();
    // Ô trống chỉ giữ key cũ khi provider/endpoint không đổi; đổi phạm vi
    // mà không nhập key mới thì key cũ bị xóa khỏi cấu hình.
    const key = !provider ? '' : enteredKey
      || (scope && scope === previousScope ? aiSettings.key || '' : '');
    aiSettings = {
      provider, key, keyScope: key ? scope : '',
      model: provider === 'his-mac' ? '' : modelEl.value.trim(),
      endpoint, mode: provider === 'his-mac' ? 'fallback' : modeEl.value,
    };
    keyEl.value = '';
    keyEl.placeholder = aiSettings.key
      ? 'Đã lưu trên máy này — nhập mới nếu muốn thay'
      : 'Nhập API key của nhà cung cấp này';
    try { chrome.storage?.local.set({ hisChatbotAiSettings: aiSettings }); } catch (error) { /* ignore */ }
    renderAiConfigStatus();
    appendChat('His 4.0', aiSettings.provider && aiSettings.key
      ? 'Đã lưu cấu hình AI. Câu chưa có trong kho sẽ tự chuyển AI; không nhập dữ liệu bệnh nhân, popup không tự gửi.'
      : aiSettings.provider
        ? 'Đã đổi nhà cung cấp hoặc endpoint nên API key cũ không được dùng lại và đã bị xóa khỏi cấu hình. Bạn nhập API key của nhà cung cấp này rồi lưu lại nhé.'
        : 'Đã tắt AI hỗ trợ và xóa API key đã lưu. Chatbot chỉ trả lời theo kho kiến thức nội bộ.');
  });
})();

// ---- His 4.0 Chatbox Support UI: Screen Intelligence, clear chat, settings ----
(function initScreenIntelligence() {
  const button = document.getElementById('btn-analyze');
  if (!button) return;
  const status = document.getElementById('screen-status');
  const setStatus = (text, cls) => { status.textContent = text; status.className = 'badge ' + cls; };
  button.addEventListener('click', async () => {
    if (!adminUnlocked()) { setStatus('Chỉ dùng ở chế độ Admin', 'err'); return; }
    button.disabled = true;
    button.textContent = 'Đang phân tích...';
    setStatus('Đang phân tích', 'warn');
    try {
      const tab = await findHisTab();
      if (!tab || !tab.id) throw new Error('no-his-tab');
      // Chỉ nút này mới xin đếm cấu trúc; title luôn rỗng theo thiết kế
      // content script nên phần không nhận diện được dùng module.
      const response = await sendHisMessage(tab, { type: 'his-chatbot-analyze-screen', structure: true, diagnostic: true });
      if (!response || !response.ok) throw new Error('no-response');
      const d = response.data;
      const recognized = recognizeHisRoute(d.route, d.navLabels); const entry = recognized.entry; // truoc day bo navLabels nen nut Phan tich mat du phong nhan
      hisCurrentScreen = { ...d, ...recognized }; renderScreenDiagnostic(hisCurrentScreen);
      document.getElementById('screen-module').innerHTML = entry
        ? `<b>Chức năng:</b> ${escapeHtml(entry.title)}<br><b>Menu:</b> ${escapeHtml(entry.menuPath.join(' → '))}`
        : `<b>Module:</b> ${escapeHtml(d.module || 'chưa rõ')}`;
      document.getElementById('stat-forms').textContent = d.forms ?? '—';
      document.getElementById('stat-inputs').textContent = d.inputs ?? '—';
      document.getElementById('stat-buttons').textContent = d.buttons ?? '—';
      document.getElementById('stat-tables').textContent = d.tables ?? '—';
      document.getElementById('screen-time').textContent =
        `Phân tích lúc ${d.at} (${d.elapsedMs} ms). Chỉ đếm cấu trúc giao diện, không đọc dữ liệu bệnh nhân.`;
      setStatus(entry ? 'Đã nhận diện chức năng' : 'Đã nhận diện màn hình', 'ok');
    } catch (error) {
      setStatus('Chưa nhận diện được', 'err');
      document.getElementById('screen-time').textContent =
        'Chưa đọc được màn hình HIS. Bạn mở tab VNPT HIS (đã đăng nhập), tải lại trang một lần rồi phân tích lại nhé.';
    } finally {
      button.disabled = false;
      button.textContent = 'Phân tích màn hình';
    }
  });
  const copyDiagnosticButton = document.getElementById('btn-copy-nav-diagnostic');
  if (copyDiagnosticButton) copyDiagnosticButton.addEventListener('click', async () => {
    if (!adminUnlocked()) return;
    const ok = await copyNavDiagnostic();
    document.getElementById('screen-time').textContent = ok
      ? 'Đã chép chẩn đoán menu đã lọc. Gửi bản chép này để kiểm selector; không có nội dung trang/bệnh nhân/route.'
      : 'Chưa chép được tự động. Bấm Phân tích màn hình lại rồi thử Chép chẩn đoán menu.';
  });
  const feedbackButton = document.getElementById('btn-feedback-export');
  if (feedbackButton) feedbackButton.addEventListener('click', async () => {
    // File xuất chứa cả học liệu chưa phân loại nên chỉ phiên Admin;
    // dữ liệu đã lưu giữ nguyên khi người thường bấm nút.
    if (!adminUnlocked()) {
      appendChat('His 4.0', 'Xuất góp ý và học liệu chỉ dùng ở chế độ Admin. Dữ liệu đã lưu vẫn giữ nguyên trên máy này.');
      return;
    }
    const data = await chrome.storage.local.get(['hisFeedback','hisLearned','hisLearnedFiles']);
    const list = { feedback: scrubLegacyFeedback(data.hisFeedback), learned: data.hisLearned || [], learnedFiles: data.hisLearnedFiles || [] };
    const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'his-chatbot-gop-y.json'; a.click();
  });
  const clearButton = document.getElementById('btn-clear-chat');
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      const log = $('chat-log');
      finishAllChatTypewriters();
      chatMessages.clear(); setReplyTo(null); clearChatContext();
      void clearHisHighlight();
      log.innerHTML = `<p class="chat-msg" id="chat-greeting"><b>His 4.0:</b> Xin chào, bạn cần hướng dẫn thao tác nào trên VNPT HIS?</p>`;
    });
  }
  const settingsButton = document.getElementById('btn-settings');
  const dropdown = document.getElementById('settings-dropdown');
  if (settingsButton && dropdown) {
    const setOpen = (open) => {
      dropdown.classList.toggle('open', open);
      settingsButton.setAttribute('aria-expanded', String(open));
    };
    settingsButton.addEventListener('click', (event) => {
      event.stopPropagation();
      setOpen(!dropdown.classList.contains('open'));
    });
    document.addEventListener('click', (event) => {
      if (dropdown.classList.contains('open') && !dropdown.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setOpen(false);
    });
  }
  // Tin đầu khi mở panel: chưa cài mã đơn vị thì nhắc kèm hướng dẫn.
  // unanswered.js nạp sau file này nên chờ lượt chạy kế tiếp.
  setTimeout(() => { void remindUnitCodeOnce(); }, 0);
})();

// Hàng chờ phản hồi: unanswered.js nạp sau file này nên chỉ truy cập
// HisUnanswered lúc người dùng bấm. Tự gửi công khai khi phát sinh;
// gửi thủ công chỉ trong Admin sau xem trước đúng nội dung.
let feedbackPreviewIds = [];
let feedbackPreviewPayload = null;
async function refreshFeedbackQueue() {
  const summary = $('feedback-summary');
  if (!summary) return;
  if (!adminUnlocked()) {
    // Không dựng/hiện payload phản hồi ngoài phiên Admin (P1-006).
    feedbackPreviewIds = []; feedbackPreviewPayload = null;
    summary.textContent = '';
    const payload = $('feedback-payload'); if (payload) { payload.hidden = true; payload.textContent = ''; }
    return;
  }
  const queue = globalThis.HisUnanswered;
  if (!queue?.listFeedback) { summary.textContent = 'Chưa gửi được phản hồi lúc này.'; return; }
  const items = await queue.listFeedback();
  const pending = items.filter((item) => item.status !== 'suspect');
  const suspect = items.length - pending.length;
  summary.textContent = items.length
    ? `${pending.length} phản hồi chờ gửi · ${suspect} nghi nhạy cảm chỉ trên máy · ${items.length} mục`

    : 'Chưa có phản hồi nào trong hàng chờ.';
  const payload = $('feedback-payload');
  feedbackPreviewPayload = queue.previewFeedback ? await queue.previewFeedback()
    : { version: 1, feedback: pending.slice(0, 20) };
  feedbackPreviewIds = (feedbackPreviewPayload.feedback || []).map((item) => item.feedback_id);
  payload.hidden = !feedbackPreviewIds.length;
  payload.textContent = feedbackPreviewIds.length
    ? JSON.stringify(feedbackPreviewPayload, null, 2) : '';
  const send = $('feedback-send');
  send.disabled = !adminUnlocked() || !pending.length;
  send.textContent = !adminUnlocked() ? 'Gửi phản hồi (cần mở Admin)'
      : !pending.length ? 'Gửi phản hồi (không có mục gửi được)'
        : `Gửi ${feedbackPreviewIds.length} phản hồi đã xem`;
}
(function initFeedbackQueueUi() {
  const refresh = $('feedback-refresh');
  const send = $('feedback-send');
  if (!refresh || !send) return;
  refresh.addEventListener('click', () => refreshFeedbackQueue());
  $('btn-settings')?.addEventListener('click', () => refreshFeedbackQueue());
  send.addEventListener('click', async () => {
    const queue = globalThis.HisUnanswered;
    if (!queue?.sendFeedback || !feedbackPreviewIds.length) return;
    send.disabled = true;
    const result = await queue.sendFeedback({ confirmed: true, payload: feedbackPreviewPayload });
    $('feedback-status').textContent = result?.ok
      ? 'Đã gửi lô phản hồi tới trung gian đã cấu hình; mục trung gian nhận hoặc đã có đã rời hàng chờ.'
      : result?.reason === 'not-configured'
        ? 'Chưa cấu hình relay nên phản hồi vẫn chỉ trên máy này.'
        : 'Chưa gửi được, hàng chờ giữ nguyên để thử lại với cùng mã phản hồi, không tạo bản trùng.';
    await refreshFeedbackQueue();
  });
})();
