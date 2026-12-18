# Cài thử HIS AI 1.8.9-test

Bản test, chưa production, chưa Release, chưa nghiệm thu trên Chrome/HIS thật. Không gửi khóa API, khóa truy cập hay dữ liệu bệnh nhân vào chat. Không dùng hồ sơ bệnh nhân thật để thử.

## Cập nhật addon mà vẫn giữ cài đặt

1. Bấm đúp `HIS-AI-1.8.9.zip` để giải nén. Mở thư mục `HIS-AI` mới, phải thấy `manifest.json` ngay trong đó.
2. Mở `chrome://extensions`, bật **Developer mode** nếu chưa bật. Trên thẻ **His 4.0 Chatbox Support**, xem đường dẫn thư mục `HIS-AI` cũ Chrome đang chạy.
3. Mở thư mục `HIS-AI` mới, bấm **Command+A** rồi **Command+C**.
4. Mở đúng thư mục `HIS-AI` cũ, bấm **Command+V**, chọn **Replace / Ghi đè** nếu Mac hỏi.
5. Quay lại `chrome://extensions`, bấm mũi tên tròn **Reload**, kiểm tra hiện **1.8.9-test / v1.8.9**.
6. **Tải lại tab HIS** bằng Command+R, không làm khi đang nhập dở dữ liệu chưa lưu.
7. Mở lại panel addon trên tab HIS.

Chỉ dùng **Load unpacked** chọn thư mục mới khi không tìm được thư mục cũ; khi đó cài đặt/khóa API cũ có thể không đi theo.

## Checklist thử an toàn

1. Đầu panel hiện v1.8.9 và trạng thái kết nối HIS.
2. Gõ `tiếp nhận khám bệnh`: phải ra Bước 1–5, không chồng gợi ý menu.
3. Bấm Highlight nếu có, xem tam giác có chỉ từng cấp menu không.
4. Gõ `duyệt bảo hiểm ở đâu`: phải ra Bước 1–2 và nói chưa có hướng dẫn trong form.
5. Mở Cài đặt: người thường chỉ thấy Cấu hình hỗ trợ.
6. Không mở hồ sơ thật, không bấm nút nghiệp vụ để thử addon.
