# Cài thử HIS AI 1.8.7-test

Bản này gồm thông báo bản mới một dòng, gợi ý tối đa 5 menu thật khi câu chưa rõ hoặc kho chưa có, nút Sao chép / Trả lời / Gửi AI / Phản hồi dưới bong bóng chat, và giao diện Admin màu hổ phách-đỏ sau khi xác thực. Đây là bản test, chưa nghiệm thu trên HIS thật.

Không gửi khóa API, khóa truy cập hay dữ liệu bệnh nhân vào chat. Không chụp ô khóa. Không dùng hồ sơ bệnh nhân thật để thử.

## Cập nhật addon mà vẫn giữ cài đặt

1. Mở thư mục `His AI Support` trên Mac, bấm đúp `HIS-AI-1.8.7.zip` để giải nén. Mở thư mục `HIS-AI` mới, phải thấy `manifest.json` ngay trong đó.
2. Tìm thư mục `HIS-AI` cũ Chrome đang chạy:
   - Mở `chrome://extensions` trong Chrome.
   - Bật **Developer mode** (Chế độ nhà phát triển) ở góc trên bên phải nếu chưa bật.
   - Trên thẻ **His 4.0 Chatbox Support**, dòng đường dẫn cho biết thư mục cũ đang ở đâu.
3. Mở thư mục `HIS-AI` mới, bấm **Command+A** rồi **Command+C**.
4. Mở đúng thư mục `HIS-AI` cũ, bấm **Command+V**, chọn **Replace / Ghi đè** nếu Mac hỏi. Cách này giữ cài đặt đã lưu trong Chrome.
5. Quay lại `chrome://extensions`, bấm mũi tên tròn **Reload** trên thẻ His 4.0 Chatbox Support, kiểm tra hiện **1.8.7-test / v1.8.7**.
6. **Bắt buộc tải lại tab HIS** (mũi tên tròn tải lại trang, hoặc Command+R), vì phần addon cũ có thể còn nằm trong tab mở trước khi cập nhật. Đừng tải lại khi đang nhập dở dữ liệu chưa lưu.
7. Mở lại panel addon trên tab HIS.

Chỉ dùng **Load unpacked** chọn thư mục mới khi thật sự không tìm được thư mục cũ. Khi đó Chrome có thể coi là addon khác và cài đặt/khóa API cũ có thể không đi theo.

## Checklist thử, không dùng hồ sơ thật

1. **Đầu panel:** phải hiện v1.8.7 và trạng thái kết nối HIS.
2. **Nhận diện màn hình:** ở Tiếp nhận, xem đầu panel có tên chức năng không. Nếu vẫn “Chưa nhận diện màn hình”, mở **Screen Intelligence** và chụp phần đó (route an toàn + cách khớp), không chụp dữ liệu bệnh nhân.
3. **Highlight:** gõ `cách tiếp nhận khám bệnh`, bấm Highlight nếu có, xem tam giác vàng có chỉ từng cấp menu không; thử cả Tự mở nếu an toàn.
4. **Gợi ý menu:** gõ `xét nghien`, xem có gợi ý menu thật tối đa 5 mục không, bấm một mục xem có hướng dẫn/vị trí kèm Highlight không.
5. **Nút bong bóng:** dưới một câu trả lời, thử Sao chép, Trả lời (trích dẫn hiện trên ô nhập), Phản hồi (chọn một loại, xem trước rồi lưu). Gửi AI chỉ thử bằng câu giả, không dữ liệu bệnh nhân.
6. **Màu Admin:** mở phiên Admin như thường lệ, sau khi nhập mã Authenticator đúng giao diện phải đổi màu hổ phách-đỏ, có chữ ADMIN và đồng hồ đếm ngược; bấm Khóa phải về màu thường.

Lưu ý: relay đồng bộ kho riêng chưa triển khai, nên phản hồi và câu chưa trả lời hiện vẫn nằm hàng chờ trên máy này, chưa tự lên kho GitHub riêng. Popup lỗi chỉ xử lý trên máy, không gửi nguyên văn lên AI. API Mac/Gemini thật chưa chứng minh ổn định.
