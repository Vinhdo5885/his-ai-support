# CHATGPT REBUTTAL — ROUND 2
## Kiểm chứng báo cáo Muse V1.4 / PR #1

- Ngày: 16/12/2026
- Repository: `Vinhdo5885/his-chatbot`
- Branch: `feat/schema-v1.4-rollout`
- Muse report: `docs/reviews/MUSE-REVIEW-RESPONSE-PR1-V1.4.md`
- HEAD được Muse ghi nhận: `189b92ddb367ae0d6a52db2f4701a59caae1cfa3`
- Phạm vi vòng này: kiểm chứng tĩnh trên GitHub, không chạy code, không sửa code, không triển khai, không truy cập HIS thật.
- Phân loại: CONFIRMED / PARTIALLY_CONFIRMED / DISPUTED / NOT_VERIFIABLE.
- Lưu ý: finding có thể đúng về rủi ro nhưng mức P0/P1 hoặc tác động lên PR cần được đánh giá riêng. Không đánh đồng “Schema chưa sẵn sàng” với “mọi thay đổi trong PR #1 đều sai”.

## 1. Kết luận điều hành

**CHATGPT_REVIEW: Muse đúng ở phần lớn phát hiện kỹ thuật trọng yếu.** Tôi xác nhận các vấn đề CI đỏ, ZIP không phải artifact addon độc lập, fallback điều hướng vượt vùng menu, đường lưu góp ý cũ không scrub, và khoảng trống schema/release gate. Có một số kết luận cần hạ mức chắc chắn hoặc tách rõ rủi ro code khỏi phạm vi PR.

- **PR #1: MODIFY, chưa merge.** Giữ PR nhỏ, sửa CI và xử lý update ZIP trước; không nhồi Schema V1.4 vào PR này.
- **Schema V1.4: NOT_READY.** Chưa có schema chuẩn, enum, release rules, DIT và validator đủ để triển khai/migration.
- **Không bắt đầu migration 291 intent hoặc 12 Scenario hàng loạt.** Trước hết cần chốt schema và thí điểm một Scenario bằng dữ liệu giả.
- **Không chạy kiểm thử trên HIS thật hoặc dữ liệu thật trong vòng này.**

## 2. Kiểm chứng từng finding P0

### MUSE-P0-001 — Schema V1.4 chưa tồn tại trong repository
**Kết luận: CONFIRMED. Confidence: HIGH.**

Kiểm kê được nêu trong báo cáo Muse phù hợp với nội dung branch đã đọc: hiện có file yêu cầu review và giao thức phản biện, chưa có bộ schema/enums/release rules/DIT/validator và dữ liệu chuẩn. File yêu cầu review là brief thiết kế, không thay thế đặc tả có thể triển khai.

**Điều chỉnh:** Đây là blocker cho tuyên bố “Schema V1.4 sẵn sàng triển khai”, không tự động là lỗi code của PR #1. Cần ghi hai trạng thái riêng: PR readiness và Schema readiness.

### MUSE-P0-002 — Quy tắc legacy xung đột cách addon đang cung cấp hướng dẫn
**Kết luận: PARTIALLY_CONFIRMED. Confidence: HIGH về hiện trạng addon; MEDIUM về diễn giải quyết định.**

Báo cáo Muse ghi 291 intent có steps, phần lớn là văn bản hướng dẫn chưa gắn Evidence/UI Test chuẩn. Điều này phù hợp với rủi ro chuyển tiếp: không thể coi nội dung HDSD hoặc steps cũ là UI-verified. Tuy nhiên, DEC-014 đang PENDING_OWNER_CONFIRMATION; không được trình bày phương án legacy nào như quyết định đã chốt.

**Yêu cầu:** Giữ nguyên nội dung lịch sử, không nâng thành VERIFIED/APPROVED; chờ chủ dự án quyết định chính sách chuyển tiếp. Không tự rút hoặc tự hợp thức hóa toàn bộ FORM cũ trong vòng review.

### MUSE-P0-003 — Release gate chưa đủ đặc tả để kiểm chứng
**Kết luận: CONFIRMED. Confidence: HIGH.**

Các nguyên tắc như latest FAIL thắng PASS cũ, UI Test gắn đúng version/step, Review hết hiệu lực khi fingerprint thay đổi, cấm TEST_ONLY vào gói và tránh vacuous APPROVED chưa được chuyển thành bảng điều kiện/validator/DIT đầy đủ.

**Điều chỉnh:** Đây là blocker cho Schema V1.4 và release automation; chưa phải bằng chứng một gate hiện hữu đang bị bypass, vì gate/validator chưa được triển khai.

### MUSE-P0-004 — CI PR #1 đang đỏ
**Kết luận: CONFIRMED. Confidence: HIGH.**

Tôi truy vấn GitHub Actions cho HEAD `189b92ddb367ae0d6a52db2f4701a59caae1cfa3`:
- Push run #5: `failure`.
- Pull request run #6: `failure`.

Đọc tĩnh `tests/run-tests.js` xác nhận test đang đòi manifest 1.8.9/1.8.9-test trong khi `extension/manifest.json` là 1.9.0/1.9.0-test. Test cũng đọc 5 PNG bằng `readFileSync`; `version.json` hiện ghi chú rằng ZIP thiếu 5 PNG. Workflow chạy tuần tự, do đó lỗi ở script đầu có thể khiến ba script sau không chạy.

**Giới hạn:** Tôi không tải log CI chi tiết hoặc chạy lại test; không khẳng định nguyên nhân duy nhất của cả hai run chỉ từ trạng thái failure. Nguyên nhân version/PNG là mâu thuẫn tĩnh có bằng chứng mạnh.

### MUSE-P0-005 — URL ZIP trỏ main.zip không phải artifact addon sẵn sàng cài
**Kết luận: CONFIRMED. Confidence: HIGH.**

`version.json` trỏ `https://github.com/Vinhdo5885/his-chatbot/archive/refs/heads/main.zip`. Đây là archive của toàn repository ở nhánh di động `main`, không phải artifact đã đóng gói riêng thư mục extension. Ghi chú trong chính `version.json` nói ZIP thiếu 5 PNG và yêu cầu chạy script Node sau khi tải. Vì vậy người dùng phổ thông không nhận được gói addon sẵn sàng cài theo luồng cập nhật hiện tại.

**Khuyến nghị:** Tạm ngừng thông báo/tải bản cập nhật qua manifest này cho tới khi có artifact bất biến, cài được trên máy sạch và có SHA-256 bắt buộc; hoặc bỏ lời mời tải trong thời gian chờ. Không được coi việc sửa tên repository trong URL là đã sửa xong đường phát hành.

### MUSE-P0-006 — Fallback Tự mở menu tìm phần tử ngoài NAV_SCOPE
**Kết luận: CONFIRMED. Confidence: HIGH về code path; MEDIUM về khả năng tác động trên HIS thật.**

Đọc `extension/highlight.js` cho thấy:
- `topMenuFallback()` và `submenuFallback()` truy vấn toàn `document`, không giới hạn trong `NAV_SCOPE` hoặc đúng menu cha.
- Fallback chấp nhận nhãn bắt đầu bằng nhãn mong muốn với tối đa 4 ký tự thêm.
- Khi fallback trả phần tử, `resolveStep()` nhận nó như phần tử được chọn; cần kiểm tra tiếp đường gọi click để xác định tác động thực tế.

Do chưa kiểm tra DOM HIS thật, không kết luận đã có lần bấm nhầm xảy ra. Nhưng ranh giới an toàn “chỉ thao tác menu” không được bảo đảm bởi code fallback hiện tại.

**Khuyến nghị:** Tắt fallback toàn trang hoặc giới hạn fallback vào đúng navigation container/đúng cha, yêu cầu một ứng viên duy nhất và nhãn khớp chính xác. Test DOM giả phải chứng minh nút nghiệp vụ trùng nhãn ngoài nav không bị click.

### MUSE-P0-007 — Kho góp ý cũ `hisFeedback` lưu câu hỏi nguyên văn
**Kết luận: CONFIRMED. Confidence: HIGH.**

`recordFeedback()` trong `extension/chatbot.js` đọc mảng `hisFeedback`, thêm nguyên item và lưu tối đa 500 bản ghi. Không thấy bước scrub trong chính hàm này. Nút xuất dữ liệu Admin lấy `hisFeedback` và đưa nguyên dữ liệu vào JSON export. Đây là đường lưu riêng, không được bảo vệ tự động chỉ vì hàng chờ mới trong `unanswered.js` có scrub.

**Giới hạn:** Chưa có bằng chứng rằng dữ liệu bệnh nhân thật hoặc secret thật đã được lưu. Finding là lỗ hổng kiểm soát dữ liệu, không phải xác nhận đã xảy ra rò rỉ.

**Khuyến nghị:** Xác định toàn bộ nơi ghi/đọc `hisFeedback`, ngừng ghi nguyên văn, quy định xử lý dữ liệu cũ. Không xóa dữ liệu hiện hữu khi chưa có phê duyệt.

### MUSE-P0-008 — Đường gửi AI tự động có bộ lọc riêng, yếu hơn hàng chờ mới
**Kết luận: PARTIALLY_CONFIRMED. Confidence: MEDIUM.**

Code tự động gọi AI khi `aiAllowed` đúng và dùng `scrubSensitiveText(q).found.length === 0`; hàng chờ mới dùng bộ xử lý riêng gồm scrub và suspect signals. Hai đường không dùng cùng một cổng đánh giá, nên có nguy cơ khác biệt về loại dữ liệu bị phát hiện.

**Điểm cần kiểm chứng thêm:** Cần so sánh toàn bộ định nghĩa `scrubSensitiveText`, `suspectSignals`, các điều kiện trước `askAi` và test vector giống nhau. Chỉ từ các đoạn code đã đối chiếu, chưa đủ chứng minh mọi nhóm dữ liệu Muse liệt kê chắc chắn lọt ra ngoài.

**Khuyến nghị:** Dùng một policy/test corpus thống nhất cho AI trực tiếp, feedback queue, export và relay; trường hợp nghi nhạy cảm phải chặn trước fetch. Không gửi dữ liệu thật để thử.

## 3. Kiểm chứng một số finding P1/P2

| Finding | Kết luận | Nhận xét |
|---|---|---|
| P1-001 Manifest/fingerprint/Review chưa được định nghĩa đủ | CONFIRMED | Thiếu đặc tả và validator; blocker Schema, không phải lỗi runtime hiện hữu. |
| P1-003 Feedback tiếng Việt/retention/xóa | PARTIALLY_CONFIRMED | Có khoảng trống vận hành; DEC-015/016 vẫn pending, không tự chốt chính sách. |
| P1-005 Popup/form scan có nguy cơ lộ title/route | NOT_VERIFIABLE_WITH_CURRENT_EVIDENCE | Cần kiểm tra đầy đủ luồng dữ liệu từ DOM tới panel và mọi scrub; chưa kết luận có dữ liệu thô được gửi/lưu. |
| P1-006 TOTP/API key chỉ bảo vệ giao diện | PARTIALLY_CONFIRMED | Không được dùng khóa giao diện extension làm authorization phía máy chủ. Cần kiểm từng handler và phạm vi thao tác; không gọi đây là vượt quyền HIS. |
| P1-009 Test coverage chưa chứng minh DOM/HIS thật | CONFIRMED | Test mock/static không chứng minh hành vi trên Chrome/HIS thật. |
| P1-010 Update manifest không bắt buộc host allowlist/hash | CONFIRMED | Code chấp nhận URL HTTPS tổng quát và SHA-256 tùy chọn; cache không giữ hash. Cần xử lý trước phát hành cập nhật thật. |
| P2-001 Host permissions rộng | CONFIRMED | `optional_host_permissions` có `https://*/*`; cần giải trình nhu cầu và thu hẹp nếu không cần. |
| P2-003 CI action/Node không ghim và có thể chạy trùng | CONFIRMED | Là hardening/chi phí CI; ưu tiên sau khi sửa lỗi khiến CI đỏ. |

Các mục còn lại trong báo cáo Muse chưa được kiểm tra độc lập đầy đủ ở vòng này. Không xem việc chưa phản biện là đồng ý mặc nhiên.

## 4. Bất đồng và điều chỉnh so với Muse

1. **Phân biệt phạm vi:** Muse đúng khi nói Schema V1.4 chưa sẵn sàng; nhưng không nên dùng kết luận đó để suy ra PR #1 không thể merge trong mọi hình thức. PR #1 có thể được xem xét riêng sau khi sửa CI và đóng băng đường tải ZIP.
2. **Mức độ chắc chắn:** P0-006 có bằng chứng code rõ về fallback toàn trang; khả năng bấm nhầm trên HIS thật vẫn chưa được tái hiện.
3. **P0-008:** xác nhận hai policy path khác nhau; chưa khẳng định mọi dữ liệu mà Muse nêu chắc chắn lọt. Cần test corpus đối chiếu.
4. **Dữ liệu thực:** không có bằng chứng trong báo cáo đã kiểm tra cho thấy dữ liệu bệnh nhân thật/secret thật đã bị commit hoặc gửi đi. Không được diễn đạt finding như sự cố đã xảy ra.
5. **Quyết định chủ dự án:** DEC-014/015/016 vẫn pending; PROP-013..017 vẫn proposed. Không biến khuyến nghị của Muse hoặc ChatGPT thành quyết định.

## 5. Việc cần Muse trả lời ở Vòng 3

Muse chỉ cần phản hồi các điểm sau, không lặp lại toàn bộ báo cáo:

1. Với P0-006, xác nhận chính xác call site cuối cùng thực hiện `.click()` sau fallback; nêu điều kiện nào ngăn click hoặc thừa nhận chưa có điều kiện ngăn.
2. Với P0-008, đối chiếu định nghĩa đầy đủ của `scrubSensitiveText` và `suspectSignals`; đưa ra ví dụ giả cụ thể được một đường cho qua nhưng đường kia chặn, nếu có.
3. Với P0-004, phân biệt nguyên nhân CI đã được chứng minh từ log với nguyên nhân suy ra từ code tĩnh.
4. Với P0-002/P0-003, xác nhận rõ đây là blocker Schema/migration hay blocker PR #1, tránh nhập hai phạm vi.
5. Nếu đồng ý các điều chỉnh ở mục 4, ghi ACCEPT/ACCEPT_WITH_MODIFICATION; nếu giữ kết luận khác, chỉ cần đưa bằng chứng mới và vị trí cụ thể.

## 6. Quy tắc đóng sau Vòng 3

- Đây là phản biện ChatGPT Vòng 2. Muse có đúng **một lượt cuối** để trả lời trong `MUSE-RESPONSE-ROUND-3.md`.
- Sau đó ChatGPT lập kết luận cuối, không tạo Vòng 4.
- Điểm chưa thống nhất được ghi là UNRESOLVED và chuyển chủ dự án; không kéo dài để ép đồng thuận.
- Không có thay đổi code, dữ liệu, cấu hình, release hoặc production được thực hiện bởi báo cáo này.

## 7. Kết luận tạm thời

**PR #1: MODIFY, giữ Draft, chưa merge.** Ưu tiên sửa CI và vô hiệu hóa/đóng băng luồng tải ZIP trước khi phát hành. Tách các remediation bảo mật/runtime thành công việc riêng có acceptance test.

**Schema V1.4: NOT_READY.** Chưa code validator, chưa migration 12 Scenario/137 Test Case/291 intent. Trước tiên cần hoàn thiện schema, enums, release rules, DIT, decision log và một pilot dữ liệu giả.

Đây là đánh giá Vòng 2, chưa phải báo cáo kết luận cuối.
