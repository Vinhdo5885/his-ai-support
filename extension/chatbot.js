const $ = (id) => document.getElementById(id);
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


// Scope guardrail: this chatbot only supports end-user operations.
// Questions about configuration, accounts/permissions, or system
// administration are declined and redirected to the unit's admin/IT.
const RESTRICTED_PHRASES = [
  'cau hinh', 'tham so', 'config', 'phan quyen', 'cap quyen', 'quyen root',
  'tai khoan root', 'quan tri he thong', 'quan tri vien', 'nhom nguoi dung',
  'them nhom', 'reset mat khau', 'dat lai mat khau cho', 'tao tai khoan',
  'them tai khoan', 'xoa tai khoan', 'khoa tai khoan', 'mo khoa tai khoan',
  'cai dat driver', 'cai driver', 'cai dat may', 'cai dat phan mem',
  'danh muc', 'quan ly kinh doanh', 'quan ly nhan vien', 'thiet lap don vi',
  'server', 'may chu', 'database', 'co so du lieu', 'service xml', 'jrxml',
  'dataset', 'import danh muc', 'danh muc he thong', 'nang cap he thong',
  'bao tri he thong', 'thong tin he thong', 'them moi bao cao',
  'them moi phieu in', 'thiet ke bao cao', 'thiet ke phieu in',
  'tao bao cao moi', 'tao phieu in moi', 'sua mau bao cao', 'sua mau phieu',
  'sua bieu mau', 'cap nhat bieu mau', 'xoa bao cao', 'xoa phieu in',
  'danh muc phieu in', 'danh muc bao cao', 'form tham so', 'nguon du lieu bao cao',
];
const ACCOUNT_HELP_PHRASES = [
  'quen mat khau', 'khong dang nhap duoc', 'khong vao duoc his',
  'tai khoan bi khoa', 'sai mat khau',
];
const RESTRICTED_TITLE_PHRASES = [
  'cau hinh', 'phan quyen', 'quyen tai khoan', 'them moi bao cao',
  'them moi phieu in', 'quan ly tung chuc nang', 'bao tri danh muc',
  'thiet ke', 'import danh muc',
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

function restrictedTopic(question) {
  const q = noAccent(question);
  if (ACCOUNT_HELP_PHRASES.some((phrase) => q.includes(phrase))) return 'account-help';
  if (RESTRICTED_PHRASES.some((phrase) => q.includes(phrase))) return 'restricted';
  // Ý định Admin (kể cả tạo/thiết kế/ngưng Dashboard không chứa chữ
  // "cấu hình") là chủ đề hạn chế: người thường bị chặn, không gửi AI.
  if (typeof ADMIN_INTENTS !== 'undefined' && matchAdminIntent(question)) return 'restricted';
  if (typeof matchHisParam === 'function' && matchHisParam(question)) return 'restricted';
  if (q.includes('tai khoan') && !q.includes('dang nhap')) return 'restricted';
  return null;
}

function isRestrictedEntry(title, answer) {
  const text = noAccent(title || '');
  if (RESTRICTED_TITLE_PHRASES.some((phrase) => text.includes(phrase))) return true;
  // Checklist stubs pointing at configuration documents.
  if (!title && noAccent(answer || '').includes('cau hinh')) return true;
  return false;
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
  'the-bhyt-loi','no-cong-suat','import-dong-loi','khong-in-duoc','sinh-ton-loi','bao-ho-tro','badn-khong-thay-nut','xml-log-thieu-that-bai','xml-luu-mo','xml-khong-thay-cot','xml-mat-thay-doi','xml-luu-that-bai','xml-go-duyet-ghi-de','xml-chua-duyet','xml-loi-he-thong']);
const intentKind = (intent) => ERROR_INTENT_IDS.has(intent?.id) ? 'error' : 'guide';
const ERROR_SIGNALS = /(^| )(loi|bao loi|canh bao|thong bao|bi chan|trung|mat ket noi|het han|khong hop le|dong do|that bai|khong luu duoc|khong in duoc|khong doi duoc|phong day|dat cong suat|thieu truong|sai the|the sai|treo)( |$)/;
const GUIDE_SIGNALS = /(^| )(cach|lam sao|huong dan|nhap|tao|sua|in|mo|o dau|dang ky|thiet lap|kiem tra|chon|tim)( |$)/;
const BARE_TOPICS = { 'tiep nhan':'tiep-nhan-moi', 'bhyt':'nhap-bhyt', 'the bhyt':'nhap-bhyt',
  'lich hen':'tra-cuu-lich-hen', 'sinh ton':'sinh-ton', 'chi so sinh ton':'sinh-ton' };
function matchStepIntent(question, forcedKind) {
  if (typeof STEP_INTENTS === 'undefined') return null;
  const q = normalizeQuestion(question);
  return STEP_INTENTS.find((intent) => (!forcedKind || intentKind(intent) === forcedKind)
    && intent.patterns.some((pattern) => new RegExp(pattern).test(q))) || null;
}
function matchAdminIntent(question) {
  if (typeof ADMIN_INTENTS === 'undefined') return null;
  const q = normalizeQuestion(question);
  return ADMIN_INTENTS.find((intent) => intent.patterns.some((pattern) => new RegExp(pattern).test(q))) || null;
}
function classifyQuestion(question, intent) {
  if (intent) return intentKind(intent);
  const q = normalizeQuestion(question);
  if (ERROR_SIGNALS.test(q)) return 'error';
  if (GUIDE_SIGNALS.test(q)) return 'guide';
  return 'guide';
}
function stepIntentText(intent, skipMenuSteps = 0) {
  if (intent.clarify) return intent.text;
  const steps = intent.steps.slice(skipMenuSteps);
  const opening = skipMenuSteps
    ? 'Anh/chị đang ở đúng màn hình. Anh/chị làm tiếp như sau:'
    : intentKind(intent) === 'error'
      ? `Dấu hiệu: ${intent.title}. Để ${intent.task}, anh/chị làm như sau:`
      : `Để ${intent.task}, anh/chị làm như sau:`;
  let text = opening + '\n' + steps.map((step, i) => `- Bước ${i + 1}: ${step}`).join('\n');
  if (intent.note) text += `\nLưu ý: ${intent.note}`;
  return text;
}
function stepIntentResult(intent, skipMenuSteps = 0, question = '') {
  if (intent.shared) {
    const key = sharedContext(question);
    const menuText = key === 'dtntDs' ? 'Vào Điều trị ngoại trú → Điều trị ngoại trú, mở đúng bệnh nhân và đợt điều trị.'
      : key === 'khamBenh' ? 'Vào Ngoại trú → Khám bệnh, mở đúng bệnh nhân/lượt khám.'
      : 'Chức năng này có ở cả hai nơi: khám bệnh thì vào Ngoại trú → Khám bệnh; điều trị ngoại trú thì vào Điều trị ngoại trú → Điều trị ngoại trú. Gõ thêm “khi khám” hoặc “điều trị ngoại trú” nếu muốn nút chỉ đường.';
    intent = { ...intent, nav: key || undefined, steps: intent.steps.map((x) => x.replace('{menu}', menuText)) };
  }
  const nav = !skipMenuSteps && intent.nav ? STEP_NAV[intent.nav] : null;
  const text = stepIntentText(intent, skipMenuSteps);
  return { text, html: richText(text), curated: true, intent, kind: intentKind(intent),
    menuPath: nav?.menuPath,
    completedPath: skipMenuSteps && intent.nav ? STEP_NAV[intent.nav].menuPath : undefined,
    route: nav?.route || (intent.nav ? STEP_NAV[intent.nav].route : undefined),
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
  return { path: truncateAtWord(path, 120), summary: truncateAtWord(summary, 240), steps };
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
  lines.push(m.text ? `Nội dung: “${m.text}”` : 'Tài liệu chỉ liệt kê mã này, không ghi nội dung thông báo, nên tôi không tự suy ra ý nghĩa.');
  if (/\{\d\}/.test(m.text || '')) lines.push('Phần {0}, {1}… là dữ liệu hệ thống điền khi hiện thông báo.');
  if (m.note) lines.push(`Ghi chú/cách xử lý trong tài liệu: ${m.note}`);
  else if (m.text) lines.push('Tài liệu không ghi cách xử lý riêng cho mã này. Nguyên tắc chung: đọc hết thông báo để xác định trường/điều kiện liên quan; bị chặn thì sửa dữ liệu hoặc hoàn thành điều kiện bắt buộc rồi mới lưu lại; không xóa/hủy/ký lại nhiều lần khi chưa rõ trạng thái.');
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
    'Bước 1. Vào Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ.',
    `Bước 2. Tìm cấu hình cha ${p.parent || '(tài liệu không ghi cha)'}, tham số con ${p.child}.`];
  if (p.def) lines.push(`Mặc định trong tài liệu: ${p.def}.`);
  if (p.desc) lines.push(`Mô tả/giá trị: ${p.desc}`);
  if (p.old) lines.push(`Mã cũ/đối chiếu: ${p.old}.`);
  lines.push('Lưu ý: chỉ đổi khi được phân công/phê duyệt; sau khi đổi, đăng nhập lại hoặc tải lại màn hình và kiểm tra bằng hồ sơ giả.');
  const text = lines.join('\n');
  return { text, html: richText(text), curated: true, kind: 'guide', param: p,
    menuPath: nav.menuPath, route: nav.route, title: p.child };
}

// Ngân hàng FAQ 946 mục (chatbot-faq.js): khớp đúng cách hỏi đã chuẩn hóa.
function matchFaqBank(question, admin) {
  if (typeof FAQ_BANK === 'undefined') return null;
  if (!matchFaqBank._map) {
    matchFaqBank._map = new Map();
    for (const f of FAQ_BANK) { if (Number(f.id.slice(4)) <= 21) continue; for (const q of f.q) {
      const key = normalizeQuestion(q);
      if (key && !matchFaqBank._map.has(key)) matchFaqBank._map.set(key, f);
    } }
  }
  const f = matchFaqBank._map.get(normalizeQuestion(question));
  if (!f) return null;
  if (f.audience === 'admin' && !admin) {
    return { text: 'Nội dung này thuộc cấu hình, tài khoản hoặc quản trị hệ thống nên chatbot không hướng dẫn cho người dùng cuối. Anh/chị liên hệ quản trị viên HIS của đơn vị nhé.', kind: 'guide', title: f.title, faq: f.id, refused: true };
  }
  let answer = f.a;
  // "1) ...; 2) ..." -> gạch đầu dòng từng bước
  if (/\b1\)/.test(answer)) {
    const head = answer.split(/\b1\)/)[0].trim();
    const steps = [...answer.matchAll(/\d+\)\s*([^;]+?)(?=;\s*\d+\)|\.\s*$|$)/g)]
      .map((m) => m[1].trim().replace(/\.$/, '')).filter(Boolean);
    if (steps.length > 1) answer = [head, ...steps.map((x, i) => `- Bước ${i + 1}: ${x}.`)].filter(Boolean).join('\n');
  }
  const text = [f.title, answer, f.b ? `Lưu ý: ${f.b}` : '', `Nguồn: HDSD DMS VNPT HIS 4.0 (${f.src})`]
    .filter(Boolean).join('\n');
  return { text, html: richText(text), curated: true, kind: 'guide', title: f.title, faq: f.id };
}
function chatbotAnswerDetailed(question, forcedKind) {
  const admin = adminUnlocked();
  const faqHit = matchFaqBank(question, admin);
  if (faqHit) return faqHit;
  const preIntent = matchStepIntent(question, forcedKind);
  if (preIntent && preIntent.id.startsWith('bot22-') && !/msg\s?\d/i.test(question)
      && (admin || !restrictedTopic(question) || preIntent.allowRestricted)) {
    return stepIntentResult(preIntent, 0, question);
  }
  const msg = forcedKind === 'guide' ? undefined : matchHisMessage(question);
  if (msg) return msgResult(msg);
  if (msg === null && !matchStepIntent(question, forcedKind)) return { kind: 'error', text: 'Mã MSG này chưa có trong tài liệu chatbot hiện có (H005/H006/H013-H014 và kho cũ), nên tôi không tự suy ra ý nghĩa. Anh/chị gửi nguyên văn thông báo đã che dữ liệu bệnh nhân, hoặc ghi mã MSG, chức năng và bước thao tác để chuyển hỗ trợ.' };
  if (admin && forcedKind !== 'error') {
    const param = matchHisParam(question);
    if (param) return paramResult(param);
    const adminIntent = matchAdminIntent(question);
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
  if (intent && (admin || !matchAdminIntent(question)) && (admin || !restrictedTopic(question) || intent.allowRestricted)
      && (admin || !isSystemError(question) || intent.allowSystem)) return stepIntentResult(intent, 0, question);
  if (!admin && isSystemError(question) && /loi|khong|mat|cham/.test(noAccent(question))) {
    return { text: VNPT_SUPPORT_TEXT, kind: 'error' };
  }
  const topic = admin ? null : restrictedTopic(question);
  if (topic === 'account-help') {
    return { text: 'Bạn liên hệ quản trị viên HIS của đơn vị để được hỗ trợ đăng nhập/reset mật khẩu nhé. Không chia sẻ mật khẩu của mình cho người khác. Chatbot này chỉ hướng dẫn thao tác nghiệp vụ cho người dùng cuối.' };
  }
  if (topic === 'restricted') {
    return { text: 'Nội dung này thuộc cấu hình, tài khoản hoặc hệ thống nên chatbot không hướng dẫn. Bạn liên hệ quản trị viên HIS của đơn vị, hoặc VNPT hỗ trợ nếu thuộc về hệ thống. Tôi có thể giúp các thao tác nghiệp vụ như tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, xem và xuất báo cáo.' };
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
    if (!admin && isRestrictedEntry(null, item.answer)) continue;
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
    if (!admin && (doc.audience === 'admin' || isRestrictedEntry(doc.title, doc.answer))) continue;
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

  const menuEntries = admin && typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
  for (const entry of menuEntries) {
    const title = noAccent(entry.title);
    let score = 0; let matched = 0;
    for (const word of words) {
      if (title.includes(word)) { score += 9; matched += 1; }
    }
    const asksLocation = /(o dau|vao dau|nam o|duong dan|mo chuc nang|chi duong|dieu huong)/.test(q);
    if (q.includes('tiep nhan') && entry.title === 'Tiếp nhận khám bệnh') score += 34;
    if (q.includes('cap phat') && entry.title === 'Duyệt phát thuốc ngoại trú') score += 34;
    if ((q.includes('thu vien phi') || q.includes('thu tien')) && entry.title === 'Thu viện phí bệnh nhân') score += 30;
    if (score > 0 && asksLocation) score += 25;
    if (admin && title.length > 8 && q.includes(title)) score += 20;
    if (score >= 18) results.push({ title: entry.title, answer: entry.answer, source: 'Bản đồ menu HIS', menuPath: entry.menuPath, route: entry.route, matched, score });
  }

  results.sort((a, b) => b.score - a.score);
  const best = results[0];
  const matchedRatio = best && words.length ? (best.matched || 0) / words.length : 0;
  if (!best || best.score < 12 || (matchedRatio < 0.6 && best.score < 34)) {
    if ((forcedKind || classifyQuestion(question, null)) === 'error') {
      return { kind: 'error', text: 'Tôi chưa có hướng dẫn lỗi này. Anh/chị gửi nguyên văn thông báo lỗi, đã che dữ liệu bệnh nhân, tôi kiểm tra tiếp.' };
    }
    const clarify = [...new Set(results.filter((r)=>r.title).map((r)=>r.title))].slice(0,3);
    return { kind: 'guide', clarify, text: clarify.length ? 'Câu hỏi chưa rõ, bạn muốn hướng dẫn đúng mục nào dưới đây? Bấm chọn một mục, tôi hướng dẫn chi tiết ngay.' : 'Câu hỏi chưa rõ. Bạn cho tôi biết thêm: bạn đang ở chức năng nào, muốn thao tác gì, hay đang gặp lỗi gì?' };
  }
  const kind = forcedKind || (admin && best.menuPath && /(o dau|vao dau|nam o|duong dan)/.test(q)
    ? 'guide' : classifyQuestion(question, null));
  if (kind === 'error' && (best.score < 34 || !/(loi|canh bao|khong|trung|bi chan|het han)/.test(noAccent(`${best.title || ''} ${best.answer}`)))) {
    return { kind, text: 'Tôi chưa có hướng dẫn lỗi này. Anh/chị gửi nguyên văn thông báo lỗi, đã che dữ liệu bệnh nhân, tôi kiểm tra tiếp.' };
  }
  const short = shortKbParts(best);
  let text = [best.title, short.path ? `Đường dẫn: ${short.path}` : '', short.summary,
    ...short.steps.map((step, i) => `- Bước ${i + 1}: ${step}`)].filter(Boolean).join('\n');
  if (!short.steps.length) text += '\nAnh/chị hỏi cụ thể thao tác cần làm, tôi sẽ chỉ từng bước ngắn gọn.';
  if (best.source) text += `\nNguồn: ${best.source}.`;
  let menuPath = best.menuPath; let route = best.route;
  if (!menuPath) {
    // Gắn nút điều hướng theo bản đồ menu khi câu hỏi nhắc tới một chức năng.
    let bestMenu = null;
    for (const entry of menuEntries) {
      const entryTitle = noAccent(entry.title);
      const overlap = words.filter((word) => entryTitle.includes(word)).length;
      const synonym = (q.includes('tiep nhan') && entry.title === 'Tiếp nhận khám bệnh')
        || (q.includes('cap phat') && entry.title === 'Duyệt phát thuốc ngoại trú');
      const menuScore = overlap * 9 + (synonym ? 30 : 0);
      if (menuScore >= 27 && (!bestMenu || menuScore > bestMenu.menuScore)) bestMenu = { entry, menuScore };
    }
    if (bestMenu) { menuPath = bestMenu.entry.menuPath; route = bestMenu.entry.route; }
  }
  return { text, html: formatKbAnswer(best), menuPath, route, title: best.title, kind };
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
  const current = done ? total - 1 : Math.min(Math.max(index || 0, 0), total - 1);
  const shown = done ? total : current + 1;
  ui.lastIndex = current;
  ui.progress.hidden = false;
  ui.progress.innerHTML = '';
  const head = document.createElement('span');
  head.className = 'nav-progress-head';
  head.textContent = `Điều hướng menu ${shown}/${total} · ${navDisplayLabel(path, current)}`
    + (done ? ' — hoàn thành' : status === 'stopped' ? ' — đã dừng' : status === 'error' ? ' — chưa thấy chắc chắn, đã dừng' : '');
  const track = document.createElement('span');
  track.className = 'nav-track';
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-label', `Tiến trình điều hướng ${shown} trên ${total}: ${navDisplayLabel(path, current)}`);
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', String(total));
  track.setAttribute('aria-valuenow', String(done ? total : current));
  path.forEach((label, i) => {
    if (i) {
      const segment = document.createElement('span');
      segment.className = 'nav-segment' + (done || i <= current ? ' done' : '');
      track.appendChild(segment);
    }
    const dot = document.createElement('span');
    const isDone = done || i < current;
    dot.className = 'nav-dot' + (isDone ? ' done' : i === current ? ' current' : '')
      + (!done && i === current && (status === 'error' || status === 'stopped') ? ' halted' : '');
    dot.textContent = isDone ? '✓' : String(i + 1);
    dot.title = navDisplayLabel(path, i);
    track.appendChild(dot);
  });
  ui.progress.append(head, track);
}
function setNavStatus(ui, text, busy) {
  if (!ui) return;
  if (ui.status) ui.status.textContent = text || '';
  if (ui.button) ui.button.disabled = Boolean(busy);
}

async function openFunctionDirectly(action, ui) {
  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const tab = (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
      || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'));
    if (!tab || !tab.id) throw new Error('no-tab');
    setNavStatus(ui, 'Đang điều hướng…', true);
    renderNavProgress(ui, action.menuPath, 0, 'current');
    // Vào bằng click menu trong cùng phiên: mở thẳng route bằng URL
    // thường bị HIS chuyển sang trang không được cấp quyền.
    let opened = false; let stopped = false;
    if (Array.isArray(action.menuPath) && action.menuPath.length) {
      try {
        const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-open-menu', path: action.menuPath, route: action.route, speed: navSpeed(), navId: ui?.navId });
        opened = Boolean(response && response.ok); stopped = Boolean(response && response.stopped);
      } catch (error) { opened = false; }
    }
    if (opened) { renderNavProgress(ui, action.menuPath, action.menuPath.length, 'done'); setNavStatus(ui, 'Đã mở chức năng.'); return; }
    if (stopped) { renderNavProgress(ui, action.menuPath, ui?.lastIndex || 0, 'stopped'); setNavStatus(ui, 'Đã dừng điều hướng.'); return; }
    // Never silently change the tab URL: that can lose data being typed.
    await startMenuHighlight(action.menuPath, ui, true, action.route);
  } catch (error) {
    setNavStatus(ui, 'Chưa mở được — mở tab VNPT HIS đã đăng nhập, tải lại trang rồi bấm lại.');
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
  try {
    setNavStatus(ui, 'Đang điều hướng…', true);
    renderNavProgress(ui, menuPath, 0, 'current');
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const tab = tabs.find((item) => item.url && item.url.includes('.vnpthis.vn/')) || tabs[0];
    if (!tab || !tab.id) throw new Error('no-tab');
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-highlight', path: menuPath, route, navId: ui?.navId });
    if (response && response.found === false) {
      renderNavProgress(ui, menuPath, 0, 'error');
      setNavStatus(ui, `Chưa thấy menu “${response.label || menuPath[0]}” — menu có thể đang thu gọn hoặc chưa có quyền; anh/chị làm theo hướng dẫn ở trên.`);
      return;
    }
    setNavStatus(ui, fromAutoOpen
      ? 'Chưa tự mở được qua menu — đã chuyển Highlight, anh/chị bấm mục đang sáng.'
      : 'Đang chỉ đường trên HIS — anh/chị bấm mục đang sáng.');
  } catch (error) {
    setNavStatus(ui, 'Chưa chỉ đường được — mở tab VNPT HIS đã đăng nhập, tải lại trang rồi bấm lại.');
  }
}

// ---- Trình bày câu trả lời dễ đọc: tiêu đề, đường dẫn, tóm tắt, các bước ----
function richText(text) {
  return escapeHtml(String(text || ''))
    .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
    .replace(/\n/g, '<br>');
}
function splitSentences(text) {
  return String(text || '').replace(/\s+/g, ' ').trim()
    .split(/(?<=[.!?])\s+(?=[A-ZÀ-Ỹ0-9(])/)
    .map((item) => item.trim()).filter(Boolean);
}

// Lọc ghi chú nội bộ của tài liệu nguồn khỏi câu trả lời cho người dùng cuối.
function scrubAnswerText(text) {
  return String(text || '')
    .replace(/Người phụ trách trong nguồn:[^.]*\.\s*/g, '')
    .replace(/[^.]*\btrong nguồn\b[^.]*\.\s*/g, '')
    .replace(/[^.]*\btheo nguồn\b[^.]*\.\s*/g, '')
    .replace(/[-–]\s*[A-Za-z][A-Za-z0-9_]*\s*=\s*[^.]*\.\s*/g, '')
    // Không bao giờ hiện giá trị bí mật kể cả ở chế độ Admin.
    .replace(/((?:password|mật khẩu|token|secret|api[ _-]?key|khóa bí mật|cccd)\s*[:=]\s*)\S+/gi, '$1[đã che]')
    .replace(/\s+/g, ' ').trim();
}

function formatKbAnswer(best) {
  const short = shortKbParts(best);
  let html = '';
  if (best.title) html += `<span class="ans-title">${escapeHtml(best.title)}</span>`;
  if (short.path) html += `<span class="ans-path">Đường dẫn: ${escapeHtml(short.path)}</span>`;
  if (short.summary) html += `<span class="ans-block">${escapeHtml(short.summary)}</span>`;
  if (short.steps.length) html +=  '<span class="ans-head">Các bước thực hiện:</span><ul class="ans-steps">'
    + short.steps.map((step, i) => `<li>Bước ${i + 1}: ${escapeHtml(step)}</li>`).join('') + '</ul>';
  else html += '<span class="ans-block">Anh/chị hỏi cụ thể thao tác cần làm, tôi sẽ chỉ từng bước ngắn gọn.</span>';
  if (best.source) html += `<span class="src">Nguồn: ${escapeHtml(best.source)}</span>`;
  return html;
}

function appendChat(who, text, action) {
  const log = $('chat-log');
  const p = document.createElement('p');
  p.className = who === 'Bạn' ? 'chat-msg user' : 'chat-msg';
  p.innerHTML = action && action.html ? `<b>${escapeHtml(who)}:</b> ${action.html}` : `<b>${escapeHtml(who)}:</b> ${who === 'Bạn' ? escapeHtml(text) : richText(text)}`;
  if (who !== 'Bạn' && action?.kind) {
    const label = document.createElement('span');
    label.className = 'kind-label';
    label.textContent = action.kind === 'error' ? 'Xử lý lỗi' : 'Hướng dẫn thao tác';
    p.prepend(label);
  }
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
  if (who !== 'Bạn' && Array.isArray(action?.clarify) && action.clarify.length) {
    action.clarify.forEach((title) => {
      const b = document.createElement('button'); b.type='button'; b.className='kind-switch'; b.textContent = title;
      b.addEventListener('click', () => askChatbot(`Hướng dẫn ${title}`));
      p.appendChild(b);
    });
  }
  if (who !== 'Bạn' && action?.kind && action.question) {
    const sw = document.createElement('button');
    sw.type = 'button'; sw.className = 'kind-switch';
    sw.textContent = action.kind === 'error' ? 'Không phải, tôi cần cách thao tác' : 'Không phải, tôi đang gặp lỗi';
    sw.addEventListener('click', () => { recordFeedback({ type:'wrong-answer', question: action.question, kind: action.kind }); askChatbot(action.question,
      { forcedKind: action.kind === 'error' ? 'guide' : 'error', skipUser: true }); });
    p.appendChild(sw);
  }
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  return p;
}


async function recordFeedback(item) {
  try {
    const data = await chrome.storage.local.get(['hisFeedback','hisLearned','hisLearnedFiles']);
    const list = { feedback: data.hisFeedback || [], learned: data.hisLearned || [], learnedFiles: data.hisLearnedFiles || [] };
    list.push({ ...item, at: new Date().toISOString(), version: '1.5.0' });
    await chrome.storage.local.set({ hisFeedback: list.slice(-500) });
  } catch (error) { /* lưu góp ý là phụ, không chặn chat */ }
}
// Nhận diện màn hình HIS đang mở theo route + bản đồ menu.
let hisCurrentScreen = null;
function matchMenuByRoute(route) {
  if (!route) return null;
  const cleanRoute = route.replace(/\/$/, '');
  return MENU_MAP_ENTRIES.find((entry) => entry.route.replace(/\/$/, '') === cleanRoute)
    || MENU_MAP_ENTRIES.find((entry) => cleanRoute.startsWith(entry.route.replace(/\/$/, '') + '/'))
    || null;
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
    const leaf = routeSegments(entry.route);
    if (!leaf.length || leaf.length > segments.length) continue;
    if (!leaf.every((segment, i) => segment === segments[i])) continue;
    if (leaf.length > best.depth) best = { depth: leaf.length, entries: [entry] };
    else if (leaf.length === best.depth) best.entries.push(entry);
  }
  return best;
}
function menuMatchesLabel(matches) {
  const entries = matches?.entries || [];
  if (!entries.length) return '';
  if (entries.length === 1) return `Bạn đang ở: ${entries[0].menuPath.join(' → ')}.`;
  const common = [];
  for (let i = 0; entries.every((entry) => entry.menuPath[i] && entry.menuPath[i] === entries[0].menuPath[i]); i++) {
    common.push(entries[0].menuPath[i]);
  }
  const reason = 'chưa xác định đúng chức năng vì nhiều chức năng dùng chung đường dẫn này';
  return common.length ? `Bạn đang ở: ${common.join(' → ')} (${reason}).`
    : `Chưa xác định đúng chức năng vì nhiều chức năng dùng chung đường dẫn này.`;
}
function errorMenuLabel(route) {
  if (!routeSegments(route).length) return '';
  const user = bestMenuMatches(route, MENU_MAP_ENTRIES);
  const admin = typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? bestMenuMatches(route, ADMIN_MENU_ENTRIES) : { depth: 0, entries: [] };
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
  const user = bestMenuMatches(route, MENU_MAP_ENTRIES);
  const admin = typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? bestMenuMatches(route, ADMIN_MENU_ENTRIES) : { depth: 0, entries: [] };
  if (!adminUnlocked()) return admin.entries.length && admin.depth >= user.depth ? null
    : user.entries.length === 1 ? user.entries[0] : null;
  const best = admin.depth > user.depth ? admin : user.depth > admin.depth ? user : { entries: [] };
  return best.entries.length === 1 ? best.entries[0] : null;
}
async function detectHisScreen() {
  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const tab = (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
      || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'));
    if (!tab || !tab.id) return null;
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-analyze-screen' });
    if (!response || !response.ok) return null;
    const entry = matchMenuByRoute(response.data.route);
    hisCurrentScreen = { ...response.data, entry };
    return hisCurrentScreen;
  } catch (error) { return null; }
}

// On-demand error context: only for an error-classified user message.
// Local only, never stored, never sent to AI.
async function readErrorContext() {
  try {
    const tabs = await chrome.tabs.query({ currentWindow: true });
    const tab = (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
      || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'));
    if (!tab || !tab.id) return null;
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-read-error-context' });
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
  bar.hidden = !unlocked;
  const attach = $('chat-attach'); if (attach) attach.hidden = !unlocked;
  if (unlocked) {
    const minutes = Math.max(1, Math.ceil((adminGate.unlockedUntil - Date.now()) / 60000));
    $('admin-badge-text').textContent = `Chế độ Admin đang mở — còn khoảng ${minutes} phút`;
  } else if (adminWasUnlocked) {
    appendChat('His 4.0', 'Phiên Admin đã hết hạn và tự khóa. Chatbot trở lại phạm vi người dùng cuối.');
  }
  adminWasUnlocked = unlocked;
}
if (typeof document !== 'undefined' && $('admin-bar')) {
  setInterval(renderAdminBadge, 1000);
  $('admin-lock').addEventListener('click', () => {
    adminGate?.lock();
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
    : 'Nhập mã 6 số trong ứng dụng Authenticator để mở chế độ Admin.');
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
async function askChatbot(question, options = {}) {
  const q = clean(question);
  if (!q) return;
  if (!options.skipUser) appendChat('Bạn', q);
  $('chat-input').value = '';
  const qNorm = noAccent(q);
  if (!options.forcedKind && adminGate) {
    const adminFlow = await adminGate.handleMessage(q);
    if (adminFlow) { handleAdminFlow(adminFlow); return; }
  }



  if (!options.forcedKind && /^hoc\s*:/i.test(qNorm)) {
    if (!adminUnlocked()) { appendChat('His 4.0', 'Chức năng dạy kiến thức chỉ dùng ở chế độ Admin. Bạn mở Admin Authenticator trước nhé.'); return; }
    const body = q.replace(/^[^:]+:/, '').trim();
    const parts = body.split(/=>|->/);
    if (parts.length < 2 || !parts[0].trim() || !parts.slice(1).join(' ').trim()) {
      appendChat('His 4.0', 'Bạn dạy theo mẫu: Học: [câu hỏi] => [câu trả lời]'); return;
    }
    const item = { question: parts[0].trim(), answer: parts.slice(1).join('=>').trim(), at: new Date().toISOString() };
    try {
      const data = await chrome.storage.local.get('hisLearned');
      const list = Array.isArray(data.hisLearned) ? data.hisLearned : [];
      list.push(item); await chrome.storage.local.set({ hisLearned: list.slice(-1000) });
    } catch (error) {}
    appendChat('His 4.0', `Đã học kiến thức mới: “${item.question}”. Chatbot sẽ dùng ngay trên máy này; vào Cài đặt xuất file kiến thức đã học để đồng bộ Git.`);
    return;
  }
  try {
    const learnedData = await chrome.storage.local.get('hisLearned');
    const learned = Array.isArray(learnedData.hisLearned) ? learnedData.hisLearned : [];
    const hit = learned.find((item) => noAccent(item.question) === qNorm || qNorm.includes(noAccent(item.question)) || noAccent(item.question).includes(qNorm));
    if (hit && qNorm.length >= 4) { appendChat('His 4.0', hit.answer); return; }
  } catch (error) {}

  try {
    const filesData = await chrome.storage.local.get('hisLearnedFiles');
    const files = Array.isArray(filesData.hisLearnedFiles) ? filesData.hisLearnedFiles : [];
    const words = qNorm.split(/\s+/).filter((w)=>w.length>2);
    let bestFile=null,bestScore=0;
    for(const f of files){ const body=noAccent(f.content||''); const score=words.filter((w)=>body.includes(w)).length; if(score>bestScore){bestScore=score;bestFile=f;} }
    if(bestFile && words.length && bestScore>=Math.ceil(words.length*0.6)){
      const lines=(bestFile.content||'').split(/\n+/).filter((line)=>words.some((w)=>noAccent(line).includes(w))).slice(0,8);
      appendChat('His 4.0',`Theo học liệu “${bestFile.name}”:\n${lines.join('\n')}`);
      return;
    }
  } catch (error) {}
  if (!options.forcedKind && /(kham benh|bac si.*kham|bac sy.*kham)/.test(qNorm) && /(thao tac|ntn|nhu the nao|lam sao|huong dan|roi|sau do|tiep theo)/.test(qNorm)) {
    appendChat('His 4.0', 'Sau tiếp nhận, bác sĩ thao tác khám bệnh như sau:\n- Bước 1. Vào Ngoại trú → Khám bệnh, chọn đúng bệnh nhân đang chờ khám (🔴 Chờ khám).\n- Bước 2. Mở Khám lâm sàng, nhập lý do vào viện, quá trình bệnh lý, tiền sử.\n- Bước 3. Nhập sinh tồn: mạch, nhiệt độ, huyết áp, nhịp thở, SpO₂, cân nặng, chiều cao.\n- Bước 4. Khám toàn thân/bộ phận, nhập chẩn đoán chính và chẩn đoán kèm theo.\n- Bước 5. Chỉ định CLS/dịch vụ khác nếu cần, kê thuốc/vật tư.\n- Bước 6. Xử trí: cấp toa cho về, hẹn khám, điều trị ngoại trú, nhập viện hoặc chuyển viện, rồi Lưu.\nBạn đang ở bước nào trong các bước trên, tôi hướng dẫn chi tiết bước đó nhé?');
    return;
  }
  if (!options.forcedKind && /^(roi|sau do|tiep theo|the nao|ntn|lam sao)\b/.test(qNorm) && qNorm.split(/\s+/).length <= 6) {
    appendChat('His 4.0', 'Câu hỏi chưa rõ, bạn muốn tôi hướng dẫn tiếp phần nào? Bạn chọn: tiếp nhận bệnh nhân, khám bệnh của bác sĩ, chỉ định CLS, kê thuốc, thu viện phí/BHYT, hay xử trí ra viện/hẹn khám?');
    return;
  }
  if (!options.forcedKind && /(trang thai.*(benh nhan|bn)|bn.*trang thai|cham do|cham cam|cham xanh|bieu tuong.*trang thai|ghi chu.*trang thai)/.test(qNorm)) {
    const screen = await detectHisScreen();
    const c = screen?.patientStatuses?.counts;
    let text = 'Trạng thái bệnh nhân trên màn hình:\n🔴 Chờ khám\n🟠 Đang khám\n🟢 Kết thúc khám\n🚩 Chưa thực hiện CLS\n🟧 Đang thực hiện CLS\n🟩 Đã thực hiện CLS\n🔵 BN ưu tiên\n🔴 BN cấp cứu';
    if (c && Object.values(c).some(Boolean)) {
      text += `\n\nTrên màn hình hiện tại tôi đếm được: 🔴 ${c.choKham} chờ khám · 🟠 ${c.dangKham} đang khám · 🟢 ${c.ketThucKham} kết thúc khám · 🚩 ${c.chuaCls} chưa thực hiện CLS · 🟧 ${c.dangCls} đang thực hiện CLS · 🟩 ${c.daCls} đã thực hiện CLS. Chỉ đếm biểu tượng, không đọc thông tin bệnh nhân.`;
    } else {
      text += '\n\nTôi chưa đếm được biểu tượng trên màn hình hiện tại. Bạn mở danh sách bệnh nhân/khám bệnh, tải lại trang một lần rồi hỏi lại nhé.';
    }
    appendChat('His 4.0', text);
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
      ? `Tôi đọc trực tiếp màn hình của anh/chị: đang ở chức năng ${entry.title} (menu ${entry.menuPath.join(' → ')}).`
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
    const screen = hisCurrentScreen || await detectHisScreen();
    if (screen && screen.entry) {
      appendChat('His 4.0', `Bạn đang ở chức năng ${screen.entry.title} (menu ${screen.entry.menuPath.join(' → ')}). Bạn hỏi cụ thể thao tác cần làm trên màn hình này, tôi hướng dẫn từng bước nhé.`, { menuPath: screen.entry.menuPath, route: screen.entry.route });
    } else if (screen) {
      appendChat('His 4.0', `Tôi nhận diện được màn hình HIS đang mở (${screen.title || screen.module}), nhưng chức năng này chưa có trong bản đồ menu người dùng cuối. Bạn mô tả thao tác cần làm, tôi tra hướng dẫn giúp nhé.`);
    } else {
      appendChat('His 4.0', 'Tôi chưa đọc được màn hình HIS. Bạn mở tab VNPT HIS đã đăng nhập ở cửa sổ này, tải lại trang một lần rồi hỏi lại nhé.');
    }
    return;
  }
  if (!options.forcedKind && !matchStepIntent(q) && /(nhap lieu|dien form|nhap form|dien thong tin|nhap thong tin|huong dan nhap|dien vao)/.test(qNorm)) {
    const screen = hisCurrentScreen || await detectHisScreen();
    let form = null;
    try {
      const tabs = await chrome.tabs.query({ currentWindow: true });
      const tab = (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
        || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'));
      if (tab && tab.id) {
        const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-scan-form' });
        if (response && response.ok) form = response.data;
      }
    } catch (error) { /* fall through to KB answer */ }
    if (form && form.fields.length) {
      const entry = (screen && screen.entry) || matchMenuByRoute(form.route);
      const required = form.fields.filter((f) => f.required);
      let html = `<span class="ans-title">Hướng dẫn nhập liệu${entry ? ': ' + escapeHtml(entry.title) : ''}</span>`;
      html += `<span class="ans-block">Bạn đang ở đúng form. Nhập lần lượt ${form.fields.length} trường sau${required.length ? ` (trường có dấu * là bắt buộc: ${required.length} trường)` : ''}:</span>`;
      html += '<ol class="ans-steps">' + form.fields.map((f) => `<li>${escapeHtml(f.label)}${f.required ? ' *' : ''}</li>`).join('') + '</ol>';
      if (form.buttons.length) html += `<span class="ans-block"><b>Nút trên form:</b> ${form.buttons.map(escapeHtml).join(' · ')}</span>`;
      html += '<span class="ans-block">Nhập xong kiểm tra lại các trường bắt buộc rồi mới bấm nút lưu/thêm mới. Chatbot chỉ đọc nhãn trường, không đọc dữ liệu bạn đã nhập.</span>';
      const kb = entry ? chatbotAnswerDetailed(`hướng dẫn ${entry.title}`) : null;
      if (kb && kb.html && !kb.text.startsWith('Tôi chưa có hướng dẫn')) {
        html += `<details class="ans-more"><summary>Hướng dẫn thao tác chi tiết của chức năng</summary>${kb.html}</details>`;
      }
      appendChat('His 4.0', '', { html, menuPath: entry?.menuPath, route: entry?.route });
      return;
    }
  }
  let result = chatbotAnswerDetailed(q, options.forcedKind);
  result.question = q;
  let errorPrefix = '';
  if (result.kind === 'error' && !result.ambiguous) {
    const ctx = await readErrorContext();
    const seen = [...(ctx?.popups || []), ...(ctx?.validation || [])];
    if (seen.length) {
      let matched = chatbotAnswerDetailed(seen.join('. '), 'error');
      if (!matched.curated && matched.text.startsWith('Tôi chưa')) {
        // Popup chưa khớp mới thử lại với chức năng + nhãn ô đang nhập,
        // và chỉ nhận ý định chọn lọc để nhãn chung chung không kéo sai.
        const fieldLabel = ctx.focusedField?.label || '';
        const generic = /^(tim kiem|tim|nhap|chon|ghi chu|noi dung|tu khoa)$/.test(noAccent(fieldLabel));
        if (fieldLabel.length >= 4 && !generic) {
          const entry = errorMenuEntry(ctx.route);
          const retry = chatbotAnswerDetailed(
            `${seen.join('. ')} ${entry?.title || ''} ${fieldLabel}`, 'error');
          if (retry.curated) matched = retry;
        }
      }
      if (matched.curated || !matched.text.startsWith('Tôi chưa')) result = { ...matched, question: q };
      errorPrefix = `Lỗi đã thấy: “${seen[0]}”`;
      if (ctx.invalidLabels?.length) errorPrefix += `\nTrường bị đánh dấu lỗi: ${ctx.invalidLabels.join(', ')}.`;
    } else {
      errorPrefix = 'Chưa thấy popup/thông báo lỗi đang hiện.';
      if (result.text.startsWith('Tôi chưa')) {
        result = { ...result, text: 'Tôi chưa đủ thông tin để kết luận. Anh/chị giữ nguyên popup lỗi rồi nhắn “lỗi” lại, hoặc gõ nội dung thông báo đã che thông tin bệnh nhân.' };
      }
    }
    const menuLabel = ctx ? errorMenuLabel(ctx.route) : '';
    if (menuLabel) errorPrefix += `\n${menuLabel}`;
    if (ctx?.focusedField?.label) {
      const field = ctx.focusedField;
      errorPrefix += `\n${field.current ? 'Ô đang nhập' : 'Ô đang nhập gần nhất'}: ${field.label}`
        + `${field.required ? ' (bắt buộc)' : ''}.`;
    }
    if (seen.length && result.text.startsWith('Tôi chưa')) {
      result = { ...result, text: 'Tôi chưa có hướng dẫn khớp lỗi này trong kho nên không kết luận nguyên nhân. Anh/chị giữ nguyên popup, chụp lại phần thông báo đã che thông tin bệnh nhân và báo bộ phận hỗ trợ.' };
    }
  }
  if (result.curated && result.route && result.intent?.menuSteps) {
    const screen = await detectHisScreen();
    const current = (screen?.route || '').replace(/\/$/, '');
    if (current && current === result.route.replace(/\/$/, '')) {
      result = { ...stepIntentResult(result.intent, result.intent.menuSteps), question: q };
    }
  }
  if (errorPrefix) {
    result = { ...result, text: `${errorPrefix}\n${result.text}` };
    result.html = richText(result.text);
  }
  const kbMiss = result.text.startsWith('Tôi chưa có hướng dẫn');
  if (result.kind !== 'error' && !result.curated && aiSettings.provider && aiSettings.key && (aiSettings.mode === 'always' || kbMiss)
      && !restrictedTopic(q) && !isSystemError(q)) {
    try {
      const aiText = await askAi(q, kbMiss ? '' : result.text);
      if (aiText === null) {
        appendChat('His 4.0', 'Đã hủy — không gửi gì tới AI. Đây là kết quả từ kho kiến thức nội bộ:');
      } else {
        appendChat('His 4.0 (AI hỗ trợ)', aiText);
        return;
      }
    } catch (error) {
      appendChat('His 4.0', 'AI chưa trả lời được (kiểm tra API key/model/kết nối mạng). Tôi trả lời theo kho kiến thức sẵn có:');
    }
  }
  appendChat('His 4.0', result.text, result);
}


(function initAdminFile(){
  const btn=document.getElementById('chat-attach'), input=document.getElementById('chat-file');
  if(!btn||!input)return;
  btn.addEventListener('click',()=>{ if(!adminUnlocked()){appendChat('His 4.0','Thêm file học liệu chỉ dùng ở chế độ Admin.');return;} input.click(); });
  input.addEventListener('change', async ()=>{
    const file=input.files?.[0]; if(!file)return;
    const text=await file.text();
    const data=await chrome.storage.local.get('hisLearnedFiles');
    const list=Array.isArray(data.hisLearnedFiles)?data.hisLearnedFiles:[];
    list.push({name:file.name,content:text.slice(0,500000),at:new Date().toISOString()});
    await chrome.storage.local.set({hisLearnedFiles:list.slice(-50)});
    appendChat('His 4.0',`Đã nhận file học liệu “${file.name}” (${Math.round(file.size/1024)} KB). File đã lưu trên máy này; vào Cài đặt xuất file góp ý/học liệu để gửi đội phát triển nạp lên Git. Addon không tự đẩy GitHub vì không chứa token.`);
    input.value='';
  });
})();
$('chat-send').addEventListener('click', () => askChatbot($('chat-input').value));
$('chat-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') askChatbot(event.target.value); });
document.querySelectorAll('[data-chat-q]').forEach((button) => button.addEventListener('click', () => askChatbot(button.dataset.chatQ)));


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

const POPUP_KIND_LABEL = {
  error: 'popup Lỗi', warning: 'popup Cảnh báo', confirm: 'popup Xác nhận',
  success: 'thông báo Thành công', info: 'popup Thông báo',
};
function handleHisPopup(message) {
  const label = POPUP_KIND_LABEL[message.kind] || 'popup Thông báo';
  appendChat('His 4.0', `Tôi thấy ${label} trên màn hình: “${message.text}”`);
  if (message.kind === 'success') {
    appendChat('His 4.0', 'Thao tác đã thành công. Bạn kiểm tra lại thông tin vừa lưu/hiển thị trên màn hình rồi tiếp tục bước tiếp theo nhé.');
    return;
  }
  if (message.kind === 'confirm') {
    appendChat('His 4.0', 'Đây là popup xác nhận. Bạn đọc kỹ nội dung: chọn Đồng ý/Xác nhận nếu đúng ý định, chọn Không/Hủy nếu chưa chắc chắn. Chatbot không tự bấm thay bạn.');
    return;
  }
  if (isSystemError(message.text)) {
    appendChat('His 4.0', VNPT_SUPPORT_TEXT);
    return;
  }
  const result = chatbotAnswerDetailed(message.text);
  if (result.text.startsWith('Tôi chưa có hướng dẫn')) {
    const node = appendChat('His 4.0', 'Bạn kiểm tra lại các trường bắt buộc (dấu *) và dữ liệu vừa nhập có đúng định dạng, đúng đối tượng không, rồi thao tác lại một lần. Nếu vẫn hiện lỗi này thì đây là lỗi thuộc về hệ thống, bạn liên hệ VNPT hỗ trợ và gửi kèm ảnh chụp màn hình popup, thao tác vừa làm và thời gian xảy ra lỗi nhé.');
    if (aiSettings.provider && aiSettings.key && node) {
      // Popup content is NEVER sent automatically. The user must open
      // the preview, edit it, and confirm this one request.
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = 'Xem trước nội dung để hỏi AI';
      button.addEventListener('click', async () => {
        button.disabled = true;
        try {
          const aiText = await askAi(`Người dùng thao tác trên VNPT HIS gặp popup: "${message.text}". Hãy hướng dẫn người dùng cuối xử lý.`);
          appendChat('His 4.0', aiText === null ? 'Đã hủy — không gửi gì tới AI.' : aiText);
        } catch (error) {
          appendChat('His 4.0', 'AI chưa trả lời được. Bạn kiểm tra cấu hình AI/kết nối mạng, hoặc liên hệ VNPT hỗ trợ nhé.');
        } finally { button.disabled = false; }
      });
      node.appendChild(document.createElement('br'));
      node.appendChild(button);
    }
  } else {
    appendChat('His 4.0', result.text, result);
  }
}
try {
  chrome.runtime.onMessage.addListener((message) => {
    if (message && message.type === 'his-chatbot-nav-progress' && activePanelNav
        && message.navId === activePanelNav.id) {
      renderNavProgress(activePanelNav.ui, message.path || activePanelNav.path, message.index, message.status);
      if (message.status === 'stopped') setNavStatus(activePanelNav.ui, 'Đã dừng điều hướng.');
      if (message.status === 'done') { setNavStatus(activePanelNav.ui, 'Đã tới chức năng cần mở. Các ô bắt buộc cần nhập đã được highlight; nhập xong ô nào highlight ô đó tự mất, nút Lưu của bước tiếp theo cũng sáng sẵn.');
        chrome.tabs.query({currentWindow:true}).then((tabs)=>{const tab=(tabs||[]).find((t)=>t.active&&t.url&&t.url.includes('.vnpthis.vn/'))||(tabs||[]).find((t)=>t.url&&t.url.includes('.vnpthis.vn/')); if(tab?.id) chrome.tabs.sendMessage(tab.id,{type:'his-chatbot-highlight-form'}).catch(()=>{});}).catch(()=>{}); }
    }
    if (message && message.type === 'his-chatbot-popup' && message.text) handleHisPopup(message);
  });
} catch (error) { /* not in extension context */ }

// Toggle: read error/notification popups (DEFAULT OFF, remembered).
(function initPopupWatch() {
  const checkbox = document.getElementById('watch-popups');
  if (!checkbox) return;
  try {
    chrome.storage?.local.get('hisChatbotWatchPopups', (items) => {
      checkbox.checked = Boolean(items && items.hisChatbotWatchPopups === true);
    });
  } catch (error) { /* keep default */ }
  checkbox.addEventListener('change', () => {
    try { chrome.storage?.local.set({ hisChatbotWatchPopups: checkbox.checked }); } catch (error) { /* ignore */ }
    appendChat('His 4.0', checkbox.checked
      ? 'Đã bật đọc popup Lỗi/Thông báo trên máy này. Popup chỉ xử lý cục bộ; muốn hỏi AI bạn phải xem trước và xác nhận từng lần.'
      : 'Đã tắt đọc popup Lỗi/Thông báo.');
  });
})();

// v1.2.0: the login name is no longer read, and opening the panel does
// not scan the HIS page. Screen/form reads happen only on explicit
// user request (button or question); popups only when the toggle is on.

// Header version/status reflect reality, not static text.
(function initHeader() {
  const versionEl = document.getElementById('app-version');
  try { if (versionEl) versionEl.textContent = 'v' + chrome.runtime.getManifest().version; } catch (error) { /* keep fallback */ }
  const statusEl = document.getElementById('his-status');
  if (!statusEl) return;
  try {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const hasHis = (tabs || []).some((t) => t.url && t.url.includes('.vnpthis.vn/'));
      statusEl.textContent = hasHis ? 'Có tab HIS đang mở trong cửa sổ này' : 'Chưa thấy tab HIS trong cửa sổ này';
    });
  } catch (error) { statusEl.textContent = 'Chưa kiểm tra được tab HIS'; }
})();

// ---- Optional AI API assist (user-configured) ----
// KB answers stay primary; AI only assists within the same scope:
// end-user operations only, no configuration/account/system guidance.
let aiSettings = { provider: '', key: '', model: '', endpoint: '', mode: 'fallback' };
const AI_DEFAULT_MODELS = { openai: 'gpt-4o-mini', gemini: 'gemini-2.0-flash', claude: 'claude-3-5-haiku-latest', custom: '' };
const AI_SYSTEM_PROMPT = 'Bạn là trợ lý hướng dẫn sử dụng VNPT HIS 4.0 cho người dùng cuối tại cơ sở y tế Việt Nam. Chỉ hướng dẫn thao tác nghiệp vụ (tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, BHYT, xem/xuất báo cáo...). Tuyệt đối không hướng dẫn cấu hình hệ thống, tham số, phân quyền, tài khoản, quản trị; gặp các nội dung đó hãy nhắn liên hệ quản trị viên HIS của đơn vị. Lỗi thuộc về hệ thống (máy chủ, kết nối, timeout, lỗi 500...) hãy nhắn liên hệ VNPT hỗ trợ kèm ảnh chụp màn hình. Trả lời tiếng Việt, ngắn gọn, theo từng bước. Không bịa đường dẫn menu hay tên chức năng nếu không chắc chắn; khi không chắc, nói rõ và gợi ý hỏi quản trị viên/VNPT hỗ trợ. Không yêu cầu người dùng cung cấp mật khẩu hay thông tin bệnh nhân.';

// ---- AI send gate: scrub + preview + per-request confirmation ----
// Regex scrubbing can NEVER guarantee every name/record is caught, so
// the real barrier is the editable preview: nothing is fetched until
// the user reviews the exact text and confirms this one request.
const AI_PROVIDER_LABEL = { openai: 'OpenAI', gemini: 'Google Gemini', claude: 'Anthropic Claude', custom: 'API tùy chỉnh (tương thích OpenAI)' };

function scrubSensitiveText(input) {
  let text = String(input || '');
  const found = [];
  const apply = (label, pattern, replacement) => {
    if (pattern.test(text)) found.push(label);
    pattern.lastIndex = 0;
    text = text.replace(pattern, replacement);
  };
  apply('khóa/mật khẩu/token', /\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|(?:api[_ -]?key|access[_ -]?token|token|mật khẩu|mat khau|password)\s*[:=]\s*\S+)/gi, '[đã ẩn bí mật]');
  apply('email', /[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]');
  // Labelled values: hide everything after the label up to a separator.
  apply('thông tin định danh/hồ sơ theo nhãn',
    /(họ\s*(?:và\s*)?tên|tên bệnh nhân|bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận|điều trị)\s*[:\-]\s*[^,;|\n]+/gi,
    '$1: [đã ẩn]');
  apply('ngày tháng năm', /\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/g, '[ngày đã ẩn]');
  apply('dãy số dài (mã/số điện thoại/CCCD)', /\b\d[\d .-]{6,}\d\b/g, '[số đã ẩn]');
  apply('mã chữ-số dài', /\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]');
  return { text, found: [...new Set(found)] };
}

function confirmAiPayload(userText) {
  return new Promise((resolve) => {
    const dialog = document.getElementById('ai-preview');
    if (!dialog || typeof dialog.showModal !== 'function') { resolve(null); return; }
    const providerEl = document.getElementById('ai-preview-provider');
    const textEl = document.getElementById('ai-preview-text');
    const warnEl = document.getElementById('ai-preview-warning');
    const checkEl = document.getElementById('ai-preview-check');
    const sendEl = document.getElementById('ai-preview-send');
    const cancelEl = document.getElementById('ai-preview-cancel');
    const systemEl = document.getElementById('ai-preview-system');
    const first = scrubSensitiveText(userText);
    providerEl.textContent = AI_PROVIDER_LABEL[aiSettings.provider] || aiSettings.provider;
    textEl.value = first.text;
    systemEl.textContent = AI_SYSTEM_PROMPT;
    checkEl.checked = false;
    const sync = () => { sendEl.disabled = !checkEl.checked || !textEl.value.trim(); };
    const showWarnings = (found, extra) => {
      warnEl.textContent = (found.length
        ? `Đã tự ẩn dấu hiệu: ${found.join(', ')}. Bộ lọc không bảo đảm bắt hết — bạn đọc lại và xóa mọi tên, mã, chẩn đoán hay dữ liệu bệnh nhân còn sót.`
        : 'Bộ lọc tự động không thấy dấu hiệu rõ ràng, nhưng không bảo đảm bắt hết — bạn vẫn phải đọc lại trước khi gửi.')
        + (extra ? ' ' + extra : '');
    };
    showWarnings(first.found);
    sync();
    const cleanup = (value) => {
      checkEl.removeEventListener('change', sync);
      textEl.removeEventListener('input', sync);
      sendEl.removeEventListener('click', onSend);
      cancelEl.removeEventListener('click', onCancel);
      dialog.removeEventListener('cancel', onCancel);
      if (dialog.open) dialog.close();
      resolve(value);
    };
    const onCancel = (event) => { if (event) event.preventDefault(); cleanup(null); };
    const onSend = () => {
      // Re-scrub after edits; if something new was hidden, show it and
      // require a fresh confirmation instead of sending silently.
      const again = scrubSensitiveText(textEl.value);
      if (again.text !== textEl.value) {
        textEl.value = again.text;
        checkEl.checked = false;
        showWarnings(again.found, 'Nội dung vừa sửa có phần bị ẩn thêm; bạn kiểm tra lại rồi xác nhận lần nữa.');
        sync();
        return;
      }
      cleanup(textEl.value.trim());
    };
    checkEl.addEventListener('change', sync);
    textEl.addEventListener('input', sync);
    sendEl.addEventListener('click', onSend);
    cancelEl.addEventListener('click', onCancel);
    dialog.addEventListener('cancel', onCancel);
    dialog.showModal();
    textEl.focus();
  });
}

async function askAi(question, kbContext) {
  const { provider, key, endpoint } = aiSettings;
  const model = aiSettings.model || AI_DEFAULT_MODELS[provider];
  const userText = kbContext
    ? `Câu hỏi: ${question}

Thông tin từ kho kiến thức nội bộ:
${kbContext}

Hãy trả lời dựa trên thông tin trên, bổ sung giải thích dễ hiểu cho người dùng cuối.`
    : question;
  // Exact user content only: no username, route, title or page context
  // is added outside this preview. Cancel => no fetch at all.
  const confirmedText = await confirmAiPayload(userText);
  if (confirmedText === null) return null;
  let response;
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

(function initAiSettings() {
  const providerEl = document.getElementById('ai-provider');
  if (!providerEl) return;
  const keyEl = document.getElementById('ai-key');
  const modelEl = document.getElementById('ai-model');
  const endpointEl = document.getElementById('ai-endpoint');
  const endpointRow = document.getElementById('ai-endpoint-row');
  const modeEl = document.getElementById('ai-mode');
  const syncEndpoint = () => { endpointRow.style.display = providerEl.value === 'custom' ? 'flex' : 'none'; };
  providerEl.addEventListener('change', syncEndpoint);
  try {
    chrome.storage?.local.get('hisChatbotAiSettings', (items) => {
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
    });
  } catch (error) { /* keep defaults */ }
  document.getElementById('ai-save').addEventListener('click', async () => {
    const provider = providerEl.value;
    const endpoint = endpointEl.value.trim();
    if (provider === 'custom') {
      let parsed = null;
      try { parsed = new URL(endpoint); } catch (error) { parsed = null; }
      if (!parsed || parsed.protocol !== 'https:') {
        appendChat('His 4.0', 'Endpoint tùy chỉnh phải là địa chỉ HTTPS hợp lệ. Chưa lưu cấu hình AI.');
        return;
      }
      let granted = false;
      try { granted = await chrome.permissions.request({ origins: [parsed.origin + '/*'] }); } catch (error) { granted = false; }
      if (!granted) {
        appendChat('His 4.0', 'Bạn chưa cấp quyền cho endpoint tùy chỉnh nên chưa lưu cấu hình AI.');
        return;
      }
    }
    aiSettings = {
      provider,
      // Blank field keeps the saved key (it is never shown again);
      // choosing "Tắt AI" clears it.
      key: provider ? (keyEl.value.trim() || aiSettings.key || '') : '',
      model: modelEl.value.trim(),
      endpoint, mode: modeEl.value,
    };
    keyEl.value = '';
    if (aiSettings.key) keyEl.placeholder = 'Đã lưu trên máy này — nhập mới nếu muốn thay';
    try { chrome.storage?.local.set({ hisChatbotAiSettings: aiSettings }); } catch (error) { /* ignore */ }
    appendChat('His 4.0', aiSettings.provider && aiSettings.key
      ? 'Đã lưu cấu hình AI. Mỗi lần hỏi AI, bạn sẽ xem trước đúng nội dung và xác nhận riêng lần đó; popup không bao giờ tự gửi.'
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
    button.disabled = true;
    button.textContent = 'Đang phân tích...';
    setStatus('Đang phân tích', 'warn');
    try {
      const tabs = await chrome.tabs.query({ currentWindow: true });
      const tab = (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
        || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'));
      if (!tab || !tab.id) throw new Error('no-his-tab');
      const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-analyze-screen' });
      if (!response || !response.ok) throw new Error('no-response');
      const d = response.data;
      const entry = matchMenuByRoute(d.route);
      hisCurrentScreen = { ...d, entry };
      document.getElementById('screen-module').innerHTML = entry
        ? `<b>Chức năng:</b> ${escapeHtml(entry.title)}<br><b>Menu:</b> ${escapeHtml(entry.menuPath.join(' → '))}`
        : `<b>Module:</b> ${escapeHtml(d.module)}`;
      document.getElementById('screen-url').innerHTML = `<b>URL:</b> ${escapeHtml(d.url)}`;
      document.getElementById('stat-forms').textContent = d.forms;
      document.getElementById('stat-inputs').textContent = d.inputs;
      document.getElementById('stat-buttons').textContent = d.buttons;
      document.getElementById('stat-tables').textContent = d.tables;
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
  const feedbackButton = document.getElementById('btn-feedback-export');
  if (feedbackButton) feedbackButton.addEventListener('click', async () => {
    const data = await chrome.storage.local.get(['hisFeedback','hisLearned','hisLearnedFiles']);
    const list = { feedback: data.hisFeedback || [], learned: data.hisLearned || [], learnedFiles: data.hisLearnedFiles || [] };
    const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'his-chatbot-gop-y.json'; a.click();
  });
  const clearButton = document.getElementById('btn-clear-chat');
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      const log = $('chat-log');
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
    // Quick Actions nằm trong dropdown: chọn xong tự đóng để về khung chat
    dropdown.querySelectorAll('[data-chat-q]').forEach((item) =>
      item.addEventListener('click', () => setOpen(false)));
  }
})();
