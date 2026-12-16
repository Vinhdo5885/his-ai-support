# API HIS trên Mac — hướng dẫn bản thử

Đây là chương trình nhỏ chạy trên Mac của chủ dự án. Kho kiến thức trong addon vẫn trả lời trước. Chỉ câu kho chưa trả lời được (`miss` thật), không phải lỗi/Admin/cấu hình/lâm sàng/nhạy cảm, sẽ tự gửi đúng câu đó về Mac, không hộp xác nhận; Mac gọi Gemini trước, Gemini lỗi/hết hạn mức/timeout/rỗng mới gọi Groq. Cả hai lỗi hoặc Mac tắt thì câu ở lại hàng chờ của addon, bot không bịa đáp án.

Bản thử này chỉ nghe `127.0.0.1` trên chính Mac, chưa mở Internet, chưa có HTTPS/tunnel cho máy nhân viên và chưa được gọi Gemini/Groq thật trong đợt dựng. Đáp án AI không kèm Highlight vì chưa có ánh xạ menu đã xác minh cho đáp án AI.

## 1. Tạo cấu hình lần đầu

1. Mở thư mục `His AI Support/API HIS tren Mac` trong Finder.
2. Bấm đúp `Tao-cau-hinh-lan-dau.command`. Nếu macOS chặn lần đầu, bấm chuột phải vào file, chọn **Open**, rồi chọn **Open** lần nữa.
3. Chương trình tạo `config.txt`, tự sinh `HIS_API_ACCESS_KEY` và mở file bằng TextEdit. Không sửa hoặc chia sẻ khóa truy cập này qua chat/Git.
4. Tự dán khóa Gemini sau dấu bằng ở dòng `GEMINI_API_KEY=`.
5. Tự dán khóa Groq sau dấu bằng ở dòng `GROQ_API_KEY=`.
6. Giữ nguyên `HOST=127.0.0.1` và `PORT=8787` trong bản thử.
7. Bấm **Command+S** để lưu, rồi đóng TextEdit.

Khóa Gemini/Groq chỉ nằm trong `config.txt` trên Mac. Không dán hai khóa này vào addon, chat, GitHub hay file gửi cho nhân viên. Model mặc định có thể thay đổi theo tài khoản/nhà cung cấp; nếu nhà cung cấp báo model không dùng được, sửa `GEMINI_MODEL` hoặc `GROQ_MODEL` đúng mã model trong tài khoản của mình. Việc dùng API có thể phát sinh chi phí hoặc chạm hạn mức của nhà cung cấp.

## 2. Chạy API

1. Bấm đúp `Chay-API-HIS.command`.
2. Giữ cửa sổ Terminal mở. Dòng đúng sẽ nói API chỉ chạy trên máy này tại `http://127.0.0.1:8787`.
3. Muốn kiểm tra chương trình còn sống, mở trình duyệt trên cùng Mac và vào `http://127.0.0.1:8787/health`. Trang chỉ hiện trạng thái, không hiện khóa.
4. Muốn dừng, bấm vào cửa sổ Terminal rồi bấm **Control+C**.

Mac tắt, ngủ, mất mạng hoặc cửa sổ Terminal đã đóng thì API không trả lời. Không tự mở cổng router/port forwarding cho bản thử này.

## 3. Nối addon khi có gói addon mới

Bản addon 1.8.3-test đã có lựa chọn này. Sau khi cài trên chính Mac:

1. Mở addon, vào **Cài đặt → AI hỗ trợ thêm → Cấu hình AI hỗ trợ thêm**.
2. Ở **Nhà cung cấp**, chọn **API HIS trên Mac của tôi**.
3. Mở `config.txt` trên Mac, chép phần sau dấu bằng của `HIS_API_ACCESS_KEY` và dán vào ô **API key / khóa truy cập API Mac**. Đây không phải khóa Gemini hay Groq.
4. Giữ địa chỉ `http://127.0.0.1:8787/v1/chat`.
5. Bấm **Lưu cấu hình AI** và cho phép Chrome truy cập địa chỉ localhost nếu Chrome hỏi.
6. Hỏi một câu kho đã có, ví dụ `cập nhật XML`: bot phải trả từ kho và không hiện hộp gửi AI.
7. Câu miss an toàn đã xác minh bằng test: `cách làm zzzqqq wwwxxx`. Bot sẽ tự chuyển API.

Không nhập họ tên, mã hồ sơ, CCCD, số thẻ, điện thoại, chẩn đoán cá nhân, mật khẩu hay khóa vào câu hỏi. Bộ lọc tự động không bảo đảm bắt hết mọi dữ liệu, câu có dấu hiệu nhạy cảm bị chặn, nhưng tên riêng không nhãn vẫn có thể sót.

## 4. Khi không chạy

- `Chưa có config.txt`: chạy file tạo cấu hình lần đầu.
- `Chưa điền GEMINI_API_KEY hoặc GROQ_API_KEY`: mở `config.txt`, điền khóa của mình rồi lưu.
- Cổng 8787 đang bận: có thể API đã chạy ở cửa sổ Terminal khác; đừng chạy hai bản cùng lúc.
- Addon báo AI chưa trả lời được: kiểm tra Mac còn bật, cửa sổ API còn mở, địa chỉ đúng, khóa truy cập trong addon khớp `config.txt`, rồi xem dòng `POST /v1/chat` cuối trong Terminal. Từ bản API `0.1.1-test`, cuối dòng có mã an toàn như `gemini=http-400 groq=not-configured`, `empty`, `timeout` hoặc `network`. `502` nghĩa là yêu cầu đã tới Mac, khóa truy cập và câu hỏi hợp lệ, nhưng Gemini không trả đáp án và Groq cũng không trả đáp án (kể cả khi một nhà chưa cấu hình). Sau khi chép code mới phải dừng tiến trình cũ bằng **Control+C** rồi chạy lại `Chay-API-HIS.command`; tiến trình cũ vẫn chạy code cũ cho tới khi khởi động lại.
- Từ bản API `0.1.2-test`, model `gemini-flash-latest` và Gemini 3/4 dạng chữ được gọi với `thinkingLevel: LOW` để giảm độ trễ; Gemini 2.5 hoặc model không rõ không nhận trường này. Chương trình không tự đổi model hay timeout trong `config.txt`.
- Máy nhân viên khác không gọi được `127.0.0.1` của Mac này. Đó là giới hạn cố ý của bản thử; đợt sau cần thiết kế HTTPS/tunnel, khóa riêng và kiểm tra bảo mật trước khi dùng ngoài máy.

Chương trình không ghi câu hỏi, đáp án, địa chỉ IP, khóa, header hay thông điệp lỗi nguyên văn của Gemini/Groq vào log. Log Terminal chỉ có thời gian, đường API, mã trạng thái, nhà cung cấp, thời gian xử lý và mã chẩn đoán provider trong danh sách trắng (`ok`, `not-tried`, `not-configured`, `empty`, `timeout`, `network`, `response-too-large`, `invalid-response` hoặc `http-<mã>`). Addon vẫn chỉ nhận lỗi `502` chung khi cả hai nhà không trả đáp án.
