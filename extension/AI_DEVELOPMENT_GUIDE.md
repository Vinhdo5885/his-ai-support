# AI Development Guide — His 4.0 Chatbox Support

> **Cập nhật v1.2.0 (2026-12-14, bản kiểm tra) — phần này thay thế mọi mô tả trái ngược bên dưới:** popup watcher mặc định TẮT và không bao giờ tự gọi AI; mọi lần gửi AI qua preview sửa được + xác nhận từng lần (hủy = không fetch); không đọc tên đăng nhập; Tự mở chỉ bấm vùng menu/điều hướng, không fallback đổi URL; Highlight có SVG tam giác vàng dấu ! (overlay, pointer-events none); Gemini key ở header `x-goog-api-key`; custom endpoint HTTPS + chờ cấp quyền; KB 534 mục/101 route giữ nguyên. Chưa test HIS thật, chưa production.

Tài liệu này dành cho AI/lập trình viên tiếp tục phát triển addon. Đọc hết trước khi sửa code.

## 1. Sản phẩm và phạm vi bắt buộc

- Tên addon: **His 4.0 Chatbox Support**. Không dùng chữ "AI" trong tên/branding/giao diện người dùng cuối để tránh hiểu nhầm. Cấu hình AI hỗ trợ thêm chỉ nằm trong dropdown bánh răng.
- Addon Chrome riêng cho chatbot hướng dẫn sử dụng VNPT HIS 4.0. Không gộp vào addon His 4.0 QL Người dùng (Reset mật khẩu/Thêm nhóm) trừ khi chủ dự án yêu cầu rõ.
- Chỉ hỗ trợ thao tác người dùng cuối. Không trả lời cấu hình hệ thống, tài khoản/phân quyền, quản trị hệ thống. Câu hỏi quên mật khẩu/không đăng nhập được: hướng dẫn liên hệ quản trị đơn vị/IT.
- Lỗi hệ thống (server, kết nối, timeout, HTTP 500-504, database...): hướng dẫn liên hệ VNPT hỗ trợ, gửi ảnh popup, thao tác đang làm và thời gian xảy ra lỗi.
- Không tự click Lưu/Xóa/Duyệt/In/Gửi, không sửa hồ sơ HIS, không đọc giá trị trường nhập/dữ liệu bệnh nhân. Chỉ đọc nhãn giao diện, dấu * bắt buộc, popup đã ẩn số dài/email, tên đăng nhập hiển thị và route/menu.
- Không bịa đường dẫn menu, route, tên trường hay quy trình. Chỉ dùng dữ liệu trong kho kiến thức/bản đồ menu hoặc giao diện đã kiểm chứng.

## 2. Cấu trúc thư mục

- `manifest.json` — Manifest V3, tên/phiên bản/quyền. Quyền hiện có: `sidePanel`, `tabs`, `storage`; host `https://*.vnpthis.vn/*` và các API AI tùy chọn.
- `sidepanel.html` — khung chat chính, dropdown cấu hình bánh răng, CSS. Màn hình chính ưu tiên khung chat lớn; cấu hình nằm trong dropdown.
- `chatbot.js` — logic chat, tìm kiếm kho kiến thức, trình bày câu trả lời theo bước, nhận diện màn hình, hướng dẫn nhập liệu, popup, điều hướng highlight/tự mở, AI tùy chọn.
- `chatbot-kb.js` — kho kiến thức `CHATBOT_DOCS` (mảng JSON một dòng, mỗi mục `{title, answer, source}`). Không sửa tay tùy tiện; ưu tiên thêm nguồn vào `sources/` rồi chạy `build_kb.py`, hoặc thêm mục có cấu trúc rõ và kiểm tra cú pháp.
- `highlight.js` — content script trên `*.vnpthis.vn`: nút chat nổi, highlight menu từng bước, đọc popup, đọc tên đăng nhập, phân tích cấu trúc màn hình (chỉ đếm/nhãn, không lấy giá trị nhập).
- `background.js` — service worker mở Side Panel.
- `sources/` — nguồn gốc: `menu-map.json` (101 chức năng người dùng cuối), các `google-doc-*.json`, `report-print-guide.json`, `form-tiep-nhan-kham-benh.json`. Không đóng gói `sources/` và `build_kb.py` vào ZIP phát hành.
- `build_kb.py` — gộp nguồn vào `chatbot-kb.js`, có registry `GOOGLE_DOCS`, chạy lại được (idempotent theo nguồn đã đăng ký).
- `README.md` — giới thiệu cho người dùng/người cài đặt. Cập nhật mỗi phiên bản.
- `AI_DEVELOPMENT_GUIDE.md` — file này, giữ trong ZIP để AI khác tiếp tục phát triển.

## 3. Tính năng hiện có (v1.1.4)

- Khung chat Side Panel + nút chat nổi thu nhỏ/tự ẩn khi thao tác HIS.
- Kho kiến thức nội bộ, tìm không dấu, ưu tiên đúng chủ đề, nhãn nguồn, mục liên quan.
- Bản đồ menu 101 chức năng người dùng cuối (Ngoại trú, Viện phí/BHYT, CLS, Nội trú, Điều trị ngoại trú, Dược, Báo cáo, Hồ sơ bệnh án). Danh mục/Quản trị/cấu hình bị loại theo phạm vi.
- Cách chỉ đường: Highlight menu từng bước hoặc Tự mở chức năng (bấm qua từng cấp menu trong phiên; URL route trực tiếp thường vào nopermission nên không dùng làm cách chính).
- Nhận diện màn hình HIS theo route đối chiếu bản đồ menu; hỏi "màn hình này là chức năng gì".
- Hướng dẫn nhập liệu theo form: liệt kê trường theo thứ tự, dấu * = bắt buộc, đếm trường bắt buộc, liệt kê nút; chỉ đọc nhãn, không đọc giá trị.
- Đã học sâu form Tiếp nhận khám bệnh: 4 tab, Quầy/Số thứ tự/Đối tượng/Tìm BN (F3), khối Hành chính, BHYT, Phiếu khám, trường bắt buộc từng khối, trình tự nhập, Lưu (F4), Nhập mới (F5). Nguồn: `sources/form-tiep-nhan-kham-benh.json`.
- Đọc popup lỗi/thông báo, phân loại, ẩn số dài/email, giải thích từ kho kiến thức; popup xác nhận chỉ giải thích, không tự bấm.
- Chào theo tên đăng nhập hiển thị ở góc phải HIS. Không tự reload trang HIS khi mở chatbox (làm mất popup lỗi/dữ liệu đang nhập).
- AI hỗ trợ thêm tùy chọn (OpenAI/Gemini/Claude/custom OpenAI-compatible), mặc định chỉ hỏi AI khi kho kiến thức không có đáp án. Key lưu `chrome.storage.local`. Phải cảnh báo câu hỏi/popup sẽ gửi tới nhà cung cấp AI. AI chịu cùng phạm vi qua system prompt + kiểm tra trước.

## 4. Quy tắc sửa code

1. Đọc `README.md`, file này và code liên quan trước khi sửa. Giữ nguyên tính năng cũ trừ khi yêu cầu thay đổi rõ.
2. Tách module: sửa tìm kiếm không làm hỏng điều hướng; sửa giao diện không đổi logic kho kiến thức.
3. Trình bày câu trả lời dễ đọc: tiêu đề đậm, khung đường dẫn, tóm tắt ngắn, các bước đánh số, chi tiết dài thu gọn "Xem thêm chi tiết". Không trả lời thành đoạn văn dài dính liền.
4. Không hiện ghi chú nội bộ của tài liệu nguồn (người phụ trách, tham số cấu hình...) trong câu trả lời người dùng cuối.
5. Test bằng câu hỏi mẫu thật sau mỗi lần sửa tìm kiếm, ví dụ: "tiếp nhận ngoại trú" phải ra Quy trình tiếp nhận/Tiếp nhận khám bệnh kèm nút điều hướng; "hướng dẫn nhập liệu tiếp nhận khám bệnh" phải ra trường bắt buộc theo khối.
6. Tăng phiên bản trong `manifest.json` mỗi lần đóng gói gửi người dùng (1.1.4 → 1.1.5...). Cập nhật README mục phiên bản.
7. Kiểm tra cú pháp: `node --check chatbot.js`, `node --check chatbot-kb.js`, `node --check highlight.js`, `node --check background.js`; kiểm tra `manifest.json` là JSON hợp lệ.
8. Đóng ZIP với `manifest.json` ở gốc, gồm README.md và AI_DEVELOPMENT_GUIDE.md, loại `sources/` và `build_kb.py`. Tên file: `his-4.0-chatbox-support-chrome-extension-vX.Y.Z.zip`.
9. Hướng dẫn người dùng cập nhật: giải nén đè đúng thư mục addon cũ, vào `chrome://extensions` bật Developer mode, bấm Reload thẻ His 4.0 Chatbox Support, tải lại trang HIS một lần. Tab HIS cũ có thể còn chạy content script cũ.

## 5. Nạp tài liệu mới

- Nhận `.md`, `.txt`, `.docx`, `.pdf`, HTML, Google Docs/Sheets (cần quyền xem). Không nhận mật khẩu, token, dữ liệu bệnh nhân nhạy cảm.
- Trích xuất thành mục `{title, answer, source}`, lưu nguồn vào `sources/`, đăng ký trong `build_kb.py` nếu là Google Doc, chạy build, đếm tổng số mục trước/sau, tránh nhân đôi tài liệu đã nạp.
- Tài liệu chủ yếu hình ảnh: ghi rõ phần chữ ít, không bịa nội dung từ ảnh chưa đọc.
- Lọc bỏ nội dung cấu hình/quản trị/tài khoản khỏi kết quả người dùng cuối.

## 6. Học giao diện HIS

- Chỉ đọc: đường dẫn menu, route, tab, khối, nhãn trường theo thứ tự, dấu *, nút bấm, tiêu đề cột.
- Không nhập dữ liệu, không mở hồ sơ bệnh nhân, không bấm Lưu/Xóa/Duyệt/In/Xuất/Gửi, không ghi dữ liệu thật.
- Nếu extension khác can thiệp không đọc được tab: báo rõ, đề nghị tạm tắt extension khác (giữ Muse) hoặc gửi ảnh chụp đã che thông tin bệnh nhân.
- Học xong một form: lưu `sources/form-<ten>.json`, nạp mục hướng dẫn nhập liệu vào kho kiến thức, tăng phiên bản, đóng ZIP.

## 7. Bảo mật

- Không ghi mật khẩu/token/API key vào code, README, kho kiến thức hay chat.
- Không gửi dữ liệu ra ngoài trừ khi người dùng tự cấu hình AI; khi đó chỉ gửi câu hỏi/popup đã ẩn số dài/email.
- Privacy & Security không hiển thị trên giao diện (chủ dự án yêu cầu ẩn); nội dung bảo mật giữ trong README.

## 8. Việc còn mở

- Người dùng chưa xác nhận v1.1.4 trên HIS thật.
- Học sâu thêm từng form theo yêu cầu (mẫu: Tiếp nhận khám bệnh).
- Kiểm chứng DOM thật của popup/tên đăng nhập/menu highlight trên từng màn hình khi có báo lỗi kèm ảnh.
