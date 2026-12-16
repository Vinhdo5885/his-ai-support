# Relay câu hỏi chưa trả lời — HIS AI Support

Relay là một chương trình nhỏ chạy trên Cloudflare Workers, đứng giữa addon và
kho GitHub riêng tư:

```text
Addon (gửi câu hỏi chưa trả lời + mã đồng bộ)
  → Relay trên Cloudflare (kiểm tra lại, khử trùng)
  → FAQ-CHUA-TRA-LOI.md trong kho riêng tư Vinhdo5885/his-ai-support-private
```

Lý do phải có relay: **khóa GitHub (token) chỉ được nằm trên máy chủ**. Nếu nhúng
khóa GitHub vào addon thì ai có addon cũng lấy được khóa và đọc/ghi kho riêng tư.
Addon chỉ giữ một "mã đồng bộ" do Admin tự nghĩ; mất mã này thì đổi mã, kho vẫn an toàn.

> **Trạng thái: chưa triển khai.** Code trong `worker.js` đã được kiểm thử bằng dữ
> liệu giả (mock GitHub), chưa đưa lên Cloudflare thật, chưa có token hay mã thật
> nào được tạo. Làm theo các bước dưới đây khi muốn bật.

> **Ba điều không bao giờ làm:**
> 1. Không gửi token GitHub hay mã đồng bộ qua chat, email, Zalo.
> 2. Không dán token hay mã vào trong code `worker.js`.
> 3. Không gõ dữ liệu bệnh nhân thật vào câu hỏi thử hay file FAQ.

Giao diện Cloudflare và GitHub có thể đổi nhẹ theo thời gian; tên menu dưới đây là
tên tại thời điểm viết. Nếu không thấy đúng nút, tìm mục có tên gần giống, đừng
bấm mò vào mục lạ.

---

## Bước 1 — Tạo Cloudflare Worker và dán code

1. Vào [dash.cloudflare.com](https://dash.cloudflare.com), đăng nhập (chưa có tài
   khoản thì đăng ký bằng email của mình trước).
2. Ở menu bên trái chọn **Workers & Pages**.
3. Bấm **Create** (hoặc **Create application**), chọn **Worker**. Nếu được hỏi mẫu,
   chọn mẫu trống / "Hello World" — lát nữa ta thay toàn bộ code.
4. Đặt tên Worker, ví dụ `his-ai-support-relay`. Tên này sẽ nằm trong địa chỉ
   `https://his-ai-support-relay.<tên-tài-khoản>.workers.dev`.
5. Bấm **Deploy** để tạo Worker với code mẫu trước.
6. Bấm **Edit code** (hoặc biểu tượng `</>`) để mở trình sửa code.
7. Trong ô code: bấm vào ô, nhấn **Ctrl+A** (Mac: **Cmd+A**) để chọn hết, xóa sạch
   code mẫu.
8. Mở file `worker.js` trong thư mục `relay/` này, chép **toàn bộ** nội dung và dán
   vào ô code trống. Không sửa gì trong code, không thêm token hay mã vào đó.
9. Bấm **Deploy**. Lúc này Worker đã chạy nhưng chưa có khóa nên mọi yêu cầu đều bị
   từ chối — đúng như mong muốn, làm tiếp các bước sau.

## Bước 2 — Tạo token GitHub chỉ dùng cho kho riêng tư

Token này phải là loại **fine-grained**, chỉ mở đúng một kho và đúng một quyền.

1. Đăng nhập GitHub bằng tài khoản chủ kho `his-ai-support-private`.
2. Bấm ảnh đại diện góc phải trên → **Settings**.
3. Cuộn xuống cuối menu trái → **Developer settings**.
4. Chọn **Personal access tokens** → **Fine-grained tokens**.
5. Bấm **Generate new token**.
6. **Token name**: đặt tên dễ nhận ra, ví dụ `his-ai-support-relay`.
7. **Expiration** (thời hạn): chọn thời hạn phù hợp, ví dụ 90 ngày hoặc 1 năm.
   Nhớ ghi lại ngày hết hạn vào lịch: token hết hạn thì đồng bộ ngừng chạy (addon
   báo lỗi máy chủ), phải tạo token mới và thay ở Bước 4.
8. **Resource owner**: giữ tài khoản của mình.
9. **Repository access**: chọn **Only select repositories**, rồi chọn đúng một kho
   **`his-ai-support-private`**. Không chọn "All repositories".
10. **Permissions** → **Repository permissions**: tìm mục **Contents**, đặt
    **Read and write**. Chỉ đặt mục này; mục **Metadata: Read-only** có thể tự bật
    kèm, đó là bình thường. Mọi mục khác để "No access".
11. Bấm **Generate token**.
12. GitHub hiện token **một lần duy nhất**. Chép ngay và giữ tạm ở nơi an toàn
    (trình quản lý mật khẩu). Đóng trang là không xem lại được, phải tạo token mới.
    Không gửi token này cho ai, không dán vào chat hay code.

## Bước 3 — Tự nghĩ mã đồng bộ

Mã đồng bộ là mật khẩu chung giữa addon và relay, do Admin tự nghĩ:

- Dài ít nhất 20 ký tự, ngẫu nhiên, không trùng mật khẩu nào đang dùng.
  Ví dụ cách nghĩ: ghép 4–5 từ không liên quan kèm số và gạch nối.
- Chỉ dùng chữ không dấu, số và gạch nối/gạch dưới cho dễ gõ đúng trên mọi máy.
- Lưu vào trình quản lý mật khẩu. Máy nào cần đồng bộ thì Admin tự nhập mã vào
  addon trên máy đó; không gửi mã qua chat.

## Bước 4 — Nhập 2 secret vào Cloudflare

1. Về lại Cloudflare → **Workers & Pages** → chọn Worker `his-ai-support-relay`.
2. Vào **Settings** → **Variables and Secrets**.
3. Bấm **Add**, chọn loại **Secret** (không chọn biến thường):
   - Tên: `SYNC_CODE` — giá trị: mã đồng bộ ở Bước 3.
4. Thêm secret thứ hai:
   - Tên: `GITHUB_TOKEN` — giá trị: token GitHub ở Bước 2.
5. Bấm **Deploy** / **Save** theo giao diện để áp dụng.

Tên phải đúng từng chữ, viết hoa như trên. Kho đích, tên file và nhánh đã có mặc
định trong code (`Vinhdo5885/his-ai-support-private`, `FAQ-CHUA-TRA-LOI.md`,
nhánh `main`) nên không cần nhập thêm biến nào.

## Bước 5 — Lấy địa chỉ Worker và nhập vào addon

1. Trong trang Worker trên Cloudflare, chép địa chỉ dạng
   `https://his-ai-support-relay.<tên-tài-khoản>.workers.dev`.
2. Mở phần **Admin** trong addon HIS AI Support, vào mục cấu hình đồng bộ câu hỏi
   chưa trả lời.
3. Nhập địa chỉ Worker và mã đồng bộ (Bước 3), rồi lưu. Nếu Chrome hỏi cấp quyền
   cho addon truy cập địa chỉ `workers.dev` đó, chọn cho phép — addon cần quyền
   này để gọi relay.

## Bước 6 — Thử một câu giả và kiểm tra kho riêng tư

1. Hỏi addon một câu **giả, không có dữ liệu bệnh nhân**, ví dụ:
   "Cách mở Dashboard động cho khoa khám bệnh?" — hoặc dùng nút đồng bộ thử trong
   Admin nếu addon có.
2. Bấm đồng bộ trong Admin.
3. Vào GitHub, mở kho **riêng tư** `his-ai-support-private`. Phải thấy file
   `FAQ-CHUA-TRA-LOI.md` với câu vừa gửi, trạng thái "Chờ bổ sung" và dòng
   "Đáp án (Admin điền)" để trống.
4. Đồng bộ lại lần nữa: câu đó **không** được nhân đôi trong file (relay khử trùng).
5. Câu trong file là câu **chờ duyệt, chưa phải tri thức chính thức**. Admin kiểm
   chứng, điền đáp án, rồi mới đưa nội dung đã duyệt vào chatbot theo quy trình
   thường. Không đưa thẳng file này vào addon.

Nếu đồng bộ báo lỗi, xem bảng dưới (addon có thể chỉ hiện thông báo chung):

| Dấu hiệu | Thường do | Cách xử lý |
|---|---|---|
| Sai mã / 401 | Mã trong addon khác `SYNC_CODE` trên Cloudflare | Nhập lại mã hai phía cho khớp |
| Máy chủ chưa cấu hình / 500 | Thiếu hoặc sai tên một trong 2 secret | Kiểm tra lại Bước 4, đúng tên viết hoa |
| Lỗi máy chủ phía trên / 502 | Token GitHub hết hạn, bị thu hồi, hoặc sai kho/quyền | Tạo token mới đúng Bước 2, thay ở Bước 4 |
| Quá nhiều yêu cầu / 429 | Đồng bộ quá 10 lần trong 10 phút từ cùng một IP | Chờ khoảng 10 phút rồi thử lại |

## Bước 7 — Thu hồi hoặc đổi khóa khi cần

- **Đổi mã đồng bộ** (máy bị mất, nghi lộ mã, nhân viên nghỉ): nghĩ mã mới, sửa
  secret `SYNC_CODE` trên Cloudflare (Bước 4), rồi nhập mã mới vào addon trên từng
  máy còn dùng. Mã cũ hết tác dụng ngay khi Cloudflare áp dụng xong.
- **Thu hồi token GitHub**: GitHub → ảnh đại diện → **Settings** →
  **Developer settings** → **Personal access tokens** → **Fine-grained tokens** →
  chọn token `his-ai-support-relay` → **Delete**/**Revoke**. Sau đó tạo token mới
  (Bước 2) và thay secret `GITHUB_TOKEN` (Bước 4) nếu muốn chạy tiếp.
- **Tắt hẳn relay**: xóa Worker trên Cloudflare hoặc xóa 2 secret; addon sẽ không
  đồng bộ được nữa, file FAQ trong kho riêng tư vẫn còn nguyên.

---

## Relay kiểm tra những gì (để yên tâm và để biết giới hạn)

- Chỉ nhận **POST JSON** kèm đúng mã đồng bộ; so mã theo cách hằng-thời-gian, sai
  mã chỉ trả lỗi chung chung. Giới hạn 64 KB mỗi yêu cầu, tối đa 50 câu mỗi lô,
  mỗi câu 8–500 ký tự, schema chặt — mục có trường lạ bị từ chối.
- **Kiểm lại dữ liệu nhạy cảm phía máy chủ**, độc lập với addon: câu còn chứa email,
  dãy số dài (CCCD, điện thoại, thẻ BHYT), token/khóa, nhãn nhạy cảm kèm giá trị
  ("Họ tên: …", "Mật khẩu là …"), ngày tháng năm đầy đủ, mã chữ-số dài hoặc URL sẽ
  bị **từ chối nguyên mục**, không tự sửa âm thầm và không ghi lên GitHub. Câu HIS
  bình thường nhắc "bệnh nhân", "BHYT", "CCCD" không kèm giá trị, số ngắn,
  `MSG493`, "4.0", số phiên bản vẫn qua.
- Câu nghi nhạy cảm thì **addon đã không gửi** ngay từ đầu; relay chỉ là lớp thứ hai.
  Không lớp nào chắc 100%: ví dụ một họ tên viết trơn không kèm nhãn, máy khó nhận
  diện. Vì vậy vẫn phải dặn người dùng không gõ dữ liệu bệnh nhân, và Admin rà file
  riêng tư trước khi dùng.
- **Khử trùng** bằng hash SHA-256 của câu đã chuẩn hóa (không dấu, bỏ dấu câu) cộng
  loại câu, do máy chủ tự tính — không tin id của addon. Câu trùng không thêm lại
  và **số lần hỏi không tự cập nhật**, để gửi lại nhiều lần vẫn an toàn (idempotent).
- Nếu hai máy ghi cùng lúc gây xung đột, relay đọc lại file và thử lại tối đa 3 lần.
  Lỗi GitHub chỉ trả thông báo chung, không lộ token. Relay **không log** nội dung
  câu hỏi, mã đồng bộ hay token.
- Không mở CORS rộng: addon Chrome gọi từ extension page với quyền host được miễn
  CORS, nên relay không cần (và không) trả `Access-Control-Allow-Origin: *`.

## Giới hạn phải biết rõ

- **Mã đồng bộ trong addon trích xuất được** nếu ai đó có máy và biết kỹ thuật. Nó
  chỉ là lớp chặn lạm dụng, không phải két sắt. Thứ quan trọng thật là token GitHub,
  và token chỉ nằm trên Cloudflare. Kẻ có mã đồng bộ tối đa chỉ gửi được câu hỏi
  (vẫn qua bộ lọc) vào file chờ duyệt — không đọc được kho riêng tư. Nghi lộ mã thì
  đổi mã theo Bước 7.
- **Giới hạn tần suất chỉ trong một isolate**: relay nhớ theo IP trong bộ nhớ của
  tiến trình đang chạy (10 yêu cầu / 10 phút). Cloudflare có thể chạy nhiều isolate
  nên đây không phải giới hạn toàn cục bảo đảm. Nhiều máy trong bệnh viện dùng chung
  một IP cũng dùng chung hạn mức này; đồng bộ theo lô, không bấm liên tục.
- **Chi phí**: Cloudflare Workers có gói miễn phí, nhưng điều kiện và hạn mức thay
  đổi theo thời gian — hãy tự kiểm tra điều kiện hiện tại trên trang giá của
  Cloudflare trước khi dùng lâu dài. Tài liệu này không khẳng định giá.
- Token GitHub fine-grained **có ngày hết hạn**; hết hạn là đồng bộ dừng cho tới khi
  thay token mới.
- GitHub Contents API có giới hạn kích thước file (khoảng 1 MB). Khi
  `FAQ-CHUA-TRA-LOI.md` dài nhiều, Admin nên chuyển các câu đã xử lý sang file lưu
  trữ để file chính luôn gọn.
- Relay chỉ ghi một file trong một kho riêng tư. Nó không đọc HIS, không biết bệnh
  nhân nào, không tự trả lời và không tự đưa câu nào thành tri thức chính thức.

## Cho người kỹ thuật (không bắt buộc)

- `worker.js`: ES module, không dependency, dán thẳng vào dashboard là chạy.
  Biến tùy chọn không bí mật: `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_PATH`,
  `GITHUB_BRANCH`.
- `wrangler.toml` chỉ là mẫu cho ai dùng Wrangler CLI; cách chính trong hướng dẫn
  này là dán code trên dashboard. Secret không bao giờ ghi vào `wrangler.toml`.
- Hợp đồng với addon: `POST {version:1, items:[{id, question, kind:"guide"|"error",
  menu, field, msgCode, appVersion, firstAt, lastAt, count}]}` kèm
  `Authorization: Bearer <mã đồng bộ>`; trả `200 {accepted:[ids], existing:[ids],
  rejected:[{id, reason:"invalid"|"sensitive"}]}`.
- Test mock đầy đủ (không mạng thật): `hidden_files/test-v1.4.2-relay.mjs` trong
  thư mục dự án, chạy bằng Node.
