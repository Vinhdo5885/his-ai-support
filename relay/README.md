# Relay Sheet + Telegram — HIS AI Support (1.9.14)

> **Kiến trúc hiện tại:** Sheet là nơi lưu chính. Bốn luồng người dùng
> 🚑 Nhờ admin hỗ trợ, ⚠️ Lỗi chưa có hướng dẫn, ❓ Câu chưa có trong kho,
> 💬 Phản hồi tự gửi qua endpoint công khai của relay mặc định, không cần
> Admin/cấu hình/`SYNC_CODE`/`GITHUB_TOKEN` trên máy người dùng. Relay
> validate chặt, lọc nhạy cảm, rate-limit, khử trùng Sheet và chỉ báo
> Telegram dòng mới (hoặc retry rõ ràng sau lỗi Telegram). 📚 Kiến thức
> Admin dạy vẫn cần `SYNC_CODE` chỉ lưu trên máy Admin. Secret Sheet/
> Telegram chỉ ở Cloudflare. Dán `relay-bundle.js` vào Worker rồi Deploy;
> dán `apps-script.gs` vào Apps Script rồi triển khai phiên bản mới.
>
> Phần hướng dẫn GitHub/token phía dưới là lịch sử kiến trúc cũ, không còn
> là điều kiện để bốn luồng người dùng hoạt động.

---

# Relay câu hỏi chưa trả lời — HIS AI Support

Relay là một chương trình nhỏ chạy trên Cloudflare Workers, đứng giữa addon và
kho GitHub riêng tư:

```text
Addon (gửi câu hỏi chưa trả lời + mã đồng bộ)
  → Relay trên Cloudflare (kiểm tra lại, khử trùng)
  → FAQ-CHUA-TRA-LOI.md trong kho riêng tư Vinhdo5885/his-ai-support-private

Addon (gửi phản hồi người dùng + cùng mã đồng bộ, từ 1.8.7-test)
  → Cùng relay đó (kiểm tra lại, idempotent theo mã phản hồi)
  → PHAN-HOI-NGUOI-DUNG.md trong cùng kho riêng tư
```

Phản hồi là đánh giá của người dùng về câu trả lời (hữu ích / sai / chưa đầy
đủ / không tìm thấy nội dung / gợi ý menu không đúng / khác, kèm câu hỏi, đáp
án và mô tả đã che dữ liệu nhạy cảm). Hai loại lô đi hai yêu cầu riêng, không
trộn trong một yêu cầu, và ghi hai file riêng. Trong addon, cấu hình và nút
gửi cả hai loại đều chỉ nằm trong phiên Admin như trước — không phát mã đồng
bộ cho mọi máy. Lưu ý thật: relay chỉ kiểm mã đồng bộ, nó không biết phiên
Admin của addon, nên ai có mã đồng bộ vẫn gọi được relay (xem "Giới hạn phải
biết rõ").

Lý do phải có relay: **khóa GitHub (token) chỉ được nằm trên máy chủ**. Nếu nhúng
khóa GitHub vào addon thì ai có addon cũng lấy được khóa và đọc/ghi kho riêng tư.
Addon chỉ giữ một "mã đồng bộ" do Admin tự nghĩ; mất mã này thì đổi mã, kho vẫn an toàn.

> **Trạng thái: chưa triển khai.** Code trong `worker.js` (kể cả đường phản hồi
> 1.8.7-test) đã được kiểm thử bằng dữ liệu giả (mock GitHub), chưa đưa lên
> Cloudflare thật, chưa có token hay mã thật nào được tạo. Chưa cấu hình relay
> thì phản hồi và câu chưa trả lời chỉ nằm trong hàng chờ trên máy người dùng,
> addon không gọi mạng. Làm theo các bước dưới đây khi muốn bật.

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
định trong code (`Vinhdo5885/his-ai-support-private`, `FAQ-CHUA-TRA-LOI.md` và
`PHAN-HOI-NGUOI-DUNG.md`, nhánh `main`) nên không cần nhập thêm biến nào. Token
ở Bước 2 đã có quyền Contents của cả kho riêng tư nên ghi được cả hai file,
không phải tạo token thứ hai.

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
6. Thử phản hồi tương tự: gửi một phản hồi **giả** từ addon (trong phiên Admin,
   sau khi xem trước), rồi kiểm tra kho riêng tư có thêm file
   `PHAN-HOI-NGUOI-DUNG.md` với mã phản hồi, loại, trạng thái `NEW` và hai dòng
   "Ghi chú Admin" / "Kết quả xử lý" để trống. Gửi lại đúng phản hồi đó không
   được nhân đôi mục trong file. Phản hồi cũng chỉ là nội dung chờ duyệt: mô tả
   của người dùng chưa được kiểm chứng, không tự thành tri thức.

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
  mã chỉ trả lỗi chung chung. Giới hạn 64 KB mỗi yêu cầu, tối đa 50 câu mỗi lô
  (mỗi câu 8–500 ký tự) hoặc tối đa 20 phản hồi mỗi lô (câu ≤500, đáp án ≤2000,
  mô tả ≤1000 ký tự), schema chặt — mục có trường lạ bị từ chối, trộn hai loại
  lô trong một yêu cầu bị từ chối cả yêu cầu. Phản hồi chỉ được gửi ở trạng
  thái `NEW` với ghi chú/kết quả Admin để trống; máy gửi không tự đặt được
  trạng thái đã duyệt.
- **Kiểm lại dữ liệu nhạy cảm phía máy chủ**, độc lập với addon: câu còn chứa email,
  dãy số dài (CCCD, điện thoại, thẻ BHYT), token/khóa, nhãn nhạy cảm kèm giá trị
  ("Họ tên: …", "Mật khẩu là …"), ngày tháng năm đầy đủ, mã chữ-số dài hoặc URL sẽ
  bị **từ chối nguyên mục**, không tự sửa âm thầm và không ghi lên GitHub. Câu HIS
  bình thường nhắc "bệnh nhân", "BHYT", "CCCD" không kèm giá trị, số ngắn,
  `MSG493`, "4.0", số phiên bản vẫn qua.
- Câu/phản hồi nghi nhạy cảm thì **addon đã không gửi** ngay từ đầu (phản hồi bị
  kiểm ở cả câu, đáp án và mô tả); relay chỉ là lớp thứ hai và kiểm lại mọi
  trường chữ tự do. Không lớp nào chắc 100%: ví dụ một họ tên viết trơn không
  kèm nhãn, máy khó nhận diện. Vì vậy vẫn phải dặn người dùng không gõ dữ liệu
  bệnh nhân, và Admin rà file riêng tư trước khi dùng.
- **Khử trùng câu** bằng hash SHA-256 của câu đã chuẩn hóa (không dấu, bỏ dấu câu)
  cộng loại câu, do máy chủ tự tính — không tin id của addon. Câu trùng không
  thêm lại và **số lần hỏi không tự cập nhật**, để gửi lại nhiều lần vẫn an toàn
  (idempotent). **Phản hồi** idempotent theo `feedback_id` (addon tính ổn định
  từ loại + nội dung đã che; marker trong file là hash SHA-256 của mã đó): gửi
  lại cùng mã trả `existing`, không thêm dòng. Nội dung phản hồi được escape
  Markdown nên không giả được marker khử trùng.
- Nếu hai máy ghi cùng lúc gây xung đột, relay đọc lại file và thử lại tối đa 3 lần.
  Lỗi GitHub chỉ trả thông báo chung, không lộ token. Relay **không log** nội dung
  câu hỏi, mã đồng bộ hay token.
- Không mở CORS rộng: addon Chrome gọi từ extension page với quyền host được miễn
  CORS, nên relay không cần (và không) trả `Access-Control-Allow-Origin: *`.

## Giới hạn phải biết rõ

- **Mã đồng bộ trong addon trích xuất được** nếu ai đó có máy và biết kỹ thuật. Nó
  chỉ là lớp chặn lạm dụng, không phải két sắt. Thứ quan trọng thật là token GitHub,
  và token chỉ nằm trên Cloudflare. Kẻ có mã đồng bộ tối đa chỉ gửi được câu hỏi
  hoặc phản hồi giả (vẫn qua bộ lọc) vào hai file chờ duyệt — không đọc được kho
  riêng tư, không tự đặt trạng thái đã duyệt. Relay không biết phiên Admin của
  addon: quy tắc "chỉ Admin gửi" chỉ nằm ở addon. Nghi lộ mã thì đổi mã theo
  Bước 7.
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
  `FAQ-CHUA-TRA-LOI.md` hoặc `PHAN-HOI-NGUOI-DUNG.md` dài nhiều, Admin nên chuyển
  các mục đã xử lý sang file lưu trữ để file chính luôn gọn (chuyển đi thì mục
  cũ gửi lại có thể vào lại file chính, vì marker khử trùng đi theo mục).
- Relay chỉ ghi hai file chờ duyệt trong một kho riêng tư. Nó không đọc HIS,
  không biết bệnh nhân nào, không tự trả lời và không tự đưa câu hay phản hồi
  nào thành tri thức chính thức.

## Cho người kỹ thuật (không bắt buộc)

- `worker.js`: ES module, không dependency, dán thẳng vào dashboard là chạy.
  Biến tùy chọn không bí mật: `GITHUB_OWNER`, `GITHUB_REPO`, `GITHUB_PATH`,
  `GITHUB_FEEDBACK_PATH`, `GITHUB_BRANCH`.
- `wrangler.toml` chỉ là mẫu cho ai dùng Wrangler CLI; cách chính trong hướng dẫn
  này là dán code trên dashboard. Secret không bao giờ ghi vào `wrangler.toml`.
- Hợp đồng với addon: `POST {version:1, items:[{id, question, kind:"guide"|"error",
  menu, field, msgCode, appVersion, firstAt, lastAt, count}]}` kèm
  `Authorization: Bearer <mã đồng bộ>`; trả `200 {accepted:[ids], existing:[ids],
  rejected:[{id, reason:"invalid"|"sensitive"}]}`.
- Hợp đồng phản hồi (1.8.7-test, yêu cầu riêng, cùng mã đồng bộ và cùng dạng
  trả lời, `ids` là `feedback_id`): `POST {version:1, feedback:[{feedback_id,
  request_id (= feedback_id), created_at, addon_version,
  feedback_type:"useful"|"wrong"|"incomplete"|"not-found"|"wrong-menu"|"other",
  user_question, ai_answer, user_comment, related_menu, knowledge_reference,
  processing_status:"NEW", admin_note:"", resolution:""}]}` — tối đa 20 mục,
  trường lạ/trạng thái khác `NEW` bị từ chối. Trùng `feedback_id` ngay trong
  cùng một lô: mục sau bị `rejected` (`invalid`); gửi lại ở yêu cầu sau thì
  `existing`.
- Test mock đầy đủ (không mạng thật): `hidden_files/test-v1.4.2-relay.mjs` trong
  thư mục dự án, chạy bằng Node; phản hồi: `node tests/test-feedback.js`.
