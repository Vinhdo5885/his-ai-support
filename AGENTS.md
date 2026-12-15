# AGENTS.md — His 4.0 Chatbox Support / HIS AI Support

Điểm vào bắt buộc cho mọi AI/agent/lập trình viên tham gia phát triển dự án này. Repo GitHub `Vinhdo5885/his-ai-support` là **nguồn chính duy nhất** (chủ dự án chốt 15/12/2026). Mọi cập nhật chức năng/kiến thức đều đồng bộ và đẩy lên repo này.

## Đọc trước khi sửa bất cứ thứ gì

1. `README.md` (gốc repo) — Blueprint: mục tiêu, phạm vi, trạng thái từng phiên bản, kiến trúc, giới hạn chưa kiểm chứng.
2. `extension/AI_DEVELOPMENT_GUIDE.md` — quy tắc phát triển addon.
3. `extension/README.md` — tính năng theo phiên bản cho người cài đặt.
4. `docs/` — nguồn kiến thức sạch từng chủ đề (bản đồ menu, CV BHXH, Dashboard, H005/H006/H013-H014, BADN, XML...).

## Phạm vi bắt buộc

- Tên addon: **His 4.0 Chatbox Support**. Không dùng chữ "AI" trong tên/branding/giao diện người dùng cuối.
- Mặc định chỉ hỗ trợ thao tác người dùng cuối VNPT HIS 4.0: trả lời ngắn 3–7 bước, đúng tên menu/tab/ô/nút có bằng chứng, không bịa đường menu/route/nguyên nhân lỗi.
- Nội dung cấu hình/tham số/phân quyền/quản trị chỉ mở trong chế độ Admin Authenticator. Đây chỉ là che giao diện trên máy đó, không phải bảo mật thật; không đưa secret, mật khẩu, token, dữ liệu bệnh nhân thật vào repo.
- Không tự click Lưu/Xóa/Duyệt/In/Gửi/Ký, không tự nhập hồ sơ, không đọc giá trị trường nhập. Chỉ đọc nhãn giao diện, dấu * bắt buộc, popup đã ẩn số dài/email, route đã làm sạch.
- Lỗi hệ thống (server/kết nối/timeout/500-504/database): hướng dẫn liên hệ VNPT hỗ trợ kèm ảnh popup, thao tác đang làm, thời gian lỗi.
- Addon riêng, không gộp vào His 4.0 QL Người dùng trừ khi chủ dự án yêu cầu rõ.

## Quy trình đồng bộ Git — bắt buộc mỗi lần cập nhật

1. **Trước khi sửa:** `git pull` để lấy bản mới nhất từ `main`. Không phát triển trên bản cũ.
2. Sửa code/kiến thức trong `extension/` và/hoặc `docs/`. Kiến thức mới phải có nguồn sạch trong `docs/` trước, rồi mới nạp vào dữ liệu addon (`chatbot-intents.js`, `chatbot-data.js`, `chatbot-kb.js`).
3. **Tăng phiên bản** đồng bộ 3 nơi: `extension/manifest.json`, `version.json` (gốc repo, gồm `notes` tiếng Việt và `publishedAt`), mục phiên bản trong `README.md` + `extension/README.md`.
4. Kiểm tra cú pháp mọi file JS đã sửa (`node --check`), `manifest.json`/`version.json` là JSON hợp lệ, test câu hỏi mẫu liên quan (đúng chức năng, không lộ nội dung Admin cho người thường).
5. **Commit và push lên `main`** ngay khi xong một cập nhật hoàn chỉnh. Message commit dạng: `HIS AI Support vX.Y.Z: <tóm tắt ngắn không dấu hoặc có dấu>`. Không để thay đổi nằm lại máy local.
6. Báo chủ dự án: phiên bản mới, kiến thức/chức năng mới, giới hạn chưa kiểm chứng, cách cập nhật (giải nén đè thư mục `extension` vào thư mục addon cũ rồi Reload trong `chrome://extensions`; Chrome ngoài Web Store không tự cài).
7. Nếu không push được (thiếu quyền/token): giữ commit local, báo rõ chủ dự án cần cấp quyền ghi repo hoặc tự push; không coi là đã đồng bộ.

## Cấu trúc repo

- `extension/` — mã addon đóng gói được: `manifest.json`, `sidepanel.html`, `chatbot.js`, `chatbot-intents.js` (ý định), `chatbot-data.js` (MSG/tham số), `chatbot-kb.js` (kho dự phòng), `highlight.js` (content script), `admin-auth.js`, `update-check.js`/`update-config.js` (kiểm tra bản mới từ GitHub), `ban-do.html/js`, `BAN-DO-MENU-HIS.md`, `README.md`, `AI_DEVELOPMENT_GUIDE.md`.
- `docs/` — tài liệu nguồn sạch theo chủ đề.
- `version.json` — phiên bản phát hành để addon kiểm tra cập nhật.
- `README.md` — Blueprint dự án. `AGENTS.md` — file này.

## Kiểm tra tự động phía người dùng

Addon đọc `version.json` từ `raw.githubusercontent.com/Vinhdo5885/his-ai-support/main/version.json` để báo bản mới. Vì vậy mỗi lần phát hành bắt buộc cập nhật `version.json` cùng commit với code.

## Prompt mẫu chủ dự án dán cho agent khác

> Đây là repo GitHub `Vinhdo5885/his-ai-support`, nguồn chính của addon Chrome "His 4.0 Chatbox Support" hỗ trợ sử dụng VNPT HIS 4.0. Đọc `AGENTS.md`, `README.md` và `extension/AI_DEVELOPMENT_GUIDE.md` trước, `git pull` lấy bản mới nhất, tuân thủ phạm vi và quy trình đồng bộ Git trong AGENTS.md. Sửa xong: tăng phiên bản ở manifest + version.json + README, kiểm tra cú pháp, commit và push lên main, rồi báo tôi phiên bản mới và cách cập nhật.
