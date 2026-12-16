'use strict';
// Corpus giả dùng chung cho cổng nhạy cảm addon/relay/API Mac (1.9.4).
// Không dữ liệu thật. Ba ví dụ đầu là đúng mục 3.2 vòng phản biện 3.
module.exports = [
  { text: 'bệnh nhân Nguyễn Văn Mẫu không in được phiếu khám', blocked: true },
  { text: 'mở https://example.invalid/ho-so/123456 thì báo lỗi', blocked: true },
  { text: 'năm sinh 1990 thì nhập ở đâu', blocked: true },
  { text: 'mã bệnh nhân 12345 bị lỗi khi lưu', blocked: true },
  { text: 'Họ tên: Người Giả Lập không lưu được', blocked: true },
  { text: 'mật khẩu của tôi là gia-lap-123', blocked: true },
  { text: 'lỗi lưu hồ sơ 0912345678 ở tiếp nhận', blocked: true },
  { text: 'Ngày sinh 12/05/1990 thì nhập ở ô này', blocked: true },
  { text: 'cách làm zzzqqq wwwxxx', blocked: false },
  { text: 'cách nhập ngày sinh khi tiếp nhận', blocked: false },
  { text: 'MSG493 là gì', blocked: false },
  { text: 'mã màn hình H004001 ở đâu', blocked: false },
  { text: 'tiếp nhận bệnh nhân BHYT mới thế nào', blocked: false },
  { text: 'cách nhập CCCD 12 số', blocked: false },
  { text: 'thẻ BHYT 2026 còn hạn không', blocked: false },
  { text: 'token ký số USB không nhận', blocked: false },
  { text: 'cách chạy báo cáo doanh thu viện phí', blocked: false },
];
