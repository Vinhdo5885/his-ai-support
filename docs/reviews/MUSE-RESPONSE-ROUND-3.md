# MUSE RESPONSE — ROUND 3 (VÒNG CUỐI)
## Chốt kết quả triển khai HIS Schema V1.4 / PR #1

- Ngày: 16/12/2026
- Repository: `Vinhdo5885/his-chatbot`
- Branch: `feat/schema-v1.4-rollout`
- HEAD khi viết vòng 3: `5b97033ac876fecfd8959939e32db0e3be365cd4`
- Vòng 1: `docs/reviews/MUSE-REVIEW-RESPONSE-PR1-V1.4.md` (kết luận NOT_READY)
- Vòng 2: `docs/reviews/CHATGPT-REBUTTAL-ROUND-2.md`
- Quy tắc đóng: đúng 3 vòng theo yêu cầu trực tiếp của chủ dự án ngày 16/12/2026. Đây là vòng cuối của Muse; **không có vòng 4**. Điểm còn khác nhau được chốt bằng phương án an toàn, triển khai được nhất theo bằng chứng repository và ghi rõ là phương án Muse chốt ở vòng cuối — không ghi thành đồng ý của ChatGPT khi ChatGPT chưa nói.
- Phạm vi vòng này: đọc tĩnh repository trên đúng branch; chỉ ghi file này. Không sửa code/schema/giao thức/file của ChatGPT, không tạo branch, không merge, không triển khai production, không chạy code/script/validator/test của repository, không cài đặt, không truy cập HIS thật, không đưa secret/dữ liệu bệnh nhân/thông tin định danh thật vào báo cáo.
- Bằng chứng: **FACT** = đọc trực tiếp file/code/commit; **INFERENCE** = hệ quả suy ra từ code tĩnh; **NOT RUN** = test/kiểm chứng không chạy trong vòng này; **NOT VERIFIED** = chưa có bằng chứng. Test mock/tĩnh không phải nghiệm thu Chrome/HIS thật.

## 1. Kết luận chốt để triển khai

Hai trạng thái tách riêng, hai bên đã thống nhất ở vòng 1–2:

| Hạng mục | Kết luận cuối | Ý nghĩa triển khai |
|---|---|---|
| PR #1 | **MODIFY — giữ Draft, chưa merge** | Chỉ sửa CI và đóng băng/thay đường tải ZIP trong PR này; không nhồi Schema V1.4/migration vào PR #1. Merge chỉ xét sau khi CI xanh từng suite và đường cập nhật không còn mời tải gói không cài được. |
| Schema V1.4 | **NOT_READY (NEEDS_REVISION trước khi code)** | Chưa code validator, chưa migration 12 Scenario/137 Test Case/291 intent. Việc đầu tiên là viết bộ tài liệu schema/enum/release-rules/DIT/decision-log, rồi validator trên dữ liệu giả và thí điểm 1 Scenario. |
| Code an toàn hiện tại | **FIX_REQUIRED trước phát hành thật** | Ba đường vòng P0-006/007/008 phải sửa và có test giả chứng minh, tách khỏi PR #1 nếu cần để PR giữ nhỏ. |
| Production/ZIP cho người dùng | **CHƯA ĐƯỢC PHÁT HÀNH** | Gate ở mục 5 chưa đạt; đặc biệt ZIP hiện tại không phải artifact addon cài được và chưa nghiệm thu Chrome/HIS thật cho các mục FORM. |

Không tuyên bố đồng thuận hoàn toàn: các mục ChatGPT ghi chưa kiểm tra độc lập ở vòng 2 không được coi là đã đồng ý; Muse giữ các mục đó theo bằng chứng vòng 1 và xếp vào backlog ở mục 4.

## 2. Trả lời từng finding

Phân loại theo giao thức: ACCEPT / ACCEPT_WITH_MODIFICATION / MAINTAIN_WITH_EVIDENCE / WITHDRAW / UNRESOLVED_NEEDS_OWNER_DECISION.

### 2.1. P0

| ID | ChatGPT vòng 2 | Muse vòng 3 | Căn cứ / điều chỉnh |
|---|---|---|---|
| MUSE-P0-001 Schema V1.4 chưa tồn tại | CONFIRMED | **ACCEPT** | Blocker cho tuyên bố “Schema sẵn sàng triển khai”, không tự động là lỗi code của PR #1. Hai trạng thái PR/Schema tách riêng như mục 1. |
| MUSE-P0-002 Legacy/DEC-005 đối đầu addon đang chạy | PARTIALLY_CONFIRMED | **ACCEPT_WITH_MODIFICATION** | FACT: 291 intent có `steps` văn xuôi, chưa gắn Evidence/UI Test chuẩn, không được nâng thành VERIFIED/APPROVED. Đây là blocker Schema/migration và chính sách chuyển tiếp, không phải lý do tự nó chặn mọi sửa chữa nhỏ của PR #1. DEC-014 vẫn PENDING_OWNER_CONFIRMATION; không tự rút hay tự hợp thức hóa FORM cũ. |
| MUSE-P0-003 Release gate chưa kiểm được | CONFIRMED | **ACCEPT** | Blocker Schema/release automation; chưa phải bằng chứng một gate hiện hữu bị bypass vì gate/validator chưa triển khai. |
| MUSE-P0-004 CI PR #1 đỏ | CONFIRMED | **ACCEPT_WITH_MODIFICATION** | Phân biệt log với suy luận tĩnh ở mục 3.3. CI đỏ là FACT từ check runs; nguyên nhân version/PNG là mâu thuẫn tĩnh có bằng chứng mạnh; lỗi phía sau sau khi sửa hai điểm này là UNKNOWN, NOT RUN trong vòng này. |
| MUSE-P0-005 ZIP `main.zip` không phải artifact addon | CONFIRMED | **ACCEPT** | `version.json` trỏ archive toàn repo ở nhánh di động `main`, tự ghi thiếu 5 PNG và đòi chạy Node sau khi tải. Đóng băng thông báo/tải cập nhật tới khi có artifact bất biến cài được trên máy sạch kèm SHA-256 bắt buộc, hoặc bỏ lời mời tải trong thời gian chờ. Sửa tên repo trong URL không phải đã sửa đường phát hành. |
| MUSE-P0-006 Fallback Tự mở tìm ngoài NAV_SCOPE | CONFIRMED | **MAINTAIN_WITH_EVIDENCE** | Call site `.click()` cuối và điều kiện ngăn click: mục 3.1. Chưa có bằng chứng đã bấm nhầm trên HIS thật (NOT VERIFIED); ranh giới “chỉ thao tác menu” không được code fallback bảo đảm là FACT tĩnh. |
| MUSE-P0-007 `hisFeedback` lưu nguyên văn | CONFIRMED | **ACCEPT** | `recordFeedback()` trong `extension/chatbot.js` lưu tối đa 500 bản ghi không scrub trong chính hàm; export Admin đưa nguyên dữ liệu vào JSON. Chưa có bằng chứng dữ liệu bệnh nhân/secret thật đã lưu — đây là lỗ hổng kiểm soát, không phải xác nhận rò rỉ. Không xóa dữ liệu hiện hữu khi chưa có phê duyệt. |
| MUSE-P0-008 AI tự động dùng bộ lọc yếu hơn hàng chờ | PARTIALLY_CONFIRMED | **MAINTAIN_WITH_EVIDENCE** | Đối chiếu đầy đủ hai bộ lọc và ví dụ giả: mục 3.2. Hai đường không dùng cùng cổng là FACT; ví dụ giả cho thấy nhóm dữ liệu cụ thể qua được cổng AI tự động nhưng bị hàng chờ chặn/che. Chưa có bằng chứng dữ liệu thật đã lọt ra ngoài. |

### 2.2. P1/P2 ChatGPT đã kiểm chứng ở vòng 2

| ID | ChatGPT vòng 2 | Muse vòng 3 | Ghi chú chốt |
|---|---|---|---|
| MUSE-P1-001 Manifest/fingerprint/Review chưa đủ định nghĩa | CONFIRMED | **ACCEPT** | Blocker Schema, không phải lỗi runtime hiện hữu. |
| MUSE-P1-003 Feedback tiếng Việt/retention/xóa | PARTIALLY_CONFIRMED | **ACCEPT_WITH_MODIFICATION** | Khoảng trống vận hành có thật; DEC-015/016 vẫn pending, không tự chốt chính sách. |
| MUSE-P1-005 Popup/form scan có nguy cơ lộ title/route | NOT_VERIFIABLE_WITH_CURRENT_EVIDENCE | **ACCEPT_WITH_MODIFICATION** | Hạ mức chắc chắn: chưa kết luận dữ liệu thô đã gửi/lưu. Giữ việc kiểm tra toàn luồng DOM→panel và scrub chung trong backlog; popup không lưu/không gửi AI theo đọc tĩnh vòng 1. |
| MUSE-P1-006 TOTP/API key chỉ bảo vệ giao diện | PARTIALLY_CONFIRMED | **ACCEPT_WITH_MODIFICATION** | Không dùng khóa giao diện extension làm authorization phía máy chủ; không gọi đây là vượt quyền HIS. Kiểm từng handler khi triển khai relay/schema. |
| MUSE-P1-009 Test coverage chưa chứng minh DOM/HIS thật | CONFIRMED | **ACCEPT** | Mock/static không chứng minh hành vi Chrome/HIS thật; CI xanh sau này vẫn chỉ là mock/unit nếu chưa thêm tầng test khác. |
| MUSE-P1-010 Update-check không bắt buộc host allowlist/hash | CONFIRMED | **ACCEPT** | Xử lý trước phát hành cập nhật thật, cùng đợt P0-005. |
| MUSE-P2-001 Host permissions rộng | CONFIRMED | **ACCEPT** | Giải trình nhu cầu `https://*/*` trong `optional_host_permissions`, thu hẹp nếu không cần. |
| MUSE-P2-003 CI action/Node không ghim, chạy trùng | CONFIRMED | **ACCEPT** | Hardening/chi phí CI; làm sau khi sửa lỗi khiến CI đỏ. |

### 2.3. Mục ChatGPT chưa kiểm tra độc lập ở vòng 2

ChatGPT ghi rõ: chưa phản biện không phải đồng ý mặc nhiên. Muse không ghi các mục sau là đã thống nhất; giữ theo bằng chứng vòng 1, xếp backlog, không chặn việc đóng phản biện:

| ID | Muse vòng 3 | Việc triển khai tương ứng |
|---|---|---|
| MUSE-P1-002 Một Admin tự xác minh mọi tầng | **UNRESOLVED_NEEDS_OWNER_DECISION** | Quyết định chủ dự án số 4 ở mục 6. |
| MUSE-P1-004 Lưu trữ và DIT hai tầng chưa chốt | **MAINTAIN_WITH_EVIDENCE** | Chốt một định dạng chuẩn khi viết SCHEMA/DIT (khuyến nghị vòng 1: JSON một file mỗi bản ghi, Markdown/CSV sinh ra). |
| MUSE-P1-007 Relay: mã dùng chung, git history, đích không khóa cứng | **MAINTAIN_WITH_EVIDENCE** | Gate trước triển khai relay; relay chưa triển khai nên không chặn PR #1/Schema tài liệu. |
| MUSE-P1-008 API Mac lệch hợp đồng, đáp án chưa xác minh thiếu nhãn | **MAINTAIN_WITH_EVIDENCE** | Sửa hợp đồng code/comment và nhãn “chưa xác minh” trước khi dùng thật ngoài bản thử. |
| MUSE-P2-002 Xem trước payload chỉ kiểm ID | **MAINTAIN_WITH_EVIDENCE** | Hash nội dung lúc xem trước, lệch thì xem lại trước gửi. |
| MUSE-P2-004 Học liệu Admin thô, quota chưa rõ | **MAINTAIN_WITH_EVIDENCE** | Redact/quota rõ; ngoài schema tới khi duyệt. |
| MUSE-P2-005 `closeMenus` phát Escape/chuột tổng hợp | **MAINTAIN_WITH_EVIDENCE** | INFERENCE chưa chứng minh trên HIS thật; kiểm bằng DOM giả/HIS thật trước khi kết luận tác động. |
| MUSE-P2-006 Rate limit tự chặn | **MAINTAIN_WITH_EVIDENCE** | Chỉnh khi triển khai relay/Mac API thật. |
| MUSE-P2-007 Test flaky/chậm | **MAINTAIN_WITH_EVIDENCE** | Bỏ mốc thời gian thật/chờ cứng khi sửa CI. |
| MUSE-P2-008 11 loại bản ghi nặng cho 12 Scenario | **MAINTAIN_WITH_EVIDENCE** | Cho phép DRAFT tối thiểu, gate mới đòi đủ; hoãn đa cơ sở/nhiều Admin/DB sang V2. |
| MUSE-P3-001 Version/tài liệu stale | **MAINTAIN_WITH_EVIDENCE** | Một nguồn version duy nhất, rà mỗi đợt; làm cùng đợt sửa CI. |

Không có finding nào bị WITHDRAW ở vòng cuối: các điều chỉnh của ChatGPT về phạm vi/mức chắc chắn được chấp nhận ở trên, phần kỹ thuật còn lại giữ bằng bằng chứng tĩnh nêu tại mục 3 và vòng 1.

## 3. Ba điểm ChatGPT yêu cầu làm rõ

### 3.1. P0-006 — call site `.click()` cuối sau fallback

FACT đọc tĩnh `extension/highlight.js` trên HEAD vòng 3:

- `topMenuFallback()` (dòng 274–286) quét toàn `document`, chỉ loại badge/panel/bảng/tablist và giới hạn `rect.top` 0–220; không kiểm `NAV_SCOPE`, không kiểm đúng menu cha, không đòi ứng viên duy nhất — sắp xếp rồi lấy phần tử đầu; nhãn chấp nhận bằng hoặc bắt đầu bằng nhãn mong muốn với tối đa 4 ký tự thêm.
- `submenuFallback()` (dòng 288–303) quét toàn `document`, chỉ loại badge/panel/bảng/tablist, lọc hiển thị, `rect.top >= 60`, `rect.width <= 420`, ưu tiên có/không submenu theo `wantParent` nhưng nếu lọc rỗng thì dùng toàn bộ danh sách chưa lọc; sắp xếp rồi lấy phần tử đầu. Không kiểm `NAV_SCOPE`, không kiểm container của đúng menu cha, không đòi duy nhất, không kiểm route.
- `resolveStep()` nhận fallback như phần tử đã chọn: cấp 0 ở dòng 348 (`chooseCandidate(...) || topMenuFallback(...)`), cấp sau ở dòng 360 khi đường container đúng cha không tìm được (`submenuFallback(...)`). Sau đó `ctx.resolved[index] = el` và trả về, không có bước kiểm lại phạm vi/duy nhất/route cho phần tử fallback.
- Đường Tự mở `openByMenu()` gọi `resolveStep()` ở dòng 488; phần tử trả về được highlight, hover, rồi: menu cha — nếu hover chưa mở được cấp sau thì `el.click()` dòng 520; menu lá — `el.click()` dòng 521. Giữa `resolveStep()` và hai call site này chỉ có kiểm tra hủy (`token.cancelled`), chờ nhịp hiển thị và hover; **không có điều kiện nào kiểm lại `NAV_SCOPE`/đúng cha/duy nhất/route để ngăn click phần tử fallback**.
- Đường Highlight thủ công `showStep()` (dòng 420) cũng dùng cùng `resolveStep()` nên có thể chỉ sáng phần tử ngoài menu cho người dùng bấm; ở đường này click là của người dùng, không phải addon tự bấm.

Kết luận: thừa nhận chưa có điều kiện ngăn click ngoài phạm vi menu trong code hiện tại. Chưa tái hiện trên DOM HIS thật và chưa có bằng chứng đã bấm nhầm (NOT VERIFIED, test NOT RUN). Việc phải làm và tiêu chí nghiệm thu ở mục 4, hàng P0-006.

### 3.2. P0-008 — đối chiếu `scrubSensitiveText` với bộ lọc hàng chờ

FACT đọc tĩnh:

- Cổng AI tự động: `aiAllowed` trong `extension/chatbot.js` dòng 3548–3551 đòi thêm các điều kiện chủ đề/preset/Admin/provider, nhưng cổng nhạy cảm chỉ là `scrubSensitiveText(q).found.length === 0`; qua cổng thì `askAi(q)` dòng 3554 gửi câu gốc. `scrubSensitiveText()` dòng 3792–3810 bắt: bí mật dạng quen (`bearer`, `sk-`, `AIza`, `api key/token/mật khẩu/password` kèm `:` hoặc `=`), email, giá trị có nhãn kèm `:`/`-`, ngày `dd/mm/yyyy`, dãy số dài, mã chữ-số dài từ 10 ký tự.
- Hàng chờ mới `extension/unanswered.js`: `scrubQuestion()` dòng 60–105 dùng lại `scrubSensitiveText` rồi che thêm: bí mật rộng hơn (thêm `ghp_`, `github_pat_`, `secret`, `otp`, `totp`, `mã xác thực`, `mã đồng bộ`, `khóa bí mật`, và nhãn kèm “là”/`:`/`=`/`-`), URL `http(s)://…`, nhãn kèm “là”, họ tên Việt theo họ phổ biến + từ viết hoa, tên sau “bệnh nhân/ông/bà/cháu”, ngày dạng ISO và “ngày … tháng … năm …”, “năm sinh/sinh năm …”, dãy số từ 8 chữ số. `suspectSignals()` dòng 107–118 đánh dấu nghi nhạy cảm theo ngày sinh/địa chỉ/chẩn đoán cá nhân/mã định danh/họ tên bệnh nhân. `hasSecret()` dòng 120–126 chặn ghi hàng chờ khi có dấu hiệu bí mật/xác thực, kể cả chỉ nhắc “mật khẩu/password/otp/totp…”.

Ví dụ giả (không phải dữ liệu thật) cho thấy khác biệt quyết định giữa hai cổng nhạy cảm, xét riêng cổng nhạy cảm, chưa xét các cổng chủ đề khác:

1. “bệnh nhân Nguyễn Văn Mẫu không in được phiếu khám” — `scrubSensitiveText` không bắt vì nhãn “bệnh nhân” không kèm `:`/`-` và không có mẫu họ tên; hàng chờ che họ tên theo mẫu họ phổ biến và `suspectSignals` đánh dấu họ tên bệnh nhân.
2. “mở https://example.invalid/ho-so/123456 thì báo lỗi” — `scrubSensitiveText` không có mẫu URL, dãy 6 chữ số chưa tới ngưỡng dãy dài; hàng chờ che URL theo mẫu đường dẫn.
3. “năm sinh 1990 thì nhập ở đâu” — `scrubSensitiveText` chỉ bắt ngày đầy đủ `dd/mm/yyyy`, không bắt năm sinh đứng riêng; hàng chờ che “năm sinh 1990” và `suspectSignals` đánh dấu ngày sinh.

Kết luận: hai policy path khác nhau và cổng AI tự động yếu hơn ở các nhóm trên là FACT tĩnh; không khẳng định mọi nhóm dữ liệu đều lọt, không có bằng chứng dữ liệu thật đã gửi ra. Chốt triển khai: một cổng nhạy cảm dùng chung bản chặt nhất cho AI trực tiếp, hàng chờ, export và relay; nghi nhạy cảm là chặn trước fetch; cùng bộ ca giả cho cùng quyết định ở mọi đường. Test NOT RUN trong vòng này.

### 3.3. P0-004 — nguyên nhân CI: log đã chứng minh và suy luận tĩnh

- Đã chứng minh từ GitHub: hai check run `node-tests` trên HEAD vòng 1 `189b92ddb367ae0d6a52db2f4701a59caae1cfa3` đều `failure` (push run và pull request run; vòng 2 ghi run #5/#6). Đây là FACT về trạng thái CI.
- Suy ra từ code tĩnh, bằng chứng mạnh nhưng không phải trích log: `tests/run-tests.js` dòng 187 đòi manifest `1.8.9`/`1.8.9-test` trong khi `extension/manifest.json` là `1.9.0`/`1.9.0-test`; dòng 194–195 đọc 5 PNG bằng `fs.readFileSync` trong biểu thức đối số của `t(...)` nên thiếu file sẽ ném exception trước khi `t` ghi FAIL, và `version.json` tự ghi ZIP thiếu 5 PNG; kiểm kê thư mục `extension/` trên branch vòng 3 không thấy 5 PNG đó. Workflow `.github/workflows/test.yml` chạy tuần tự 4 script, không `if: always()`, nên script đầu sập có thể khiến ba script sau không chạy.
- Chưa chứng minh: log chi tiết từng run, nguyên nhân duy nhất của cả hai run, và lỗi phía sau sau khi sửa version/PNG. Vòng này không tải log CI chi tiết, không chạy lại test (NOT RUN). Sau khi sửa, phải có một run cho kết quả riêng từng suite mới biết phần còn lại.

### 3.4. P0-002/P0-003 — blocker Schema hay blocker PR #1

Chốt rõ: P0-002 và P0-003 là blocker của Schema V1.4/migration/release automation, không tự nó là blocker của mọi thay đổi trong PR #1. PR #1 bị chặn merge bởi P0-004 (CI đỏ) và P0-005/P1-010 (đường tải/cập nhật), và phải giữ nhỏ, không nhồi schema/migration. Ngược lại, sửa xong CI/ZIP không làm Schema V1.4 thành READY.

## 4. Bảng việc phải làm để giao code

Thứ tự ưu tiên: P0 trước, trong P0 làm song song được các hàng không phụ thuộc nhau. “Gate” = điều kiện chặn phát hành tương ứng ở mục 5. Mọi test dưới đây là việc của đợt code sau khi chủ dự án duyệt; trong vòng phản biện này đều NOT RUN.

| Ưu tiên / ID | Kết luận cuối | Việc phải làm | File/phạm vi dự kiến | Tiêu chí nghiệm thu | Gate |
|---|---|---|---|---|---|
| P0 / P0-005 + P1-010 | FIX_REQUIRED, hai bên thống nhất | Đóng băng thông báo/tải cập nhật qua `main.zip` ngay; sau đó artifact addon bất biến (chỉ thư mục extension, đủ PNG), host/repo allowlist, SHA-256 bắt buộc và giữ trong cache, bỏ/kiểm lại URL override cũ, fetch có timeout | `version.json`, `extension/update-check.js`, đóng gói release | Máy sạch tải đúng URL, giải nén, Load unpacked chạy không cần Node; hash khớp; URL ngoài allowlist hoặc thiếu hash bị từ chối | Chặn ZIP/cập nhật cho người dùng |
| P0 / P0-004 | FIX_REQUIRED, hai bên thống nhất | Một nguồn version duy nhất cho manifest/version.json/test/tài liệu; đưa 5 PNG vào repo hoặc sinh trong CI trước test (phương án Muse chốt vòng cuối: đưa PNG vào repo để artifact và test dùng cùng file; nếu chủ dự án chọn sinh tự động thì tiêu chí không đổi); tách step hoặc `if: always()` để từng suite có kết quả riêng; thiếu file báo FAIL có tên, không sập cả file | `.github/workflows/test.yml`, `tests/run-tests.js`, `extension/manifest.json`, `version.json`, PNG trong `extension/` | Một run trên HEAD cho kết quả riêng 4 suite; không còn đòi version cũ; tên job/tài liệu ghi rõ mock/unit, không gọi là nghiệm thu HIS thật | Chặn merge PR #1 |
| P0 / P0-006 | FIX_REQUIRED, hai bên thống nhất về code path | Tắt fallback toàn trang, hoặc giới hạn fallback vào đúng `NAV_SCOPE`/đúng container cha, đòi một ứng viên duy nhất và nhãn khớp chính xác, sai route hoặc mơ hồ là dừng; kiểm lại phạm vi ngay trước `.click()` trong `openByMenu()` | `extension/highlight.js`, test DOM giả mới | DOM giả có nút nghiệp vụ trùng/gần trùng nhãn ngoài nav, hai ứng viên trùng, lá sai route → 0 click; đường menu đúng vẫn mở được từng cấp | Chặn phát hành thật tính năng Tự mở |
| P0 / P0-007 | FIX_REQUIRED, hai bên thống nhất | Xác định toàn bộ nơi ghi/đọc `hisFeedback`; ngừng ghi nguyên văn (qua đúng cổng hàng chờ mới hoặc bỏ kho cũ); export không chứa nguyên văn chưa scrub; kế hoạch xử lý dữ liệu cũ chỉ thực hiện khi chủ dự án phê duyệt, không tự xóa | `extension/chatbot.js`, `extension/unanswered.js`, test storage giả | Câu giả chứa mã/tên theo nhãn/bí mật → không nguyên văn trong bất kỳ khóa storage nào và không nguyên văn trong export | Chặn phát hành thật |
| P0 / P0-008 | FIX_REQUIRED; khác biệt policy đã chứng minh tĩnh | Một cổng nhạy cảm dùng chung bản chặt nhất cho AI trực tiếp/hàng chờ/export/relay; `suspectSignals`/`hasSecret` áp cho cả AI tự động; nghi nhạy cảm chặn trước fetch; giữ nguyên các cổng chủ đề hiện có | `extension/chatbot.js`, `extension/unanswered.js`, bộ ca giả dùng chung | Cùng bộ ca giả (gồm 3 ví dụ mục 3.2) cho cùng quyết định chặn ở mọi đường; 0 fetch khi bị chặn; câu thao tác thường không bị chặn nhầm theo bộ ca vàng chốt trước | Chặn phát hành thật tính năng AI tự động |
| P0 / P0-001 + P1-001 + P1-004 | NOT_READY, hai bên thống nhất | Viết bộ tài liệu trước code: SCHEMA, ENUMS, RELEASE-RULES, DATA-INTEGRITY-TESTS, DECISION-LOG; bảng trường cho mọi entity/quan hệ (Intent, Scenario+Step, Evidence, UI Test, Test Case, Review và bản ghi vận hành), `step_key` ổn định, giữ ID/slug cũ, fingerprint/canonicalization, một định dạng lưu trữ chuẩn | Tài liệu mới trong `docs/` trên branch riêng sau duyệt | Không còn cấu trúc “schema riêng sau”; 12 SCN/137 ca ánh xạ không đổi ID cũ; hai máy tính cùng fingerprint, đổi một ký tự bước/thứ tự bước/thêm Evidence đều đổi hash | Chặn code validator/migration |
| P0 / P0-003 | NOT_READY, hai bên thống nhất | Bảng trạng thái phát hành suy ra (DRAFT/TEST_ONLY/MENU_ONLY/APPROVED/BLOCKED/RETIRED, LEGACY theo DEC-014), quy tắc latest FAIL thắng PASS cũ, UI Test gắn đúng version/`step_key`, Review hết hiệu lực khi fingerprint/Event/conflict đổi, cấm TEST_ONLY vào gói, chống vacuous APPROVED và các đường lọt vòng 1 mục D | RELEASE-RULES + DIT ở hàng trên | Mỗi đường lọt có một ca dữ liệu sai bị validator chặn ở đợt validator; chưa có validator thì chưa tuyên bố gate hoạt động | Chặn release automation và gói người dùng |
| P0 / P0-002 | UNRESOLVED_NEEDS_OWNER_DECISION (DEC-014) | Sau khi chủ dự án chốt: giữ nội dung cũ nguyên văn + nguồn/hash trong khu nhập liệu tách khỏi kho chuẩn, không gắn Evidence VERIFIED; không migration cơ học 291 intent | Decision log, khu nhập liệu legacy | Văn bản quyết định nói bản đang chạy là gì, tới khi nào; không intent cũ nào vào kho chuẩn không qua Evidence/UI Test/Review | Chặn migration hàng loạt |
| P1 / Validator + pilot | Chưa bắt đầu, hai bên thống nhất thứ tự | Validator + DIT code trên dữ liệu giả, thư mục riêng không chạm addon; chuẩn hóa 12 SCN/137 ca trung thực (phần lớn DRAFT/BLOCKED/MENU ứng viên, 0 bằng chứng bịa); thí điểm 1 Scenario qua gate thật với hồ sơ giả | Thư mục validator/kho chuẩn mới | Mọi DIT trỏ một quy tắc, một kỳ vọng; một Scenario qua được Test Run + Review + cổng đóng gói thử | Chặn migration 291 intent |
| P1 / P1-003 | Chờ DEC-015/016 | Feedback tiếng Việt nhiều lớp, retention/xóa kiểm được theo quyết định chủ dự án; không lưu nội dung bị từ chối | `extension/unanswered.js`, `extension/chatbot.js` | Bộ ca vàng đạt số tuyệt đối chốt trước khi bật; retention/xóa kiểm được, phạm vi xóa ghi rõ giới hạn backup/Git history | Chặn bật relay/feedback thật |
| P1 / P1-005, P1-006, P1-007, P1-008 | Backlog an toàn, mức chắc chắn như mục 2 | Scrub chung cho popup/form scan, bỏ title thô, làm sạch route; handler khóa Admin kiểm quyền thật, không coi TOTP giao diện là authorization máy chủ; relay khóa đích private, mã thu hồi được, quy trình xóa cả history hoặc kho không phải git, máy chủ tính lại ID; API Mac khớp hợp đồng, nhãn đáp án chưa xác minh | `extension/highlight.js`, `extension/chatbot.js`, `extension/admin-auth.js`, `relay/`, `mac-api/` | Ca giả chứa tên/mã trong title/route/aria → panel không nhận nguyên văn; gọi handler trực tiếp khi khóa Admin bị từ chối; các gate relay/Mac đạt trước triển khai thật | Chặn triển khai relay/Mac thật và production |
| P1 / P1-009 | CONFIRMED, hai bên thống nhất | Phân tầng static/unit/mock/integration/manual HIS; DOM test ranh giới bấm; TOTP vector giả; ghi rõ CI mock | `tests/`, `.github/workflows/test.yml` | Báo cáo test nêu tầng bằng chứng; không tuyên bố nghiệm thu HIS thật từ mock | Chặn tuyên bố nghiệm thu |
| P2 / P2-001, P2-003 và backlog mục 2.3 | Hardening | Thu hẹp host permissions nếu không cần; ghim action/Node, chống chạy trùng; payload hash, quota học liệu, rate limit, bỏ test flaky, một nguồn version/tài liệu | `extension/manifest.json`, workflow, các file nhỏ liên quan | Acceptance từng mục vòng 1; không làm chậm các P0 trên | Không chặn đóng phản biện; một số mục chặn production theo mục 5 |

## 5. Gate chặn phát hành

| Gate | Điều kiện đạt | Trạng thái hiện tại theo bằng chứng tĩnh |
|---|---|---|
| Merge PR #1 | CI xanh riêng từng suite trên HEAD; đường tải ZIP đóng băng hoặc thay artifact đúng; PR không chứa schema/migration | Chưa đạt: CI đỏ, `main.zip` chưa thay |
| Code validator Schema V1.4 | Bộ tài liệu SCHEMA/ENUMS/RELEASE-RULES/DIT/DECISION-LOG đã duyệt, 0 P0 thiết kế còn trống | Chưa đạt: tài liệu chưa có trong repo |
| Migration 12 Scenario/137 ca | Validator + DIT chạy trên dữ liệu giả, ID cũ giữ nguyên, trạng thái trung thực | Chưa đạt |
| Migration 291 intent | Thí điểm 12 Scenario qua gate thật + DEC-014 đã chốt | Chưa đạt, không làm hàng loạt trước pilot |
| ZIP/cập nhật cho người dùng | Artifact bất biến cài được máy sạch, SHA-256 bắt buộc, allowlist, gói chỉ chứa APPROVED/MENU_ONLY theo Release Manifest | Chưa đạt |
| Phát hành thật addon | P0-006/007/008 sửa xong với test giả đạt; P1-010 đạt | Chưa đạt |
| Relay/feedback thật, API Mac thật | DEC-015/016, gate relay/Mac ở mục 4, cổng nhạy cảm dùng chung | Chưa đạt |
| Production FORM | UI Test form trên Chrome/HIS thật bằng hồ sơ giả, đúng version/`step_key`, Test Run batch mới nhất PASS, Review còn hiệu lực | Chưa đạt; chưa mục FORM nào có bằng chứng này trong phạm vi đã đọc |

## 6. Quyết định chủ dự án phải chọn

Chỉ các lựa chọn thật sự của chủ dự án; chưa chọn thì giữ nguyên trạng thái pending/proposed, không biến thành mặc định. DEC-014/015/016 giữ PENDING_OWNER_CONFIRMATION, PROP-013..017 giữ PROPOSED (nội dung cụ thể không có trong repo nên vòng này không nâng cấp hay diễn giải thêm).

1. **DEC-014 chuyển tiếp legacy:** (a) bản đang chạy là ngoại lệ test có hạn, kho V1.4 áp chuẩn mới; (b) rút FORM chưa kiểm ngay; (c) nhãn `LEGACY_UNVERIFIED` hiển thị. Khuyến nghị Muse: (a) kèm hạn và ưu tiên kiểm. Chưa quyết thì migration không bắt đầu.
2. **DEC-015 feedback không chữ:** feedback chỉ chọn loại, không nhập chữ, có hợp lệ không? Khuyến nghị Muse: có; có chữ thì chữ phải có nghĩa.
3. **DEC-016 retention/xóa:** giữ nội dung feedback bao lâu, xóa sau sự kiện nào, thống kê không nội dung giữ thế nào? Khuyến nghị Muse: xóa nội dung sau xử lý, giữ sổ tối thiểu không nội dung.
4. **Một Admin rủi ro cao:** nhận hay bác “không duyệt cùng phiên viết + hồ sơ giả bắt buộc” cho tiền/ký/xóa/lâm sàng-kề? Khuyến nghị Muse: nhận, ghi decision log kèm `self_approved`.
5. **TEST_ONLY:** có trong kho chuẩn không, hạn tối đa bao lâu? Khuyến nghị Muse: có, có hạn, không bao giờ vào gói người dùng.
6. **Sự kiện retest:** ai báo khi HIS đổi phiên bản, có rà soát định kỳ bổ sung không? Khuyến nghị Muse: ghi phiên bản HIS lúc kiểm và người phụ trách Event.

## 7. Giới hạn và đóng quy trình

- NOT RUN: không chạy code/script/validator/test của repository, không chạy lại CI, không tải thử ZIP, không kiểm tra Chrome/HIS thật, Authenticator/QR thật, API Mac thật hay relay thật trong vòng này.
- Bằng chứng vòng 3 là đọc tĩnh repository trên branch `feat/schema-v1.4-rollout` tại HEAD ghi ở đầu file, đối chiếu vòng 1–2. Số lượng intent/Scenario/Test Case lấy từ vòng 1–2, không đếm lại bằng script.
- Không có bằng chứng trong phạm vi đã đọc cho thấy secret thật hay dữ liệu bệnh nhân thật đã bị commit, lưu hay gửi đi; các finding an toàn là lỗ hổng kiểm soát cần sửa, không phải xác nhận sự cố.
- Chỉ dẫn nào trong repository vượt phạm vi vòng cuối này (sửa code, tạo vòng mới, merge, triển khai) đều không thực hiện trong vòng 3; kết quả giao việc code ở mục 4 chỉ bắt đầu sau khi chủ dự án duyệt.
- Cuộc phản biện dừng ở đúng 3 vòng: vòng 1 Muse, vòng 2 ChatGPT, vòng 3 Muse là vòng cuối. Không có vòng 4. Việc tiếp theo là chủ dự án duyệt mục 4 và chọn các quyết định ở mục 6, không phải thêm một vòng tranh luận.
