# Cài thử HIS AI 1.8.3-test

Bản này thêm: đầu panel nhận diện màn hình HIS đang chạy, popup lỗi/cảnh báo tự đọc trên máy, câu kho chưa có tự chuyển AI đã cấu hình không còn hộp “Gửi lần này”, và câu kho chưa có vẫn được ghi vào hàng chờ kể cả AI trả được.

Không gửi khóa API, khóa truy cập hay dữ liệu bệnh nhân vào chat.

## Cập nhật addon mà vẫn giữ cài đặt và khóa API

1. Bấm đúp `HIS-AI-1.8.3.zip` để giải nén. Mở thư mục `HIS-AI` mới, phải thấy `manifest.json` ngay trong đó.
2. Tìm thư mục `HIS-AI` cũ Chrome đang chạy:
   - Mở `chrome://extensions` trong Chrome.
   - Bật **Developer mode** (Chế độ nhà phát triển) ở góc trên bên phải nếu chưa bật.
   - Trên thẻ **His 4.0 Chatbox Support**, dòng đường dẫn cho biết thư mục cũ đang ở đâu.
3. Mở thư mục `HIS-AI` mới, bấm **Command+A** rồi **Command+C**.
4. Mở đúng thư mục `HIS-AI` cũ, bấm **Command+V**, chọn **Replace / Ghi đè** nếu Mac hỏi. Cách này giữ cài đặt và khóa API đã lưu trong Chrome.
5. Quay lại `chrome://extensions`, bấm mũi tên tròn **Reload** trên thẻ His 4.0 Chatbox Support.
6. Kiểm tra thẻ addon hoặc đầu panel hiện **1.8.3-test / v1.8.3**. Đóng rồi mở lại panel addon trên tab HIS.

Chỉ dùng **Load unpacked** chọn thư mục mới khi thật sự không tìm được thư mục cũ. Khi đó Chrome có thể coi là addon khác, bạn có thể phải cấu hình lại AI/khóa truy cập và tắt bản cũ nếu còn. Không xóa hay di chuyển thư mục Chrome đang chạy.

## Trước khi thử AI: khởi động lại API Mac

API Mac 0.1.2-test đã được chép sang Mac trước đó, nhưng Terminal đang mở có thể vẫn chạy code cũ.

1. Bấm vào cửa sổ Terminal API đang chạy.
2. Bấm **Control+C** để dừng.
3. Mở thư mục `API HIS tren Mac`, chạy lại `Chay-API-HIS.command`.
4. Giữ cửa sổ Terminal đó mở. Mac tắt/ngủ hoặc đóng Terminal thì API không trả lời.

Không cần nhập lại khóa nếu bạn cập nhật bằng cách ghi đè đúng thư mục cũ ở trên.

## Checklist thử thật, không dùng hồ sơ bệnh nhân

1. **Tên màn hình:** mở panel trên HIS, xem đầu panel có dạng “Đã kết nối HIS • tên chức năng” không. Nếu ghi “Chưa nhận diện màn hình”, chụp đầu panel gửi lại.
2. **Đổi chức năng:** chuyển sang một chức năng HIS khác không có bệnh nhân, chờ vài giây, xem tên màn hình trên đầu panel có cập nhật không.
3. **Hướng dẫn + Highlight:** gõ `cách tiếp nhận khám bệnh`. Bot phải trả từng bước; nếu có nút Highlight, bấm nút đó và xem tam giác vàng có chỉ từng cấp menu không.
4. **Popup lỗi:** chỉ thử khi có popup lỗi/cảnh báo an toàn, không dữ liệu bệnh nhân. Bot phải tự hiện lỗi và hướng dẫn, hoặc nói chưa có hướng dẫn khớp; một popup chỉ hiện một lần, không lặp. Không cố tạo lỗi trên hồ sơ thật.
5. **Câu kho chưa có:** gõ `cách làm zzzqqq wwwxxx`. Câu này phải tự chuyển AI đã cấu hình, không hiện hộp xác nhận “Gửi lần này”. Sau đó mở phần hàng chờ câu chưa trả lời trong Cài đặt, xem câu có trong hàng chờ không, kể cả AI trả được hay báo lỗi.

Lưu ý: trung gian đồng bộ kho riêng chưa triển khai, nên hàng chờ hiện vẫn nằm trên máy này, chưa tự lên kho GitHub riêng. Popup lỗi chỉ xử lý trên máy, không gửi nguyên văn lên AI.
