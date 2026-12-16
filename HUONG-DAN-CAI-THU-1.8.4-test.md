# Cài thử HIS AI 1.8.4-test

Bản này sửa nhận diện màn hình khi địa chỉ HIS khác tiền tố so với bản đồ, thêm các tab Tiếp nhận, đọc dự phòng menu/tab đang chọn, và câu kho chưa có sẽ tự chuyển AI đã cấu hình hoặc nói rõ AI chưa được cấu hình thay vì im lặng.

Không gửi khóa API, khóa truy cập hay dữ liệu bệnh nhân vào chat. Không chụp ô khóa.

## Cập nhật addon mà vẫn giữ cài đặt

1. Bấm đúp `HIS-AI-1.8.4.zip` để giải nén. Mở thư mục `HIS-AI` mới, phải thấy `manifest.json` ngay trong đó.
2. Tìm thư mục `HIS-AI` cũ Chrome đang chạy:
   - Mở `chrome://extensions` trong Chrome.
   - Bật **Developer mode** (Chế độ nhà phát triển) ở góc trên bên phải nếu chưa bật.
   - Trên thẻ **His 4.0 Chatbox Support**, dòng đường dẫn cho biết thư mục cũ đang ở đâu.
3. Mở thư mục `HIS-AI` mới, bấm **Command+A** rồi **Command+C**.
4. Mở đúng thư mục `HIS-AI` cũ, bấm **Command+V**, chọn **Replace / Ghi đè** nếu Mac hỏi. Cách này giữ cài đặt đã lưu trong Chrome.
5. Quay lại `chrome://extensions`, bấm mũi tên tròn **Reload** trên thẻ His 4.0 Chatbox Support, kiểm tra hiện **1.8.4-test / v1.8.4**.
6. **Bắt buộc tải lại tab HIS** (bấm mũi tên tròn tải lại trang, hoặc Command+R), vì phần addon cũ có thể còn nằm trong tab mở trước khi cập nhật. Đừng tải lại khi đang nhập dở dữ liệu chưa lưu.
7. Mở lại panel addon trên tab HIS.

Chỉ dùng **Load unpacked** chọn thư mục mới khi thật sự không tìm được thư mục cũ. Khi đó Chrome có thể coi là addon khác và cài đặt/khóa API cũ có thể không đi theo.

## Kiểm tra cấu hình AI

1. Trong panel, bấm bánh răng **Cài đặt**, xem phần AI còn chọn **API HIS trên Mac của tôi** không và ô khóa có dữ liệu không. Chỉ nhìn, không chụp hay gửi khóa.
2. Nếu ô khóa trống:
   - Mở thư mục `API HIS tren Mac`, mở `config.txt`.
   - Tìm dòng bắt đầu `HIS_API_ACCESS_KEY=`, chép **chỉ phần sau dấu bằng**.
   - Dán vào ô khóa truy cập trong Cài đặt của addon.
   - Địa chỉ API giữ `http://127.0.0.1:8787/v1/chat`, ô **Model để trống**, rồi lưu. Chrome hỏi quyền `127.0.0.1` thì cho phép.

## API Mac

Nếu API chưa chạy, hoặc chưa khởi động lại sau bản 0.1.2-test:

1. Bấm vào cửa sổ Terminal API đang chạy (nếu có), bấm **Control+C** để dừng.
2. Mở thư mục `API HIS tren Mac`, chạy lại `Chay-API-HIS.command`.
3. Giữ cửa sổ Terminal đó mở. Mac tắt/ngủ hoặc đóng Terminal thì API không trả lời.

## Checklist thử thật, không dùng hồ sơ bệnh nhân

1. **Tên màn hình:** ở Tiếp nhận, xem đầu panel có dạng “Đã kết nối HIS • tên chức năng” không.
2. Nếu vẫn “Chưa nhận diện màn hình”: mở **Screen Intelligence** trong addon và chụp phần đó gửi lại — cần thấy route an toàn và chữ khớp route / khớp tab / chưa khớp. Không chụp dữ liệu bệnh nhân.
3. **Đổi chức năng:** chuyển sang một chức năng HIS khác không có bệnh nhân, chờ vài giây, xem tên màn hình có cập nhật không.
4. **Hướng dẫn + Highlight:** gõ `cách tiếp nhận khám bệnh`, bấm Highlight nếu có và xem tam giác vàng có chỉ từng cấp menu không.
5. **Câu kho chưa có:** gõ một câu thử kho chưa có. Câu phải tự chuyển AI, hoặc báo rõ AI chưa được cấu hình/lỗi; sau đó mở hàng chờ câu chưa trả lời trong Cài đặt, xem câu có trong hàng chờ không.

Lưu ý: trung gian đồng bộ kho riêng chưa triển khai, nên hàng chờ hiện vẫn nằm trên máy này, chưa tự lên kho GitHub riêng. Popup lỗi chỉ xử lý trên máy, không gửi nguyên văn lên AI.
