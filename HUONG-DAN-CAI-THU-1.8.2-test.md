# Cài thử HIS AI 1.8.2-test và API Mac

Giữ cửa sổ Terminal API đang chạy. Không gửi khóa nào vào chat.

## Cập nhật addon
1. Bấm đúp `HIS-AI-1.8.2.zip` để giải nén, mở thư mục `HIS-AI` và thấy `manifest.json` ngay trong đó.
2. Nếu Chrome đang chạy addon từ thư mục `HIS-AI` cũ: mở thư mục mới, bấm Command+A, Command+C; mở thư mục cũ, Command+V và chọn Replace/Ghi đè. Cách này giữ cài đặt.
3. Mở `chrome://extensions`, bấm mũi tên tròn Reload trên thẻ His 4.0 Chatbox Support. Kiểm tra hiện **1.8.2-test**.
4. Nếu không biết thư mục cũ: ở `chrome://extensions`, bật Developer mode, bấm Load unpacked, chọn thư mục `HIS-AI` mới; tắt bản cũ nếu còn. Không xóa/di chuyển thư mục đã chọn.

## Nối API
1. Mở addon → Cài đặt → AI hỗ trợ thêm → Cấu hình AI hỗ trợ thêm.
2. Nhà cung cấp: **API HIS trên Mac của tôi**. Giữ Endpoint `http://127.0.0.1:8787/v1/chat`.
3. Mở `config.txt` trên Mac, tự chép phần sau dấu bằng của `HIS_API_ACCESS_KEY` vào ô API key / khóa truy cập API Mac. Không dùng khóa Gemini/Groq ở ô này.
4. Bấm **Lưu cấu hình AI**; Chrome hỏi quyền địa chỉ 127.0.0.1 thì cho phép.

## Thử hai câu
1. `cập nhật XML` — kho đã có, bot trả từ kho, không hiện hộp gửi AI.
2. `cách làm zzzqqq wwwxxx` — câu miss an toàn đã xác minh bằng test, không dữ liệu bệnh nhân. Đọc hộp xem trước, tick xác nhận, bấm Gửi lần này. Đây mới là lúc kiểm tra Gemini/Groq thật; AI có thể nói chưa biết, điều cần xem là có đáp án hay báo AI chưa trả lời được.
