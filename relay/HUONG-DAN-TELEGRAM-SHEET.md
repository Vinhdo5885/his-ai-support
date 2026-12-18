# Hướng dẫn Telegram + Google Sheet cho 5 loại thông báo (1.9.14)

Mục tiêu: lỗi/câu chưa có trong kho tự ghi nhận → relay Cloudflare ghi
Google Sheet để Admin lọc/đánh dấu xử lý + gửi Telegram báo ngay.
**Không gửi token/khóa/mã đồng bộ qua chat.** Người dùng tự dán secret
vào đúng màn hình bên dưới. Chưa đủ secret thì addon chỉ ghi hàng chờ
trên máy và báo "hệ thống sẽ tự gửi Admin", không báo đã gửi.

## Kiến thức Admin dạy (1.9.9)

Admin gõ “học” trong phiên Admin → câu hỏi vào Sheet (Loại=Kiến thức
Admin dạy, Trạng thái=Đang xử lý, Duyệt học=Chưa duyệt) → hướng dẫn đã
phân tích Bước cập nhật **cùng mã ghi nhận** (Trạng thái=Đã bổ sung
hướng dẫn), không tạo dòng trùng khi thử lại. Telegram chỉ báo một lần
khi hướng dẫn xác nhận. Admin vào Sheet duyệt (Duyệt học=Duyệt, ghi
người/ngày duyệt); cơ chế phát hành kho đã duyệt vào addon mọi máy chưa
triển khai. Relay/token chưa deploy thì addon giữ hàng chờ trên máy.

## Phần 1 — Tạo bot Telegram (5 phút)

1. Mở Telegram, tìm **@BotFather** (có dấu tích xanh), bấm **Start**.
2. Gõ `/newbot`, đặt tên hiển thị (ví dụ `HIS AI Support Admin`), rồi
   đặt username kết thúc bằng `bot` (ví dụ `his_ai_support_admin_bot`).
3. BotFather trả một **token** dạng `123456:ABC...`. Đây là secret:
   không gửi qua chat, không dán vào file. Giữ màn hình đó để lát dán
   vào Cloudflare (Phần 4).
4. Bấm link bot vừa tạo, bấm **Start** và gửi một tin bất kỳ cho bot
   (bot chỉ nhắn được cho người đã Start).
5. Lấy **chat ID**: mở trình duyệt, vào địa chỉ
   `https://api.telegram.org/bot<TOKEN>/getUpdates` (thay `<TOKEN>`
   bằng token của bạn, chỉ trên máy của bạn), tìm `"chat":{"id":...}`
   — số đó là chat ID. Không gửi link chứa token cho ai.

## Phần 2 — Tạo Google Sheet + Apps Script

1. Sheet đã tạo sẵn 17/12/2026: **HIS AI Support - Lỗi và câu chưa có
   hướng dẫn**, tab **Ghi nhận**, cột A:R (Mã ghi nhận, Thời gian,
   Loại, Màn hình, Nội dung lỗi / câu hỏi đã lọc, Mã MSG, Phiên bản
   addon, Số lần gặp, Trạng thái, Hướng dẫn xử lý bổ sung, Ghi chú
   Admin, Ngày xử lý, Từ khóa / câu hỏi mẫu, Đường menu liên quan,
   Duyệt học, Người duyệt, Ngày duyệt, Phiên bản kho kiến thức);
   header/freeze/filter/dropdown đã đặt. Mở đúng
   Sheet đó, chỉ chia sẻ cho Admin.
2. Menu **Tiện ích mở rộng → Apps Script**. Xóa code mẫu, dán toàn bộ
   nội dung file `relay/apps-script.gs` trong gói này, bấm **Lưu**.
3. Bấm bánh răng **Cài đặt dự án → Thuộc tính tập lệnh → Thêm thuộc
   tính**: tên `SHEET_SECRET`, giá trị là một chuỗi dài tự nghĩ
   (ví dụ 32 ký tự ngẫu nhiên). Đây là secret, lát dán cùng giá trị
   vào Cloudflare. Bấm **Lưu thuộc tính**.
4. Bấm **Triển khai → Triển khai mới → Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**.
   - Ai có quyền truy cập: **Bất kỳ ai** (relay gọi không đăng nhập;
     khóa SHEET_SECRET là hàng rào — không có khóa đúng, script từ chối).
   - Bấm **Triển khai**, cấp quyền khi Google hỏi, chép **URL ứng dụng
     web** dạng `https://script.google.com/macros/s/.../exec`.
     URL này không phải secret nhưng chỉ dán vào Cloudflare.

## Phần 3 — Relay Cloudflare (nếu chưa có)

Dán toàn bộ `relay/relay-bundle.js` vào Worker `his-ai-support-relay`
rồi **Deploy**. Bốn luồng người dùng không cần `SYNC_CODE`/`GITHUB_TOKEN`.
Chỉ kiến thức Admin dạy cần thêm secret `SYNC_CODE` ở Cloudflare và mã
đồng bộ lưu trên máy Admin.

## Phần 4 — Đặt secret kênh Telegram/Sheet vào Cloudflare

1. Cloudflare Dashboard → **Workers & Pages** → Worker relay →
   **Settings → Variables and Secrets → Add** (chọn loại **Secret**).
2. Thêm lần lượt, dán giá trị bạn tự giữ:
   - `SHEET_WEBHOOK_URL` = URL Apps Script ở Phần 2 bước 4.
   - `SHEET_SECRET` = đúng giá trị đã đặt trong Script Properties.
   - `TELEGRAM_BOT_TOKEN` = token BotFather ở Phần 1.
   - `TELEGRAM_CHAT_ID` = số chat ID ở Phần 1 bước 5.
3. Bấm **Deploy** lại Worker. Thiếu kênh nào, relay báo kênh đó
   `not-configured` và addon không báo khống đã gửi.

## Phần 5 — Nối addon tới relay

Máy người dùng không cấu hình: addon dùng URL relay mặc định và tự gửi
Nhờ admin/Lỗi/Câu chưa có/Phản hồi. Chỉ máy Admin dạy kiến thức mới lưu
URL + mã đồng bộ (`SYNC_CODE`) trong phiên Admin.

## Kiểm tra bằng dữ liệu giả trước khi dùng thật

1. Gửi một câu giả chưa có trong kho từ addon.
2. Sheet phải có một dòng mới Trạng thái `Mới`, Duyệt học `Chưa duyệt`; Telegram phải nhận
   một tin báo. Gửi lại cùng câu: Sheet không thêm dòng trùng,
   Telegram không báo lại.
3. Admin lọc cột Trạng thái, điền Hướng dẫn xử lý bổ sung/Từ khóa/
   Đường menu/Ghi chú Admin/Ngày xử lý. Chỉ dòng Duyệt học=`Duyệt`
   kèm hướng dẫn mới đủ điều kiện học/phát hành sau kiểm trùng/lọc
   nhạy cảm; ghi Người duyệt/Ngày duyệt/Phiên bản kho khi duyệt.
   Chỉ đổi Trạng thái thành `Đã phát hành` sau khi đã phát hành thật
   vào kho kiến thức, không đổi trước. Nội dung đã lọc nhạy cảm ở addon + relay,
   nhưng vẫn rà trước khi đưa vào kho kiến thức; không điền dữ liệu
   bệnh nhân thật vào Sheet.

## Điểm chờ người dùng (chưa làm thay được)

- Token Telegram, chat ID, SHEET_SECRET và SYNC_CODE (chỉ Admin dạy):
  người dùng tự tạo/tự dán vào Cloudflare/Script Properties, không qua chat.
- Sau mỗi bản relay/Apps Script mới: dán lại hai file và deploy/triển khai
  phiên bản mới, rồi test dữ liệu giả đủ 5 loại trước khi dùng thật.

## Nhờ admin hỗ trợ (1.9.10)

Bot không xử lý được thì hiện chip “Nhờ admin hỗ trợ”, người dùng nhập mã đơn vị. Yêu cầu vào cùng Sheet tab Ghi nhận A:R (Loại = Nhờ admin hỗ trợ, Nội dung bắt đầu bằng Mã đơn vị) và Telegram báo Admin kèm ĐƠN VỊ + mã ghi nhận. Không thêm cột mới, không phá dữ liệu cũ. Relay/token chưa deploy thì yêu cầu nằm hàng chờ trên máy, Sheet/Telegram chưa nhận thật.


## Test thật 5 loại bằng dữ liệu giả (1.9.14)

1. 🚑 Nhờ admin: hỏi câu bot không xử lý được → bấm chip Nhờ admin hỗ trợ → nhập mã đơn vị giả.
2. ⚠️ Lỗi: bấm Đọc lỗi màn hình khi có popup giả/chưa có hướng dẫn, hoặc hỏi lỗi cụ thể chưa có trong kho.
3. ❓ Câu chưa có: hỏi một thao tác giả cụ thể mà kho chưa có.
4. 💬 Phản hồi: ở đáp án có nút đổi loại, bấm “Không phải…” để ghi phản hồi sai loại.
5. 📚 Kiến thức Admin dạy: Admin gõ “học”, nhập câu hỏi + hướng dẫn giả, bấm Gửi xác nhận.

Mỗi loại phải có một dòng Sheet đúng cột Loại và một tin Telegram đúng biểu tượng. Gửi lại cùng nội dung không thêm dòng và không báo Telegram lại.
