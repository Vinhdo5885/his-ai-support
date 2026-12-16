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
  'quan ly khoa', 'quan ly phong', 'quan ly nguoi dung', 'quan ly quyen',
  'quan ly form', 'form dong', 'hoi dong kiem nhap', 'dang nhap saas',
  'thiet lap he thong', 'gan quyen', 'thu hoi quyen', 'vai tro nguoi dung',
  'them nguoi dung', 'tao nguoi dung', 'xoa nguoi dung', 'them nhan vien',
  'tao nhan vien', 'sua mau in', 'devtools', 'log phan quyen',
  'xay dung chuc nang', 'xay dung danh muc',
];
// Diễn đạt lại không chứa đúng cụm trên, ví dụ "sửa thông tin nhân viên",
// "thêm khoa mới", "đổi mật khẩu cho người khác". Chỉ bắt động từ quản
// trị đi cùng đối tượng hệ thống, không bắt thao tác trên hồ sơ bệnh nhân.
const RESTRICTED_PATTERNS = [
  /\b(them|tao|sua|xoa|cap nhat|thiet lap|khai bao)\b[^.]{0,24}\b(nhan vien|nguoi dung|tai khoan|nhom nguoi dung)\b/,
  /\b(them|tao|thiet lap|khai bao)\b[^.]{0,16}\b(khoa|phong ban|phong kham|gia dich vu)\b/,
  /\b(sua|cap nhat|thay doi)\b[^.]{0,16}\b(gia dich vu|thong tin khoa|thong tin phong ban)\b/,
  /\b(cap|gan|thu hoi|bo)\b[^.]{0,12}\bquyen\b/,
  /\b(doi|reset|dat lai)\b[^.]{0,16}\bmat khau\b[^.]{0,24}\b(nhan vien|nguoi dung|tai khoan|nguoi khac|dong nghiep)\b/,
  /\b(sua|thay|doi|thiet ke|cap nhat)\b[^.]{0,16}\b(template|mau in|mau phieu|mau bao cao|mau bang ke)\b/,
  /\btemplate\b/,
];
const ACCOUNT_HELP_PHRASES = [
  'quen mat khau', 'khong dang nhap duoc', 'khong vao duoc his',
  'tai khoan bi khoa', 'sai mat khau',
];
const RESTRICTED_TITLE_PHRASES = [
  'cau hinh', 'phan quyen', 'quyen tai khoan', 'them moi bao cao',
  'them moi phieu in', 'quan ly tung chuc nang', 'bao tri danh muc',
  'thiet ke', 'import danh muc', 'tham so', 'quan tri he thong',
  'danh muc phieu in', 'danh muc bao cao', 'danh muc bieu mau',
  'danh muc api', 'danh muc form', 'danh muc banner', 'devtools',
  'service xml', 'template', 'form dong', 'quan ly khoa', 'quan ly phong',
  'quan ly nhan vien', 'quan ly nguoi dung', 'quan ly quyen',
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
  // Ý định Admin (kể cả tạo/thiết kế/ngưng Dashboard không chứa chữ
  // "cấu hình") là chủ đề hạn chế: người thường bị chặn, không gửi AI.
  if (typeof ADMIN_INTENTS !== 'undefined' && matchAdminIntent(question)) return 'restricted';
  if (typeof matchHisParam === 'function' && matchHisParam(question)) return 'restricted';
  if (q.includes('tai khoan') && !q.includes('dang nhap')) return 'restricted';
  return null;
}

// Chủ đề đã được phân loại Admin trong chính dữ liệu (FAQ/KB/ý định),
// để câu diễn đạt lại như "cách quản lý khoa giúp tôi" hay "hội đồng
// kiểm nhập ở đâu" không lọt xuống kho chỉ vì không trùng nguyên chuỗi
// FAQ. Không dùng tên menu Admin ở đây: tên menu ngắn như "Đăng ký lịch"
// trùng thao tác người dùng thường. Khớp mờ này chỉ chặn khi không có
// ý định nghiệp vụ người dùng rõ ràng (xem audienceBlock).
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
        if (f.audience !== 'admin') continue;
        (f.q || []).forEach(add);
        add(lastPart(f.title));
      }
    }
    if (typeof CHATBOT_DOCS !== 'undefined') {
      for (const d of CHATBOT_DOCS) if (d.audience === 'admin') add(lastPart(d.title));
    }
    if (typeof ADMIN_INTENTS !== 'undefined') {
      for (const i of ADMIN_INTENTS) add(i.title);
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

function isRestrictedEntry(title, answer) {
  const text = noAccent(title || '');
  if (RESTRICTED_TITLE_PHRASES.some((phrase) => text.includes(phrase))) return true;
  // Checklist stubs pointing at configuration documents.
  if ((!title || String(answer || '').startsWith('Tài liệu liên quan:'))
      && noAccent(answer || '').includes('cau hinh')) return true;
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
  "title": "Chỉ định dịch vụ CLS",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "Chỉ định dịch vụ CLS"
  ],
  "answer": "Chức năng Chỉ định dịch vụ CLS nằm trong Khám bệnh: vào Ngoại trú → Khám bệnh, mở lượt khám của bệnh nhân rồi chọn Chỉ định dịch vụ CLS ở menu trái. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước."
 },
 {
  "title": "Danh sách phiếu",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "Danh sách phiếu"
  ],
  "group": true,
  "answer": "Danh sách phiếu là nhóm menu con trong chức năng Khám bệnh (Ngoại trú → Khám bệnh → Danh sách phiếu). Nhóm này còn mục con bên trong: đưa chuột vào Danh sách phiếu để mở các mục con rồi chọn đúng mục cần dùng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước tới nhóm này."
 },
 {
  "title": "CSSK Bà mẹ & Trẻ em",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "CSSK Bà mẹ & Trẻ em"
  ],
  "group": true,
  "answer": "CSSK Bà mẹ & Trẻ em là nhóm menu con trong chức năng Khám bệnh (Ngoại trú → Khám bệnh → CSSK Bà mẹ & Trẻ em). Nhóm này còn mục con bên trong: đưa chuột vào CSSK Bà mẹ & Trẻ em để mở các mục con rồi chọn đúng mục cần dùng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước tới nhóm này."
 },
 {
  "title": "Khám sức khỏe",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "Khám sức khỏe"
  ],
  "group": true,
  "answer": "Khám sức khỏe là nhóm menu con trong chức năng Khám bệnh (Ngoại trú → Khám bệnh → Khám sức khỏe). Nhóm này còn mục con bên trong: đưa chuột vào Khám sức khỏe để mở các mục con rồi chọn đúng mục cần dùng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước tới nhóm này."
 },
 {
  "title": "Khác",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "Khác"
  ],
  "group": true,
  "answer": "Khác là nhóm menu con trong chức năng Khám bệnh (Ngoại trú → Khám bệnh → Khác). Nhóm này còn mục con bên trong: đưa chuột vào Khác để mở các mục con rồi chọn đúng mục cần dùng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước tới nhóm này."
 },
 {
  "title": "Lịch sử khám",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh",
   "Lịch sử khám"
  ],
  "group": true,
  "answer": "Lịch sử khám là nhóm menu con trong chức năng Khám bệnh (Ngoại trú → Khám bệnh → Lịch sử khám). Nhóm này còn mục con bên trong: đưa chuột vào Lịch sử khám để mở các mục con rồi chọn đúng mục cần dùng. Bạn bấm nút điều hướng bên dưới để được chỉ đường từng bước tới nhóm này."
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
  return STEP_INTENTS.find((intent) => (!forcedKind || intentKind(intent) === forcedKind)
    && intentMatches(intent, variants)) || null;
}
function matchAdminIntent(question) {
  if (typeof ADMIN_INTENTS === 'undefined') return null;
  const variants = questionVariants(question);
  return ADMIN_INTENTS.find((intent) => intentMatches(intent, variants)) || null;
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
  return text;
}
// Ý định có bước "Vào menu..." rõ ràng nhưng dữ liệu thiếu trường nav:
// chỉ lấy đúng mục đã xác minh trong bản đồ menu theo tên chính xác,
// không suy đường menu từ tiêu đề ý định.
const INTENT_MENU_TITLES = { 'bot22-thanh-toan': 'Thu viện phí bệnh nhân' };
function intentNav(intent) {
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
    ...numberedSteps([...menuLevelSteps(nav.menuPath),
      `Tìm cấu hình cha ${p.parent || '(tài liệu không ghi cha)'}, tham số con ${p.child}.`])];
  if (p.def) lines.push(`Mặc định trong tài liệu: ${p.def}.`);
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
  if (!admin && entries.every((f) => f.audience === 'admin')) {
    return { text: 'Nội dung này thuộc cấu hình, tài khoản hoặc quản trị hệ thống nên chatbot không hướng dẫn cho người dùng cuối. Anh/chị liên hệ quản trị viên HIS của đơn vị nhé.', kind: 'guide', status: 'blocked', title: entries[0].title, faq: entries[0].id, refused: true };
  }
  const allowed = admin ? entries : entries.filter((f) => f.audience !== 'admin');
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
      const entries = admin && typeof ADMIN_MENU_ENTRIES !== 'undefined'
        ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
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
        head = 'Theo HDSD, các bước được mô tả:';
      }
      list = expandDocumentPathSteps(list);
      answer = [head, ...numberedSteps(list)].filter(Boolean).join('\n');
    }
  }
  const text = [f.title, answer, f.b ? `Lưu ý: ${f.b}` : '', `Nguồn: HDSD DMS VNPT HIS 4.0 (${f.src})`]
    .filter(Boolean).join('\n');
  const key = normalizeQuestion(question);
  const faqByTitle = !(f.q || []).some((q) => normalizeQuestion(q) === key);
  return { text, html: richText(text), curated: true, kind: 'guide', status: 'answered', title: f.title, faq: f.id, faqByTitle, hasSteps,
    ...(faqNav ? { menuPath: faqNav.menuPath, route: faqNav.route } : {}) };
}

// Cổng audience chạy trước mọi kho (FAQ/KB/ý định/học liệu/lối tắt):
// người thường không nhận nội dung Admin/cấu hình dù trùng nguyên chuỗi
// hay diễn đạt lại. Ngoại lệ duy nhất là ý định người dùng đã được rà
// allowRestricted (ví dụ thao tác XML có chữ "danh mục") khi không khớp
// ý định Admin, tham số hay FAQ Admin đúng chuỗi; khi đó chỉ trả ý định
// đó, không xuống FAQ/KB.
function audienceGate(question, forcedKind, preIntent) {
  if (adminUnlocked()) return null;
  // Hỏi vị trí đúng một mục trong bản đồ người dùng cuối (MENU_MAP_ENTRIES
  // đã loại Danh mục/Quản trị/cấu hình) không bị heuristic cụm từ chặn
  // oan (vd "Quản lý phòng thực hiện CLS ở đâu", "Ký số và xuất danh mục
  // BHYT ở đâu"): đường vị trí ngay sau cổng này chỉ trả đúng mục đó,
  // không xuống kho Admin. Menu Admin không bao giờ vào danh sách xét
  // cho người thường nên cổng Admin giữ nguyên.
  if (forcedKind !== 'error' && verifiedMenuLocation(question)) return null;
  const intent = preIntent === undefined ? matchStepIntent(question, forcedKind) : preIntent;
  const strong = strongRestrictedTopic(question);
  if (strong === 'account-help') {
    return { result: { status: 'blocked', kind: 'guide', text: 'Bạn liên hệ quản trị viên HIS của đơn vị để được hỗ trợ đăng nhập/reset mật khẩu nhé. Không chia sẻ mật khẩu của mình cho người khác. Chatbot này chỉ hướng dẫn thao tác nghiệp vụ cho người dùng cuối.' } };
  }
  const faq = faqEntriesFor(question);
  const exactAdminFaq = faq.length > 0 && faq.every((f) => f.audience === 'admin');
  // Phân loại audience trong dữ liệu thắng heuristic cụm từ khi khớp đúng
  // chuỗi và mọi mục tranh chấp đều là người dùng (ví dụ vài FAQ "danh
  // mục" nghiệp vụ được phân loại user). Tranh chấp user+Admin vẫn chặn.
  if (faq.length > 0 && faq.every((f) => f.audience !== 'admin')) return null;
  if (strong || exactAdminFaq) {
    if (intent?.allowRestricted && intent.id !== 'bot22-heading-thieu-buoc' && !exactAdminFaq
        && !matchAdminIntent(question) && !matchHisParam(question)) {
      return { intentOnly: intent };
    }
    return { result: { status: 'blocked', kind: 'guide', refused: true, text: 'Nội dung này thuộc cấu hình, tài khoản hoặc hệ thống nên chatbot không hướng dẫn. Bạn liên hệ quản trị viên HIS của đơn vị, hoặc VNPT hỗ trợ nếu thuộc về hệ thống. Tôi có thể giúp các thao tác nghiệp vụ như tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, xem và xuất báo cáo.' } };
  }
  // FAQ đúng chuỗi đã phân loại người dùng thắng khớp mờ chủ đề Admin.
  if (!intent && !faq.some((f) => f.audience !== 'admin') && adminTopicMatch(question)) {
    return { result: { status: 'blocked', kind: 'guide', refused: true, text: 'Nội dung này thuộc cấu hình, tài khoản hoặc hệ thống nên chatbot không hướng dẫn. Bạn liên hệ quản trị viên HIS của đơn vị, hoặc VNPT hỗ trợ nếu thuộc về hệ thống. Tôi có thể giúp các thao tác nghiệp vụ như tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, xem và xuất báo cáo.' } };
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
  const entries = adminUnlocked() && typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
  const core = q.replace(/\b(o dau|nam o dau|vao dau|duong dan|chi duong|dieu huong|tim menu|mo chuc nang)\b/g, ' ').replace(/\s+/g, ' ').trim();
  const exact = entries.filter((entry) => noAccent(entry.title).replace(/[^a-z0-9]+/g, ' ').trim() === core);
  if (exact.length === 1) return exact[0];
  return verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
}
function menuLocationResult(entry, question, hasFormGuide = false) {
  const note = hasFormGuide
    ? 'Anh/chị hỏi cụ thể thao tác cần làm trong form để tôi hướng dẫn tiếp, hoặc bấm nút điều hướng bên dưới để được chỉ đường hoặc tự mở đúng menu.'
    : `Tôi chưa có hướng dẫn trong form đã xác minh cho mục này nên không tự viết bước trong form.${entry.route ? '' : ' Bản đồ hiện chỉ ghi tên và đường menu, chưa khảo sát route/form của mục này.'} Anh/chị hỏi cụ thể thao tác cần làm để tôi đối chiếu lại kho hướng dẫn, hoặc bấm nút điều hướng bên dưới để được chỉ đường hoặc tự mở đúng menu.`;
  const text = [entry.title, ...numberedSteps(menuLevelSteps(entry.menuPath)), note].join('\n');
  return { text, html: richText(text), status: 'answered', kind: 'guide',
    question: question || '', menuPath: entry.menuPath, route: entry.route,
    title: entry.title, hasSteps: true, menuOnly: true };
}
let menuGuideLookup = false;
// Dùng chung cho bấm gợi ý Smart Menu, hỏi vị trí trực tiếp và mục bản
// đồ thắng điểm trong kho dự phòng. location=true: câu hỏi là vị trí nên
// không thay bước mở menu bằng bước form của FAQ/KB (bước form không
// nói menu ở đâu); chỉ ý định tương ứng đã đối chiếu mới giữ nguyên vì
// ý định đó đã gồm từng cấp menu + form.
function menuGuideResult(entry, question, location = false) {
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
function chatbotAnswerDetailed(question, forcedKind) {
  return withAnswerStatus(chatbotAnswerDetailedInner(question, forcedKind));
}
function chatbotAnswerDetailedInner(question, forcedKind) {
  if (!forcedKind) { const small = smalltalkResult(question); if (small) return small; }
  const admin = adminUnlocked();
  const preIntent = matchStepIntent(question, forcedKind);
  // Audience trước mọi kho; xem audienceGate.
  const gate = audienceGate(question, forcedKind, preIntent);
  if (gate?.result) return gate.result;
  if (gate?.intentOnly && !/msg\s?\d/i.test(question)) {
    return stepIntentResult(gate.intentOnly, 0, question);
  }
  // Hỏi vị trí/tìm menu trực tiếp với menuPath chắc chắn: trả ngay từng
  // cấp menu, không để ý định khớp nhầm (vd "Sửa thông tin file XML ở
  // đâu" từng ra Sửa hành chính), FAQ hay kho dự phòng che mất vị trí.
  // Câu lỗi cưỡng bức và mã MSG không đi đường này.
  if (forcedKind !== 'error') {
    const location = verifiedMenuLocation(question);
    if (location) return menuGuideResult(location, question, true);
  }
  // Mã MSG nêu rõ thắng FAQ; FAQ là hướng dẫn nên không trả khi người
  // dùng đã nói rõ đang gặp lỗi.
  if (/msg\s?\d/i.test(question) && forcedKind !== 'guide') {
    const coded = matchHisMessage(question);
    if (coded) return msgResult(coded);
    if (coded === null && !preIntent) return { kind: 'error', status: 'miss', text: 'Mã MSG này chưa có trong tài liệu chatbot hiện có (H005/H006/H013-H014 và kho cũ), nên tôi không tự suy ra ý nghĩa. Anh/chị gửi nguyên văn thông báo đã che dữ liệu bệnh nhân, hoặc ghi mã MSG, chức năng và bước thao tác để chuyển hỗ trợ.' };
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
      const entries = admin && typeof ADMIN_MENU_ENTRIES !== 'undefined'
        ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
      const menu = verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
      const nav = intentNav(base);
      if (!base.clarify && base.steps?.length && intentKind(base) === 'guide'
          && (admin || !matchAdminIntent(question))
          && (admin || !strongRestrictedTopic(question) || base.allowRestricted)
          && (admin || !isSystemError(question) || base.allowSystem)
          && (!menu || !nav || nav.menuPath.join('→') === menu.menuPath.join('→'))) {
        return stepIntentResult(base, 0, question);
      }
    }
    const withIntent = faqHit.faqByTitle ? faqHit
      : withVerifiedNav(faqHit, question, forcedKind, preIntent);
    if (withIntent.menuPath?.length) return withIntent;
    const entries = admin && typeof ADMIN_MENU_ENTRIES !== 'undefined'
      ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
    const menu = verifiedMenuForQuestion(noAccent(question), chatbotWords(question), entries);
    return menu ? { ...withIntent, menuPath: menu.menuPath, route: menu.route } : withIntent;
  }
  if (preIntent && preIntent.id.startsWith('bot22-') && !/msg\s?\d/i.test(question)
      && (admin || !strongRestrictedTopic(question) || preIntent.allowRestricted)) {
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
  if (intent && (admin || !matchAdminIntent(question)) && (admin || !strongRestrictedTopic(question) || intent.allowRestricted)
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
  // Câu một từ còn lại tới đây là chưa khớp ý định/MSG/FAQ/tên rõ nghĩa:
  // hỏi lại kèm chức năng menu đã xác minh, không tự tin trả thẻ kho chung.
  // "lỗi" giữ đường lỗi; mã MSG và câu rõ đã được xử lý ở trên.
  const shortTokens = normalizeQuestion(question).split(/[^a-z0-9]+/).filter(Boolean);
  if (shortTokens.length === 1 && shortTokens[0] !== 'loi' && !/^msg\d+$/.test(shortTokens[0])) {
    const entries = admin && typeof ADMIN_MENU_ENTRIES !== 'undefined'
      ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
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
    if (!admin && (item.audience === 'admin'
        || isRestrictedEntry(item.keys.join(' '), item.answer))) continue;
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
  if (!short.steps.length) text += '\nPhần tài liệu này không ghi các bước thao tác đã xác minh nên tôi không tự viết bước. Anh/chị hỏi cụ thể thao tác cần làm, tôi đối chiếu lại kho hướng dẫn.';
  if (best.source) text += `\nNguồn: ${best.source}.`;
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
  return (tabs || []).find((item) => item.active && item.url && item.url.includes('.vnpthis.vn/'))
    || (tabs || []).find((item) => item.url && item.url.includes('.vnpthis.vn/'))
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
  return (/^\d+$/.test(seg) || (seg.length >= 12 && /\d/.test(seg))) ? ':id' : seg;
}
function cleanHisRouteFromUrl(value) {
  try {
    const url = new URL(value || '');
    if (!url.hostname.endsWith('.vnpthis.vn')) return '';
    const hashRoute = url.hash.startsWith('#/') ? url.hash.slice(1).split('?')[0] : '';
    const route = hashRoute.split('/').filter(Boolean).length >= 2 ? hashRoute : url.pathname;
    return route.split('/').map(cleanRouteSegment).join('/');
  } catch (error) { return ''; }
}
async function pingHisContentScript(tab) {
  try {
    const response = await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-ping' });
    return response?.ok === true;
  } catch (error) { return false; }
}
async function ensureHisContentScript(tab) {
  if (!tab?.id || !isHisTab(tab)) return false;
  if (await pingHisContentScript(tab)) return true;
  try {
    await chrome.scripting.executeScript({ target: { tabId: tab.id }, files: ['highlight.js'] });
  } catch (error) { return false; }
  return pingHisContentScript(tab);
}
async function sendHisMessage(tab, message) {
  if (!await ensureHisContentScript(tab)) return null;
  try { return await chrome.tabs.sendMessage(tab.id, message); }
  catch (error) { return null; }
}
const hisPopupScannedTabs = new Set();
async function refreshHisStatus() {
  const statusEl = document.getElementById('his-status');
  let tab = null;
  try { tab = await findHisTab(); } catch (error) { tab = null; }
  const state = !tab?.id ? 'no-tab'
    : await ensureHisContentScript(tab) ? 'connected' : 'not-connected';
  const screen = state === 'connected' ? await detectHisScreen() : null;
  if (state === 'connected' && tab?.id && !hisPopupScannedTabs.has(tab.id)) {
    hisPopupScannedTabs.add(tab.id);
    // Panel vừa mở/tiêm content script: quét popup lỗi đang hiện một lần.
    try { await chrome.tabs.sendMessage(tab.id, { type: 'his-chatbot-scan-popups' }); } catch (error) {}
  }
  if (statusEl) statusEl.textContent = state === 'connected'
    ? `Đã kết nối HIS • ${screen?.entry?.title || (screen?.system ? 'màn hình hệ thống' : 'Chưa nhận diện màn hình')}`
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
    renderNavProgress(ui, menuPath, 0, 'error');
    setNavStatus(ui, 'Chưa kết nối được trang HIS — anh/chị tải lại trang HIS một lần rồi bấm lại. Chưa có mục menu nào được Highlight.', false, true);
    return;
  }
  if (response.found === false || response.ok === false) {
    renderNavProgress(ui, menuPath, 0, 'error');
    setNavStatus(ui, `Chưa thấy menu “${response.label || menuPath[0]}” — menu có thể đang thu gọn hoặc chưa có quyền; anh/chị làm theo hướng dẫn ở trên.`, false, true);
    return;
  }
  setNavStatus(ui, fromAutoOpen
    ? 'Chưa tự mở được qua menu — đã chuyển Highlight, anh/chị bấm mục đang sáng.'
    : 'Đang chỉ đường trên HIS — anh/chị bấm mục đang sáng.');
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

function formatKbAnswer(best, stepsOverride) {
  const short = shortKbParts(best);
  if (stepsOverride) short.steps = stepsOverride;
  let html = '';
  if (best.title) html += `<span class="ans-title">${escapeHtml(best.title)}</span>`;
  if (short.summary) html += `<span class="ans-block">${escapeHtml(short.summary)}</span>`;
  if (short.steps.length) html +=  '<span class="ans-head">Các bước thực hiện:</span><ul class="ans-steps">'
    + numberedSteps(short.steps).map((step) => `<li>${escapeHtml(step)}</li>`).join('') + '</ul>';
  else html += '<span class="ans-block">Phần tài liệu này không ghi các bước thao tác đã xác minh nên tôi không tự viết bước. Anh/chị hỏi cụ thể thao tác cần làm, tôi đối chiếu lại kho hướng dẫn.</span>';
  if (best.source) html += `<span class="src">Nguồn: ${escapeHtml(best.source)}</span>`;
  return html;
}


// Nhịp phản hồi chat: chỉ báo "Đang suy nghĩ" hiện ngay khi gửi, câu trả
// lời cục bộ hiện sau khoảng 1,5 giây kể từ tin nhắn hỏi. Xử lý bắt đầu
// ngay (không chờ rồi mới làm), nên việc thật lâu hơn 1,5 giây (đọc lỗi
// màn hình, AI ngoài) hiện ngay khi xong, không cộng thêm thời gian chờ.
// Câu trả lời của một lượt được giữ trong bộ đệm tới khi đủ mốc tối thiểu
// rồi hiện cùng lúc; các lượt chạy nối tiếp nhau nên không trùng chỉ báo,
// không mất hay đảo thứ tự câu trả lời. Luồng che Admin đi qua đúng nhịp
// này như câu thường: timer Authenticator 5 giây được hẹn lúc bắt đầu xử
// lý, câu "Dường như tôi chưa hiểu..." hiện ở mốc 1,5 giây và thẻ xác thực
// vẫn hiện khoảng 5 giây sau tin nhắn.
const CHAT_RESPONSE_MIN_MS = 1500;
let chatOutputBuffer = null;
let chatTypingNode = null;
let chatPendingTurns = 0;
let chatTurnQueue = Promise.resolve();
function showChatTyping() {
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
}

// ---- Thao tác bong bóng chat + gợi ý menu + phản hồi (1.8.7-test) ----
// Mô hình tin nhắn chỉ ở bộ nhớ phiên panel, không lưu lịch sử lâu dài.
// Popup lỗi, thẻ Authenticator và thông báo hệ thống dùng noActions hoặc
// không có action nên không có Gửi AI/Phản hồi. Nhiều bong bóng cùng lúc
// để V2; V1 chỉ một tin được chọn.
let chatMessageSequence = 0;
let activeChatQuestion = '';
let replyToMessage = null;
const chatMessages = new Map();
const FEEDBACK_TYPE_OPTIONS = [
  ['useful', 'Hữu ích'],
  ['wrong', 'Câu trả lời sai'],
  ['incomplete', 'Chưa đầy đủ'],
  ['not-found', 'Không tìm thấy nội dung cần hỏi'],
  ['wrong-menu', 'Gợi ý menu không đúng'],
  ['other', 'Khác'],
];
function chatSnippet(text, max = 180) {
  const value = String(text || '').replace(/\s+/g, ' ').trim();
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}
function aiIsConfigured() {
  try { return Boolean(aiSettings.provider && aiSettings.key && aiKeyMatchesScope(aiSettings)); }
  catch (error) { return false; }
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
function setChatPanel(msg, node) {
  if (!msg?._panel) return;
  msg._panel.replaceChildren();
  msg._panel.hidden = !node;
  if (node) msg._panel.appendChild(node);
}
function setChatActionStatus(msg, text) {
  if (msg?._status) msg._status.textContent = text || '';
}
async function copyChatMessage(msg) {
  try {
    const clipboard = globalThis.navigator?.clipboard;
    if (!clipboard?.writeText) throw new Error('clipboard-unavailable');
    await clipboard.writeText(msg.text);
    setChatPanel(msg, null);
    setChatActionStatus(msg, 'Đã sao chép toàn bộ tin nhắn.');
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
function sendToAiBlockReason(msg) {
  if (!msg) return 'Chưa chọn tin nhắn.';
  if (msg.admin || adminUnlocked()) return 'Nội dung trong phiên Admin không gửi AI ngoài.';
  if (msg.hasPopup || msg.kind === 'error') return 'Popup và nội dung lỗi trên màn hình chỉ xử lý cục bộ, không gửi AI.';
  if (msg.status === 'blocked') return 'Nội dung cấu hình/hệ thống không gửi AI ngoài.';
  const asked = msg.question || (msg.role === 'user' ? msg.text : '');
  if (asked && restrictedTopic(asked)) return 'Câu này thuộc cấu hình/tài khoản/hệ thống nên không gửi AI ngoài.';
  if (clinicalTopic(asked || msg.text)) return 'Chatbot chỉ hỗ trợ vận hành phần mềm, không gửi nội dung quyết định lâm sàng cho AI.';
  if (isSystemError(asked)) return 'Lỗi hệ thống cần liên hệ VNPT hỗ trợ, không gửi AI ngoài.';
  const queue = globalThis.HisUnanswered;
  if (queue?.hasSecret?.(msg.text) || queue?.suspectSignals?.(msg.text)?.length
      || scrubSensitiveText(msg.text).found.length) {
    return 'Tin này có dấu hiệu dữ liệu bệnh nhân hoặc bí mật nên không gửi AI. Anh/chị bỏ phần nhạy cảm rồi hỏi lại.';
  }
  return '';
}
function buildSendToAiQuestion(msg, request) {
  const head = [
    `Yêu cầu: ${request || 'Giải thích kỹ hơn'}.`,
    `Vai trò tin đã chọn: ${msg.role === 'user' ? 'người dùng' : 'chatbot HIS'}.`,
    'Chỉ phân tích đúng nội dung đã chọn dưới đây, không có lịch sử chat, route, popup hay hồ sơ. Không bịa menu, nút hay mã lỗi; không chắc thì nói rõ chưa có dữ liệu đã xác minh.',
    'Nội dung đã chọn:',
  ].join('\n');
  // API Mac bản thử nhận câu tối đa 1.000 ký tự; giữ cả gói dưới mốc đó
  // cho mọi nhà cung cấp để payload luôn tối thiểu.
  const room = Math.max(80, 950 - head.length - 1);
  return `${head}\n${scrubSensitiveText(msg.text).text.slice(0, room)}`;
}
async function sendMessageToAi(msg, request) {
  const blocked = sendToAiBlockReason(msg);
  if (blocked) { setChatActionStatus(msg, blocked); return false; }
  await aiSettingsReady;
  if (!aiIsConfigured()) {
    setChatActionStatus(msg, 'AI chưa được bật trên bản cài này.');
    return false;
  }
  setChatActionStatus(msg, 'Đang gửi đúng tin đã chọn cho AI…');
  try {
    const text = await askAi(buildSendToAiQuestion(msg, request));
    if (!String(text || '').trim() || String(text).trim() === 'AI không trả nội dung.') {
      setChatActionStatus(msg, 'AI không trả nội dung. Tin gốc vẫn giữ nguyên.');
      return false;
    }
    setChatPanel(msg, null);
    setChatActionStatus(msg, 'AI đã phân tích tin đã chọn.');
    appendChat('His 4.0 (AI hỗ trợ)', text,
      { status: 'answered', kind: 'guide', aiAnswer: true, question: msg.question || msg.text });
    return true;
  } catch (error) {
    setChatActionStatus(msg, 'AI chưa trả lời được (kiểm tra cấu hình/kết nối). Tin gốc vẫn giữ nguyên.');
    return false;
  }
}
function openSendToAiPanel(msg) {
  const box = document.createElement('div');
  const label = document.createElement('label');
  label.htmlFor = `${msg.id}-ai-request`; label.textContent = 'Yêu cầu AI';
  const select = document.createElement('select');
  select.id = label.htmlFor; select.name = select.id;
  ['Giải thích kỹ hơn', 'Kiểm tra lại câu trả lời', 'Viết dễ hiểu hơn', 'Tìm hướng dẫn hoặc menu tương đương']
    .forEach((value) => {
      const option = document.createElement('option');
      option.value = value; option.textContent = value; select.appendChild(option);
    });
  select.value = 'Giải thích kỹ hơn';
  const actions = document.createElement('div'); actions.className = 'panel-actions';
  actions.append(
    makeChatButton('Gửi tin này cho AI', 'chat-action send-ai-confirm', () => sendMessageToAi(msg, select.value)),
    makeChatButton('Hủy', 'chat-action', () => setChatPanel(msg, null)),
  );
  box.append(label, select, actions);
  setChatPanel(msg, box);
  select.focus();
}
function openFeedbackPanel(msg) {
  const box = document.createElement('div');
  const note = document.createElement('p');
  note.className = 'muted';
  note.textContent = 'Không nhập thông tin bệnh nhân hay mật khẩu.';
  const typeLabel = document.createElement('label');
  typeLabel.htmlFor = `${msg.id}-feedback-type`; typeLabel.textContent = 'Loại phản hồi';
  const select = document.createElement('select');
  select.id = typeLabel.htmlFor; select.name = select.id; select.className = 'feedback-type';
  FEEDBACK_TYPE_OPTIONS.forEach(([value, text]) => {
    const option = document.createElement('option');
    option.value = value; option.textContent = text; select.appendChild(option);
  });
  select.value = 'useful';
  const commentLabel = document.createElement('label');
  commentLabel.htmlFor = `${msg.id}-feedback-comment`;
  commentLabel.textContent = 'Mô tả thêm (không bắt buộc)';
  const comment = document.createElement('textarea');
  comment.id = commentLabel.htmlFor; comment.name = comment.id; comment.rows = 3;
  comment.className = 'feedback-comment'; comment.autocomplete = 'off';
  comment.placeholder = 'Ví dụ: thiếu bước kiểm tra thẻ…';
  const preview = document.createElement('pre');
  preview.className = 'feedback-preview'; preview.hidden = true; preview.tabIndex = 0;
  const actions = document.createElement('div'); actions.className = 'panel-actions';
  let record = null;
  const save = makeChatButton('Lưu phản hồi đã xem', 'chat-action feedback-save', async () => {
    if (!record) return;
    const queue = globalThis.HisUnanswered;
    const outcome = await queue.enqueueFeedback(record);
    if (outcome?.full || outcome?.reason === 'full') {
      setChatActionStatus(msg, 'Chưa lưu được phản hồi lúc này. Anh/chị thử lại sau.');
      return;
    }
    if (outcome?.ok === false && !outcome?.duplicate) {
      setChatActionStatus(msg, 'Chưa lưu được phản hồi. Nội dung xem trước vẫn còn để anh/chị thử lại.');
      return;
    }
    const config = await queue.configStatus?.().catch(() => null);
    setChatPanel(msg, null);
    setChatActionStatus(msg, outcome?.duplicate
      ? 'Phản hồi này đã được ghi nhận.'
      : record.status === 'suspect'
        ? 'Cảm ơn anh/chị, đã ghi nhận phản hồi.'
        : config?.configured
          ? 'Cảm ơn anh/chị, đã ghi nhận phản hồi.'
          : 'Cảm ơn anh/chị, đã ghi nhận phản hồi.');
  });
  save.disabled = true;
  const showPreview = makeChatButton('Xem trước nội dung sẽ lưu', 'chat-action feedback-preview-button', () => {
    const queue = globalThis.HisUnanswered;
    if (!queue?.buildFeedback) { setChatActionStatus(msg, 'Chưa gửi được phản hồi lúc này.'); return; }
    const built = queue.buildFeedback({
      type: select.value, question: msg.question || '',
      answer: msg.hasPopup ? '' : msg.text, comment: comment.value,
      relatedMenu: msg.menuPath?.join(' → ') || '',
      knowledgeReference: msg.knowledgeReference || '',
    });
    if (!built?.ok || !built.record) {
      record = null; save.disabled = true; preview.hidden = true;
      setChatActionStatus(msg, built?.reason === 'secret'
        ? 'Nội dung có bí mật/mật khẩu nên không lưu. Anh/chị bỏ phần bí mật rồi thử lại.'
        : 'Chưa tạo được phản hồi. Anh/chị kiểm tra loại phản hồi rồi thử lại.');
      return;
    }
    record = built.record;
    preview.textContent = JSON.stringify(record, null, 2);
    preview.hidden = false; save.disabled = false;
    setChatActionStatus(msg, record.status === 'suspect'
      ? 'Kiểm tra nội dung trên rồi bấm Lưu.'
      : 'Kiểm tra nội dung trên rồi bấm Lưu.');
  });
  actions.append(showPreview, save, makeChatButton('Hủy', 'chat-action', () => setChatPanel(msg, null)));
  box.append(note, typeLabel, select, commentLabel, comment, preview, actions);
  setChatPanel(msg, box);
  select.focus();
}
function canFeedbackMessage(msg) {
  return msg?.role === 'bot' && msg.hasAction && !msg.smalltalk && !msg.admin
    && !msg.hasPopup && msg.status !== 'blocked'
    && Boolean(msg.question || msg.status || msg.aiAnswer || msg.menuPath?.length);
}
function renderChatActions(p, msg) {
  if (!msg) return;
  const actions = document.createElement('div'); actions.className = 'chat-actions';
  actions.appendChild(makeChatButton('Sao chép', 'chat-action copy-action', () => copyChatMessage(msg)));
  actions.appendChild(makeChatButton('Trả lời', 'chat-action reply-action', () => setReplyTo(msg)));
  if (!msg.admin && msg.kind !== 'error' && !msg.hasPopup && msg.status !== 'blocked') {
    actions.appendChild(makeChatButton('Gửi AI', 'chat-action send-ai-action', () => openSendToAiPanel(msg)));
  }
  if (canFeedbackMessage(msg)) {
    actions.appendChild(makeChatButton('Phản hồi', 'chat-action feedback-action', () => openFeedbackPanel(msg)));
  }
  const panel = document.createElement('div');
  panel.className = 'chat-panel'; panel.hidden = true;
  const status = document.createElement('span');
  status.className = 'chat-action-status'; status.setAttribute('aria-live', 'polite');
  msg._panel = panel; msg._status = status;
  p.append(actions, panel, status);
}
// Ghi chú màn hình hiện tại cho đáp án điều hướng: chỉ để HIỂN THỊ trong
// bong bóng (action.screenNote), cố ý không ghép vào result.text/tin đã
// đăng ký, để Sao chép/Gửi AI một tin/hàng chờ không mang theo màn hình
// hay route. Chỉ nêu tên khi nhận diện chắc chắn (entry duy nhất của
// recognizeHisRoute); màn hình hệ thống không lộ tên; còn lại nói rõ
// chưa nhận diện, không đoán.
function currentScreenNote(screen) {
  const current = screen === undefined ? hisCurrentScreen : screen;
  if (current?.entry?.title) return `Anh/chị đang ở ${current.entry.title}.`;
  if (current?.system) return 'Anh/chị đang ở một màn hình hệ thống.';
  return 'Tôi chưa nhận diện màn hình hiện tại nên chỉ đường từ đầu.';
}
// Bấm nút nhánh (vd BHYT/viện phí sau bước chung Tiếp nhận): ra đúng ý
// định nhánh đã có trong kho, kèm Highlight/Tự mở; không viết bước mới.
async function showIntentBranch(branch) {
  const intent = typeof STEP_INTENTS !== 'undefined'
    ? STEP_INTENTS.find((item) => item.id === branch?.intentId) : null;
  if (!intent) return;
  const screen = await detectHisScreen();
  let result = stepIntentResult(intent, 0, branch.question || '');
  const current = (screen?.route || '').replace(/\/$/, '');
  if (result.route && intent.menuSteps && current && current === result.route.replace(/\/$/, '')) {
    result = stepIntentResult(intent, intent.menuSteps, branch.question || '');
  }
  appendChat('His 4.0', result.text,
    { ...result, question: branch.question || intent.title, screenNote: currentScreenNote(screen) });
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
      || scrubSensitiveText(question).found.length) return [];
  const entries = adminUnlocked() && typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? [...MENU_MAP_ENTRIES, ...ADMIN_MENU_ENTRIES] : MENU_MAP_ENTRIES;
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
  'Điều trị ngoại trú→Mở điều trị ngoại trú': 'h006-mo-dot',
  'Dược→Liên thông dược→Dự trù, hoàn trả liên thông His 4.0 - His 4.0': 'lt-tram-du-tru-hoan-tra',
  'Dược→Liên thông dược→Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0': 'lt-tram-duyet',
};
function menuIntentForSuggestion(suggestion) {
  if (!suggestion?.menuPath?.length || typeof STEP_INTENTS === 'undefined') return null;
  // Người thường không bao giờ nhận ý định Admin, kể cả khi gợi ý bị
  // dựng tay; ý định Admin chỉ vào danh sách trong phiên Admin.
  const intents = adminUnlocked() && typeof ADMIN_INTENTS !== 'undefined'
    ? [...STEP_INTENTS, ...ADMIN_INTENTS] : STEP_INTENTS;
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
  appendChat('His 4.0', result.text, result);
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
      { status: 'ambiguous', kind: 'guide', question: action.question || '' });
    $('chat-input')?.focus();
  }));
  p.appendChild(box);
  return true;
}
function replyContextResult(question, replyTo) {
  if (!replyTo?.menuPath?.length) return null;
  // Tin đã trích trong phiên Admin không mở lại đường menu đó khi phiên
  // đã khóa.
  if (replyTo.admin && !adminUnlocked()) return null;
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

function appendChat(who, text, action) {
  const log = $('chat-log');
  const p = document.createElement('p');
  p.className = who === 'Bạn' ? 'chat-msg user' : 'chat-msg';
  // screenNote chỉ hiển thị (xem currentScreenNote): không vào text/tin
  // đã đăng ký nên không lọt sang Gửi AI. Đáp án lỗi đã có nhãn màn hình
  // riêng trong tiền tố lỗi nên không gắn thêm.
  const screenNote = who !== 'Bạn' && action?.menuPath?.length && action.kind !== 'error'
    ? (action.screenNote ?? currentScreenNote()) : '';
  const screenHtml = screenNote ? `<span class="screen-note">${escapeHtml(screenNote)}</span>` : '';
  p.innerHTML = action && action.html ? `<b>${escapeHtml(who)}:</b> ${screenHtml}${action.html}` : `<b>${escapeHtml(who)}:</b> ${screenHtml}${who === 'Bạn' ? escapeHtml(text) : richText(text)}`;
  const msg = registerChatMessage(who, text, action);
  if (action?.replyQuote) {
    const quote = document.createElement('span');
    quote.className = 'reply-quote-text';
    quote.textContent = `Trả lời: “${chatSnippet(action.replyQuote)}”`;
    p.prepend(quote);
  }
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
  if (who !== 'Bạn' && Array.isArray(action?.branches) && action.branches.length) {
    const box = document.createElement('div'); box.className = 'branch-choices';
    const head = document.createElement('span'); head.className = 'branch-choices-head';
    head.textContent = 'Cần bước riêng theo đối tượng?';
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
  if (who !== 'Bạn' && action?.kind && action.question) {
    const sw = document.createElement('button');
    sw.type = 'button'; sw.className = 'kind-switch';
    sw.textContent = action.kind === 'error' ? 'Không phải, tôi cần cách thao tác' : 'Không phải, tôi đang gặp lỗi';
    sw.addEventListener('click', () => { recordFeedback({ type:'wrong-answer', question: action.question, kind: action.kind }); askChatbot(action.question,
      { forcedKind: action.kind === 'error' ? 'guide' : 'error', skipUser: true }); });
    p.appendChild(sw);
  }
  renderChatActions(p, msg);
  if (who !== 'Bạn' && chatOutputBuffer) { chatOutputBuffer.push(p); return p; }
  log.appendChild(p);
  log.scrollTop = log.scrollHeight;
  return p;
}


async function recordFeedback(item) {
  try {
    // Không lưu phản hồi có dấu hiệu định danh, hồ sơ, ngày sinh hoặc bí mật.
    // Kho hisFeedback cũ không bị tự ý xóa; chính sách xử lý lịch sử cần chủ dự án duyệt.
    const privacy = globalThis.HisUnanswered;
    const values = Object.values(item || {}).filter((value) => typeof value === 'string');
    const sensitive = values.some((value) => {
      const scrubbed = privacy?.scrubQuestion?.(value);
      return privacy?.hasSecret?.(value) || privacy?.suspectSignals?.(value)?.length
        || (scrubbed?.found?.length || 0) > 0;
    });
    if (sensitive) return false;
    // Chỉ đọc/ghi hisFeedback dạng mảng; không chạm học liệu đã lưu.
    const data = await chrome.storage.local.get('hisFeedback');
    const list = Array.isArray(data.hisFeedback) ? [...data.hisFeedback] : [];
    let version = '';
    try { version = chrome.runtime.getManifest().version || ''; } catch (error) { /* ngoài extension */ }
    list.push({ ...item, at: new Date().toISOString(), version });
    await chrome.storage.local.set({ hisFeedback: list.slice(-500) });
  } catch (error) { /* lưu góp ý là phụ, không chặn chat */ }
}
// Nhận diện màn hình HIS đang mở theo route + bản đồ menu.
let hisCurrentScreen = null;
function matchMenuByRoute(route) {
  if (!route) return null;
  const matches = bestMenuMatches(route, screenMenuEntries());
  return matches.entries.length === 1 ? matches.entries[0] : null;
}
// Các tab Tiếp nhận trong bản đồ có route riêng nhưng cùng một chức năng
// Tiếp nhận khám bệnh; thêm riêng cho nhận diện màn hình, không đổi kho
// trả lời hay đường Highlight.
function screenMenuEntries() {
  const tiepNhan = MENU_MAP_ENTRIES.find((entry) => entry.route === '/new/his/ngoaitru/tnkb/tiepnhan');
  if (!tiepNhan) return MENU_MAP_ENTRIES;
  return [...MENU_MAP_ENTRIES,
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
    const leaf = routeSegments(entry.route).map(cleanRouteSegment);
    // Tiền tố triển khai có thể khác bản đồ (thiếu /new, thiếu /new/his
    // hoặc thêm tiền tố trước đó): chỉ khớp phần lõi sau đoạn "his",
    // nguyên vẹn và liên tục theo từng đoạn. Đoạn sau lá là màn hình con
    // nên vẫn nhận; :id không khớp đoạn có tên. Lá dài nhất thắng, nhiều
    // lá cùng độ dài thì người gọi coi là mơ hồ, không chọn bừa.
    const hisAt = leaf.indexOf('his');
    const core = hisAt >= 0 ? leaf.slice(hisAt + 1) : leaf;
    if (!core.length || core.length > segments.length) continue;
    let found = false;
    for (let at = 0; at + core.length <= segments.length && !found; at++) {
      found = core.every((segment, i) => segment === segments[at + i]);
    }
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
  const user = bestMenuMatches(route, screenMenuEntries());
  const admin = typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? bestMenuMatches(route, ADMIN_MENU_ENTRIES) : { depth: 0, entries: [] };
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
function recognizeHisRoute(route, navLabels) {
  const user = bestMenuMatches(route, screenMenuEntries());
  const admin = typeof ADMIN_MENU_ENTRIES !== 'undefined'
    ? bestMenuMatches(route, ADMIN_MENU_ENTRIES) : { depth: 0, entries: [] };
  const system = !adminUnlocked() && admin.entries.length > 0 && admin.depth >= user.depth;
  const entry = errorMenuEntry(route);
  if (entry) return { entry, system, matchedBy: 'route' };
  // Dự phòng Khám bệnh: form Chỉ định dịch vụ CLS và các nhóm menu trái
  // trong lượt khám có route con chưa có trong bản đồ. Tín hiệu: menu
  // trái đang chọn / tiêu đề form (allowlist trong content script),
  // hoặc route thuộc nhánh ngoaitru/kb.
  if (!system) {
    const khamLabel = navLabels?.leftMenu || navLabels?.formTitle || '';
    if (khamLabel) {
      const hit = MENU_MAP_ENTRIES.find((item) => item.title === khamLabel
        && item.menuPath[0] === 'Ngoại trú' && item.menuPath[1] === 'Khám bệnh');
      if (hit) return { entry: hit, system, matchedBy: navLabels?.leftMenu ? 'left-menu' : 'form-title' };
    }
    const segs = routeSegments(route);
    if (segs.includes('dieu-tri-ngoai-tru')) {
      const dtnt = MENU_MAP_ENTRIES.find((item) => item.menuPath.join('|') === 'Điều trị ngoại trú|Điều trị ngoại trú');
      if (dtnt) return { entry: dtnt, system, matchedBy: 'route-prefix' };
    }
    const kbAt = segs.indexOf('ngoaitru');
    if (kbAt >= 0 && segs[kbAt + 1] === 'kb') {
      const kham = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/kb/ds-khambenh');
      if (kham) return { entry: kham, system, matchedBy: 'route-prefix' };
    }
  }
  if (!system && navLabels?.topMenu === 'Ngoại trú' && TIEP_NHAN_TABS.includes(navLabels?.tab)) {
    const tiepNhan = MENU_MAP_ENTRIES.find((item) => item.route === '/new/his/ngoaitru/tnkb/tiepnhan');
    if (tiepNhan) return { entry: tiepNhan, system, matchedBy: 'tab' };
  }
  return { entry: null, system, matchedBy: '' };
}
function renderScreenDiagnostic(screen) {
  const moduleEl = document.getElementById('screen-module');
  const urlEl = document.getElementById('screen-url');
  if (moduleEl) moduleEl.innerHTML = screen?.entry
    ? `<b>Chức năng:</b> ${escapeHtml(screen.entry.title)}<br><b>Menu:</b> ${escapeHtml(screen.entry.menuPath.join(' → '))}`
    : `<b>Chức năng:</b> ${screen?.system ? 'màn hình hệ thống' : 'chưa nhận diện'}`;
  if (urlEl) urlEl.innerHTML = `<b>Route an toàn:</b> ${escapeHtml(screen?.route || '—')} • ${screen?.matchedBy === 'route' ? 'khớp route' : screen?.matchedBy === 'tab' ? 'khớp tab' : screen?.matchedBy === 'left-menu' ? 'khớp menu trái' : screen?.matchedBy === 'form-title' ? 'khớp tiêu đề form' : screen?.matchedBy === 'route-prefix' ? 'khớp nhánh route Khám bệnh' : screen?.system ? 'màn hình hệ thống' : 'chưa khớp'} • <b>Menu đang chọn:</b> ${escapeHtml(screen?.navLabels?.topMenu || '—')} • <b>Tab đang chọn:</b> ${escapeHtml(screen?.navLabels?.tab || '—')}`;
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
  for (const id of ['screen-section', 'ai-section', 'unanswered-section', 'feedback-section']) {
    const section = $(id); if (section) section.hidden = !unlocked;
  }
  if (unlocked) {
    const seconds = Math.max(0, Math.ceil((adminGate.unlockedUntil - Date.now()) / 1000));
    const mm = String(Math.floor(seconds / 60)).padStart(2, '0');
    const ss = String(seconds % 60).padStart(2, '0');
    $('admin-badge-text').textContent = `ADMIN — phiên còn ${mm}:${ss}`;
  } else if (adminWasUnlocked) {
    appendChat('His 4.0', 'Phiên Admin đã hết hạn và tự khóa. Chatbot trở lại phạm vi người dùng cuối.');
  }
  adminWasUnlocked = unlocked;
}
if (typeof document !== 'undefined' && $('admin-bar')) {
  renderAdminBadge();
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
async function askChatbot(question, options = {}) {
  const q = clean(question);
  if (!q) return;
  const sentAt = Date.now();
  if (!options.skipUser) appendChat('Bạn', q,
    options.replyTo ? { replyQuote: options.replyTo.text } : undefined);
  $('chat-input').value = '';
  chatPendingTurns += 1;
  showChatTyping();
  const turn = async () => {
    const outputs = [];
    chatOutputBuffer = outputs;
    try {
      await processChatbotQuestion(q, options);
    } catch (error) {
      appendChat('His 4.0', 'Tôi chưa xử lý được câu này. Bạn thử hỏi lại sau ít phút nhé.');
    }
    const remaining = CHAT_RESPONSE_MIN_MS - (Date.now() - sentAt);
    if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
    chatOutputBuffer = null;
    const log = $('chat-log');
    outputs.forEach((node) => log.appendChild(node));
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
    try {
      const data = await chrome.storage.local.get('hisLearned');
      const list = Array.isArray(data.hisLearned) ? data.hisLearned : [];
      list.push(item); await chrome.storage.local.set({ hisLearned: list.slice(-1000) });
    } catch (error) {}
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
      && !matchStepIntent(q)) {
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
    if (form && !adminUnlocked() && typeof ADMIN_MENU_ENTRIES !== 'undefined') {
      // Nhãn form cấu hình/quản trị cũng là nội dung Admin.
      const adminMatch = bestMenuMatches(form.route, ADMIN_MENU_ENTRIES);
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
        field: unansweredContext.field,
      }))?.recorded === true;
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
  const aiPrivacy = globalThis.HisUnanswered;
  const aiSensitive = scrubSensitiveText(q).found.length > 0
    || Boolean(aiPrivacy?.hasSecret?.(q))
    || Boolean(aiPrivacy?.suspectSignals?.(q)?.length)
    || Boolean(aiPrivacy?.scrubQuestion?.(q)?.found?.length);
  const aiAllowed = kbMiss && result.kind !== 'error' && result.status !== 'blocked'
    && !options.preset && !adminUnlocked()
    && aiSettings.provider && aiSettings.key && !restrictedTopic(q) && !isSystemError(q)
    && !clinicalTopic(q) && !aiSensitive;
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
      && scrubSensitiveText(q).found.length === 0 && !(aiSettings.provider && aiSettings.key)) {
    // Miss đủ điều kiện nhưng bản cài này chưa có cấu hình AI (ví dụ cài
    // thư mục mới nên cài đặt cũ không đi theo): nói rõ thay vì im lặng.
    appendChat('His 4.0', `Câu này kho chưa trả lời được${missRecorded ? ' và đã ghi vào hàng chờ trên máy' : ''}, nhưng AI chưa được cấu hình trên bản cài này nên chưa tự chuyển được. Bạn mở Cài đặt, chọn API HIS trên Mac của tôi, dán khóa truy cập rồi lưu lại nhé.`);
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
const hisPopupSeen = new Map();
function handleHisPopup(message) {
  // Chỉ lỗi/cảnh báo; popup tự thấy không ghi hàng chờ/storage và không
  // bao giờ gửi AI/API Mac. Khử trùng chỉ trong bộ nhớ panel.
  if (!['error', 'warning'].includes(message?.kind)) return;
  const text = scrubSensitiveText(message.text || '').text.replace(/\s+/g, ' ').trim().slice(0, 600);
  if (text.length < 8) return;
  const now = Date.now(), key = `${message.kind}:${noAccent(text)}`;
  if (now - (hisPopupSeen.get(key) || 0) < 30000) return;
  hisPopupSeen.set(key, now);
  for (const [k, at] of hisPopupSeen) if (now - at > 120000) hisPopupSeen.delete(k);
  const label = POPUP_KIND_LABEL[message.kind];
  appendChat('His 4.0', `Tôi đã tự đọc ${label} trên màn hình: “${text}”`, { noActions: true, hasPopup: true });
  if (isSystemError(text)) { appendChat('His 4.0', VNPT_SUPPORT_TEXT, { noActions: true, hasPopup: true }); return; }
  const result = chatbotAnswerDetailed(text, 'error');
  if (result.status !== 'answered') {
    appendChat('His 4.0', 'Tôi đã đọc được lỗi nhưng chưa có hướng dẫn khớp trong kho nên không kết luận nguyên nhân. Anh/chị giữ nguyên popup, kiểm tra các trường bắt buộc dấu * và dữ liệu vừa nhập; vẫn lỗi thì chụp phần thông báo đã che thông tin bệnh nhân và báo bộ phận hỗ trợ/VNPT.', { noActions: true, hasPopup: true });
  } else {
    const { question, ...safeResult } = result;
    appendChat('His 4.0', result.text, { ...safeResult, hasPopup: true });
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
            if (tab?.id) response = await sendHisMessage(tab, { type: 'his-chatbot-highlight-form' });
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
    if (message && message.type === 'his-chatbot-popup' && message.text) handleHisPopup(message);
  });
} catch (error) { /* not in extension context */ }

// Toggle: read error/warning popups (DEFAULT ON; explicit false remembered).
(function initPopupWatch() {
  const checkbox = document.getElementById('watch-popups');
  if (!checkbox) return;
  checkbox.checked = true;
  try {
    chrome.storage?.local.get('hisChatbotWatchPopups', (items) => {
      checkbox.checked = !items || items.hisChatbotWatchPopups !== false;
    });
  } catch (error) { /* keep default */ }
  checkbox.addEventListener('change', () => {
    try { chrome.storage?.local.set({ hisChatbotWatchPopups: checkbox.checked }); } catch (error) { /* ignore */ }
    appendChat('His 4.0', checkbox.checked
      ? 'Đã bật tự đọc popup lỗi/cảnh báo trên máy này. Popup chỉ xử lý cục bộ; không gửi AI.'
      : 'Đã tắt tự đọc popup lỗi/cảnh báo.');
  });
})();

// Công tắc Highlight ô bắt buộc trên form HIS: mặc định tắt, content
// script chỉ bật khi hisFormHighlightEnabled === true.
(function initFormHighlightToggle() {
  const checkbox = document.getElementById('form-highlight');
  if (!checkbox) return;
  checkbox.checked = false;
  try {
    chrome.storage?.local.get('hisFormHighlightEnabled', (items) => {
      checkbox.checked = Boolean(items && items.hisFormHighlightEnabled === true);
    });
  } catch (error) { /* giữ mặc định tắt */ }
  checkbox.addEventListener('change', () => {
    try { chrome.storage?.local.set({ hisFormHighlightEnabled: checkbox.checked === true }); } catch (error) { /* ignore */ }
    appendChat('His 4.0', checkbox.checked
      ? 'Đã bật Highlight ô bắt buộc trên form HIS trên máy này.'
      : 'Đã tắt Highlight ô bắt buộc trên form HIS.');
  });
})();

// v1.2.0: the login name is no longer read, and opening the panel does
// not scan the HIS page. Screen/form reads happen only on explicit
// user request (button or question); error popups are watched by default.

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
  let lastRoute = '';
  setInterval(async () => {
    try {
      const tab = await findHisTab();
      const route = cleanHisRouteFromUrl(tab?.url || '');
      if (route !== lastRoute) { lastRoute = route; refresh(); }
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
  'Chỉ trả lời thao tác nghiệp vụ trên phần mềm. Không hướng dẫn cấu hình hệ thống, tham số, phân quyền, tài khoản, quản trị hay Admin.',
  'Không tư vấn lâm sàng, không chẩn đoán, không chọn thuốc/liều/chỉ định điều trị và không diễn giải kết quả của một bệnh nhân.',
  'Câu hỏi này kho kiến thức đã xác minh trong addon chưa trả lời được và bạn không được cấp tài liệu HIS đã xác minh kèm theo.',
  'Vì vậy không bịa đường dẫn menu, tên nút, mã lỗi hay quy định của cơ sở. Nếu không chắc, nói rõ chưa có dữ liệu đã xác minh, nêu thông tin chung an toàn có thể kiểm tra và gợi ý hỏi quản trị HIS/VNPT hỗ trợ.',
  'Trả lời tiếng Việt, ngắn gọn, theo bước khi phù hợp. Không yêu cầu mật khẩu, khóa, hồ sơ hay dữ liệu bệnh nhân.',
].join(' ');
const AI_SYSTEM_PROMPT = 'Bạn là trợ lý hướng dẫn sử dụng VNPT HIS 4.0 cho người dùng cuối tại cơ sở y tế Việt Nam. Chỉ hướng dẫn thao tác nghiệp vụ (tiếp nhận, khám bệnh, viện phí, dược, cận lâm sàng, nội trú, BHYT, xem/xuất báo cáo...). Tuyệt đối không hướng dẫn cấu hình hệ thống, tham số, phân quyền, tài khoản, quản trị; gặp các nội dung đó hãy nhắn liên hệ quản trị viên HIS của đơn vị. Lỗi thuộc về hệ thống (máy chủ, kết nối, timeout, lỗi 500...) hãy nhắn liên hệ VNPT hỗ trợ kèm ảnh chụp màn hình. Trả lời tiếng Việt, ngắn gọn, theo từng bước. Không bịa đường dẫn menu hay tên chức năng nếu không chắc chắn; khi không chắc, nói rõ và gợi ý hỏi quản trị viên/VNPT hỗ trợ. Không yêu cầu người dùng cung cấp mật khẩu hay thông tin bệnh nhân.';

// ---- AI send gate ----
// Miss thường an toàn tự chuyển theo quyết định chủ dự án. Regex không
// bảo đảm bắt mọi tên riêng không nhãn, nên giao diện phải cảnh báo không
// nhập dữ liệu bệnh nhân; câu có dấu hiệu nhạy cảm bị chặn trước fetch.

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
// Mẫu quyền Chrome khai trong manifest không có cổng (ví dụ
// http://127.0.0.1/*); xin đúng mẫu đó, không gắn :8787, để Chrome
// nhận là tập con của optional_host_permissions. Cổng vẫn giữ trong URL gọi.
function hostPermissionPattern(parsed) {
  return `${parsed.protocol}//${parsed.hostname}/*`;
}

async function askAi(question) {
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

(function initAiSettings() {
  const providerEl = document.getElementById('ai-provider');
  if (!providerEl) return;
  const keyEl = document.getElementById('ai-key');
  const modelEl = document.getElementById('ai-model');
  const endpointEl = document.getElementById('ai-endpoint');
  const endpointRow = document.getElementById('ai-endpoint-row');
  const modeEl = document.getElementById('ai-mode');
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
      resolve();
    }));
  } catch (error) { /* keep defaults */ }
  document.getElementById('ai-save').addEventListener('click', async () => {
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
    button.disabled = true;
    button.textContent = 'Đang phân tích...';
    setStatus('Đang phân tích', 'warn');
    try {
      const tab = await findHisTab();
      if (!tab || !tab.id) throw new Error('no-his-tab');
      // Chỉ nút này mới xin đếm cấu trúc; title luôn rỗng theo thiết kế
      // content script nên phần không nhận diện được dùng module.
      const response = await sendHisMessage(tab, { type: 'his-chatbot-analyze-screen', structure: true });
      if (!response || !response.ok) throw new Error('no-response');
      const d = response.data;
      const recognized = recognizeHisRoute(d.route); const entry = recognized.entry;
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
  const feedbackButton = document.getElementById('btn-feedback-export');
  if (feedbackButton) feedbackButton.addEventListener('click', async () => {
    // File xuất chứa cả học liệu chưa phân loại nên chỉ phiên Admin;
    // dữ liệu đã lưu giữ nguyên khi người thường bấm nút.
    if (!adminUnlocked()) {
      appendChat('His 4.0', 'Xuất góp ý và học liệu chỉ dùng ở chế độ Admin. Dữ liệu đã lưu vẫn giữ nguyên trên máy này.');
      return;
    }
    const data = await chrome.storage.local.get(['hisFeedback','hisLearned','hisLearnedFiles']);
    const safeFeedback = (data.hisFeedback || []).map((item) => {
      const safe = { ...item };
      for (const [key, value] of Object.entries(safe)) {
        if (typeof value !== 'string') continue;
        const privacy = globalThis.HisUnanswered;
        const scrubbed = scrubSensitiveText(value);
        if (privacy?.hasSecret?.(value) || privacy?.suspectSignals?.(value)?.length
            || scrubbed.found.length || privacy?.scrubQuestion?.(value)?.found?.length) {
          safe[key] = '[đã ẩn nội dung có thể nhạy cảm]';
        }
      }
      return safe;
    });
    const list = { feedback: safeFeedback, learned: data.hisLearned || [], learnedFiles: data.hisLearnedFiles || [] };
    const blob = new Blob([JSON.stringify(list, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = 'his-chatbot-gop-y.json'; a.click();
  });
  const clearButton = document.getElementById('btn-clear-chat');
  if (clearButton) {
    clearButton.addEventListener('click', () => {
      const log = $('chat-log');
      chatMessages.clear(); setReplyTo(null);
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
})();

// Hàng chờ phản hồi: unanswered.js nạp sau file này nên chỉ truy cập
// HisUnanswered lúc người dùng bấm. Chưa cấu hình relay thì không gọi
// mạng; gửi lô chỉ trong phiên Admin sau khi xem trước đúng nội dung.
let feedbackPreviewIds = [];
let feedbackPreviewPayload = null;
async function refreshFeedbackQueue() {
  const summary = $('feedback-summary');
  if (!summary) return;
  const queue = globalThis.HisUnanswered;
  if (!queue?.listFeedback) { summary.textContent = 'Chưa gửi được phản hồi lúc này.'; return; }
  const [items, config] = await Promise.all([
    queue.listFeedback(),
    queue.configStatus?.().catch(() => ({ configured: false })) || { configured: false },
  ]);
  const pending = items.filter((item) => item.status !== 'suspect');
  const suspect = items.length - pending.length;
  summary.textContent = items.length
    ? `${pending.length} phản hồi chờ gửi · ${suspect} nghi nhạy cảm chỉ trên máy · ${items.length} mục`
      + (config?.configured ? '' : ' · chưa nối Google Sheets/relay nên chỉ trên máy này.')
    : 'Chưa có phản hồi nào trong hàng chờ.';
  const payload = $('feedback-payload');
  feedbackPreviewPayload = queue.previewFeedback ? await queue.previewFeedback()
    : { version: 1, feedback: pending.slice(0, 20) };
  feedbackPreviewIds = (feedbackPreviewPayload.feedback || []).map((item) => item.feedback_id);
  payload.hidden = !feedbackPreviewIds.length;
  payload.textContent = feedbackPreviewIds.length
    ? JSON.stringify(feedbackPreviewPayload, null, 2) : '';
  const send = $('feedback-send');
  send.disabled = !adminUnlocked() || !config?.configured || !pending.length;
  send.textContent = !adminUnlocked() ? 'Gửi phản hồi (cần mở Admin)'
    : !config?.configured ? 'Gửi phản hồi (chưa cấu hình relay)'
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
