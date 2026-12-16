# AGENTS.md — Đọc file này trước khi làm HIS AI Support

Cập nhật: 16/12/2026. Bản chuẩn hiện tại trong repo: **1.8.5-test** (bản test, KHÔNG phải production, chưa nghiệm thu HIS thật). Đọc thêm `README.md` để biết chi tiết và lịch sử.

## Dự án là gì

Chrome Extension (Manifest V3, Side Panel) hỗ trợ nhân viên dùng HIS VNPT: trả lời hướng dẫn thao tác theo từng bước ngắn, xử lý lỗi, Highlight/Tự mở menu. Chỉ hỗ trợ vận hành phần mềm, không tư vấn/quyết định lâm sàng.

## Kiến trúc hiện tại

- `extension/` — addon 1.8.5-test. Kho kiến thức trên máy trả lời trước (ý định, FAQ, KB, mã MSG, bản đồ menu). Câu kho chưa có (miss thật, đủ điều kiện) được **ghi hàng chờ trên máy trước**, rồi **tự chuyển AI đã cấu hình**, không hộp xác nhận từng lần. Chặn câu Admin/cấu hình/hệ thống/lâm sàng/nghi dữ liệu bệnh nhân/bí mật. Popup lỗi chỉ xử lý cục bộ, không gửi AI, không lưu nguyên văn. Highlight/Tự mở chỉ điều hướng menu, không chọn hồ sơ, không bấm nút nghiệp vụ.
- `mac-api/` — API riêng chạy trên Mac chủ dự án (0.1.2-test, Node stdlib, chỉ `127.0.0.1:8787`): Gemini chính, Groq dự phòng. Payload chỉ `version + question`. `config.txt` chứa khóa, chỉ nằm trên Mac, tuyệt đối không đưa vào repo. Tối đa 4 câu AI cùng lúc, chưa hàng chờ/tự thử lại, máy khác chưa gọi được (chưa HTTPS/tunnel).
- `relay/` — trung gian Cloudflare cho câu chưa trả lời, **chưa triển khai, chưa token**. Kho riêng `his-ai-support-private` có tồn tại nhưng hàng chờ vẫn chỉ trên máy người hỏi.
- `tests/` — test dữ liệu giả/mock. `docs/` — tài liệu đã làm sạch, gồm `BAN-DO-MENU-HIS.md`.
- Admin Authenticator (TOTP) **chỉ che giao diện**: nội dung Admin dạng rõ trong source công khai này, ai cũng đọc được. Không gọi đó là bảo mật. Kho Admin mã hóa đã bị chủ dự án hủy 14/12/2026, không tự làm lại.
- **Logo/PNG sau khi clone (bắt buộc):** PNG là định dạng đúng, GitHub chứa PNG bình thường; lỗi mất logo là đường đẩy GitHub connector của Muse chỉ nhận file text UTF-8, không binary. Repo kèm `assets/logo-base64.json` + `scripts/tao-logo-png.js`; chạy một lệnh `node scripts/tao-logo-png.js` để tạo lại đúng 5 PNG (icon 16/32/48/128 + logo 512) vào `extension/` trước khi Load unpacked.

## Đã làm tới đâu

- 1.7.0 (15/12/2026, bản GitHub trước đợt này): FAQ 946 mục thô, BOT-01..22; audit thấy Highlight bị nuốt, học liệu Admin lộ, đọc màn hình rộng, thiếu PNG, không test.
- 1.8.0-test: sửa Highlight/cổng Admin/đọc màn hình hẹp/API key theo provider, ghép hàng chờ câu chưa trả lời + relay local, nhịp "Đang suy nghĩ…" khoảng 1,5 giây. FAQ đo lại: 925 lập chỉ mục, 857 tới được bằng khóa duy nhất, 68 trùng cả tiêu đề.
- 1.8.1-test: tự tiêm content script khi tab mở trước khi cài, trạng thái kết nối thật, bỏ chữ cứng vị trí, câu ngắn mơ hồ hỏi lại, logo mới.
- 1.8.2-test: chào hỏi, chống lặp bong bóng (bộ gõ tiếng Việt), bỏ thẻ "chưa rõ" thừa, thanh điều hướng tự tắt 2 giây, lựa chọn API HIS trên Mac.
- 1.8.3-test: bỏ hộp "Gửi lần này" (miss tự chuyển AI), nhận diện màn hình ở đầu panel, popup lỗi mặc định tự đọc cục bộ, miss ghi hàng chờ trước AI kể cả AI trả được.
- 1.8.4-test: nhận diện màn hình chịu route khác tiền tố + tab Tiếp nhận + dự phòng menu/tab đang chọn, Screen Intelligence hiện route an toàn và cách khớp, chờ nạp cài đặt AI, AI chưa cấu hình thì báo rõ.
- 1.8.5-test (16/12/2026): logo HIS CHAT mới chủ dự án gửi (icon cắt biểu tượng robot + dấu thập, logo đầy đủ có chữ), kèm bản base64 + script khôi phục PNG trong repo để clone không mất logo. Không đổi hành vi nghiệp vụ so với 1.8.4.
- Test giả/mock chạy lại 16/12/2026: `node tests/run-tests.js` **127 đạt, 0 fail**; `node tests/test-mac-api.js` **36 đạt, 0 fail**. Đây là test giả, không phải bằng chứng HIS thật.

## CHƯA chứng minh trên HIS thật — không được nói đã xong

- Nhận diện màn hình 1.8.4/1.8.5 (1.8.3 cài thật 15/12 vẫn "Chưa nhận diện màn hình" ở Tiếp nhận; 1.8.4 chưa có kết quả thật).
- Tam giác Highlight 3 cấp, Tự mở, popup lỗi thật, selector form/popup/icon/iframe VNPT.
- Gemini trả lời thật: log thật 15/12 `gemini=timeout groq=not-configured` (khoảng 20 giây); sáng 16/12 API cũ còn chiếm cổng 8787 (`EADDRINUSE`) nên bản API mới chưa chạy lại. Groq chưa cấu hình.
- Máy khác dùng chung API, HTTPS/tunnel, Cloudflare relay, đồng bộ kho riêng, form chi tiết cần hồ sơ TEST/giả.

## Việc tiếp theo, theo thứ tự

1. Cài/thử 1.8.5 (hành vi như 1.8.4) trên Chrome/HIS thật, tải lại tab HIS sau cập nhật; nếu chưa nhận diện, lấy ảnh Screen Intelligence (route an toàn + khớp route/tab/chưa khớp).
2. Dừng API cũ chiếm cổng 8787, chạy lại API, thử câu miss, lấy dòng log `POST /v1/chat`.
3. Nếu vẫn timeout: rút timeout xuống khoảng 8 giây, cấu hình Groq dự phòng (chủ dự án tự điền khóa).
4. Thử Highlight/Tự mở/popup trên HIS thật, không dùng hồ sơ bệnh nhân thật.
5. Triển khai relay kho riêng; sau đó mới bàn máy khác/HTTPS.

## Quy tắc bắt buộc cho mọi agent

- Tiếng Việt. Hướng dẫn người dùng theo từng bước ngắn, không đưa một đống tài liệu. Chủ dự án không biết lập trình: hướng dẫn kỹ thuật từng bước, không bỏ qua thao tác lưu/mở/giải nén/ghi đè/cấp quyền.
- Không bịa menu, nút, route, mã lỗi. Không tìm thấy thì nói thẳng. Test giả/mock/web giả lập không thay test Chrome/HIS/API thật; luôn nói rõ bằng chứng loại nào.
- Không đọc toàn trang HIS, bảng/dòng bệnh nhân, giá trị ô, cookie, mật khẩu, session token, storage xác thực. Không gửi dữ liệu bệnh nhân, popup nguyên văn, route hay hồ sơ lên AI. Chỉ allowlist hẹp: route sạch, nhãn menu/tab đang chọn, popup/alert/validation, nhãn trường lỗi.
- Phân biệt **cấu hình** (tham số/tài khoản kết nối/API/phân quyền, chỉ Admin) với **thao tác** hằng ngày. Người thường không nhận nội dung cấu hình.
- Mỗi thay đổi hành vi nâng số phiên bản. Cập nhật `README.md` + `AGENTS.md` + `version.json` cùng đợt với code, để agent sau không phải hỏi lại.
- Nêu riêng trạng thái từng bản sao: Chrome thật / local / web kiểm tra / Mac / GitHub công khai / kho riêng. Các bản sao đã nhiều lần lệch nhau.
- Không đóng gói, không đẩy Git khi chưa được chủ dự án yêu cầu. ZIP cài đặt chỉ addon, tên ngắn kiểu `HIS-AI-1.8.4.zip`, một thư mục `HIS-AI/` có `manifest.json` ở gốc. Đồng bộ web kiểm tra trước, đóng gói sau khi được yêu cầu.
- Không ghi secret/token/API key/mật khẩu/CCCD/dữ liệu bệnh nhân/tên Admin dạng rõ/tên cơ sở hay tài khoản từ ảnh thật/đường dẫn cá nhân vào repo, test hay tài liệu. Không hỏi hay dán khóa thay chủ dự án.
- Không tự tạo kho Admin mã hóa, không tự chốt quyết định production còn mở (Drive/RAG/danh tính/cách ly cơ sở/fine-tuning).

## Cài đặt, chạy API, chạy test

- Sau khi clone repo: chạy `node scripts/tao-logo-png.js` trước (tạo lại 5 PNG logo/icon), rồi mới Load unpacked `extension/`.
- Addon: giải nén ZIP chỉ-addon, ghi đè nội dung `HIS-AI` mới lên đúng thư mục `HIS-AI` cũ Chrome đang chạy (xem đường dẫn trong `chrome://extensions`, Developer mode), bấm Reload, **tải lại tab HIS** (Command+R, không làm khi đang nhập dở), mở lại panel. Load unpacked thư mục mới có thể làm mất cài đặt/khóa API cũ.
- API Mac: xem `mac-api/HUONG-DAN-API-MAC.md`. API cũ còn chiếm cổng 8787 (`EADDRINUSE`) thì dừng bản cũ trước (Control+C ở cửa sổ cũ, hoặc `kill $(lsof -ti tcp:8787)`), rồi chạy lại `Chay-API-HIS.command` và giữ Terminal mở.
- Test: `node tests/run-tests.js` và `node tests/test-mac-api.js` (dữ liệu giả/mock, không gọi AI thật).

Kho công khai đã đổi tên ngày 16/12/2026 thành `his-chatbot` (https://github.com/Vinhdo5885/his-chatbot); link cũ tự chuyển hướng. Kho riêng giữ nguyên tên.
