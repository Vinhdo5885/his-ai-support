// HIS AI Support relay — BẢN GỘP MỘT FILE để dán vào Cloudflare Worker editor.
// Gồm sensitive-policy.js (đầu file) + worker.js; không sửa tay bản gộp,
// sửa file gốc rồi gộp lại bằng scripts/gop-relay-bundle.js.
'use strict';
// Cổng nhạy cảm DÙNG CHUNG (1.9.4-test, P0-008): một bản chặt nhất cho
// AI trực tiếp/tự động, hàng chờ câu chưa trả lời, phản hồi, xuất file,
// popup/form cục bộ. relay/worker.js và mac-api/server.js chạy ở máy
// riêng nên giữ BẢN SAO của đúng file này (relay/sensitive-policy.js,
// mac-api/sensitive-policy.js); test corpus chung
// (tests/sensitive-corpus.js + tests/test-safety-1.9.4.js) chứng minh
// ba bản cho cùng quyết định và so khớp nội dung để bản sao không lệch.
//
// Giới hạn thật: regex không bảo đảm bắt hết tên riêng không nhãn/không
// dấu. Vì vậy nghi nhạy cảm là CHẶN trước mọi fetch ra ngoài, giao diện
// vẫn cảnh báo không nhập dữ liệu bệnh nhân, và Admin vẫn phải duyệt.
(function () {
  const cleanText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
  const noAccentText = (value) => cleanText(value).toLocaleLowerCase('vi-VN')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

  // Lớp nền (trước đây là scrubSensitiveText trong chatbot.js).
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
    apply('thông tin định danh/hồ sơ theo nhãn',
      /(họ\s*(?:và\s*)?tên|tên bệnh nhân|bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận|điều trị)\s*[:\-]\s*[^,;|\n]+/gi,
      '$1: [đã ẩn]');
    apply('ngày tháng năm', /\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/g, '[ngày đã ẩn]');
    apply('dãy số dài (mã/số điện thoại/CCCD)', /\b\d[\d .-]{6,}\d\b/g, '[số đã ẩn]');
    apply('mã chữ-số dài', /\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]');
    return { text, found: [...new Set(found)] };
  }

  // Lớp chặt (trước đây chỉ hàng chờ trong unanswered.js có): bí mật rộng
  // hơn, URL, họ tên Việt, tên sau bệnh nhân/ông/bà/cháu, ngày ISO/chữ,
  // năm sinh, dãy số từ 7 chữ số, tên miền, mã theo nhãn không dấu hai
  // chấm. Giữ mã MSG công khai của HIS.
  function scrubQuestion(input) {
    let text = cleanText(input);
    const found = [];
    const msgCodes = [];
    text = text.replace(/MSG\s?\d+/gi, (code) => {
      msgCodes.push(code.toUpperCase().replace(/\s+/g, ''));
      return `\uE000${msgCodes.length - 1}\uE001`;
    });
    const first = scrubSensitiveText(text);
    text = first.text;
    found.push(...first.found);
    const apply = (label, pattern, replacement) => {
      if (pattern.test(text)) found.push(label);
      pattern.lastIndex = 0;
      text = text.replace(pattern, replacement);
    };
    apply('khóa/mật khẩu/token',
      /\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|ghp_[A-Za-z0-9]{10,}|github_pat_[A-Za-z0-9_]{10,}|AKIA[0-9A-Z]{16}|xox[baprs]-[A-Za-z0-9-]{10,}|eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.\S*|(?:api[_ -]?key|access[_ -]?token|refresh[_ -]?token|token|secret|password|mật khẩu|mat khau|mã xác thực|ma xac thuc|otp|totp|mã đồng bộ|ma dong bo|khóa bí mật)\s*(?:là|la|:|=|-)\s*\S+)/gi,
      '[đã ẩn bí mật]');
    apply('email', /[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]');
    apply('đường dẫn', /https?:\/\/\S+/gi, '[đường dẫn đã ẩn]');
    apply('đường dẫn', /\b(?:www\.\S+|[a-z0-9-]+\.(?:com|vn|net|org|io|dev|info|edu|gov)(?:\/\S*)?)/gi, '[đường dẫn đã ẩn]');
    apply('thông tin định danh/hồ sơ theo nhãn',
      /(họ\s*(?:và\s*)?tên|tên bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận)\s*(?:là|:|=|-)\s*[^,;|]+/gi,
      '$1: [đã ẩn]');
    apply('thông tin định danh/hồ sơ theo nhãn',
      /\b(mã bệnh nhân|mã BN|mã hồ sơ|mã bệnh án|số bệnh án|CCCD|CMND|căn cước|số thẻ|mã thẻ|điện thoại|SĐT)\s+(?!(?:19|20)\d{2}\b)[A-Za-z0-9]{3,}\b/gi,
      '$1 [đã ẩn]');
    apply('họ tên',
      /(?:Nguyễn|Trần|Lê|Phạm|Hoàng|Huỳnh|Phan|Vũ|Võ|Đặng|Bùi|Đỗ|Hồ|Ngô|Dương|Lý)(?:\s+[A-ZÀ-ỸĐ][\p{Ll}]+){1,3}/gu,
      '[tên đã ẩn]');
    apply('họ tên',
      /((?:bệnh nhân|ông|bà|cháu)\s+)(?:[A-ZÀ-ỸĐ][\p{Ll}]+\s+){1,3}[A-ZÀ-ỸĐ][\p{Ll}]+/gu,
      '$1[tên đã ẩn]');
    apply('ngày tháng năm',
      /\b(?:\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{1,2}-\d{1,2}|ngày\s+\d{1,2}\s+tháng\s+\d{1,2}\s+năm\s+(?:19|20)\d{2})\b/gi,
      '[ngày đã ẩn]');
    apply('năm sinh', /(năm sinh|sinh năm)\s+(?:19|20)\d{2}\b/gi, '$1 [đã ẩn]');
    apply('dãy số dài (mã/số điện thoại/CCCD)', /\b\d(?:[ .-]?\d){7,}\b/g, '[số đã ẩn]');
    apply('dãy số dài (mã/số điện thoại/CCCD)', /\b\d{7,}\b/g, '[số đã ẩn]');
    apply('mã chữ-số dài', /\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]');
    text = text.replace(/\uE000(\d+)\uE001/g, (all, i) => msgCodes[Number(i)] || '');
    return { text: cleanText(text), found: [...new Set(found)] };
  }

  // Dấu hiệu nghi nhạy cảm ngoài phần đã che: chỉ tính khi có giá trị đi
  // kèm, tên ô như "ngày sinh"/"địa chỉ" đứng một mình không bị nghi.
  function suspectSignals(question) {
    const q = noAccentText(question);
    const signals = [];
    if (/ngay sinh[^a-z0-9]{0,4}\d|sinh nam\s+\d|nam sinh\s+\d/.test(q)) signals.push('ngày sinh');
    if (/dia chi[^a-z0-9]{0,4}(\d|duong|pho|thon|xa |huyen|tinh|so )/.test(q)) signals.push('địa chỉ');
    if (/chan doan\s*(la|:|=|cua benh nhan)/.test(q)) signals.push('chẩn đoán cá nhân');
    // Năm trơn sau nhãn ("thẻ BHYT 2026") không phải giá trị định danh.
    if ([...q.matchAll(/(?:cccd|cmnd|can cuoc|the bhyt|ma the|so the|dien thoai|sdt|ma benh nhan|ma bn|ma ho so|ma benh an)[^a-z0-9]{0,4}([a-z0-9]{4,})/g)]
      .some((m) => !/^(19|20)\d{2}$/.test(m[1]))) signals.push('mã định danh');
    if (/(benh nhan|ho ten)\s+[A-ZÀ-ỸĐ]/u.test(cleanText(question))) signals.push('họ tên bệnh nhân');
    return signals;
  }

  // Bí mật/xác thực không ghi hàng chờ, kể cả đã che. "Token" ký số USB
  // là nghiệp vụ thường nên chỉ chặn token khi kèm giá trị.
  function hasSecret(question) {
    const q = noAccentText(question);
    return /\b(bearer\s+\S+|sk-[a-z0-9_-]{8,}|aiza[0-9a-z_-]{10,}|ghp_|github_pat_)/.test(q)
      || /\b(mat khau|password|api[_ -]?key|secret|ma xac thuc|ma dong bo|khoa bi mat|otp|totp|authenticator)\b/.test(q)
      || /\b(access[_ -]?token|refresh[_ -]?token|token)\s*(la|:|=|-)\s*\S+/.test(q);
  }

  // Lớp kiểm lại phía máy chủ trước đây chỉ relay có (nhãn kèm giá trị
  // không dấu, ngày hợp lệ, số nhóm dài, mã liền dài): gộp vào cùng cổng
  // để addon/relay/Mac không còn quyết định khác nhau.
  const ALL_LABELS = [
    'can cuoc cong dan', 'so the bhyt', 'ma dong bo', 'khoa bi mat',
    'access token', 'refresh token', 'so dien thoai', 'ten benh nhan',
    'ma benh nhan', 'ma tiep nhan', 'so tiep nhan', 'so bao hiem',
    'ma bao hiem', 'ho va ten', 'mat khau', 'password', 'can cuoc',
    'the bhyt', 'ma bhyt', 'so bhyt', 'dien thoai', 'ngay sinh',
    'ho ten', 'ma ho so', 'so ho so', 'dia chi', 'api key',
    'passwd', 'apikey', 'token', 'secret', 'email', 'cccd', 'cmnd',
    'bhyt', 'sdt',
  ];
  const STRONG_LABELS = [
    'can cuoc cong dan', 'so the bhyt', 'ma dong bo', 'access token',
    'refresh token', 'so dien thoai', 'ma benh nhan', 'ma tiep nhan',
    'so tiep nhan', 'so bao hiem', 'ma bao hiem', 'mat khau', 'password',
    'can cuoc', 'ma bhyt', 'so bhyt', 'ma ho so', 'so ho so', 'api key',
    'passwd', 'apikey', 'token', 'secret', 'cccd', 'cmnd', 'sdt',
  ];
  const NON_VALUE_WORDS = new Set([
    'gi', 'sao', 'nao', 'dau', 'the', 'nhu', 'co', 'khong', 'bi', 'da',
    'se', 'can', 'phai', 'cua', 'trong', 'o', 'tren', 'duoi', 'nay',
    'do', 'het', 'sai', 'dung', 'loi', 'expired', 'invalid', 'rong',
    'chua', 'thieu', 'mat', 'quen', 'cu', 'moi', 'khac', 'giong',
    'trung', 'hop', 'duoc',
  ]);
  function hasDateValue(text) {
    for (const m of text.matchAll(/\b(19|20)\d{2}-(\d{1,2})-(\d{1,2})\b/g)) {
      const month = Number(m[2]), day = Number(m[3]);
      if (month >= 1 && month <= 12 && day >= 1 && day <= 31) return true;
    }
    for (const m of text.matchAll(/(?<![\d.])(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4}|\d{2})(?!\d)/g)) {
      const day = Number(m[1]), month = Number(m[2]), year = m[3];
      if (day < 1 || day > 31 || month < 1 || month > 12) continue;
      if (year.length === 4 && (Number(year) < 1900 || Number(year) > 2100)) continue;
      return true;
    }
    return false;
  }
  function serverSideSensitive(rawText) {
    if (rawText == null) return false;
    const text = String(rawText);
    const ascii = noAccentText(text);
    const noMsg = text.replace(/\bMSG\d{1,6}\b/gi, 'MSG');
    if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text)) return true;
    if (/https?:\/\/|www\./i.test(text)) return true;
    if (/\b[a-z0-9-]+\.(com|vn|net|org|io|dev|info|edu|gov)(\b|\/)/i.test(text)) return true;
    const tokenPatterns = [
      /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/,
      /\bgithub_pat_[A-Za-z0-9_]{16,}\b/,
      /\bsk-[A-Za-z0-9_-]{16,}\b/,
      /\bAKIA[0-9A-Z]{16}\b/,
      /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
      /\bAIza[0-9A-Za-z_-]{20,}\b/,
      /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./,
      /-----BEGIN\b/,
      /\bbearer\s+[A-Za-z0-9._-]{8,}/i,
    ];
    if (tokenPatterns.some((re) => re.test(text))) return true;
    if (hasDateValue(text)) return true;
    if (/\bngay\s+\d{1,2}\s+thang\s+\d{1,2}\s+nam\s+\d{2,4}\b/.test(ascii)) return true;
    if (/\b(sinh nam|nam sinh)\s*[:=]?\s*(19|20)\d{2}\b/.test(ascii)) return true;
    if (/\d{7,}/.test(noMsg)) return true;
    for (const m of noMsg.matchAll(/\d+(?:[ .\-]\d+)+/g)) {
      if (m[0].replace(/\D/g, '').length >= 9) return true;
    }
    for (const m of noMsg.matchAll(/[A-Za-z0-9]{12,}/g)) {
      if (/[A-Za-z]/.test(m[0]) && /\d/.test(m[0])) return true;
    }
    const sepRe = new RegExp(
      `\\b(?:${ALL_LABELS.join('|')})\\b\\s*(?::|=|\\bla\\b)\\s*["']?([^\\s,;.?!]+)`, 'g');
    for (const m of ascii.matchAll(sepRe)) {
      const value = m[1].replace(/^["'(\[]+|["')\]]+$/g, '');
      if (value && !NON_VALUE_WORDS.has(value)) return true;
    }
    const strongRe = new RegExp(
      `\\b(?:${STRONG_LABELS.join('|')})\\b\\s+([a-z0-9]*\\d[a-z0-9]*)\\b`, 'g');
    for (const m of ascii.matchAll(strongRe)) {
      const value = m[1];
      if (value.length < 3) continue;
      if (/^(19|20)\d{2}$/.test(value)) continue;
      return true;
    }
    return false;
  }

  // Quyết định duy nhất: blocked = bí mật HOẶC phần đã che HOẶC dấu hiệu
  // nghi HOẶC lớp máy chủ. Mọi đường ra ngoài (AI/fetch/relay) phải dừng
  // khi blocked; đường lưu cục bộ chỉ giữ text đã che + cờ suspect, và
  // bí mật thì không lưu.
  function assessSensitive(input) {
    const raw = String(input ?? '');
    const scrubbed = scrubQuestion(raw);
    const signals = suspectSignals(raw);
    const secret = hasSecret(raw);
    const server = serverSideSensitive(raw);
    return {
      text: scrubbed.text,
      found: scrubbed.found,
      signals,
      secret,
      server,
      suspect: scrubbed.found.length > 0 || signals.length > 0 || server,
      blocked: secret || scrubbed.found.length > 0 || signals.length > 0 || server,
    };
  }
  const isSensitiveBlocked = (input) => assessSensitive(input).blocked;

  const api = {
    cleanText, noAccentText, scrubSensitiveText, scrubQuestion,
    suspectSignals, hasSecret, serverSideSensitive, assessSensitive,
    isSensitiveBlocked,
  };
  if (typeof globalThis !== 'undefined') globalThis.HisSensitivePolicy = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})();

// HIS AI Support — relay Sheet + Telegram (Cloudflare Worker).
//
// 1.9.14: bốn luồng người dùng gửi qua endpoint công khai, không cần
// Admin/SYNC_CODE/GITHUB_TOKEN trên máy người dùng: Nhờ admin hỗ trợ
// ({support}), lỗi/câu chưa có ({items}), phản hồi ({feedback}). Relay
// validate chặt schema, lọc nhạy cảm phía máy chủ, giới hạn tần suất,
// khử trùng bằng hash/mã ghi nhận trong Google Sheet và chỉ báo Telegram
// cho dòng mới (hoặc dòng cũ có cờ notifyRetry sau lỗi Telegram rõ ràng).
// Kiến thức Admin dạy ({knowledge}) vẫn cần SYNC_CODE; relay không biết
// phiên Admin của addon nên mã này chỉ đặt trên máy Admin. Sheet là nơi
// lưu chính của các luồng trên, không ghi GitHub.
//
// Secrets phía máy chủ (Cloudflare, KHÔNG dán vào file/addon):
//   SHEET_WEBHOOK_URL + SHEET_SECRET — Apps Script ghi Sheet.
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID — báo Admin.
//   SYNC_CODE — chỉ cho kiến thức Admin dạy.
// Thiếu/lỗi kênh nào thì kênh đó not-configured/error; không báo ok giả.
// Không log nội dung, mã đồng bộ hay token. Không mở CORS: addon dùng
// host_permissions cho đúng origin relay.
const POLICY = globalThis.HisSensitivePolicy;

const MAX_BODY_BYTES = 64 * 1024;
const MAX_ITEMS = 20;
const MAX_FEEDBACK = 20;
const MAX_KNOWLEDGE = 20;
const RATE_LIMIT_REQUESTS = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_GITHUB_ATTEMPTS = 3;

const DEFAULTS = {
  GITHUB_OWNER: "Vinhdo5885",
  GITHUB_REPO: "his-ai-support-private",
  GITHUB_PATH: "FAQ-CHUA-TRA-LOI.md",
  GITHUB_FEEDBACK_PATH: "PHAN-HOI-NGUOI-DUNG.md",
  GITHUB_BRANCH: "main",
};

// Danh sách mã đơn vị 5 số -> tên đơn vị. CHƯA có danh sách thật: để
// trống, không bịa tên. Khi chủ dự án gửi file danh sách, nạp vào
// relay/unit-directory.json rồi chạy scripts/gop-relay-bundle.js để
// nhúng vào bản gộp dán Cloudflare.
const UNIT_DIRECTORY = /*UNIT_DIRECTORY*/ {"72001":"Trung tâm y tế khu vực Tân Ninh","72002":"Trung tâm y tế khu vực Hòa Thành","72003":"Trung tâm y tế khu vực Gò Dầu","72004":"Trung tâm y tế khu vực Trảng Bàng","72005":"Trung tâm y tế khu vực Bến Cầu","72006":"Trung tâm y tế khu vực Dương Minh Châu","72007":"Trung tâm y tế khu vực Châu Thành","72008":"Trung tâm y tế khu vực Tân Biên","72009":"Trung tâm y tế khu vực Tân Châu","72010":"Bệnh viện đa khoa Tây Ninh","72011":"Bệnh viện Y dược cổ truyền","72012":"Bệnh viện Phổi Tây Ninh","72013":"Phòng khám đa khoa Medic An Khang","72015":"Trạm y tế phường Tân Ninh","72016":"Trạm y tế phường Bình Minh","72017":"Trạm y tế phường Ninh Thạnh","72018":"Trạm y tế xã Tân Bình","72019":"Trạm y tế xã Thạnh Tân","72020":"Trạm y tế phường Long Hoa.","72021":"Trạm y tế phường Long Thành Bắc","72022":"Trạm y tế phường Hòa Thành","72023":"Trạm y tế xã Long Thành Nam","72024":"Trạm y tế phường Long Hoa","72025":"Trạm y tế xã Trường Tây","72026":"Trạm y tế xã Trường Đông","72027":"Trạm y tế phường Thanh Điền","72028":"Trạm y tế xã Cẩm Giang","72029":"Trạm y tế xã Thạnh Đức","72030":"Trạm y tế xã Hiệp Thạnh","72031":"Trạm y tế xã Phước Trạch","72032":"Trạm y tế phường Gò Dầu","72033":"Trạm y tế xã Phước Thạnh","72034":"Trạm y tế phường Gia Lộc","72035":"Trạm y tế xã Truông Mít","72036":"Trạm y tế phường Lộc Hưng","72037":"Trạm y tế xã Đôn Thuận","72038":"Trạm y tế xã Phước Chỉ","72040":"Trạm y tế phường Gia Lộc.","72041":"Trạm y tế phường An Tịnh","72043":"Trạm y tế phường An Hòa","72044":"Trạm y tế phường Gia Bình","72045":"Trạm y tế xã Long Chữ","72046":"Trạm y tế xã Long Giang","72047":"Trạm y tế xã Long Khánh","72048":"Trạm y tế xã Long Thuận","72049":"Trạm y tế xã Tiên Thuận","72050":"Trạm y tế xã An Thạnh","72051":"Trạm y tế xã Bàu Năng","72052":"Trạm y tế xã Cầu Khởi","72053":"Trạm y tế xã Dương Minh Châu","72054":"Trạm y tế xã Chà Là","72055":"Trạm y tế xã Truông Mít.","72056":"Trạm y tế xã Lộc Ninh","72057":"Trạm y tế xã Phước Minh","72058":"Trạm y tế xã Phước Ninh","72059":"Trạm y tế xã Bến Củi","72060":"Trạm y tế xã Suối Đá","72061":"Trạm y tế xã Hòa Thạnh","72062":"Trạm y tế xã Châu Thành","72063":"Trạm y tế xã Long Vĩnh","72064":"Trạm y tế xã Thành Long","72065":"Trạm y tế xã Hòa Hội","72066":"Trạm y tế xã Biên Giới","72067":"Trạm y tế xã Hảo Đước","72068":"Trạm y tế xã Phước Vinh","72069":"Trạm y tế xã Ninh Điền","72070":"Trạm y tế xã Đồng Khởi","72071":"Trạm y tế xã Thanh Điền","72072":"Trạm y tế xã Trí Bình","72073":"Trạm y tế xã Tân Lập","72074":"Trạm y tế xã Tân Bình","72075":"Trạm y tế xã Tân Phong","72076":"Trạm y tế xã Hòa Hiệp","72077":"Trạm y tế xã Mỏ Công","72078":"Trạm y tế xã Trà Vong","72079":"Trạm y tế xã Thạnh Bình","72080":"Trạm y tế xã Thạnh Bắc","72082":"Trạm y tế xã Tân Thành.","72083":"Trạm y tế xã Tân Phú.","72084":"Trạm y tế xã Tân Phú","72085":"Trạm y tế xã Tân Hội","72086":"Trạm y tế xã Tân Hiệp","72087":"Trạm y tế xã Tân Hà","72088":"Trạm y tế xã Tân Hòa.","72089":"Trạm y tế xã Tân Hòa","72090":"Trạm y tế xã Tân Thành","72091":"Trạm y tế xã Tân Châu","72092":"Trạm y tế xã Long Phước","72096":"Trạm y tế phường I","72097":"Trạm y tế phường III","72098":"Trạm y tế phường IV","72099":"Trạm y tế phường II","72100":"Trạm y tế xã Bình Minh","72101":"Trạm y tế thị trấn Tân Biên","72102":"Trạm y tế xã Tân Biên","72103":"Trạm y tế thị trấn Tân Châu","72105":"Trạm y tế thị trấn Châu Thành","72106":"Trạm y tế xã An Cơ","72107":"Trạm y tế xã An Bình","72109":"Trạm y tế Thị trấn Bến Cầu","72110":"Trạm y tế xã Phước Bình","72111":"Trạm y tế xã Bến Cầu","72112":"Trạm y tế phường Trảng Bàng","72113":"Trạm y tế xã Hưng Thuận","72116":"Phòng khám đa khoa Song Thu","72120":"Bệnh viện phục hồi chức năng","72122":"Bệnh viên đa khoa tư nhân Lê Ngọc Tùng","72129":"Trạm y tế xã Tân Đông","72130":"Bệnh Viện Đa Khoa Xuyên Á - Tây Ninh","72131":"Bệnh viện đa khoa Hồng Hưng","72137":"Phòng khám đa khoa Phạm Huy Tâm","72138":"Phòng khám đa khoa Thành An","72142":"Bệnh viện Mắt Sài Gòn Tây Ninh","72143":"PHÒNG KHÁM ĐA KHOA TANIMED","72145":"Phòng khám đa khoa Công ty CP cao su Tây Ninh","74001":"Bệnh viện đa khoa Bình Dương","74002":"Bệnh viện Y học cổ truyền Bình Dương","74004":"Bệnh viện Phụ sản Nhi Bình Dương","74005":"Bệnh viện Phục hồi chức năng Bình Dương","74008":"Phòng khám đa khoa thuộc Trạm Y tế phường Thủ Dầu Một","74009":"Điểm Y tế của Trạm Y tế phường Chánh Hiệp","74010":"Trạm y tế phường Phú Cường thuộc TTYT thành phố TDM","74011":"Điểm trạm y tế thuộc Trạm Y tế Phường Phú Lợi","74012":"Điểm trạm y tế 2 thuộc Trạm Y tế phường Thủ Dầu Một","74013":"Trạm y tế phường Hiệp Thành thuộc TTYT thành phố TDM","74014":"Điểm trạm y tế 1 thuộc Trạm Y tế phường Thủ Dầu Một","74015":"Điểm Trạm Y tế 3 thuộc Trạm Y tế phường Bình Dương","74016":"Trạm Y tế phường Chánh Hiệp","74017":"Trạm y tế phường Chánh Mỹ thuộc TTYT thành phố TDM","74018":"Điểm y tế 2 của Trạm Y tế phường Phú An","74019":"Trạm Y tế Phường Phú Lợi","74020":"Trạm y tế phường Hiệp An thuộc TTYT thành phố TDM","74021":"Bệnh viện quân y 4/Cục Hậu cần - Kỹ thuật/Quân khu 7","74024":"Bệnh viện đa khoa Hoàn Hảo- Dĩ An","74026":"Phòng khám đa khoa Nam Anh thuộc Công ty Cổ phần Bệnh viện đa khoa Năm Anh","74028":"Trung tâm y tế thành phố Dĩ An","74029":"Trạm y tế phường Dĩ An thuộc Trung tâm y tế thành phố Dĩ An","74030":"Trạm y tế phường Tân Đông Hiêp thuộc Trung tâm y tế thành phố Dĩ An","74031":"Trạm Y tế phường An Bình thuộc Trung tâm y tế thành phố Dĩ An","74032":"Trạm y tế phường Bình An thuộc Trung tâm y tế thành phố Dĩ An","74033":"Trạm y tế phường Đông Hoà thuộc Trung tâm y tế thành phố Dĩ An","74034":"Trạm y tế phường Tân Bình thuộc Trung tâm y tế thành phố Dĩ An","74035":"Trạm y tế phường Bình Thắng thuộc Trung tâm y tế thành phố Dĩ An","74038":"Phòng khám đa khoa Bình An thuộc Công ty TNHH Phòng khám đa khoa Bình An","74039":"Trung tâm y tế thành phố Thuận An","74040":"Trạm y tế phường Lái Thiêu - TTYT thành phố Thuận An","74041":"Trạm Y tế phường An Thạnh thuộc Trung tâm y tế thành phố Thuận An","74042":"Trạm Y tế phường Bình Chuẩn thuộc Trung tâm y tế thành phố Thuận An","74043":"Trạm Y tế phường An Phú thuộc Trung tâm y tế thành phố Thuận An","74044":"Trạm y tế xã An Sơn - TTYT thành phố Thuận An","74045":"Trạm y tế phường Hưng Định - TTYT thành phố Thuận An","74046":"Trạm y tế phường Thuận Giao thuộc Trung tâm y tế thành phố Thuận An","74047":"Trạm y tế phường Bình Nhâm - TTYT thành phố Thuận An","74048":"Trạm y tế phường Bình Hoà thuộc Trung tâm y tế thành phố Thuận An","74049":"Trạm Y tế phường Vĩnh Phú thuộc Trung tâm y tế thành phố Thuận An","74050":"TRUNG TÂM Y TẾ KHU VỰC BẾN CÁT","74051":"Trạm y tế xã Lai Uyên - TTYT huyện Bàu Bàng","74053":"Trạm y tế xã Cây Trường -TTYT huyện Bàu Bàng","74054":"Trạm y tế xã Trừ Văn Thố thuộc Trung tâm y tế huyện Bàu Bàng","74055":"Trạm y tế xã Long Nguyên thuộc Trung tâm y tế huyện Bàu Bàng","74056":"Trạm y tế xã Lai Hưng thuộc Trung tâm y tế huyện Bàu Bàng","74057":"Trạm y tế phường Thới Hòa thuộc Trung tâm Y tế thành phố Bến Cát","74058":"Trạm y tế phường Chánh Phú Hòa thuộc Trung tâm Y tế thành phố Bến Cát","74059":"Trạm y tế phường Tân Định thuộc Trung tâm Y tế thành phố Bến Cát","74060":"Trạm y tế phường Hòa Lợi thuộc Trung tâm Y tế thành phố Bến Cát","74061":"Trạm Y tế phường An Tây thuộc Trung tâm Y tế thành phố Bến Cát","74062":"Trạm y tế phường An Điền thuộc Trung tâm Y tế thành phố Bến Cát","74063":"Trạm y tế xã Hưng Hoà thuộc Trung tâm y tế huyện Bàu Bàng","74064":"Trạm y tế xã Tân Hưng - TTYT huyện Bàu Bàng","74065":"Trạm y tế Phường Phú An thuộc Trung tâm Y tế thành phố Bến Cát","74066":"Trung tâm y tế thành phố Tân Uyên","74067":"Trạm y tế phường Uyên Hưng - TTYT thành phố Tân Uyên","74068":"Trạm y tế phường Tân Phước Khánh thuộc TTYT Thành phố Tân Uyên","74069":"Trạm y tế xã Tân Bình - Trung tâm Y tế huyện Bắc Tân Uyên","74070":"Trạm y tế phường Vĩnh Tân thuộc TTYT Thành phố Tân Uyên","74071":"Trạm y tế phường Phú Chánh - TTYT Thành phố Tân Uyên","74072":"Trạm y tế phường Tân Vĩnh Hiệp - TTYT Thành phố Tân Uyên","74073":"Trạm Y tế phường Khánh Bình thuộc Trung tâm y tế thành phố Tân Uyên","74074":"Trạm Y tế phường Thái Hòa thuộc Trung tâm y tế thành phố Tân Uyên","74075":"Trạm y tế phườngThạnh Phước - TTYT Thành phố Tân Uyên","74076":"Trạm y tế xã Bạch Đằng - TTYT Thành phố Tân Uyên","74077":"Trạm y tế xã Tân Mỹ - Trung tâm y tế huyện Bắc Tân Uyên","74078":"Trạm y tế xã Thường Tân - Trung tâm Y tế huyện Bắc Tân Uyên","74079":"Trạm y tế xã Lạc An - Trung tâm Y tế huyện Bắc Tân Uyên","74080":"Trạm y tế thị trấn Tân Thành thuộc Trung tâm Y tế huyện Bắc Tân Uyên","74081":"Trạm y tế xã Tân Lập - Trung tâm Y tế huyện Bắc Tân Uyên","74082":"Trạm y tế xã Tân Định thuộc Trung tâm Y tế huyện Bắc Tân Uyên","74083":"Trạm y tế phường Hội Nghĩa thuộc Trung tâm y tế thành phố Tân Uyên","74084":"Trạm y tế xã Bình Mỹ thuộc Trung tâm Y tế huyện Bắc Tân Uyên","74085":"Trạm y tế xã Thạnh Hội - TTYT thành phố Tân Uyên","74086":"Trạm y tế phường Tân Hiệp thuộc TTYT Thành phố Tân Uyên","74087":"Trạm y tế xã Đất Cuốc thuộc Trung tâm Y tế huyện Bắc Tân Uyên","74088":"Trạm y tế xã Hiếu Liêm - Trung tâm Y tế huyện Bắc Tân Uyên","74089":"trung tâm y tế khu vực Phú Giáo","74090":"Trạm y tế thị trấn Phước Vĩnh - TTYT huyện Phú Giáo","74091":"Trạm y tế xã Vĩnh Hòa - TTYT huyện Phú Giáo","74092":"Trạm y tế xã An Bình - TTYT huyện Phú Giáo","74093":"Trạm y tế xã An Linh - TTYT huyện Phú Giáo","74094":"Trạm y tế xã Tân Hiệp - TTYT huyện Phú Giáo","74095":"Trạm y tế xã Phước Sang - TTYT huyện Phú Giáo","74097":"Trạm y tế xã An Long - TTYT huyện Phú Giáo","74098":"Trạm y tế xã Tân Long - TTYT huyện Phú Giáo","74099":"Trạm y tế xã Tam Lập - TTYT huyện Phú Giáo","74100":"Trạm y tế xã An Thái - TTYT huyện Phú Giáo","74101":"Trạm y tế xã Phước Hòa thuộc Trung tâm y tế huyện Phú Giáo","74102":"Trung tâm y tế huyện Dầu Tiếng","74103":"Trạm y tế thị trấn Dầu Tiếng - TTYT huyện Dầu Tiếng","74104":"Trạm y tế xã Định Thành - TTYT huyện Dầu Tiếng","74105":"Trạm y tế xã Định An - TTYT huyện Dầu Tiếng","74106":"Trạm y tế xã Định Hiệp - TTYT huyện Dầu Tiếng","74107":"Trạm Y tế xã Minh Hòa thuộc Trung tâm y tế huyện Dầu Tiếng","74108":"Trạm y tế xã Minh Tân - TTYT huyện Dầu Tiếng","74109":"Trạm y tế xã Minh Thạnh - TTYT huyện Dầu Tiếng","74110":"Trạm y tế xã Long Tân - TTYT huyện Dầu Tiếng","74111":"Trạm y tế xã An Lập - TTYT huyện Dầu Tiếng","74112":"Trạm Y tế xã Thanh Tuyền thuộc Trung tâm y tế huyện Dầu Tiếng","74113":"Trạm y tế xã Thanh An-TTYT huyện Dầu Tiếng","74114":"Trạm Y tế xã Long Hòa - thuộc Trung tâm y tế huyện Dầu Tiếng","74115":"Bệnh viện Đa khoa Cao su Dầu Tiếng","74147":"Bệnh viện Đa khoa Mỹ Phước thuộc Công ty Cổ phần Bệnh viện Mỹ Phước","74148":"Phòng khám đa khoa Medic Dĩ An thuộc Công ty TNHH Bệnh viện đa khoa Medic Dĩ An","74149":"Phòng khám đa khoa Ngọc Hồng thuộc Công ty TNHH Bệnh viện đa khoa Ngọc Hồng","74150":"Phòng khám đa khoa An Thuận thuộc Công ty TNHH Phòng khám đa khoa An Thuận","74161":"Phòng khám đa khoa Bình Đáng thuộc Công ty TNHH Bệnh viện đa khoa Bình Đáng","74163":"Phòng khám đa khoa Phúc An Khang thuộc Công ty TNHH Phòng khám đa khoa Phúc An Khang","74165":"Bệnh viện đa khoa Châu Thành- Nam Tân Uyên","74167":"Phòng khám đa khoa Thánh Tâm","74168":"Phòng khám đa khoa Vũ Cao thuộc Công ty TNHH DVTM Y tế Phòng khám đa khoa Vũ Cao","74169":"Phòng khám đa khoa Đại Minh Phước thuộc Công ty cổ phần Bệnh viện đa khoa Đại Minh Phước","74170":"Trạm Y tế phường Bình Dương","74171":"Điểm Trạm Y tế 1 thuộc Trạm Y tế phường Bình Dương","74173":"Phòng khám đa khoa Y Dược An Sài Gòn thuộc Công ty TNHH Bệnh viện - Phòng khám đa khoa Y Dược An Sài Gòn","74174":"Bệnh Viện Thuận Mỹ TDM Thuộc Công Ty Cổ Phần Bệnh Viện Thuận Mỹ TDM","74175":"Bệnh viện Hoàn Mỹ Bình Dương thuộc Công ty Cổ phần Bệnh viện Hoàn Mỹ Bình Dương","74176":"Phòng khám đa khoa Phúc Tâm Phúc thuộc Công ty TNHH Phòng khám đa khoa Phúc Tâm Phúc","74178":"Phòng khám đa khoa Hưởng Phúc thuộc Công ty TNHH Phòng khám đa khoa Hưởng Phúc","74180":"Phòng khám đa khoa Nhân Sinh thuộc Công ty Cổ phần Bệnh viện đa khoa Nhân Sinh","74181":"Phòng khám đa khoa Nhân Nghĩa thuộc Công ty Cổ phần TMDV Y tế Nhân Nghĩa","74183":"Bệnh viện đa khoa Vạn Phúc 2","74186":"Phòng khám đa khoa Sài Gòn Vĩnh Phú thuộc Công ty TNHH Bệnh viện đa khoa Sài Gòn Vĩnh Phú","74188":"Bệnh viện đa khoa Sài Gòn Bình Dương","74189":"Phòng khám đa khoa Tâm Thiện Tâm thuộc Công ty Cổ phần Phòng khám đa khoa Tâm Thiện Tâm","74190":"Bệnh viện đa khoa An Phú","74191":"Phòng khám đa khoa An Phước - Sài Gòn thuộc Công ty cổ phần Bệnh viện đa khoa An Phước - Sài Gòn","74192":"Phòng khám đa khoa Trần Đức Minh thuộc Công ty Cổ phần Phòng khám đa khoa Trần Đức Minh","74193":"Bệnh viện đa khoa Medic Bình Dương","74194":"Phòng khám đa khoa Châu Thành","74196":"Phòng khám đa khoa Bảo An thuộc Công ty TNHH Bệnh viện đa khoa Bảo An","74197":"Bệnh viện đa khoa Quốc tế Becamex","74198":"Phòng khám đa khoa Sài Gòn Bàu Bàng thuộc Công ty TNHH MTV Bệnh viện đa khoa Sài Gòn Bàu Bàng","74199":"Phòng khám đa khoa Nhân Hòa thuộc Công ty TNHH Phòng khám đa khoa Nhân Hòa","74200":"Phòng khám đa khoa Nhân Đức Sài Gòn thuộc Công ty TNHH MTV Phòng khám đa khoa Nhân Đức Sài Gòn","74201":"Trung tâm Y tế khu vực Bắc Tân Uyên","74202":"Trung tâm Y tế huyện Bàu Bàng","74206":"Phòng khám đa khoa Medic Miền Đông thuộc Công ty TNHH Bệnh viện Medic Miền Đông","74207":"Phòng khám đa khoa Medic Thuận An thuộc Công ty TNHH Bệnh Viện Đa Khoa Medic Thuận An","74208":"Phòng khám đa khoa Sài Gòn An Tây thuộc Công ty TNHH MTV Bệnh viện đa khoa Sài Gòn An Tây","74209":"Phòng khám đa khoa An Phước -Sài Gòn II thuộc Chi nhánh II - Công ty cổ phần Bệnh viện đa khoa An Phước -Sài Gòn","74210":"Phòng khám đa khoa Đức Trí thuộc Công ty TNHH Phòng khám đa khoa Đức Trí","74211":"Phòng khám đa khoa Bạch Đằng thuộc Công ty TNHH Phòng khám đa khoa Bạch Đằng","74212":"Phòng khám đa khoa Quốc tế 368 Sài Gòn thuộc Công ty TNHH Phòng khám đa khoa quốc tế 368 Sài Gòn","74214":"Phòng khám đa khoa Ngân Hà thuộc Công ty TNHH Dịch vụ Y tế Ngân Hà","74215":"Phòng khám đa khoa PF4 thuộc Chi nhánh 4 Công ty Cổ Phần Bệnh Viện Quốc Tế PERFECT","74216":"Bệnh viện quốc tế Columbia Asia Bình Dương","74221":"Phòng khám đa khoa Sài Gòn Medic thuộc Công ty TNHH Bệnh Viện Sài Gòn Medic","74222":"Phòng khám đa khoa Nhân Đức Sài Gòn Hai thuộc Công ty TNHH Phòng Khám Đa Khoa Nhân Đức Sài Gòn Hai","74224":"Phòng khám đa khoa Sài Gòn -Tân Bình thuộc Công ty TNHH Phòng khám đa khoa Sài Gòn -Tân Bình","74225":"Phòng khám đa khoa Bảo Minh thuộc Công ty TNHH Phòng khám đa khoa Bảo Minh","74226":"Phòng khám đa khoa Phúc An Sài Gòn- CN3 thuộc Công ty Cổ phần Bệnh viện đa khoa Phúc An Sài Gòn- CN3","74230":"Phòng khám đa khoa Thuận Thảo thuộc Công ty TNHH Phòng khám đa khoa Thuận Thảo","74231":"Phòng khám đa khoa Dương Đông Công ty Cổ phần Phòng khám đa khoa Dương Đông","74232":"Bệnh viện đa khoa Phương Chi","74233":"Phòng khám đa khoa Tín Đức thuộc Công Ty TNHH Bệnh Viện Đa Khoa Tín Đức","74234":"Phòng khám đa khoa Sài Gòn An Thành thuộc Công ty TNHH Bệnh viện đa khoa Sài Gòn An Thành","74236":"Phòng khám đa khoa Thủ Khoa Huân thuộc Công ty TNHH Bệnh viện Thủ Khoa Huân","74239":"PHÒNG KHÁM ĐA KHOA THE MOON THUỘC CÔNG TY TNHH CHĂM SÓC SỨC KHỎE THE MOON","74240":"Phòng khám Đa khoa Y dược Sài Gòn Nam Bình Dương thuộc Công ty TNHH Phòng khám Đa khoa Y dược Sài Gòn Nam Bình Dương","74241":"Phòng khám đa khoa Phương Nam thuộc Công ty cổ phần Bệnh viện đa khoa Phương Nam","74242":"Phòng khám đa khoa An Việt thuộc Công ty Cổ phần Tập đoàn Bệnh viện An Việt","74243":"Phòng khám đa khoa Y Khoa Sài Gòn thuộc Chi nhánh Công ty TNHH Y khoa Sài Gòn Khang Hoàng","74246":"Phòng khám đa khoa Tường Tâm Sài Gòn thuộc Công ty TNHH Bệnh viện đa khoa Tường Tâm Sài Gòn","74250":"Phòng khám đa khoa PF2 thuộc Công ty Cổ phần Bệnh viện quốc tế Perfect","74251":"Phòng khám Đa Khoa Nhân Tâm Sài Gòn thuộc Công ty Cổ Phần Bệnh Viện Đa Khoa Nhân Tâm Sài Gòn","74253":"Phòng Khám Đa Khoa Health Care Nam Tân Uyên thuộc Công ty Cổ Phần Bệnh Viện - Phòng Khám Đa Khoa Health Care - Nam Tân Uyên","74254":"Bệnh Viện Đa Khoa Quốc Tế Hạnh Phúc","74255":"Phòng khám đa khoa Bình Minh thuộc Công ty TNHH Bệnh viện đa khoa Bình Minh","79001":"Bệnh viện Nhân dân Gia Định (cơ sở 2)","79002":"Phòng khám đa khoa thuộc chi nhánh Công ty Cổ phần Đầu tư Khang Minh - Trung tâm y khoa Kỳ Hòa","79004":"Bệnh viện Quận 1 (Cơ Sở 2)","79009":"Trung tâm Y tế khu vực Nhiêu Lộc","79010":"Bệnh viện đa khoa Khánh Hội","79011":"Bệnh viện 30/4","79012":"Bệnh viện An Bình","79013":"Bệnh viện Nguyễn Tri Phương","79014":"Bệnh viện Nguyễn Trãi","79015":"Phòng khám đa khoa thuộc Trạm Y tế phường Chợ Lớn","79016":"Bệnh viện Quân y 7A/Cục Hậu cần - Kỹ thuật/Quân khu 7","79017":"Bệnh viện đa khoa Bình Phú","79018":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa Sài Gòn Tân Thuận)","79019":"Bệnh viện đa khoa Nguyễn Thị Thập","79020":"Bệnh viện Phục Hồi Chức Năng - Điều trị Bệnh Nghề nghiệp","79021":"Bệnh viện đa khoa Chánh Hưng","79022":"Bệnh viện Lê Văn Việt","79023":"Bệnh viện đa khoa Bưu Điện","79024":"Bệnh viện Nhân Dân 115","79025":"Bệnh viện Thống Nhất","79026":"Bệnh viện Trưng Vương","79027":"Trung tâm Y tế khu vực Hòa Hưng","79028":"Bệnh viện đa khoa Lãnh Binh Thăng","79029":"Bệnh viện đa khoa Trung Mỹ Tây","79030":"Bệnh viện Nhân Dân Gia Định","79031":"Bệnh viện đa khoa Bình Thạnh","79032":"Bệnh viện đa khoa Phú Nhuận","79033":"Bệnh viện đa khoa Tân Bình","79034":"Bệnh viện Quân Y 175","79035":"Bệnh viện đa khoa Gò Vấp","79036":"Bệnh viện đa khoa khu vực Thủ Đức","79037":"Bệnh viện đa khoa Thủ Đức","79038":"Bệnh viện đa khoa Bình Chánh","79039":"Bệnh viện đa khoa Củ Chi","79040":"Bệnh viện đa khoa khu vực Củ Chi","79041":"Bệnh viện đa khoa khu vực Hóc Môn","79042":"Trung tâm y tế khu vực Cần Giờ","79044":"Bệnh viện đa khoa Bưu Điện Cơ sở 2","79045":"Bệnh viện đa khoa Nhà Bè","79046":"Phòng khám đa khoa (Thuộc Công ty TNHH Một thành viên Phòng khám đa khoa Lê Minh Xuân)","79047":"Phòng khám đa khoa (Thuộc Công ty TNHH trang thiết bị y tế Kiều Tiên)","79048":"Bệnh viện Chợ Rẫy","79051":"Bệnh viện đa khoa Tân Định","79053":"Bệnh viện đa khoa Chánh Hưng - Cơ sở 2 (Phòng khám đa khoa Xóm Củi)","79054":"Bệnh viện đa khoa Tân Phú","79055":"Bệnh viện đa khoa Bình Tân","79057":"Bệnh viện Quân Dân Y Miền Đông/Quân Khu 7","79058":"Bệnh viện đa khoa Triều An","79059":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa Sài Gòn)","79060":"Phòng khám đa khoa (thuộc chi nhánh 1 - Công ty TNHH Trung tâm y khoa Phước An)","79061":"Bệnh Xá Sư đoàn 9/Quân đoàn 34","79064":"Phòng khám đa khoa (thuộc Công ty TNHH Đầu tư và Dịch vụ Việt Phước)","79065":"Phòng khám đa khoa (thuộc chi nhánh 5 - Công ty TNHH Trung tâm y khoa Phước An)","79066":"Phòng khám đa khoa (thuộc chi nhánh 6 - Công ty TNHH Trung tâm y khoa Phước An)","79067":"Phòng khám đa khoa (thuộc công ty cổ phần Phòng khám đa khoa Thiên Ý Củ Chi)","79068":"Phòng khám đa khoa (thuộc Công ty TNHH Y khoa Quốc tế Thiện Phúc)","79070":"Phòng khám đa khoa (thuộc Công ty TNHH Một thành viên Phòng khám đa khoa An Phúc)","79071":"Bệnh viện đa khoa Hoàn Mỹ Sài Gòn thuộc Công ty Cổ phần Bệnh viện đa khoa Hoàn Mỹ Sài Gòn","79074":"Bệnh viện đa khoa Quốc ánh","79075":"Bệnh viện Lê Văn Thịnh","79076":"Bệnh viện Giao Thông Vận Tải TP. Hồ Chí Minh","79078":"Trạm y tế phường Đa Kao Quận 1","79081":"Trạm y tế phường Nguyễn Thái Bình - Quận 1","79082":"Trạm y tế phường Phạm Ngũ Lão Quận 1","79084":"Trạm y tế phường Cô Giang Quận 1","79088":"Trạm y tế phường Thạnh Lộc Quận 12","79089":"Trạm y tế phường Hiệp Thành Quận 12","79090":"Trạm y tế phường Thới An Quận 12","79092":"Trạm y tế phường An Phú Đông Quận 12","79093":"Trạm y tế phường Tân Thới Hiệp Quận 12","79095":"Trạm y tế phường Đông Hưng Thuận Quận 12","79097":"Trạm y tế phường Linh Xuân","79098":"Trạm Y tế phường Tam Bình","79099":"Trạm y tế phường Linh Trung","79100":"Điểm y tế 1 của Trạm Y tế phường Tam Bình","79101":"Điểm y tế 2 của Trạm Y tế phường Tam Bình","79102":"Điểm y tế 1 của Trạm Y tế phường Hiệp Bình","79103":"Trạm y tế phường Hiệp Bình","79104":"Trạm Y tế phường Thủ Đức","79105":"Trạm y tế phường Linh Tây","79106":"Điểm y tế 2 của Trạm Y tế phường Hiệp Bình","79107":"Điểm y tế 1 của Trạm Y tế phường Thủ Đức","79108":"Điểm y tế 2 của Trạm Y tế phường Thủ Đức","79109":"Điểm y tế của Trạm Y tế phường Long Bình","79110":"Trạm Y tế phường Long Bình","79112":"Điểm trạm 1","79113":"Điểm trạm 3","79114":"Điểm trạm 4","79115":"Điểm trạm y tế 2","79116":"Điểm trạm y tế 1","79119":"Điểm trạm y tế phường Long Trường","79120":"Trạm Y tế phường Phước Long","79122":"Trạm y tế Phường 15 Quận Gò Vấp","79123":"Trạm y tế Phường 13 Quận Gò Vấp","79124":"Trạm y tế Phường 17 Quận Gò Vấp","79125":"Trạm y tế Phường 16 Quận Gò Vấp","79126":"Trạm y tế Phường 12 - Quận Gò Vấp","79127":"Trạm y tế Phường 10 Quận Gò Vấp","79128":"Điểm y tế thuộc Trạm Y tế phường An nhơn","79129":"Trạm y tế Phường 7 Quận Gò Vấp","79131":"Trạm y tế Phường 1 Quận Gò Vấp","79132":"Trạm y tế Phường 11 Quận Gò Vấp","79133":"Trạm y tế Phường 3 Quận Gò Vấp","79134":"Trạm y tế Phường 13 Quận Bình Thạnh","79135":"Trạm y tế Phường 11 Quận Bình Thạnh","79136":"Trạm y tế phường Bình Quới","79137":"Trạm y tế Phường 26 Quận Bình Thạnh","79138":"Trạm y tế Phường 12 Quận Bình Thạnh","79139":"Điểm Trạm y tế 3 thuộc Trạm Y tế Phường Thạnh Mỹ Tây","79140":"Trạm y tế Phường 5 Quận Bình Thạnh","79141":"Điểm Y tế 4 thuộc TYT Phường Gia Định","79142":"Trạm y tế Phường 24 Quận Bình Thạnh","79143":"Trạm y tế Phường 6 Quận Bình Thạnh","79144":"Trạm y tế Phường 14 Quận Bình Thạnh","79145":"Trạm y tế Phường Gia Định","79146":"Điểm Y tế 3 thuộc Trạm y tế Phường Gia Định","79148":"Điểm Y tế 1 thuộc Trạm y tế Phường Gia Định","79149":"Điểm Y tế 5 thuộc TYT Phường Gia Định","79150":"Trạm y tế Phường Thạnh Mỹ Tây","79151":"Điểm Trạm Y tế 2 thuộc Trạm Y tế phường Thạnh Mỹ Tây","79152":"Trạm y tế Phường 19 Quận Bình Thạnh","79153":"Điểm y tế của Trạm Y tế phường Bình Quới","79154":"Trạm y tế Phường 2 - Quận Tân Bình","79155":"Trạm y tế Phường 4 Quận Tân Bình","79156":"Trạm y tế Phường 12 - Quận Tân Bình","79157":"Trạm y tế Phường 13 Quận Tân Bình","79158":"Trạm y tế Phường 1 Quận Tân Bình","79159":"Trạm y tế Phường 3 Quận Tân Bình","79160":"Trạm y tế Phường 11 Quận Tân Bình","79161":"Trạm y tế Phường 7 Quận Tân Bình","79162":"Trạm y tế Phường 5 Quận Tân Bình","79163":"Trạm y tế Phường 10 Quận Tân Bình","79164":"Trạm y tế Phường 6 Quận Tân Bình","79165":"Trạm y tế Phường 8 Quận Tân Bình","79166":"Trạm y tế Phường 9 - Quận Tân Bình","79167":"Trạm y tế Phường 14 Quận Tân Bình","79168":"Trạm y tế Phường 15 - Quận Tân Bình","79169":"Trạm y tế phường Tân Sơn Nhì - Quận Tân Phú","79170":"Trạm y tế phường Tây Thạnh - Quận Tân Phú","79171":"Trạm y tế phường Sơn Kỳ - Quận Tân Phú","79172":"Trạm y tế phường Tân Quý Quận Tân Phú","79173":"Trạm y tế phường Tân Thành - Quận Tân Phú","79174":"Trạm y tế phường Phú Thọ Hoà - Quận Tân Phú","79175":"Trạm y tế phường Phú Thạnh Quận Tân Phú","79176":"Điểm y tế 1 Trạm Y tế phường Tân Phú","79177":"Trạm Y tế Phường Tân Phú","79178":"Trạm y tế phường Hiệp Tân Quận Tân Phú","79179":"Trạm y tế phường Tân Thới Hoà - Quận Tân Phú","79180":"Trạm y tế Phường 4 Quận Phú Nhuận","79181":"Trạm y tế Phường 5 Quận Phú Nhuận","79185":"Trạm y tế Phường 1 Quận Phú Nhuận","79186":"Trạm y tế Phường 2 Quận Phú Nhuận","79187":"Điểm y tế 2 của Trạm Y tế phường Phú Nhuận","79188":"Trạm y tế Phường 15 Quận Phú Nhuận","79190":"Điểm y tế 1 của Trạm Y tế phường Phú Nhuận","79195":"Trạm Y tế phường An Khánh","79196":"Điểm trạm y tế 2 thuộc Trạm Y tế thuộc Phường Bình Trưng","79198":"Điểm trạm y tế 1 thuộc Trạm Y tế Phường Bình trưng","79199":"Trạm Y tế phường Bình Trưng","79201":"Điểm trạm y tế thuộc Trạm Y tế phường An Khánh","79202":"Điểm trạm y tế 2 thuộc Trạm Y tế phường Cát Lái","79203":"Trạm Y tế phường Cát Lái","79206":"Điểm y tế 2 của Trạm Y tế phường Xuân Hòa","79207":"Trạm Y tế phường Xuân Hòa","79208":"Điểm y tế 5 của Trạm Y tế phường Nhiêu Lộc","79209":"Điểm y tế 4 của Trạm Y tế phường Nhiêu Lộc","79210":"Điểm y tế 2 của Trạm Y tế phường Nhiêu Lộc","79211":"Điểm y tế 3 của Trạm Y tế phường Nhiêu Lộc","79212":"Điểm y tế 1 của Trạm Y tế phường Xuân Hòa","79213":"Điểm y tế 1 của Trạm Y tế phường Nhiêu Lộc","79214":"Trạm Y tế phường Nhiêu Lộc cơ sở 2","79215":"Điểm y tế 4 của Trạm Y tế phường Bàn Cờ","79216":"Điểm y tế 3 của Trạm Y tế phường Bàn Cờ","79217":"Trạm Y tế phường Bàn Cờ","79218":"Điểm y tế 2 của Trạm Y tế phường Bàn Cờ","79219":"Điểm y tế 1 của Trạm Y tế phường Bàn Cờ","79235":"Trạm Y tế phường Phú Thọ","79236":"Trạm Y tế phường Hòa Bình","79237":"Điểm Trạm y tế của Trạm Y tế phường Hoà Bình","79238":"Điểm Trạm y tế 1 của Trạm Y tế phường Phú Thọ","79239":"Trạm y tế Phường 03 Quận 11","79244":"Điểm Trạm y tế 2 của Trạm Y tế phường Phú Thọ","79245":"Điểm y tế 2 của Trạm Y tế phường Minh Phụng","79248":"Điểm y tế 1 của Trạm Y tế phường Minh Phụng","79250":"Trạm Y tế phường Minh Phụng","79252":"Trạm y tế Phường 13 Quận 4","79254":"Trạm Y tế phường Khánh Hội","79256":"Điểm y tế 1 của Trạm Y tế phường Khánh Hội","79259":"Điểm y tế 2 của Trạm Y tế phường Khánh Hội","79260":"Điểm y tế 1 của Trạm Y tế phường Vĩnh Hội","79261":"Điểm y tế 3 của Trạm Y tế phường Vĩnh Hội","79262":"Trạm y tế Phường 16 Quận 4","79263":"Trạm Y tế phường Vĩnh Hội","79265":"Điểm y tế 2 của Trạm Y tế phường Vĩnh Hội","79269":"Trạm Y tế phường Chợ Lớn","79274":"Trạm Y tế phường Chợ Quán","79275":"Điểm y tế 1 thuộc Trạm Y tế phường Chợ Lớn","79276":"Điểm y tế 3 của Trạm Y tế phường Chợ Lớn","79280":"Điểm y tế 2 của Trạm Y tế phường Chợ Lớn","79281":"Trạm y tế Phường 14 Quận 6","79282":"Trạm Y tế phường Phú Lâm","79286":"Trạm Y tế phường Bình Tây","79289":"Trạm Y tế phường Bình Tiên","79291":"Điểm y tế 3 của Trạm Y tế phường Bình Tiên","79292":"Điểm y tế 1 của Trạm Y tế phường Bình Tiên","79293":"Điểm y tế 2 của Trạm Y tế phường Bình Tiên","79294":"Trạm y tế Phường 10 Quận 6","79295":"Trạm y tế Phường 08 Quận 8","79297":"Trạm y tế Phường 1 Quận 8","79298":"Trạm y tế Phường 03 Quận 8","79303":"Điểm y tế 1 của Trạm Y tế Phường Phú Định","79306":"Điểm y tế 2 của Trạm Y tế phường Phú Định","79308":"Điểm y tế 3 của Trạm Y tế Phường Phú Định","79309":"Trạm Y tế Phường Phú Định","79311":"Trạm y tế phường Bình Hưng Hòa Quận Bình Tân","79312":"Trạm y tế phường Bình Hưng Hòa A Quận Bình Tân","79313":"Trạm y tế phường Binh Hưng Hoà B Quận Bình Tân","79314":"Trạm y tế phường Bình Trị Đông Quận Bình Tân","79315":"Trạm y tế phường Bình Trị Đông A Quận Bình Tân","79316":"Trạm y tế phường Bình Trị Đông B Quận Bình Tân","79317":"Trạm y tế phường Tân Tạo Quận Bình Tân","79318":"Trạm y tế phường Tân Tạo A Quận Bình Tân","79319":"Trạm y tế phường An Lạc Quận Bình Tân","79320":"Trạm y tế phường An Lạc A Quận Bình Tân","79321":"Trạm Y tế phường Tân Thuận","79322":"Điểm y tế 2 của Trạm Y tế phường Tân Thuận","79323":"Điểm y tế 3 của Trạm Y tế phường Tân Hưng","79324":"Trạm Y tế phường Tân Hưng","79325":"Điểm y tế 1 của Trạm Y tế phường Tân Thuận","79326":"Điểm y tế 2 của Trạm Y tế phường Tân Hưng","79327":"Điểm y tế của Trạm Y tế phường Phú Thuận","79328":"Điểm Y tế thuộc Trạm Y tế phường Tân Mỹ","79329":"Điểm y tế 1 của Trạm Y tế phường Tân Hưng","79330":"Trạm Y tế phường Phú Thuận","79331":"Trạm y tế Thị trấn Củ Chi huyện Củ Chi","79332":"Điểm y tế 2 của Trạm Y tế xã An Nhơn Tây","79333":"Trạm Y tế xã An Nhơn Tây","79334":"Điểm y tế 2 của Trạm Y tế xã Thái Mỹ","79335":"Điểm y tế 1 của Trạm Y tế xã An Nhơn Tây","79336":"Trạm Y tế xã Nhuận Đức","79337":"Điểm y tế 1 của Trạm Y tế xã Nhuận Đức","79338":"Điểm y tế 2 thuộc Trạm Y tế xã Phú Hòa Đông","79339":"Điểm y tế 2 của Trạm Y tế xã Nhuận Đức","79340":"Điểm y tế 2 của Trạm Y tế xã Bình Mỹ","79341":"Trạm Y tế xã Thái Mỹ","79342":"Trạm y tế xã Phước Hiệp huyện Củ Chi","79343":"Trạm y tế xã Tân An Hội huyện Củ Chi","79344":"Điểm y tế 1 của Trạm Y tế xã Củ Chi","79345":"Điểm y tế 1 của Trạm Y tế xã Thái Mỹ","79346":"Điểm y tế 1 của Trạm Y tế xã Phú Hòa Đông","79347":"Trạm Y tế xã Bình Mỹ","79348":"Trạm Y tế xã Phú Hòa Đông","79349":"Điểm y tế 1 của Trạm Y tế xã Bình Mỹ","79350":"Điểm y tế 2 của Trạm Y tế xã Củ Chi","79351":"Trạm Y tế xã Củ Chi","79352":"Điểm trạm y tế 3 của Trạm Y tế xã Hóc Môn","79353":"Điểm trạm y tế 2 của trạm y tế xã Hóc Môn","79354":"Điểm y tế 1 của Trạm Y tế xã Đông Thạnh","79355":"Trạm y tế xã Đông Thạnh","79356":"Điểm trạm y tế 2 của Trạm Y tế xã Xuân Thới Sơn","79357":"Điểm y tế 2 của Trạm Y tế xã Đông Thạnh","79358":"Trạm y tế xã Xuân Thới Sơn","79359":"Điểm trạm y tế 1 thuộc Trạm y tế xã Hóc Môn","79360":"Điểm trạm y tế 1 thuộc Trạm Y tế xã Xuân Thới Sơn","79361":"Điểm y tế 2 của Trạm Y tế xã Bà Điểm","79362":"Trạm Y tế xã Bà Điểm","79363":"Điểm y tế 1 của Trạm Y tế xã Bà Điểm","79364":"Điểm Trạm Y tế 2 thuộc Trạm Y tế xã Tân Nhựt","79365":"Trạm Y tế xã Tân Vĩnh Lộc","79366":"Trạm Y tế xã Vĩnh Lộc","79367":"Điểm Trạm Y tế thuộc Trạm Y tế xã Tân Vĩnh Lộc","79368":"Điểm Trạm Y tế thuộc Trạm Y tế xã Bình Lợi","79369":"Trạm Y tế xã Bình Lợi","79370":"Trạm Y tế xã Tân Nhựt cơ sở 2","79371":"Điểm Trạm Y tế 1 thuộc Trạm Y tế xã Tân Nhựt","79372":"Trạm y tế xã Bình Hưng","79373":"Điểm Y tế thuộc Trạm y tế xã Bình Hưng","79374":"Điểm Trạm Y tế 2 thuộc Trạm Y tế xã Bình Chánh","79375":"Trạm Y tế xã Hưng Long","79376":"Điểm Trạm Y tế 2 thuộc Trạm Y tế xã Hưng Long","79377":"Trạm Y tế xã Bình Chánh","79378":"Điểm Trạm Y tế 1 thuộc Trạm Y tế xã Bình Chánh","79379":"Điểm Trạm Y tế 1 thuộc Trạm Y tế xã Hưng Long","79382":"Điểm y tế 3 của Trạm Y tế xã Nhà Bè","79383":"Điểm y tế 1 của Trạm Y tế xã Hiệp Phước","79384":"Trạm Y tế xã Nhà Bè cơ sở 2","79385":"Trạm Y tế xã Hiệp Phước","79386":"Điểm y tế 2 thuộc Trạm Y tế xã Hiệp Phước","79387":"Điểm y tế thuộc Trạm Y tế xã Cần Giờ","79388":"Trạm y tế xã Bình Khánh huyện Cần Giờ","79389":"Trạm y tế xã Tam Thôn Hiệp - huyện Cần Giờ","79390":"Trạm Y tế xã An Thới Đông","79391":"Trạm Y tế Xã Thạnh An","79392":"Trạm Y tế xã Cần Giờ","79393":"Điểm trạm y tế thuộc Trạm Y tế xã An Thới Đông","79394":"Bệnh viện Bệnh nhiệt đới","79397":"Bệnh viện Bình Dân","79398":"Bệnh viện Chấn thương chỉnh hình","79399":"Bệnh viện Da Liễu","79400":"Bệnh viện Hùng Vương","79402":"Bệnh viện Mắt","79405":"Bệnh viện Nhi Đồng I","79408":"Bệnh viện Nhi Đồng 2","79414":"Bệnh viện Từ Dũ","79415":"Bệnh viện Răng Hàm Mặt","79419":"Trung tâm Y tế Tân Cảng thuộc Tổng Công ty Tân Cảng Sài Gòn","79421":"Bệnh viện Răng-Hàm-Mặt Trung ương TP.Hồ Chí Minh","79422":"Bệnh viện Tai Mũi Họng","79423":"Bệnh viện Ung Bướu","79424":"Bệnh viện Y học cổ truyền","79425":"Phòng khám đa khoa (thuộc Công ty TNHH Pouyuen Việt Nam)","79426":"Viện Y Dược học dân tộc","79427":"Bệnh viện Tâm Thần","79428":"Bệnh viện truyền máu huyết học - Cơ sở 2","79431":"Bệnh viện đại học Y dược Thành phố Hồ Chí Minh","79432":"Bệnh viện Mắt Sài Gòn II","79435":"Bệnh viện Chuyên khoa Mắt Cao Thắng","79436":"Bệnh viện đa khoa Mắt Sài Gòn","79437":"Bệnh viện đa khoa An Sinh","79439":"Bệnh viện Tim Tâm Đức thuộc Công ty cổ phần Bệnh viện Tim Tâm Đức","79441":"Bệnh viện chuyên khoa ngoại thần kinh Quốc tế","79443":"Viện Tim Thành phố Hồ Chí Minh","79444":"Nhà hộ sinh (thuộc Công ty TNHH Một thành viên Dịch vụ Nhà hộ sinh Minh Vân)","79457":"Phòng khám đa khoa (thuộc chi nhánh 2 đường ba tháng hai - Công ty TNHH Trung tâm y khoa Phước An)","79458":"Bệnh viện Đức Khang","79459":"Phòng khám đa khoa thuộc chi nhánh Công ty TNHH AMVVACCINE tại Thành phố Hồ Chí Minh","79461":"Bệnh viện Chỉnh hình và phục hồi chức năng Thành phố Hồ Chí Minh","79462":"Bệnh viện đa khoa Vạn Hạnh","79463":"Bệnh viện đa khoa Hồng Đức III thuộc chi nhánh III Công ty TNHH Bệnh viện đa khoa Hồng Đức","79464":"Phòng khám đa khoa thuộc chi nhánh Công ty Cổ phần Bệnh viện đa khoa Hoàn Mỹ Sài Gòn - Phòng khám đa khoa Thuận Mỹ Sài Gòn","79465":"Phòng khám đa khoa (thuộc Công ty TNHH Bệnh viện quốc tế Queen)","79469":"Phòng khám đa khoa (thuộc Công ty TNHH Trung tâm y khoa Hoàng Khang)","79471":"Bệnh viện Mắt Sài Gòn Ngô Gia Tự thuộc Công ty Cổ Phần MSG Ngô Gia Tự","79473":"Phòng khám đa khoa (thuộc chi nhánh Công ty TNHH Phòng khám đa khoa Sài Gòn - Trung tâm khám bệnh số 2)","79483":"Phòng khám đa khoa (thuộc Công ty cổ phần trung tâm Y khoa Thành Công)","79484":"Trạm Y tế phường Tân Hưng Thuận Quận 12","79485":"Phòng khám đa khoa (thuộc Chi nhánh I - Công ty TNHH Bệnh viện đa khoa Hoàn Hảo)","79486":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa Quốc tế An Phú)","79487":"Bệnh viện Mắt kỹ thuật cao Phương Nam thuộc chi nhánh Công ty TNHH Y tế Viễn Đông -Bệnh viện Mắt kỹ thuật cao Phương Nam","79488":"Bệnh viện đa khoa Xuyên Á thuộc Công ty Cổ phần đầu tư Bệnh viện Xuyên Á","79489":"Bệnh viện đa khoa Tâm Trí Sài Gòn","79490":"Phòng khám đa khoa thuộc Công ty TNHH Y tế Đại Phước","79491":"Trạm y tế Phường 8 Quận Gò Vấp","79493":"Phòng khám đa khoa (thuộc Công ty TNHH phòng khám đa khoa Phước Linh)","79494":"Phòng khám đa khoa (thuộc Công ty Cổ phần Phòng khám đa khoa Thành An)","79497":"Phòng khám đa khoa (thuộc chi nhánh 3-Công ty TNHH Trung tâm Y khoa Phước An)","79499":"Bệnh viện Phạm Ngọc Thạch","79505":"Bệnh viện Quốc tế City","79508":"Phòng khám đa khoa thuộc Công ty TNHH Tân Quy","79509":"Bệnh viện Việt Pháp (Bệnh viện FV)","79512":"Phòng khám đa khoa thuộc Công ty TNHH Thương mại & Dịch vụ Phòng khám đa khoa Nam Sài Gòn","79513":"Phòng khám đa khoa (Thuộc Công ty Trách nhiệm hữu hạn Phòng khám đa khoa Quốc tế Hàng Xanh)","79514":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa khu Công nghiệp Tân Tạo)","79516":"Bệnh viện đa khoa Tân Hưng","79520":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa Bắc Sài Gòn - VN Clinic)","79521":"Phòng khám đa khoa thuộc Công ty TNHH Dr.Healthcare","79522":"Phòng khám đa khoa (thuộc Công ty Cổ Phần Y khoa CHAC 2)","79523":"Nhà hộ sinh (thuộc Công ty TNHH Phòng khám đa khoa - Nhà hộ sinh Thiên Hậu)","79525":"Bệnh viện đa khoa quốc tế Vinmec Central Park","79529":"Phòng khám đa khoa thuộc Công ty TNHH Phòng khám đa khoa Hưng Dũng","79532":"Bệnh viện Nhi Đồng Thành Phố","79536":"Phòng khám đa khoa (thuộc Chi nhánh 1 Công ty TNHH Trung tâm Y khoa Hợp Nhân)","79540":"Bệnh viện Công An Thành phố Hồ Chí Minh","79541":"Phòng khám đa khoa (thuộc Công ty TNHH Dịch vụ Y tế và Phòng khám đa khoa Tâm An)","79549":"Phòng khám đa khoa (thuộc Công ty Cổ phần Bệnh viện Y dược Sài Gòn)","79553":"Phòng khám đa khoa Nguyễn Thái Sơn thuộc khoa Khám bệnh Trung tâm Y tế quận Gò Vấp","79554":"Trạm Y tế Phường 14 Quận Gò Vấp","79555":"Trạm y tế phường An Nhơn","79557":"Phòng khám đa khoa (thuộc Chi nhánh Công ty Cổ phần Greenbiz - Phòng khám đa khoa Galant)","79558":"Trung tâm Y tế Quận Tân Phú - Cơ sở 1","79559":"Phòng khám đa khoa ( thuộc công ty TNHH Phong Tâm Phúc)","79564":"Công ty Cổ phần Y Việt - Phòng khám Bệnh viện Đại học Y dược 1","79568":"Phòng khám đa khoa (thuộc công ty TNHH Phòng khám đa khoa Nhơn Tâm)","79569":"Bệnh viện Thành phố Thủ Đức - Cơ sở Linh Xuân","79571":"Bệnh viện Thành phố Thủ Đức - Cơ sở Linh Tây","79573":"Trung tâm y tế Quận Bình Thạnh - Cơ sở 1","79574":"Trung tâm Y tế khu vực Tân Bình","79576":"Trung tâm y tế Quận Phú Nhuận - Cơ sở 1","79577":"Trung tâm Y tế khu vực Tân Phú","79578":"Phòng khám đa khoa (thuộc Chi nhánh 1 - Công ty TNHH Trung tâm Trị liệu và Phục hồi Chức năng An Nhiên)","79579":"Trung tâm Y tế khu vực Bình Thạnh","79580":"Trung tâm Y tế khu vực Gò Vấp","79582":"Trạm Y tế Bình Đông","79583":"Trạm Y tế phường Tăng Nhơn Phú","79584":"Trạm Y tế phường Tân Mỹ","79586":"Phòng khám nội tổng hợp thuộc Trung tâm Y tế quận Bình Tân","79587":"TRUNG TÂM Y TẾ KHU VỰC PHÚ NHUẬN","79590":"Trung tâm y tế khu vực Tân Hưng","79591":"Trung tâm Y tế Quận 10 - Cơ sở 2","79594":"Phòng khám đa khoa ( thuộcTrung tâm y tế quận 11)","79596":"Trung tâm Y tế khu vực Bình Thới","79599":"Trung tâm Y tế khu vực Phú Lâm","79600":"Phòng khám điều trị HIV/AIDS thuộc Trạm Y tế phường Bàn Cờ","79601":"Phòng khám đa khoa của Trạm Y tế phường Khánh Hội","79602":"Trung tâm Y tế khu vực Xóm Chiếu","79603":"Trạm Y tế xã Tân Nhựt","79604":"Trung tâm y tế khu vực Bình chánh","79607":"Phòng khám điều trị HIV/AIDS thuộc Trung tâm Y tế Thành phố Thủ Đức","79609":"Trạm y tế xã Hóc Môn-cơ sở 2","79610":"Trung Tâm Y tế khu vực Sài Gòn","79611":"Trung tâm Y tế khu vực Sài Gòn - Cơ sở 1","79612":"Trung tâm Y tế khu vực Tân Thới Hiệp","79613":"Phòng khám Nội tổng hợp thuộc Trạm Y tế phường Chợ Lớn","79616":"Bệnh Viện Gia An 115","79619":"Bệnh viện Đa Khoa Quốc Tế Nam Sài Gòn","79623":"Bệnh viện Lê Văn Thịnh-Khoa Khám Bệnh 2","79625":"Phòng Khám Đa Khoa (thuộc Trường Đại học Y Khoa Phạm Ngọc Thạch)","79627":"Trung tâm Y tế khu vực Thủ Đức - Cơ sở 3","79628":"PHÒNG KHÁM NỘI TỔNG HỢP (THUỘC TRUNG TÂM Y TẾ KHU VỰC SÀI GÒN)","79632":"Phòng khám đa khoa (thuộc công ty cổ phần dịch vụ y tế & thương mại Nhân Việt)","79639":"Bệnh viện Mắt Quốc tế Việt - Nga TP.Hồ Chí Minh thuộc Công ty Cổ phần Viện Mắt Quốc tế Việt - Nga TP.Hồ Chí Minh","79640":"Trạm y tế xã Hóc Môn-cơ sở 1","79642":"PHÒNG KHÁM ĐA KHOA KHÁNH TÂM - CÔNG TY TNHH Y TẾ THU AN KHÁNH","79643":"Bệnh viện đa khoa Quốc Tế Hoàn Mỹ Thủ Đức thuộc Công ty Cổ phần Bệnh viện đa khoa Quốc tế Hoàn Mỹ Thủ Đức","79646":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng Khám Đa Khoa Việt Mỹ Sài Gòn)","79647":"BỆNH VIỆN UNG BƯỚU THÀNH PHỐ HỒ CHÍ MINH - CƠ SỞ 2","79648":"Phòng khám đa khoa quốc tế Timec (thuộc Công ty Cổ phần chăm sóc Y tế Quốc tế Tecco)","79651":"Trung Tâm Y Tế khu vực Sài Gòn - Cơ sở 2","79652":"Điểm trạm y tế 1 thuộc Trạm Y tế Cát Lái","79653":"Trung tâm Y tế quận Gò Vấp - cơ sở 2 (Phòng khám Nội Tổng Hợp)","79655":"Trung tâm y tế quận Bình Thạnh - Cơ sở 2","79656":"TRUNG TÂM Y TẾ QUẬN PHÚ NHUẬN - CƠ SỞ 2","79657":"Điểm trạm y tế 3","79658":"Trạm Y tế phường Nhiêu Lộc cơ sở 1","79662":"Trung tâm Y tế khu vực Xóm Chiếu - cơ sở 3","79663":"TRUNG TÂM Y TẾ KHU VỰC TÂN BÌNH - CƠ SỞ 2","79664":"Trung tâm y tế quận Tân Phú - Cơ sở 2","79665":"Bệnh viện Y học cổ truyền - Cơ sở 2","79668":"Phòng khám đa khoa (thuộc Công ty TNHH Dich vụ Y tế Phòng Khám Đa Khoa Phú Đức)","79669":"BỆNH VIỆN ĐA KHOA TÂM ANH TP. HỒ CHÍ MINH","79671":"Trung tâm Y tế Quận 5 - Cơ sở 2 (PHÒNG KHÁM CHUYÊN KHOA Y HOC CỔ TRUYỀN)","79690":"BỆNH VIỆN QUẬN TÂN BÌNH (CƠ SỞ 2)","79691":"Phòng khám Y học Cổ truyền thuộc Bệnh viện đa khoa Tân Phú - cơ sở 2","79706":"PHÒNG KHÁM ĐA KHOA (THUỘC SIM MEDICAL CENTER – CHI NHÁNH CÔNG TY CỔ PHẦN SIM MED)","79709":"Phòng khám Đa khoa (Thuộc Chi nhánh Công ty Cổ phần Phòng Khám Đa Khoa Thành An)","79711":"Phòng khám đa khoa (thuộc công ty TNHH Phòng khám Y Dược Hồng Phúc)","79712":"Phòng khám đa khoa (thuộc Công ty Cổ phần Y khoa Loukas)","79715":"Trạm Y tế phường Phú Nhuận","79716":"Trung tâm Y tế Quận 5 - Cơ sở 2 (Phòng khám chuyên khoa Phục hồi chức năng)","79719":"PHÒNG KHÁM ĐA KHOA (THUỘC CÔNG TY CỔ PHẦN PHÒNG KHÁM Y HỌC CHỨNG CỨ DOCTOR CHECK)","79721":"PHÒNG KHÁM ĐA KHOA (THUỘC CÔNG TY TNHH NGỌC HUỆ - TRUNG TÂM Y KHOA PHƯỚC LỘC)","79722":"Phòng khám Nội tổng hợp (Thuộc Trung tâm Y tế Quận 5))","79723":"Bệnh viện đa khoa Hồng Đức II thuộc chi nhánh 2, Công ty TNHH Bệnh viện đa khoa Hồng Đức","79725":"Bệnh viện Ngoại Khoa Sante thuộc Công ty TNHH Bệnh viện Ngoại khoa Sante","79729":"Trạm Y tế xã Nhà Bè","79730":"Trung tâm Y tế Quận 10 - Cơ sở 3","79733":"PHÒNG KHÁM, ĐIỀU TRỊ HIV/AIDS (THUỘC CÔNG TY TNHH DNXH PHÒNG KHÁM MAI KHÔI)","79739":"PHÒNG KHÁM ĐA KHOA (THUỘC CÔNG TY TNHH Y DƯỢC PHÚC TÂM AN)","79742":"Phòng Khám Đa Khoa (Thuộc Công Ty TNHH 115 Y Dược)","79744":"Phòng khám đa khoa thuộc Công ty Cổ Phần Phòng khám đa khoa Sài Gòn - Quang Huy 1","79745":"Phòng khám Đa khoa (thuộc Công ty Cổ phần Y tế VH Care)","79749":"Bệnh viện Chấn thương Chỉnh hình - Cơ sở 2","79750":"Phòng khám đa khoa số 2 thuộc Bệnh viện Phục hồi chức năng - Điều trị Bệnh nghề nghiệp","79752":"Phòng khám đa khoa (thuộc Công ty TNHH Trung Tâm Y Khoa Việt Phước 2)","79758":"Bệnh viện đa khoa Tâm Anh Quận 8","79760":"Bệnh viện Vạn Phúc City thuộc Công ty Cổ phần Bệnh viện Vạn Phúc City","79762":"Phòng khám đa khoa (thuộc Công ty TNHH Phòng khám đa khoa Thái Hòa)","79763":"PHÒNG KHÁM ĐA KHOA THUỘC PHÒNG KHÁM ĐA KHOA TÂM ANH QUẬN 7 - CHI NHÁNH CÔNG TY CỔ PHẦN BỆNH VIỆN ĐA KHOA TÂM ANH TP. HỒ CHÍ MINH","79764":"Trung tâm Y tế khu vực Củ Chi","79766":"PHÒNG KHÁM ĐA KHOA THUỘC CÔNG TY TNHH PHÒNG KHÁM Y DƯỢC KỸ THUẬT CAO SÀI GÒN - HƯNG LONG","79767":"PHÒNG KHÁM ĐA KHOA THUỘC CÔNG TY TNHH MED.LOTUS","79768":"Bệnh viện đa khoa Gia Định thuộc Công ty Cổ phần Bệnh viện đa khoa Gia Định","79776":"ĐỊA ĐIỂM KINH DOANH CÔNG TY TNHH GENE SOLUTIONS LAB - SỐ 2 (THUỘC CÔNG TY TNHH GENE SOLUTIONS LAB)","79780":"Bệnh viện Mắt Việt 1","79781":"Phòng khám đa khoa thuộc Bệnh viện Nguyễn Trãi","79787":"Phòng khám đa khoa thuộc chi nhánh Công ty Cổ phần Y khoa Ngọc Minh","79796":"PHÒNG KHÁM ĐA KHOA THUỘC CÔNG TY CỔ PHẦN VINAMEDICAL - TRUNG TÂM Y KHOA SÀI GÒN","79797":"Phòng khám đa khoa (thuộc công ty cổ phần Bệnh viện đa khoa Bắc Mỹ)","79826":"Bệnh viện Mắt Quốc tế Cung Hồng Sơn thuộc Công ty TNHH Bệnh viện Mắt Quốc tế Cung Hồng Sơn - chi nhánh Hồ Chí Minh","79830":"Phòng khám Đa khoa thuộc Chi nhánh 7 - Công ty TNHH Trung tâm Y khoa Phước An","79831":"Bệnh viện Từ Dũ cơ sở 2","79832":"Bệnh viện Mắt Sài Gòn Bình Dương","79976":"Bệnh Viện Mắt PRIMA Sài Gòn","79984":"Bệnh viện huyện Củ Chi - Cơ Sở 2 (Phòng khám đa khoa Tân Quy)","79988":"Trung tâm y tế quận Phú Nhuận - Cơ sở 3","79993":"Phòng xét nghiệm (thuộc Trung tâm kiểm soát bệnh tật Thành phố)","79996":"Trung tâm Y tế khu vực Bình Tân","79997":"PHÒNG KHÁM ĐA KHOA (THUỘC CHI NHÁNH CÔNG TY TNHH PHÒNG KHÁM ĐA KHOA HẠNH PHÚC)"};
export function lookupUnitName(code, directory = UNIT_DIRECTORY) {
  const name = directory?.[String(code || '')];
  return typeof name === 'string' && name.trim() ? name.trim().slice(0, 120) : '';
}
export function formatUnit(code, directory = UNIT_DIRECTORY) {
  if (!code) return 'chưa khai';
  const name = lookupUnitName(code, directory);
  return name ? `${code} — ${name}` : `${code} — chưa rõ tên`;
}
// 1.9.23 chốt 13:01: Telegram/Sheet hiện [mã đơn vị] - [tên tài khoản],
// KHÔNG hiện tên đơn vị. Danh sách 764 vẫn giữ trong relay cho nơi khác
// cần tra cứu, nhưng không đưa vào thông báo/dòng ghi nhận.
export function cleanAccountName(value) {
  if (value === undefined || value === null || value === '') return { ok: true, value: '' };
  if (typeof value !== 'string' || CONTROL_RE.test(value)) return { ok: false };
  const text = value.replace(/\s+/g, ' ').trim();
  if (!text) return { ok: true, value: '' };
  if (containsSensitive(text)) return { ok: false, sensitive: true };
  if (text.length > 80 || text.includes('@')) return { ok: false };
  if (!/^[\p{L}\p{M}0-9][\p{L}\p{M}0-9 ._-]*$/u.test(text)) return { ok: false };
  if (!/[\p{L}]/u.test(text) || /\d{6,}/.test(text)) return { ok: false };
  return { ok: true, value: text };
}
export function formatUnitAccount(unitCode, accountName) {
  const code = /^(74|79|72)[0-9]{3}$/.test(String(unitCode || '')) ? String(unitCode) : '';
  const account = cleanAccountName(accountName).value || '';
  if (code && account) return `${code} - ${account}`;
  if (code) return `${code} - chưa rõ tên tài khoản`;
  if (account) return `chưa khai mã đơn vị - ${account}`;
  return 'chưa khai mã đơn vị - chưa rõ tên tài khoản';
}

const ITEM_FIELDS = new Set([
  "id", "question", "kind", "menu", "field", "msgCode",
  "appVersion", "unitCode", "accountName", "support", "notifyRetry", "firstAt", "lastAt", "count",
]);

const KNOWLEDGE_FIELDS = new Set([
  "id", "question", "guide", "status", "stage", "appVersion", "unitCode", "accountName",
  "createdAt", "updatedAt", "revision", "notify", "notifyRetry",
]);

const FEEDBACK_FIELDS = new Set([
  "feedback_id", "request_id", "created_at", "addon_version", "feedback_type",
  "user_question", "ai_answer", "user_comment", "related_menu",
  "knowledge_reference", "processing_status", "admin_note", "resolution", "notifyRetry", "unitCode", "accountName",
]);

export const FEEDBACK_TYPE_LABELS = {
  useful: "Hữu ích",
  wrong: "Sai",
  incomplete: "Chưa đầy đủ",
  "not-found": "Không tìm thấy nội dung",
  "wrong-menu": "Gợi ý menu không đúng",
  other: "Khác",
};

// ---------------------------------------------------------------- tiện ích

function jsonResponse(status, body, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(extraHeaders || {}),
    },
  });
}

function stripDiacritics(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

// Chuẩn hóa câu hỏi để khử trùng: không dấu, chữ thường, bỏ dấu câu,
// gộp khoảng trắng. "Cách nhập CCCD?" và "cach nhap cccd" thành một.
export function normalizeQuestion(text) {
  return stripDiacritics(String(text).toLowerCase())
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

async function sha256Bytes(text) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return new Uint8Array(digest);
}

async function sha256Hex(text) {
  const bytes = await sha256Bytes(text);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function dedupHash(question, kind) {
  return sha256Hex(normalizeQuestion(question) + "|" + kind);
}

// Phản hồi idempotent theo feedback_id (addon tính ổn định từ loại + nội
// dung đã che, request_id chính là mã này): gửi lại cùng mã không thêm
// dòng, kể cả khi nội dung kèm theo khác đi. Marker trong file là hash của
// mã, cùng cơ chế với câu chưa trả lời.
export async function feedbackDedupHash(item) {
  // P1-007: máy chủ tự tính từ nội dung đã validate, không tin
  // feedback_id của client cho việc khử trùng (id chỉ để trả kết quả).
  return sha256Hex(["feedback", item.feedback_type,
    normalizeQuestion(item.user_question), normalizeQuestion(item.ai_answer || ""),
    normalizeQuestion(item.user_comment || "")].join("|"));
}
// So sánh hằng-thời-gian: băm SHA-256 cả hai phía rồi so từng byte không
// dừng sớm, nên thời gian trả lời không lộ mã đúng tới đâu.
async function timingSafeEqualText(a, b) {
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
}

export function base64EncodeUtf8(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

export function base64DecodeUtf8(base64) {
  const binary = atob(String(base64).replace(/\s+/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

// Escape để câu hỏi/menu/ô không phá Markdown, HTML hay giả được marker
// khử trùng (<!-- his-faq:... --> trong câu sẽ thành &lt;!-- ...).
export function escapeMarkdown(text) {
  return String(text)
    .replace(/\s+/g, " ")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]|~])/g, "\\$1");
}

// ------------------------------------------------- lọc nhạy cảm phía máy chủ
//
// Addon đã không gửi câu nghi nhạy cảm; đây là lớp kiểm lại độc lập.
// Nguyên tắc: TỪ CHỐI nguyên mục (reason "sensitive"), không tự sửa âm thầm.
// Câu HIS bình thường phải qua được: nhắc "bệnh nhân", "BHYT", "CCCD" không
// kèm giá trị, số ngắn, MSG493, "4.0", số phiên bản, mã màn hình H004001.
// Giới hạn thật: tên người viết trơn không kèm nhãn (vd chỉ một họ tên trong
// câu) máy không nhận diện chắc được — vì vậy addon dặn không gõ dữ liệu
// bệnh nhân và Admin vẫn phải duyệt file riêng tư trước khi dùng.

export function containsSensitive(rawText) {
  if (rawText == null || rawText === "") return false;
  return POLICY.assessSensitive(rawText).blocked;
}

// ------------------------------------------------------------------ schema

const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const MSG_RE = /^MSG\d{1,6}$/;
const APP_VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,31}$/;
const ISO_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:?\d{2})$/;
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function charLength(text) {
  return [...text].length;
}

function parseTimestamp(value, now) {
  if (typeof value !== "string" || !ISO_RE.test(value)) return null;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return null;
  // Hợp lý: từ 2020 tới tối đa 7 ngày sau hiện tại (chấp lệch đồng hồ máy).
  if (time < Date.UTC(2020, 0, 1) || time > now + 7 * 24 * 3600 * 1000) return null;
  return time;
}

function optionalText(value, maxLength) {
  if (value === undefined || value === null) return { ok: true, value: null };
  if (typeof value !== "string" || CONTROL_RE.test(value)) return { ok: false };
  const trimmed = value.trim();
  if (charLength(trimmed) > maxLength) return { ok: false };
  return { ok: true, value: trimmed === "" ? null : trimmed };
}

// Trả { item } nếu hợp lệ, hoặc { reason } ("invalid" | "sensitive").
export function validateItem(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { reason: "invalid" };
  }
  for (const key of Object.keys(raw)) {
    if (!ITEM_FIELDS.has(key)) return { reason: "invalid" }; // trường lạ
  }
  if (typeof raw.id !== "string" || !ID_RE.test(raw.id)) return { reason: "invalid" };
  if (typeof raw.question !== "string" || CONTROL_RE.test(raw.question)) {
    return { reason: "invalid" };
  }
  const question = raw.question.trim();
  if (charLength(question) < 8 || charLength(question) > 500) return { reason: "invalid" };
  if (raw.kind !== "guide" && raw.kind !== "error") return { reason: "invalid" };

  const menu = optionalText(raw.menu, 200);
  const field = optionalText(raw.field, 120);
  if (!menu.ok || !field.ok) return { reason: "invalid" };

  let msgCode = null;
  if (raw.msgCode !== undefined && raw.msgCode !== null && raw.msgCode !== "") {
    if (typeof raw.msgCode !== "string" || !MSG_RE.test(raw.msgCode)) {
      return { reason: "invalid" };
    }
    msgCode = raw.msgCode;
  }
  if (typeof raw.appVersion !== "string" || !APP_VERSION_RE.test(raw.appVersion)) {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode.toUpperCase();
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  if (raw.support !== undefined && typeof raw.support !== "boolean") return { reason: "invalid" };
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") return { reason: "invalid" };
  const firstAt = parseTimestamp(raw.firstAt, now);
  const lastAt = parseTimestamp(raw.lastAt, now);
  if (firstAt === null || lastAt === null || firstAt > lastAt) return { reason: "invalid" };
  if (!Number.isInteger(raw.count) || raw.count < 1 || raw.count > 10000) {
    return { reason: "invalid" };
  }

  if (
    containsSensitive(question) ||
    containsSensitive(menu.value) ||
    containsSensitive(field.value)
  ) {
    return { reason: "sensitive" };
  }

  return {
    item: {
      id: raw.id,
      question,
      kind: raw.kind,
      menu: menu.value,
      field: field.value,
      msgCode,
      appVersion: raw.appVersion,
      firstAt: new Date(firstAt).toISOString(),
      lastAt: new Date(lastAt).toISOString(),
      count: raw.count, unitCode, accountName: account.value, support: raw.support === true,
      notifyRetry: raw.notifyRetry === true,
    },
  };
}

function textField(value, maxLength, required = false) {
  if (typeof value !== "string" || CONTROL_RE.test(value)) return { ok: false };
  const trimmed = value.trim();
  if (charLength(trimmed) > maxLength || (required && trimmed === "")) return { ok: false };
  return { ok: true, value: trimmed };
}

// Phản hồi người dùng: schema chặt như câu chưa trả lời (trường lạ từ chối),
// kiểm lại nhạy cảm trên mọi trường chữ tự do. Addon chỉ được gửi bản ghi
// NEW với ghi chú/kết quả Admin để trống — trạng thái xử lý là việc của
// Admin trong kho riêng, không phải của máy gửi. Trả { feedback } hoặc
// { reason } ("invalid" | "sensitive").
export function validateFeedback(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { reason: "invalid" };
  }
  for (const key of Object.keys(raw)) {
    if (!FEEDBACK_FIELDS.has(key)) return { reason: "invalid" }; // trường lạ
  }
  if (typeof raw.feedback_id !== "string" || !ID_RE.test(raw.feedback_id)) {
    return { reason: "invalid" };
  }
  if (raw.request_id !== raw.feedback_id) return { reason: "invalid" };
  const createdAt = parseTimestamp(raw.created_at, now);
  if (createdAt === null) return { reason: "invalid" };
  if (typeof raw.addon_version !== "string" || !APP_VERSION_RE.test(raw.addon_version)) {
    return { reason: "invalid" };
  }
  if (!Object.hasOwn(FEEDBACK_TYPE_LABELS, raw.feedback_type)) return { reason: "invalid" };
  if (raw.processing_status !== "NEW" || raw.admin_note !== "" || raw.resolution !== "") {
    return { reason: "invalid" };
  }
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode.toUpperCase();
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  const question = textField(raw.user_question, 500, true);
  const answer = textField(raw.ai_answer, 2000);
  const comment = textField(raw.user_comment, 1000);
  const menu = textField(raw.related_menu, 200);
  const reference = textField(raw.knowledge_reference, 120);
  if (!question.ok || !answer.ok || !comment.ok || !menu.ok || !reference.ok) {
    return { reason: "invalid" };
  }
  if ([question, answer, comment, menu, reference]
    .some((field) => containsSensitive(field.value))) {
    return { reason: "sensitive" };
  }
  return {
    feedback: {
      feedback_id: raw.feedback_id,
      request_id: raw.feedback_id,
      created_at: new Date(createdAt).toISOString(),
      addon_version: raw.addon_version,
      feedback_type: raw.feedback_type,
      user_question: question.value,
      ai_answer: answer.value,
      user_comment: comment.value,
      related_menu: menu.value,
      knowledge_reference: reference.value,
      processing_status: "NEW",
      admin_note: "",
      resolution: "", unitCode, accountName: account.value,
      notifyRetry: raw.notifyRetry === true,
    },
  };
}

// Kiến thức Admin dạy: addon chỉ gửi sau phiên Admin; relay kiểm lại
// schema + nhạy cảm. Cùng id qua các giai đoạn để Apps Script upsert một
// dòng duy nhất. Trạng thái/duyệt do relay chốt, client không tự duyệt.
export function validateKnowledge(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return { reason: "invalid" };
  for (const key of Object.keys(raw)) if (!KNOWLEDGE_FIELDS.has(key)) return { reason: "invalid" };
  if (typeof raw.id !== "string" || !ID_RE.test(raw.id)) return { reason: "invalid" };
  const question = textField(raw.question, 500, true);
  const guide = textField(raw.guide, 5000);
  if (!question.ok || !guide.ok) return { reason: "invalid" };
  const expected = { question: "Đang xử lý", guide: "Đã bổ sung hướng dẫn", cancel: "Không xử lý" };
  if (!Object.hasOwn(expected, raw.stage) || raw.status !== expected[raw.stage]) {
    return { reason: "invalid" };
  }
  if (raw.stage === "guide" && !guide.value) return { reason: "invalid" };
  if (raw.notify !== (raw.stage === "guide")) return { reason: "invalid" };
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") {
    return { reason: "invalid" };
  }
  if (typeof raw.appVersion !== "string" || !APP_VERSION_RE.test(raw.appVersion)) {
    return { reason: "invalid" };
  }
  const createdAt = parseTimestamp(raw.createdAt, now);
  const updatedAt = parseTimestamp(raw.updatedAt, now);
  if (createdAt === null || updatedAt === null || createdAt > updatedAt) return { reason: "invalid" };
  if (!Number.isInteger(raw.revision) || raw.revision < 1 || raw.revision > 10000) {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode;
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  if (containsSensitive(question.value) || containsSensitive(guide.value)) {
    return { reason: "sensitive" };
  }
  return { knowledge: {
    id: raw.id, question: question.value, guide: guide.value,
    status: raw.status, stage: raw.stage, appVersion: raw.appVersion,
    createdAt: new Date(createdAt).toISOString(),
    updatedAt: new Date(updatedAt).toISOString(),
    revision: raw.revision, notify: raw.notify, notifyRetry: raw.notifyRetry === true,
    unitCode, accountName: account.value,
  } };
}

// ------------------------------------------------------------ giới hạn tần suất
//
// Bộ nhớ của riêng một isolate, theo IP: 10 yêu cầu / 10 phút. Cloudflare có
// thể chạy nhiều isolate nên đây chỉ là lớp chặn lạm dụng cơ bản, KHÔNG bảo
// đảm giới hạn toàn cục (muốn chắc phải dùng KV/Durable Objects/rate limiting
// của Cloudflare). Nhiều máy cùng một IP mạng bệnh viện cũng dùng chung hạn mức.

const rateBuckets = new Map();

export function resetRateLimitForTest() {
  rateBuckets.clear();
}

function isRateLimited(ip, now) {
  const key = ip || "unknown";
  if (rateBuckets.size > 10000) {
    for (const [k, times] of rateBuckets) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) rateBuckets.delete(k);
    }
  }
  const recent = (rateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_REQUESTS) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  return false;
}

// ------------------------------------------------------------ file FAQ

const FILE_HEADER = `# FAQ chưa trả lời — HIS AI Support

> Danh sách câu hỏi addon chưa trả lời được, chờ Admin duyệt và bổ sung đáp án.
> Đây KHÔNG phải tri thức chính thức: chưa được kiểm chứng, không đưa thẳng vào
> chatbot. Câu nghi chứa dữ liệu nhạy cảm đã bị chặn ở addon và kiểm lại ở máy
> chủ, nhưng Admin vẫn phải rà trước khi dùng và không điền dữ liệu bệnh nhân
> thật vào file này. Câu trùng (cùng nội dung chuẩn hóa và loại) không được
> thêm lại và số lần hỏi không tự cập nhật, để gửi lại nhiều lần vẫn an toàn.

`;

export function existingHashes(content) {
  const hashes = new Set();
  for (const m of String(content).matchAll(/<!--\s*his-faq:([0-9a-f]{64})\s*-->/g)) {
    hashes.add(m[1]);
  }
  return hashes;
}

export function renderItem(item, hash) {
  const kindLabel = item.kind === "error" ? "Xử lý lỗi" : "Hướng dẫn thao tác";
  const orNone = (v) => (v ? escapeMarkdown(v) : "(không có)");
  return [
    `<!-- his-faq:${hash} -->`,
    `### Câu hỏi: ${escapeMarkdown(item.question)}`,
    "",
    `- **Loại:** ${kindLabel}`,
    `- **Menu:** ${orNone(item.menu)}`,
    `- **Ô đang nhập:** ${orNone(item.field)}`,
    `- **Mã MSG:** ${item.msgCode || "(không có)"}`,
    `- **Phiên bản addon:** ${escapeMarkdown(item.appVersion)}`,
    `- **Số lần hỏi:** ${item.count}`,
    `- **Lần đầu:** ${item.firstAt}`,
    `- **Lần cuối:** ${item.lastAt}`,
    `- **Trạng thái:** Chờ bổ sung`,
    "",
    "**Đáp án (Admin điền):**",
    "",
    "---",
    "",
  ].join("\n");
}

const FEEDBACK_FILE_HEADER = `# Phản hồi người dùng — HIS AI Support

> Phản hồi về câu trả lời của addon, chờ Admin duyệt. Đây KHÔNG phải tri thức
> chính thức: nội dung người dùng mô tả chưa được kiểm chứng, không đưa thẳng
> vào chatbot. Câu/đáp án/mô tả nghi chứa dữ liệu nhạy cảm đã bị chặn ở addon
> và kiểm lại ở máy chủ, nhưng Admin vẫn phải rà trước khi dùng và không điền
> dữ liệu bệnh nhân thật vào file này. Gửi lại cùng mã phản hồi không thêm
> dòng mới, để thử lại sau lỗi mạng vẫn an toàn.

`;

export function existingFeedbackHashes(content) {
  const hashes = new Set();
  for (const m of String(content).matchAll(/<!--\s*his-feedback:([0-9a-f]{64})\s*-->/g)) {
    hashes.add(m[1]);
  }
  return hashes;
}

export function renderFeedback(item, hash) {
  const orNone = (v) => (v ? escapeMarkdown(v) : "(không có)");
  return [
    `<!-- his-feedback:${hash} -->`,
    `### Phản hồi: ${FEEDBACK_TYPE_LABELS[item.feedback_type]} — ${escapeMarkdown(item.user_question)}`,
    "",
    `- **Mã phản hồi:** \`${item.feedback_id}\``,
    `- **Loại:** ${FEEDBACK_TYPE_LABELS[item.feedback_type]} (${item.feedback_type})`,
    `- **Menu liên quan:** ${orNone(item.related_menu)}`,
    `- **Tham chiếu tri thức:** ${orNone(item.knowledge_reference)}`,
    `- **Phiên bản addon:** ${escapeMarkdown(item.addon_version)}`,
    `- **Thời điểm:** ${item.created_at}`,
    `- **Trạng thái:** NEW`,
    "",
    `**Đáp án của addon:** ${orNone(item.ai_answer)}`,
    "",
    `**Mô tả của người dùng:** ${orNone(item.user_comment)}`,
    "",
    "**Ghi chú Admin:**",
    "",
    "**Kết quả xử lý:**",
    "",
    "---",
    "",
  ].join("\n");
}

// ------------------------------------------------------------ GitHub API

function githubConfig(env, pathKey = "GITHUB_PATH") {
  // Khóa cứng đích: env chỉ còn secret, không đổi được owner/repo/file.
  const cfg = { ...DEFAULTS };
  const path = cfg[pathKey].split("/").map(encodeURIComponent).join("/");
  cfg.repoUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.GITHUB_OWNER)}`
    + `/${encodeURIComponent(cfg.GITHUB_REPO)}`;
  cfg.url = `${cfg.repoUrl}/contents/${path}`;
  return cfg;
}

async function verifyPrivateRepo(env, cfg) {
  const res = await fetch(cfg.repoUrl, { headers: githubHeaders(env) });
  if (res.status !== 200) throw new Error("github_repo_check_failed");
  const data = await res.json();
  if (data?.private !== true) throw new Error("github_repo_not_private");
}
function githubHeaders(env) {
  return {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "his-ai-support-relay",
  };
}

// null = file chưa có; ném lỗi chung cho mọi trường hợp hỏng khác.
async function readFaqFile(env, cfg) {
  const res = await fetch(
    `${cfg.url}?ref=${encodeURIComponent(cfg.GITHUB_BRANCH)}`,
    { headers: githubHeaders(env) },
  );
  if (res.status === 404) return null;
  if (res.status !== 200) throw new Error("github_read_failed");
  const data = await res.json();
  if (typeof data.content !== "string" || typeof data.sha !== "string") {
    throw new Error("github_read_failed");
  }
  return { content: base64DecodeUtf8(data.content), sha: data.sha };
}

async function writeFaqFile(env, cfg, content, sha,
  message = "Thêm câu hỏi chờ duyệt từ HIS AI Support") {
  const body = {
    message,
    content: base64EncodeUtf8(content),
    branch: cfg.GITHUB_BRANCH,
  };
  if (sha) body.sha = sha;
  const res = await fetch(cfg.url, {
    method: "PUT",
    headers: { ...githubHeaders(env), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 200 || res.status === 201) return "ok";
  if (res.status === 409 || res.status === 422) return "conflict";
  throw new Error("github_write_failed");
}

// ------------------------------------------------- Telegram + Google Sheet

export function sheetRow(entry, isFeedback) {
  const item = entry.item;
  if (entry.type === 'knowledge') {
    return { hash: item.id, type: 'knowledge', at: item.updatedAt,
      kind: 'Kiến thức Admin dạy', unitCode: item.unitCode || '', accountName: item.accountName || '',
      question: `[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.question}`,
      guide: item.guide, keywords: item.question, menu: '', msgCode: '',
      appVersion: item.appVersion, count: 1, status: item.status,
      stage: item.stage, revision: item.revision };
  }
  return isFeedback
    ? { hash: entry.hash, type: 'feedback', at: item.created_at,
        kind: item.feedback_type, unitCode: item.unitCode || '', accountName: item.accountName || '',
        question: [`[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.user_question}`,
          item.user_comment ? `Góp ý: ${item.user_comment}` : '',
          `Loại phản hồi: ${FEEDBACK_TYPE_LABELS[item.feedback_type] || item.feedback_type}`]
          .filter(Boolean).join(' — ').slice(0, 500),
        menu: item.related_menu || '', msgCode: '', appVersion: item.addon_version,
        count: 1, status: 'NEW' }
    : { hash: entry.hash, type: 'question', at: item.lastAt, kind: item.support ? 'Nhờ admin hỗ trợ' : item.kind,
        question: `[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.question}`, unitCode: item.unitCode || '', accountName: item.accountName || '', menu: item.menu || '', msgCode: item.msgCode || '',
        appVersion: item.appVersion, count: item.count, status: 'NEW' };
}

// 1.9.12: tin Telegram có biểu tượng theo loại, dễ đọc trên điện thoại;
// mã ghi nhận chỉ hiện 8 ký tự đầu, mã đầy đủ giữ trong Sheet để khử
// trùng/tra cứu (không đổi khóa khử trùng).
export function shortRecordCode(code) {
  return String(code || '').slice(0, 8);
}

// 1.9.16: mỗi mục một tin Telegram riêng, không gộp nhiều mục một tin.
export function telegramTexts(entries, isFeedback) {
  const blocks = [];
  for (const entry of entries) {
    const row = sheetRow(entry, isFeedback);
    const code = shortRecordCode(entry.hash || row.hash || '');
    const unitLine = `🏥 ${formatUnitAccount(row.unitCode, row.accountName)}`;
    const plainQuestion = row.question.replace(/^\[[^\]]+\] —\s*/, '')
      .replace(/^Mã đơn vị: \d{5}(?: — [^—]+)? —\s*/, '').replace(/^Mã đơn vị: [^—]+—\s*/, '');
    if (isFeedback) {
      blocks.push([`💬 Phản hồi`, unitLine,
        `❓ ${plainQuestion.slice(0, 300)}`,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `🔖 ${code}`].join('\n'));
    } else if (row.kind === 'Nhờ admin hỗ trợ') {
      const question = plainQuestion.slice(0, 300);
      blocks.push([`🚑 Nhờ admin hỗ trợ`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${question}${row.msgCode ? ` (${row.msgCode})` : ''}`,
        `🔖 ${code}`].join('\n'));
    } else if (row.kind === 'error' || row.kind === 'Lỗi') {
      blocks.push([`⚠️ Lỗi chưa có hướng dẫn`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${plainQuestion.slice(0, 300)}${row.msgCode ? ` (${row.msgCode})` : ''}`,
        `🔖 ${code}`].join('\n'));
    } else {
      blocks.push([`❓ Câu chưa có trong kho`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${plainQuestion.slice(0, 300)}`,
        `🔖 ${code}`].join('\n'));
    }
  }
  return blocks.map((block) => block.slice(0, 3500));
}
export function telegramText(entries, isFeedback) {
  return telegramTexts(entries.slice(0, 1), isFeedback)[0] || '';
}

export function knowledgeTelegramTexts(entries) {
  const blocks = entries.map((entry) => [
    `📚 Kiến thức Admin dạy chờ duyệt`,
    `🏥 ${formatUnitAccount(entry.item.unitCode, entry.item.accountName)}`,
    `❓ ${entry.item.question.slice(0, 300)}`,
    `🔖 ${shortRecordCode(entry.item.id)}`,
  ].join('\n'));
  return blocks.map((block) => block.slice(0, 3500));
}
export function knowledgeTelegramText(entries) {
  return knowledgeTelegramTexts(entries.slice(0, 1))[0] || '';
}

// Gửi từng tin riêng; tin nào lỗi ghi đúng id mục đó, không báo ok giả.
async function sendTelegramEach(env, entries, texts) {
  const failed = [];
  for (let i = 0; i < entries.length; i++) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID,
            text: texts[i], disable_web_page_preview: true }),
        });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok !== true) failed.push(entries[i].id);
    } catch { failed.push(entries[i].id); }
  }
  return failed;
}

// Apps Script trả action theo hash của sheetRow (khóa khử trùng), không
// nhất thiết trùng id client. Chỉ coi Sheet ok khi mọi mục đều có kết quả
// added/updated/existing; thiếu kết quả (vd Apps Script cũ loại mã support)
// là error để addon giữ hàng chờ, không báo ok giả.
function sheetActions(valid, results) {
  const actionByHash = new Map((results || []).map((r) => [r.hash, r.action]));
  const complete = valid.every((entry) =>
    ['added', 'updated', 'existing'].includes(actionByHash.get(entry.hash)));
  const accepted = valid.filter((entry) =>
    ['added', 'updated'].includes(actionByHash.get(entry.hash))).map((entry) => entry.id);
  const existing = valid.filter((entry) =>
    actionByHash.get(entry.hash) === 'existing').map((entry) => entry.id);
  return { complete, accepted, existing };
}

async function notifyKnowledge(env, valid) {
  let telegramFailed = [];
  const channels = { github: 'not-configured', sheet: 'not-configured', telegram: 'not-configured' };
  let results = []; let sheetAttempted = false;
  if (typeof env?.SHEET_WEBHOOK_URL === 'string' && env.SHEET_WEBHOOK_URL
      && typeof env?.SHEET_SECRET === 'string' && env.SHEET_SECRET) {
    sheetAttempted = true;
    try {
      const res = await fetch(env.SHEET_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: env.SHEET_SECRET,
          rows: valid.map((entry) => sheetRow(entry, false)) }),
      });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok === true && Array.isArray(data.results)) results = data.results;
      else channels.sheet = 'error';
    } catch { channels.sheet = 'error'; }
  }
  const { complete, accepted, existing } = sheetActions(valid, results);
  if (sheetAttempted && channels.sheet !== 'error') channels.sheet = complete ? 'ok' : 'error';
  if (typeof env?.TELEGRAM_BOT_TOKEN === 'string' && env.TELEGRAM_BOT_TOKEN
      && typeof env?.TELEGRAM_CHAT_ID === 'string' && env.TELEGRAM_CHAT_ID) {
    const toNotify = channels.sheet === 'ok'
      ? valid.filter((entry) => entry.item.notify && (accepted.includes(entry.id)
        || (existing.includes(entry.id) && entry.item.notifyRetry))) : [];
    if (!toNotify.length) channels.telegram = channels.sheet === 'ok' ? 'ok' : 'error';
    else {
      telegramFailed = await sendTelegramEach(env, toNotify, knowledgeTelegramTexts(toNotify));
      channels.telegram = telegramFailed.length ? 'error' : 'ok';
    }
  }
  return { channels, accepted, existing, telegramFailed };
}

// Sheet trước để biết dòng mới/trùng; Telegram chỉ báo dòng mới hoặc
// dòng cũ có notifyRetry (lần trước relay đã trả rõ Telegram lỗi/chưa cấu
// hình). Thiếu results, Sheet lỗi hoặc Telegram lỗi đều không báo ok giả.
async function notifySheetTelegram(env, valid, isFeedback) {
  let telegramFailed = [];
  const channels = { sheet: 'not-configured', telegram: 'not-configured' };
  let results = []; let sheetAttempted = false;
  if (typeof env?.SHEET_WEBHOOK_URL === 'string' && env.SHEET_WEBHOOK_URL
      && typeof env?.SHEET_SECRET === 'string' && env.SHEET_SECRET) {
    sheetAttempted = true;
    try {
      const res = await fetch(env.SHEET_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: env.SHEET_SECRET,
          rows: valid.map((entry) => sheetRow(entry, isFeedback)) }),
      });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok === true && Array.isArray(data.results)) results = data.results;
      else channels.sheet = 'error';
    } catch { channels.sheet = 'error'; }
  }
  const actions = sheetActions(valid, results);
  if (sheetAttempted && channels.sheet !== 'error') {
    channels.sheet = actions.complete ? 'ok' : 'error';
  }
  const accepted = channels.sheet === 'ok' ? actions.accepted : [];
  const existing = channels.sheet === 'ok' ? actions.existing : [];
  if (typeof env?.TELEGRAM_BOT_TOKEN === 'string' && env.TELEGRAM_BOT_TOKEN
      && typeof env?.TELEGRAM_CHAT_ID === 'string' && env.TELEGRAM_CHAT_ID) {
    const toNotify = channels.sheet === 'ok'
      ? valid.filter((entry) => accepted.includes(entry.id)
        || (existing.includes(entry.id) && entry.item.notifyRetry === true))
      : [];
    if (!toNotify.length) {
      channels.telegram = channels.sheet === 'ok'
        && existing.length === valid.length ? 'ok' : 'error';
    } else {
      telegramFailed = await sendTelegramEach(env, toNotify, telegramTexts(toNotify, isFeedback));
      channels.telegram = telegramFailed.length ? 'error' : 'ok';
    }
  }
  return { channels, accepted, existing, telegramFailed };
}

// Endpoint công khai 1.9.14 cho máy người dùng: support/items/feedback.
// Không SYNC_CODE/GITHUB_TOKEN; chống lạm dụng bằng schema chặt, lọc nhạy
// cảm, giới hạn lô/body/tần suất và khử trùng Sheet. Knowledge không đi
// đường này.
async function handlePublicBatch(payload, env, now, ip) {
  const keys = Object.keys(payload);
  const kind = keys.includes('support') ? 'support'
    : keys.includes('items') ? 'items' : 'feedback';
  if (isRateLimited(ip, now)) {
    return jsonResponse(429, { error: 'too_many_requests' });
  }
  const batch = payload[kind];
  const max = kind === 'support' ? 10 : kind === 'feedback' ? MAX_FEEDBACK : MAX_ITEMS;
  if (payload.version !== 1 || !Array.isArray(batch)
      || batch.length < 1 || batch.length > max) {
    return jsonResponse(400, { error: 'bad_request' });
  }
  const valid = []; const rejected = []; const seenIds = new Set();
  for (const raw of batch) {
    const rawId = raw && typeof raw === 'object'
      ? (kind === 'feedback' ? raw.feedback_id : raw.id) : null;
    const safeId = typeof rawId === 'string' && ID_RE.test(rawId) ? rawId : null;
    const result = kind === 'feedback' ? validateFeedback(raw, now) : validateItem(raw, now);
    const item = kind === 'feedback' ? result.feedback : result.item;
    const shapeOk = item && (kind === 'feedback'
      || (kind === 'support' ? item.support === true && item.unitCode
        : item.support !== true));
    if (!shapeOk) {
      rejected.push({ id: safeId, reason: result.reason || 'invalid' });
      continue;
    }
    const id = kind === 'feedback' ? item.feedback_id : item.id;
    if (seenIds.has(id)) {
      rejected.push({ id, reason: 'invalid' });
      continue;
    }
    seenIds.add(id);
    valid.push({
      id, item,
      type: kind === 'feedback' ? 'feedback' : 'question',
      hash: kind === 'support' ? item.id
        : kind === 'feedback' ? await feedbackDedupHash(item)
          : await dedupHash(item.question, item.kind),
    });
  }
  if (!valid.length) {
    return jsonResponse(200, { accepted: [], existing: [], rejected,
      channels: { sheet: 'not-configured', telegram: 'not-configured' } });
  }
  const outcome = await notifySheetTelegram(env, valid, kind === 'feedback');
  return jsonResponse(200, { ...outcome, rejected });
}

// ------------------------------------------------- kiến thức đã duyệt 1.9.12
// GET /knowledge công khai chỉ đọc: addon mở panel + mỗi 15 phút hỏi relay,
// relay dùng SHEET_SECRET phía server lấy dòng Duyệt học=Duyệt từ Sheet.
// Không SYNC_CODE, không dữ liệu người dùng trong yêu cầu. Cache isolate
// 5 phút để nhiều máy không dội Apps Script; lỗi Sheet trả lỗi rõ để addon
// giữ cache cũ. Chỉ nội dung đã duyệt + qua lọc nhạy cảm mới ra ngoài.
const KNOWLEDGE_CACHE_MS = 5 * 60 * 1000;
const KNOWLEDGE_RATE_LIMIT = 60;
let knowledgeCache = null;
const knowledgeRateBuckets = new Map();

export function resetKnowledgeCacheForTest() {
  knowledgeCache = null;
  knowledgeRateBuckets.clear();
}

function isKnowledgeRateLimited(ip, now) {
  const key = ip || "unknown";
  const recent = (knowledgeRateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= KNOWLEDGE_RATE_LIMIT) {
    knowledgeRateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  knowledgeRateBuckets.set(key, recent);
  return false;
}

export function sanitizeApprovedItems(rawItems) {
  const seen = new Set();
  const items = [];
  for (const raw of Array.isArray(rawItems) ? rawItems : []) {
    if (items.length >= 200 || !raw || typeof raw !== "object") continue;
    const item = {
      id: String(raw.id || "").slice(0, 64),
      question: String(raw.question || "").trim().replace(/^\[(?:\d{5}|chưa khai mã đơn vị) - [^\]]+\] —\s*/, "").slice(0, 500),
      keywords: String(raw.keywords || "").trim().slice(0, 500),
      guide: String(raw.guide || "").trim().slice(0, 5000),
      menu: String(raw.menu || "").trim().slice(0, 200),
      version: String(raw.version || "").trim().slice(0, 64),
    };
    if (!item.id || seen.has(item.id) || !item.question || !item.guide) continue;
    if ([item.question, item.keywords, item.guide, item.menu]
      .some((text) => text && containsSensitive(text))) continue;
    seen.add(item.id);
    items.push(item);
  }
  return items;
}

export async function handleKnowledge(request, env, now = Date.now(), fetchFn = fetch) {
  if (isKnowledgeRateLimited(request.headers.get("cf-connecting-ip"), now)) {
    return jsonResponse(429, { ok: false, error: "too_many_requests", items: [] });
  }
  if (knowledgeCache && now - knowledgeCache.at < KNOWLEDGE_CACHE_MS) {
    return jsonResponse(200, knowledgeCache.body,
      { "Cache-Control": "public, max-age=300" });
  }
  if (typeof env?.SHEET_WEBHOOK_URL !== "string" || !env.SHEET_WEBHOOK_URL
      || typeof env?.SHEET_SECRET !== "string" || !env.SHEET_SECRET) {
    return jsonResponse(503, { ok: false, error: "sheet_not_configured", items: [] });
  }
  try {
    const res = await fetchFn(env.SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.SHEET_SECRET, action: "listApproved" }),
    });
    const data = res.status === 200 ? await res.json().catch(() => null) : null;
    if (!data || data.ok !== true || !Array.isArray(data.items)) {
      return jsonResponse(502, { ok: false, error: "sheet_unavailable", items: [] });
    }
    const body = { ok: true, version: 1,
      items: sanitizeApprovedItems(data.items),
      updatedAt: new Date(now).toISOString() };
    knowledgeCache = { at: now, body };
    return jsonResponse(200, body, { "Cache-Control": "public, max-age=300" });
  } catch {
    return jsonResponse(502, { ok: false, error: "sheet_unavailable", items: [] });
  }
}

// ------------------------------------------------------------------ chính

export async function handleRequest(request, env) {
  const pathname = new URL(request.url).pathname;
  if (pathname === "/knowledge") {
    if (request.method !== "GET") {
      return jsonResponse(405, { ok: false, error: "method_not_allowed", items: [] });
    }
    return handleKnowledge(request, env);
  }
  if (request.method !== "POST") return jsonResponse(405, { error: "method_not_allowed" });

  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return jsonResponse(415, { error: "unsupported_media_type" });
  }
  const declaredLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: "payload_too_large" });
  }
  const rawBody = await request.arrayBuffer();
  if (rawBody.byteLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: "payload_too_large" });
  }
  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(rawBody));
  } catch {
    return jsonResponse(400, { error: "bad_request" });
  }
  const payloadKeys = payload && typeof payload === "object" && !Array.isArray(payload)
    ? Object.keys(payload) : [];
  const batchKeys = ["support", "items", "feedback", "knowledge"]
    .filter((key) => payloadKeys.includes(key));
  if (payloadKeys.length !== 2 || !payloadKeys.includes("version")
      || batchKeys.length !== 1) {
    return jsonResponse(400, { error: "bad_request" });
  }

  const now = Date.now();
  const ip = request.headers.get("cf-connecting-ip");
  if (batchKeys[0] !== "knowledge") {
    return handlePublicBatch(payload, env, now, ip);
  }

  // Kiến thức Admin dạy: giữ SYNC_CODE, không nhúng secret vào addon và
  // không mở endpoint công khai cho nội dung có thể thành tri thức.
  if (typeof env?.SYNC_CODE !== "string" || env.SYNC_CODE === "") {
    return jsonResponse(500, { error: "server_not_configured" });
  }
  const auth = request.headers.get("Authorization") || "";
  const bearer = /^Bearer\s+(.+)$/i.exec(auth.trim());
  if (!bearer || !(await timingSafeEqualText(bearer[1].trim(), env.SYNC_CODE))) {
    return jsonResponse(401, { error: "unauthorized" });
  }
  if (isRateLimited(ip, now)) {
    return jsonResponse(429, { error: "too_many_requests" });
  }
  const batch = payload.knowledge;
  if (payload.version !== 1 || !Array.isArray(batch)
      || batch.length < 1 || batch.length > MAX_KNOWLEDGE) {
    return jsonResponse(400, { error: "bad_request" });
  }
  const rejected = []; const valid = []; const seenIds = new Set();
  for (const raw of batch) {
    const rawId = raw && typeof raw === "object" ? raw.id : null;
    const safeId = typeof rawId === "string" && ID_RE.test(rawId) ? rawId : null;
    const result = validateKnowledge(raw, now);
    if (!result.knowledge) {
      rejected.push({ id: safeId, reason: result.reason });
      continue;
    }
    const item = result.knowledge;
    if (seenIds.has(item.id)) {
      rejected.push({ id: item.id, reason: "invalid" });
      continue;
    }
    seenIds.add(item.id);
    valid.push({ id: item.id, item, type: "knowledge", hash: item.id });
  }
  if (!valid.length) {
    return jsonResponse(200, { accepted: [], existing: [], rejected,
      channels: { github: 'not-configured', sheet: 'not-configured', telegram: 'not-configured' } });
  }
  const outcome = await notifyKnowledge(env, valid);
  return jsonResponse(200, { ...outcome, rejected });
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
