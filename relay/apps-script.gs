// HIS AI Support — Apps Script ghi Google Sheet lỗi/câu chưa có + phản hồi.
// Dán toàn bộ file này vào Apps Script gắn với Sheet của Admin (xem
// HUONG-DAN-TELEGRAM-SHEET.md). Khóa bí mật đặt trong Script Properties
// tên SHEET_SECRET — KHÔNG ghi khóa vào code này, không gửi qua chat.
// Relay Cloudflare gửi {secret, rows:[...]}; script kiểm khóa, khử trùng
// theo Mã ghi nhận, chống formula injection. 1.9.9: kiến thức Admin dạy
// upsert cùng mã (câu hỏi → hướng dẫn/hủy) vào đúng một dòng, giữ nguyên
// cột Admin/duyệt; Duyệt học vẫn Chưa duyệt cho tới khi Admin duyệt.

// Đúng cấu trúc Sheet đã tạo 17/12/2026: "HIS AI Support - Lỗi và câu
// chưa có hướng dẫn", tab "Ghi nhận", cột A:R (header/freeze/filter/
// dropdown đã đặt sẵn). spreadsheetId không phải secret:
// 1q78xPDwxBUoyeIyF6jmaQsahmwgCK62tdcAF_ubJ8Sg — khóa ghi vẫn chỉ ở
// Script Properties + Worker secret.
var HEADERS = ['Mã ghi nhận', 'Thời gian', 'Loại', 'Màn hình',
  'Nội dung lỗi / câu hỏi đã lọc', 'Mã MSG', 'Phiên bản addon',
  'Số lần gặp', 'Trạng thái', 'Hướng dẫn xử lý bổ sung',
  'Ghi chú Admin', 'Ngày xử lý', 'Từ khóa / câu hỏi mẫu',
  'Đường menu liên quan', 'Duyệt học', 'Người duyệt', 'Ngày duyệt',
  'Phiên bản kho kiến thức'];
// Mặc định dòng mới: Trạng thái=Mới, Duyệt học=Chưa duyệt. Chỉ dòng
// Duyệt học=Duyệt + có Hướng dẫn xử lý bổ sung mới đủ điều kiện
// học/phát hành sau kiểm trùng/lọc nhạy cảm; không tự đổi thành
// Đã phát hành khi chưa phát hành thật vào kho kiến thức.

function safeCell(value, maxLength) {
  var text = String(value == null ? '' : value).slice(0, maxLength || 1000);
  // Chống formula injection: ô bắt đầu = + - @ hoặc tab/CR thì thêm dấu '.
  if (/^[=+\-@\t\r]/.test(text)) return "'" + text;
  return text;
}

function cleanCell(value, maxLength) {
  var text = String(value == null ? '' : value).slice(0, maxLength || 1000);
  // Bỏ dấu ' chống formula injection khi đọc lại để phát hành.
  if (/^'[=+\-@\t\r]/.test(text)) text = text.slice(1);
  return text.trim();
}

// 1.9.12: chỉ dòng Duyệt học=Duyệt (cột O) + có Hướng dẫn (cột J) mới
// được phát hành cho addon. Admin chỉ cần điền J + đổi O; các cột còn
// lại hệ thống tự điền/để trống. Giới hạn 200 mục/lần lấy.
function approvedItemsFromValues(values) {
  var items = [];
  (values || []).forEach(function (row) {
    if (items.length >= 200) return;
    if (String(row[14] || '').trim() !== 'Duyệt') return;
    var guide = cleanCell(row[9], 5000);
    var question = cleanCell(row[4], 500);
    if (!guide || !question) return;
    items.push({
      id: cleanCell(row[0], 64),
      question: question,
      keywords: cleanCell(row[12], 500) || question,
      guide: guide,
      menu: cleanCell(row[13], 200) || cleanCell(row[3], 200),
      version: cleanCell(row[17], 64),
      approvedAt: cleanCell(row[16], 64)
    });
  });
  return items;
}

function doPost(e) {
  var out = function (obj) {
    return ContentService.createTextOutput(JSON.stringify(obj))
      .setMimeType(ContentService.MimeType.JSON);
  };
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var secret = PropertiesService.getScriptProperties().getProperty('SHEET_SECRET');
    if (!secret) return out({ ok: false, error: 'not-configured' });
    var body = JSON.parse(e.postData.contents || '{}');
    if (body.secret !== secret) {
      return out({ ok: false, error: 'unauthorized-or-bad-request' });
    }
    // 1.9.12: relay lấy kiến thức đã duyệt qua cùng kênh POST secret;
    // SHEET_SECRET không bao giờ ra tới addon.
    if (body.action === 'listApproved') {
      var approvedSheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Ghi nhận')
        || SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
      var values = approvedSheet.getLastRow() > 1
        ? approvedSheet.getRange(2, 1, approvedSheet.getLastRow() - 1, 18).getValues()
        : [];
      return out({ ok: true, items: approvedItemsFromValues(values) });
    }
    if (!Array.isArray(body.rows)
        || body.rows.length < 1 || body.rows.length > 50) {
      return out({ ok: false, error: 'unauthorized-or-bad-request' });
    }
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName('Ghi nhận')
      || SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    var rowById = {};
    if (sheet.getLastRow() > 1) {
      sheet.getRange(2, 1, sheet.getLastRow() - 1, 18).getValues()
        .forEach(function (values, index) {
          rowById[String(values[0])] = { row: index + 2, values: values };
        });
    }
    var added = 0, updated = 0, existing = 0, results = [];
    body.rows.forEach(function (row) {
      var id = String(row.hash || '');
      var isKnowledge = row.type === 'knowledge';
      // Câu/feedback khử trùng bằng hash 64 hex; kiến thức Admin và
      // Nhờ admin hỗ trợ khử trùng bằng mã ghi nhận của addon.
      var isSupport = row.kind === 'Nhờ admin hỗ trợ';
      var validId = (isKnowledge || isSupport)
        ? /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(id)
        : /^[0-9a-f]{64}$/.test(id);
      if (!validId) return;
      var found = rowById[id];
      if (!isKnowledge) {
        if (found) { existing++; results.push({ hash: id, action: 'existing' }); return; }
        var values = [id, safeCell(row.at),
          safeCell(row.type === 'feedback' ? 'Phản hồi'
            : (isSupport ? 'Nhờ admin hỗ trợ' : (row.kind === 'error' ? 'Lỗi' : 'Câu chưa có'))),
          safeCell(row.menu), safeCell(row.question, 500), safeCell(row.msgCode),
          safeCell(row.appVersion), Number(row.count) || 1, 'Mới', '', '', '', '',
          safeCell(row.menu), 'Chưa duyệt', '', '', ''];
        sheet.appendRow(values);
        rowById[id] = { row: sheet.getLastRow(), values: values };
        added++; results.push({ hash: id, action: 'added' });
        return;
      }
      var statuses = { 'Đang xử lý': true, 'Đã bổ sung hướng dẫn': true, 'Không xử lý': true };
      if (!statuses[row.status]) return;
      var question = safeCell(row.question, 500);
      var guide = safeCell(row.guide, 5000);
      var keywords = safeCell(row.keywords || row.question, 500);
      if (!found) {
        var newValues = [id, safeCell(row.at), 'Kiến thức Admin dạy', '', question, '',
          safeCell(row.appVersion), 1, row.status, guide, '', '', keywords, '',
          'Chưa duyệt', '', '', ''];
        sheet.appendRow(newValues);
        rowById[id] = { row: sheet.getLastRow(), values: newValues };
        added++; results.push({ hash: id, action: 'added' });
        return;
      }
      var current = found.values.slice();
      // Đã phát hành/duyệt là quyết định Admin: retry/hủy muộn không hạ
      // trạng thái, không ghi đè Ghi chú Admin, Người duyệt, Ngày duyệt,
      // Ngày xử lý hay Phiên bản kho kiến thức.
      if (current[8] === 'Đã phát hành') {
        existing++; results.push({ hash: id, action: 'existing' }); return;
      }
      var nextGuide = guide || current[9] || '';
      var unchanged = current[2] === 'Kiến thức Admin dạy'
        && current[4] === question && current[8] === row.status
        && current[9] === nextGuide && current[12] === keywords;
      if (unchanged) {
        existing++; results.push({ hash: id, action: 'existing' }); return;
      }
      current[1] = safeCell(row.at);
      current[2] = 'Kiến thức Admin dạy';
      current[4] = question;
      current[6] = safeCell(row.appVersion);
      current[7] = Number(current[7]) || 1;
      current[8] = row.status;
      current[9] = nextGuide;
      current[12] = keywords;
      if (!current[14]) current[14] = 'Chưa duyệt';
      sheet.getRange(found.row, 1, 1, 18).setValues([current]);
      found.values = current;
      updated++; results.push({ hash: id, action: 'updated' });
    });
    return out({ ok: true, added: added, updated: updated,
      existing: existing, results: results });
  } catch (err) {
    return out({ ok: false, error: 'server-error' });
  } finally {
    lock.releaseLock();
  }
}
