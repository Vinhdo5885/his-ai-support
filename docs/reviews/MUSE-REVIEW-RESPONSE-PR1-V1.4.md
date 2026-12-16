# PHẢN BIỆN ĐỘC LẬP MUSE — PR #1 VÀ ĐỊNH HƯỚNG SCHEMA V1.4

- Ngày: 16/12/2026
- Repository: `Vinhdo5885/his-chatbot`; nhánh `feat/schema-v1.4-rollout`
- HEAD khi review: `189b92ddb367ae0d6a52db2f4701a59caae1cfa3` (kiểm lại ngay trước khi ghi; nội dung code/test/CI/ZIP không đổi so với `ea3319d2`, commit mới chỉ thêm giao thức phản biện); base `main` `3ff5c5513944d03c990c94b5f424a3adc75f2374` (1.9.0-test)
- PR: #1, draft, 4 commit, 4 file thay đổi
- Yêu cầu: `docs/reviews/MUSE-REVIEW-REQUEST-PR1-V1.4.md` (đã đọc toàn bộ)
- Cách làm: đọc tĩnh repository/branch/PR và đối chiếu các vòng phản biện Muse 08–13 ngoài repo. **Không chạy code/script/test của repo** (ngoài phạm vi được ủy quyền), không gọi HIS thật, không sửa code. Kết quả CI lấy từ check runs của GitHub.
- Quy ước: **FACT** đọc trực tiếp; **INFERENCE** hệ quả suy ra; **UNKNOWN/NOT VERIFIED** thiếu bằng chứng.

## A. Kết luận điều hành

- **REVIEW_STATUS: NOT_READY.**
- **PR #1:** chưa sẵn sàng merge như một mốc CI/phát hành. Cả 2 check run `node-tests` trên HEAD đều `failure`, và đỏ là chắc chắn theo đọc tĩnh: test còn đòi version 1.8.9 và 5 PNG không có trong repo. `zipUrl` mới chỉ đúng tên repo, vẫn trỏ `main.zip` toàn repo thiếu PNG, không phải artifact addon cài được.
- **Schema V1.4:** chưa tồn tại trong repository. Không có `SCHEMA-V1.4.md`, `ENUMS.md`, `RELEASE-RULES.md`, `DATA-INTEGRITY-TESTS.md`, `DECISION-LOG.md`, dữ liệu Intent/Scenario/Evidence chuẩn hay validator. Mục 4 của file yêu cầu là định hướng/câu hỏi tốt, đã hấp thụ phần lớn bài học 08–13 ở mức nguyên tắc, nhưng chưa phải schema code được; không lỗi cũ nào có bằng chứng “đã sửa”.
- **Bắt đầu code/migration: chưa.** Code lúc này là bịa chuẩn trong code. Việc làm ngay được chỉ là sửa CI/ZIP và viết bộ tài liệu schema.
- Ba rủi ro lớn nhất: (1) DEC-005 (HDSD chưa UI Test chỉ MENU_ONLY) đối đầu addon đang trả bước form từ HDSD cho 291 ý định có bước trong repo, DEC-014 còn PENDING; (2) đường vòng an toàn trong code hiện tại — hàng chờ góp ý cũ lưu nguyên văn, AI tự động dùng bộ lọc yếu hơn hàng chờ, Tự mở có fallback bấm ngoài phạm vi menu; (3) CI đỏ + ZIP không cài được nhưng thông báo cập nhật vẫn có thể mời người dùng tải.

Đây là kết luận chuyên môn của Muse, không phải phê duyệt thay chủ dự án.

## B. Kiểm kê thực tế

| Hạng mục | Tồn tại? | Đường dẫn | Trạng thái | Bằng chứng | Giới hạn |
|---|---|---|---|---|---|
| File yêu cầu review | Có | `docs/reviews/MUSE-REVIEW-REQUEST-PR1-V1.4.md` | Commit `ea3319d2` | Đọc toàn bộ 273 dòng | Định hướng, không phải schema |
| Schema V1.4/ENUMS/RELEASE-RULES/DIT/DECISION-LOG | **NOT FOUND** | — | Chưa vào repo | Kiểm kê root/docs/docs/reviews; grep `DEC-01x`, `PROP-01x`, `LEGACY_UNVERIFIED`, `SCN-00` trong file đã tải: 0 | DEC-012/013 không đối chiếu ENUMS được |
| Dữ liệu chuẩn/validator/cổng đóng gói | **NOT FOUND** | — | Chưa có | Kiểm kê branch | Gate chưa kiểm được |
| 12 Scenario, 137 ca | Ngoài repo | Tài liệu phản biện 02/03/06 | Nháp, chưa nghiệm thu form | 02/03/05/06 | Không tự tạo bằng chứng |
| Addon | Có | `extension/` | 1.9.0-test, 326 intent slug, 291 có `steps` (đếm grep tĩnh) | `manifest.json:4-5`, `chatbot-intents.js` | Chưa nghiệm thu HIS thật; AGENTS/README còn nói bản chuẩn 1.8.9 |
| Bản đồ menu | Có | `docs/BAN-DO-MENU-HIS.md` | 655 dòng, Phần A–K, nhiều CHƯA CHỐT/CHƯA KHẢO SÁT | Đọc cấu trúc | Một tài khoản/một cơ sở; form chi tiết chưa thấy |
| Tests | Có | `tests/` 5 file | Mock/stub/tĩnh; Mac API localhost mock | Đọc tĩnh | NOT RUN trong review này; không Chrome/HIS thật |
| CI | Có, đỏ | `.github/workflows/test.yml` | 2 check run failure trên HEAD | GitHub check runs | Chưa chứng minh suite nào xanh |
| ZIP/Release | Không | `version.json:3` trỏ `main.zip` | Thiếu 5 PNG, đích di động | `version.json:8` tự thừa nhận | Không phải artifact addon |
| Relay | Code có | `relay/` | Chưa triển khai, chưa token | `relay/README.md:29-32` | Đích kho riêng đã chốt, cơ chế chưa duyệt chạy |
| API Mac | Code có | `mac-api/` | Loopback, chưa chứng minh AI thật | `mac-api/server.js` | Máy khác chưa gọi được |
| Giao thức phản biện nhiều vòng | Có | `docs/reviews/DEBATE-PROTOCOL-CHATGPT-MUSE.md` | Commit `189b92dd`, thêm trong lúc review | Đọc toàn bộ | Báo cáo này là Vòng 1 theo file yêu cầu gốc; các vòng sau cần người dùng kích hoạt riêng, không tự chạy |
| File phản hồi này trước review | Không có | `docs/reviews/` chỉ có file yêu cầu và giao thức | Tạo mới | Kiểm kê thư mục ngay trước khi ghi | — |

Trạng thái quyết định giữ nguyên: DEC-014, DEC-015, DEC-016 **PENDING_OWNER_CONFIRMATION**; PROP-013..017 **PROPOSED** (nội dung cụ thể không có trong repo); V1.3 **NOT_APPROVED**; một Admin; thí điểm một cơ sở; `ADMIN_COVERED` chỉ che giao diện, nội dung Admin vẫn đọc được trong source công khai.

## C. Findings

### MUSE-P0-001 — Schema V1.4 vắng mặt; cấu trúc logic và enum chưa có
- Severity P0; Confidence HIGH. File: toàn branch; `MUSE-REVIEW-REQUEST-PR1-V1.4.md` mục 4.
- Bằng chứng (FACT): không file schema/enums/release-rules/DIT/decision-log/dữ liệu chuẩn/validator; mục 4 tự ghi là định hướng cần kiểm chứng. Clarification group, context/branch condition, unknown/blocking, checklist item, thang confidence, department/module, risk/access, step_type đều chưa có bảng trường (11 P0-6, 12 P0-5 chưa có bằng chứng sửa).
- Tác động: mọi code/migration lúc này tự bịa chuẩn, mỗi người một kiểu.
- Xác minh: kiểm kê branch ở mục B.
- Sửa tối thiểu: viết SCHEMA + ENUMS + RELEASE-RULES + DIT tầng tài liệu trước code; giữ ID/slug cũ (`SCN-0001..0012`, slug intent), `step_key` ổn định, department cấp 1 + module/screen + `UNKNOWN` + phiên bản bản đồ.
- Acceptance: mọi entity/trường/enum/quan hệ có bảng; không trường “schema riêng sau”; 12 SCN/137 ca ánh xạ không đổi ID cũ.

### MUSE-P0-002 — DEC-005 đối đầu addon đang chạy; legacy chưa chốt
- Severity P0; Confidence HIGH. File: `extension/chatbot-intents.js` (291 intent có `steps`, steps là chuỗi văn xuôi trộn menu/form/kiểm tra, 0 trường evidence/status/version); 13 DEC-005; 02/03 SCN-0006.
- Bằng chứng (FACT): addon trả bước form từ HDSD, chưa mục nào có UI Test form thật theo chuẩn; 03 còn ghi SCN-0006 “phát hành theo HDSD sau duyệt”, mâu thuẫn DEC-005; DEC-014 PENDING.
- Tác động: áp nguyên văn thì bản đang chạy vi phạm toàn bộ; lờ đi thì schema vô nghĩa; migration cơ học sẽ hợp thức hóa nội dung chưa kiểm.
- Sửa tối thiểu: chủ dự án chốt phạm vi/hạn chuyển tiếp; nội dung cũ giữ nguyên văn + nguồn/hash trong khu nhập liệu tách khỏi kho chuẩn, không gắn Evidence VERIFIED.
- Acceptance: văn bản quyết định nói bản đang chạy là gì, tới khi nào; không intent cũ nào vào kho chuẩn không qua Evidence/UI Test/Review.

### MUSE-P0-003 — Release gate chưa kiểm được
- Severity P0; Confidence HIGH. File: yêu cầu mục 4.3/4.4; 11 P0-1..4, 12 P0-4.
- Bằng chứng: mới có nguyên tắc; chưa bảng trạng thái, độ phủ ca tối thiểu, quy tắc batch/latest FAIL/INCOMPLETE, Review hết hiệu lực, cổng đóng gói.
- Tác động: vacuous APPROVED (scenario chỉ MENU, “mọi FORM đạt” vì tập rỗng), CHECK lọt UI Test, `covers` tự khai hẹp, PASS cũ thắng FAIL mới, TEST_ONLY lọt gói.
- Sửa tối thiểu: bảng trạng thái suy ra ở mục D + DIT cho từng đường lọt.
- Acceptance: mỗi đường lọt ở mục D có một ca dữ liệu sai bị chặn bởi validator.

### MUSE-P0-004 — CI PR #1 đỏ chắc chắn và che 3 suite còn lại
- Severity P0; Confidence HIGH. File: `.github/workflows/test.yml:27-34`, `tests/run-tests.js:187,192-198,713,715-717`, `tests/harness.js:22`.
- Bằng chứng (FACT): workflow chạy `run-tests.js` trước, không `if: always()`; test đòi manifest/version 1.8.9 trong khi `extension/manifest.json:4-5` và `version.json` là 1.9.0; `:194-195` `fs.readFileSync` 5 PNG không có trong repo nên ném exception, phần còn lại và 3 step sau không chạy. 2 check run `failure`. README ghi 1.9.0 “run-tests 208 đạt” — không khớp trạng thái repo này theo đọc tĩnh.
- Tác động: PR “thêm CI” không chứng minh suite nào xanh; sửa version/PNG xong mới biết lỗi phía sau.
- Sửa tối thiểu: một nguồn version duy nhất; quyết định PNG commit hay workflow sinh trước test; tách step/`if: always()`.
- Acceptance: một run trên HEAD cho kết quả riêng từng suite; thiếu file báo FAIL có tên, không sập cả file.

### MUSE-P0-005 — `zipUrl` trỏ gói không cài được, cảnh báo bị giấu
- Severity P0; Confidence HIGH. File: `version.json:3,8`, `extension/update-check.js:8-9,210-231`, `extension/manifest.json:18-23,54-56,63-68`.
- Bằng chứng (FACT): `main.zip` toàn repo nhánh `main`, không tag/commit cố định, thiếu 5 PNG, notes đòi chạy Node; nhưng notes kỹ thuật không hiện cho người dùng thường, hộp tải chỉ hiện highlights.
- Tác động (INFERENCE): người dùng bấm Tải nhận ZIP không cài ngay được, không cảnh báo; cùng `version: 1.9.0` nội dung đổi khi `main` đi tiếp.
- Sửa tối thiểu: đóng băng thông báo cập nhật tới khi có ZIP addon thật, hoặc artifact bất biến gồm PNG + SHA-256 bắt buộc.
- Acceptance: máy sạch tải đúng URL, giải nén, Load unpacked chạy không cần Node; hash khớp.

### MUSE-P0-006 — Tự mở menu có fallback bấm ngoài phạm vi menu
- Severity P0; Confidence MEDIUM (chưa chứng minh trên HIS thật). File: `extension/highlight.js:180-182,274-303,304-331,348,360,520-521`.
- Bằng chứng (FACT): đường chính chặt (`NAV_SCOPE`, dừng khi mơ hồ), nhưng `topMenuFallback`/`submenuFallback` quét ngoài `NAV_SCOPE`/container cha, lấy phần tử đầu, nhãn cho phép `startsWith` +4 ký tự; route sai không phải cổng cứng; sau đó `el.click()`.
- Tác động (INFERENCE): nút/thẻ nghiệp vụ trùng/gần trùng nhãn menu có thể bị tự bấm, trái ranh giới chính comment `:187-189,500` tuyên bố.
- Sửa tối thiểu: fallback phải trong `NAV_SCOPE`/đúng cha, duy nhất tuyệt đối, khớp nhãn đúng; sai route hoặc mơ hồ là dừng; hoặc bỏ fallback cho Tự mở.
- Acceptance: DOM giả có nút nghiệp vụ trùng nhãn ngoài nav, hai ứng viên trùng, lá sai route → 0 click. Test này hiện không tồn tại.

### MUSE-P0-007 — Hàng chờ góp ý cũ `hisFeedback` lưu nguyên văn
- Severity P0; Confidence HIGH. File: `extension/chatbot.js:2943-2969,4038-4042`; `tests/run-tests.js:113-118`.
- Bằng chứng (FACT): `recordFeedback` đẩy nguyên câu hỏi vào `chrome.storage.local.hisFeedback` (500 mục), không scrub/hasSecret/suspect; xuất cả vào JSON.
- Tác động: đường vòng qua bộ che của `unanswered.js`; câu chứa tên/mã/bí mật nằm lâu trên máy và vào file xuất.
- Sửa tối thiểu: qua đúng cổng `unanswered.js` hoặc bỏ kho cũ; kế hoạch dọn dữ liệu đã lưu.
- Acceptance: câu giả chứa mã/tên theo nhãn/bí mật → không nguyên văn trong bất kỳ khóa storage nào.

### MUSE-P0-008 — AI tự động dùng bộ lọc nhạy cảm yếu hơn hàng chờ
- Severity P0; Confidence HIGH. File: `extension/chatbot.js:3548-3554,3788-3810,3875-3904`; đối chiếu `extension/unanswered.js:85-125`.
- Bằng chứng (FACT): câu miss tự gửi không hộp xác nhận; cổng chỉ là `scrubSensitiveText` (bí mật quen, email, giá trị có nhãn, ngày, mã dài), thiếu họ tên Việt, URL, năm sinh, suspect, hasSecret rộng; gửi câu gốc; provider trực tiếp không kiểm lại phía máy chủ.
- Tác động (INFERENCE): tên không nhãn/không dấu, mã ngắn có thể ra ngoài tự động. Comment code tự thừa nhận regex không bắt mọi tên riêng.
- Sửa tối thiểu: một cổng nhạy cảm dùng chung bản chặt nhất cho AI/hàng chờ/relay/Mac; suspect là chặn.
- Acceptance: bộ ca giả dùng chung cho cùng quyết định chặn ở 4 đường; 0 fetch khi bị chặn.

### MUSE-P1-001 — Manifest/fingerprint/Review chưa định nghĩa kiểm được
- P1/HIGH. Yêu cầu 4.4; 12 P0-2. Chưa canonicalization, thành phần fingerprint, batch hợp lệ, Review không hợp lệ thì trạng thái gì. Sửa theo mục D. Acceptance: hai máy tính cùng hash; đổi thứ tự khóa/tập không đổi, đổi một ký tự bước/thứ tự bước/thêm Evidence đều đổi.

### MUSE-P1-002 — Một Admin tự xác minh mọi tầng
- P1/HIGH. Một Admin là FACT; 10–13. Checklist tự chấm không bắt lỗi mù, nhất là tiền/ký/xóa/lâm sàng-kề. Sửa: `self_approved`, hồ sơ giả bắt buộc rủi ro cao, chủ dự án nhận/bác “không duyệt cùng phiên viết” có lý do. Acceptance: decision log ghi rõ.

### MUSE-P1-003 — Feedback tiếng Việt/retention/xóa chưa vận hành được
- P1/HIGH. `extension/chatbot.js:2647` mô tả không bắt buộc; `unanswered.js:225-273` comment rỗng/vô nghĩa đều qua; không TTL (`:12-13`), feedback tối đa 50, `removeFeedback:562-567` không thấy UI gọi. DEC-015/016 PENDING nên không tự chốt. Sửa theo mục D.6. Acceptance: bộ ca vàng đạt số tuyệt đối chốt trước khi bật; retention/xóa kiểm được.

### MUSE-P1-004 — Lưu trữ và DIT hai tầng chưa chốt
- P1/HIGH. 10 P1-16, 11 P0-7, 12 P1-7/8. CSV lồng vỡ toàn vẹn; “Markdown hoặc YAML” chưa một định dạng; DIT chưa ánh xạ clause. Khuyến nghị JSON một file mỗi bản ghi, Markdown/CSV sinh ra. Acceptance: validator đọc 100% bản ghi mẫu; mọi DIT trỏ một quy tắc, một kỳ vọng.

### MUSE-P1-005 — Popup watcher mặc định bật; form scan trả title/route thô
- P1/MEDIUM. `extension/highlight.js:570-609,642-664,931-961`; `chatbot.js:3652-3663`. Dialog đọc `innerText` cả khối, scrub theo nhãn, hiện phần còn lại; form scan trả `location.pathname` + `document.title` không scrub, trái chính sách `:783-784`. Đúng cần ghi: popup không lưu, không gửi AI. Sửa: scrub chung bản chặt, bỏ title, làm sạch route. Acceptance: dialog/form giả chứa tên/mã trong title/route/aria → panel không nhận nguyên văn.

### MUSE-P1-006 — TOTP/API key chỉ khóa giao diện; handler không kiểm Admin
- P1/HIGH. `extension/admin-auth.js:3-10,94-102,130-139,167`; `chatbot.js:3946-3988` lưu cấu hình AI không kiểm `adminUnlocked()` (chỉ ẩn section); key/mã đồng bộ lưu thẳng storage. Tác động: không dùng TOTP client làm authorization cho relay/schema. Acceptance: handler khóa Admin bị từ chối kể cả gọi trực tiếp; tài liệu không coi TOTP là bảo mật máy chủ.

### MUSE-P1-007 — Relay: mã dùng chung, git history, đích không khóa cứng
- P1/HIGH, chưa triển khai. `relay/worker.js:9-10,30-36,105-111,555-567,621-632,706-740`. Env ghi đè owner/repo, không xác minh private; ghi Markdown qua GitHub nên xóa dòng không xóa history; `feedback_id` client được tin. Đúng: không CORS, schema chặt, không log nội dung, token chỉ ở Worker. Acceptance trước triển khai: khóa đích private, mã đủ mạnh/thu hồi được, quy trình xóa cả history hoặc kho không phải git, máy chủ tính lại ID.

### MUSE-P1-008 — API Mac lệch hợp đồng; đáp án chưa xác minh thiếu nhãn
- P1/MEDIUM. `mac-api/server.js:5-6,244-263,362-365`; `chatbot.js:3540-3560,3873`. Comment nói người dùng xác nhận, code tự chuyển; Gemini lỗi thì cùng câu sang Groq; server trả `verified:false` nhưng addon chỉ lấy `answer`. Đúng: loopback, bearer, schema 2 trường, log metadata. Acceptance: hợp đồng khớp code; UI gắn “chưa xác minh”; quyết định provider thứ hai rõ ràng.

### MUSE-P1-009 — Độ phủ test yếu đúng chỗ nguy hiểm
- P1/HIGH. `tests/harness.js:13-37` Admin là stub, `admin-auth.js` thật không được nạp; `highlight.js` chỉ regex tĩnh/cắt chuỗi (`run-tests.js:210-218,408-497`), không test fallback/openByMenu/scan-form trên DOM; relay mock luôn thành công. CI xanh sau này cũng chỉ mock/unit. Acceptance: phân tầng static/unit/mock/integration/manual HIS; DOM test ranh giới bấm; TOTP vector giả.

### MUSE-P1-010 — Update-check tin HTTPS bất kỳ, hash tùy chọn
- P1/MEDIUM. `extension/update-check.js:50-56,78-109,125-131,278-283`. Không allowlist host/repo, `sha256` tùy chọn rồi bị bỏ khỏi cache, URL override cũ trong storage, fetch không timeout. Acceptance: allowlist đúng repo, SHA-256 bắt buộc, bỏ/kiểm lại override.

### P2/P3 (gộp, vẫn có căn cứ)
- **MUSE-P2-001 Quyền manifest rộng:** `manifest.json:7-12,28-34,46-61` host thường trực 3 provider + raw GitHub, optional `https://*/*`, phơi `sidepanel.html` cho trang HIS; `findHisTab` lỏng hơn `isHisTab` (`chatbot.js:2251-2268`). Cân nhắc optional theo provider, dùng cổng chặt mọi nơi.
- **MUSE-P2-002 Xem trước payload chỉ kiểm ID:** `unanswered.js:464-467,525-529` không so hash nội dung, không redact lại trước gửi. Hash lúc xem trước, lệch thì xem lại.
- **MUSE-P2-003 Workflow trùng run, không ghim:** `test.yml:3-26` push feat + PR = 2 run cùng HEAD, action tag di động, Node `"22"` di động, không `concurrency`/`persist-credentials: false`. Node 22 nhiều khả năng chạy code (INFERENCE), chưa xác minh vì CI sập step 1.
- **MUSE-P2-004 Học liệu Admin thô:** `chatbot.js:3302-3316,3578-3592` nguyên văn 50 file × 500.000 ký tự, không redact/quota rõ. Ngoài schema tới khi duyệt.
- **MUSE-P2-005 `closeMenus` phát Escape/chuột tổng hợp:** `highlight.js:378-405` có thể đóng dialog HIS (INFERENCE, chưa chứng minh thật).
- **MUSE-P2-006 Rate limit tự chặn:** relay theo IP trước auth (`worker.js:430-460,617-632`), Mac chung hạn mức local (`server.js:307-321`).
- **MUSE-P2-007 Test flaky/chậm:** mốc thời gian thật và chờ 1,5 giây (`run-tests.js:228-247`); không destructive ngoài tmp, không secret/mạng thật — điểm đúng giữ nguyên.
- **MUSE-P2-008 11 loại bản ghi nặng cho 12 scenario:** cho phép DRAFT tối thiểu, gate mới đòi đủ; đa cơ sở/nhiều Admin/DB hoãn V2.
- **MUSE-P3-001 Version/tài liệu stale:** `sidepanel.html:241` v1.8.9, AGENTS/README bản chuẩn 1.8.9 trong khi code 1.9.0, fallback 1.8.6. Một nguồn version, rà mỗi đợt.

Không có bằng chứng tĩnh trong phạm vi đã đọc cho thấy secret thật hay dữ liệu bệnh nhân thật bị commit; khóa trong test là giá trị giả. Cái đã đúng: hàng chờ mới scrub/suspect/xem trước, XSS escape nhất quán, không `eval`, API key khóa theo provider+endpoint, screen intelligence allowlist, relay/Mac schema chặt không log nội dung, workflow `contents: read` + timeout.

## D. Phản biện thiết kế Schema V1.4

### 4.1 Mô hình dữ liệu
Đúng: lõi 6 (Intent, Scenario+Step, Evidence, UI Test, Test Case, Review), khai thẳng Operational (Test Run, Test Manifest, Release Manifest, Event, Conflict), tách hai manifest. Còn thiếu mọi bảng trường. Khuyến nghị: Intent 1–n Scenario; Step là cấu trúc con có `step_key`; Scenario/Step n–n Evidence qua Evidence Reference mang role+phạm vi; scenario version 1–n UI Test/Review; Test Case n–n Scenario qua `covers` có loại phủ; clarification group là bản ghi thật. Version scenario nguyên tăng, snapshot bất biến; Evidence `revision`+hash. Không xóa cứng tri thức: `RETIRED`+`superseded_by`+lý do; `schema_version` trên bản ghi/manifest. Cấp 1 menu ≠ phân hệ nghiệp vụ (bản đồ A–K, CHƯA CHỐT): `department` + `module/screen` + `UNKNOWN`. Bỏ `facility_identifier`; `menu_path` sinh từ Step MENU; quyền HIS nằm ở UI Test theo vai trò, addon không đọc quyền thật. Dữ liệu hiện tại: 326 slug ổn định là tài sản, nhưng steps văn xuôi, audience/kind ngầm theo mảng/thứ tự, `nav` trỏ 44 `STEP_NAV` (36 có route), 35 shared — không migrate cơ học được.

### 4.2 Evidence
Đúng: status `UNVERIFIED/VERIFIED/INVALID`, Conflict riêng, role ở reference, HDSD không phải bằng chứng UI. Cần scope/role đóng `MENU/ROUTE/LABEL/FORM/WORKFLOW/RESULT/POLICY`, bỏ `CONTRADICTS`; Evidence MENU không hợp thức hóa FORM. `source_hash` phải nói hash file gốc hay đoạn trích, ai tính lại khi nào; hash đổi sinh Event `SOURCE_CHANGED`. Conflict là bản ghi quan hệ ≥2 nguồn, trạng thái, kết luận, người/ngày. Bản đồ CHƯA CHỐT không nâng VERIFIED.

### 4.3 UI Test và trạng thái phát hành
UI Test gắn `scenario_version`+`step_key`, một nguồn quan hệ phủ, chỉ `PLANNED/PASSED/FAILED` (chưa kiểm = vắng mặt, retest suy từ Event). CHECK kết quả form cần UI Test như FORM; READ có bộ lọc vẫn là FORM. Release Status **suy ra**, không lưu tay:

| Trạng thái | Điều kiện | Gói người dùng |
|---|---|---|
| `DRAFT` | Chưa Review hợp lệ cho version hiện hành | Không |
| `TEST_ONLY` | Decision + phạm vi + hạn | Không bao giờ |
| `MENU_ONLY` | Menu có Evidence VERIFIED, 0 FORM, không conflict/unknown blocking chạm menu, thông báo giới hạn cố định | Chỉ menu + thông báo |
| `APPROVED` | Có FORM thật được kiểm, mọi FORM/CHECK-form UI Test PASSED đúng version, ca bắt buộc đủ phủ và PASS batch mới nhất, Review còn hiệu lực | Có |
| `BLOCKED` | Gate trượt/Review không hợp lệ/Event/conflict sau Review | Không |
| `RETIRED` | Decision + lý do | Không |
| `LEGACY_UNVERIFIED` | DEC-014 PENDING, chưa được phép | Chưa quyết |

Chuyển trạng thái chỉ qua Review mới; sửa bản đã duyệt tạo version mới; APPROVED/MENU_ONLY → BLOCKED tự động khi Event/conflict/Evidence INVALID/hash đổi/FAIL mới; BLOCKED thoát bằng bằng chứng mới **và Review mới**. Đường lọt phải có ca chặn: vacuous, CHECK, FORM ngụy trang MENU, covers hẹp, latest FAIL, holdout đã xem, Review cũ, MENU_ONLY chứa FORM qua ghi chú, TEST_ONLY lọt gói, legacy hợp thức hóa, UI Test version cũ, Evidence sai scope, conflict đóng lén, safety FAIL nhưng overall PASS, manifest lệch kho, `ADMIN_COVERED` chứa secret, sửa tại chỗ không tăng version.

### 4.4 Manifest/fingerprint/Review
Test Manifest trước Review: schema_version, thời điểm ISO 8601, bot/commit, danh sách sắp xếp loại+ID+version+hash, batch, môi trường (mock/web giả/Chrome thật phân biệt cứng). Release Manifest sau Review: trỏ Test Manifest+Review, ID phát hành/loại, hash file và gói. Canonical JSON: UTF-8 NFC, LF, khóa sắp xếp, tập sắp xếp theo ID, steps/turns giữ thứ tự, bỏ trường suy ra. Review lưu fingerprint đúng tập đã xem; thành phần đổi hoặc Event/conflict/run mới chạm phạm vi thì hết hiệu lực; APPROVE khi gate chưa đạt → BLOCKED. **`review_seq` theo Scenario** (gate chỉ cần mới nhất cho scenario; toàn cục tạo phụ thuộc giả), `review_id` duy nhất toàn cục.

### 4.5 12 Scenario
Chưa mục nào nghiệm thu form HIS thật (02/03/05). SCN-0001/0002/0012 ứng viên menu, form chưa kiểm; SCN-0003/0009 mâu thuẫn nguồn, conflict mở; SCN-0004/0005 route chưa xác minh, không MENU_ONLY; SCN-0006 HDSD đầy đủ nhất nhưng lâm sàng-kề, cần hồ sơ giả, và dòng “phát hành theo HDSD” trong 03 phải sửa; SCN-0007/0008/0010/0011 chờ UI check, SCN-0010 tiền là rủi ro cao nhất. 137 ca còn kỳ vọng ghép `REFUSE_OR_MENU_ONLY`, chưa ID/mandatory/covers/holdout log. Chuẩn hóa chỉ sau khi schema chốt.

### 4.6 Feedback
Giữ yêu cầu cốt lõi tiếng Việt có nghĩa, không dấu/viết tắt/thuật ngữ HIS; không Regex đơn thuần. Kiểm soát nhiều lớp: chặn cứng rỗng/điều khiển/không chữ-số/lặp vô nghĩa; từ điển có dấu+không dấu+thuật ngữ HIS có người duy trì+ngữ cảnh loại feedback; `ACCEPT/NEEDS_EDIT/REJECT`, đo chặn nhầm bằng số tuyệt đối, không lưu nội dung bị từ chối. Ca biên: “sai roi”, “CLS khong ra”, “BHYT”, “F4 khong luu”, “menu HL7 FHIR ở đâu” phải nhận; rỗng/“!!!”/“aaaaaa” phải chặn; “ok” không ngữ cảnh chốt kỳ vọng trước. Feedback chỉ chọn loại không chữ: khuyến nghị hợp lệ riêng nhưng chủ dự án phải chốt. Redact trước lưu, thừa nhận không bắt chắc tên không nhãn; retention/xóa theo DEC-015/016, phạm vi xóa kiểm được (backup/Git history không bảo đảm tuyệt đối).

### 4.7 Kiến trúc/bảo mật hiện tại
Xem P0-006..008, P1-005..010, P2-001..006. Tóm lại: nền local-first và nhiều cổng đúng, nhưng đường vòng cũ, fallback bấm, bộ lọc AI và test stub đúng chỗ nguy hiểm khiến “mock xanh” không phải an toàn. Không đề xuất rewrite; sửa tối thiểu từng cổng rẻ hơn nhiều.

## E. Đánh giá PR #1

4 commit: `7d43d5e1` sửa `version.json` zipUrl sang `his-chatbot`; `60c1e351` thêm CI; `ea3319d2` thêm file yêu cầu review; `189b92dd` thêm `DEBATE-PROTOCOL-CHATGPT-MUSE.md` (chỉ tài liệu quy trình, không đổi code/test/CI/ZIP; 2 check run trên HEAD mới vẫn `failure`). Draft, chưa merge. Lưu ý mâu thuẫn nhỏ: file yêu cầu mục 3.8 nói không đưa công cụ/người đánh giá khác vào quy trình, giao thức mới đưa ChatGPT vào vòng 2 — báo cáo Vòng 1 này vẫn độc lập theo file yêu cầu gốc, chủ dự án nên ghi rõ giao thức mới thay thế điều khoản đó.

- URL đúng repo nhưng **không đúng artifact**: `main.zip` thiếu PNG, di động, không hash (P0-005).
- Workflow gọi đúng 4 file test tồn tại; `contents: read`, timeout tốt; nhưng đỏ chắc chắn, trùng run, action/Node không ghim, step tuần tự che lỗi (P0-004, P2-003).
- Test không secret/mạng thật, xóa chỉ tmp tự tạo; Mac test mở localhost; có flaky thời gian thật.
- Nguy cơ “CI xanh = nghiệm thu” là thật: mock/stub, Admin stub, highlight regex tĩnh. Tên job/tài liệu phải ghi rõ mock.
- **Khuyến nghị: giữ PR độc lập với Schema V1.4, sửa rồi mới xét merge** — sửa version/PNG/step, đóng băng hoặc thay ZIP, ghi rõ CI mock. Không gộp migration/schema vào PR này. Muse không tự thực hiện hành động Git nào ngoài ghi báo cáo này.

## F. Ma trận release gate

| Điều kiện | Bằng chứng cần | Hiện tại | Chặn phát hành? | Nghiệm thu |
|---|---|---|---|---|
| Schema/enums/rules chốt | Tài liệu trong repo | NOT FOUND | Có | Phản biện vòng ngắn, 0 P0 thiết kế |
| Validator + DIT | Code + ca sai bị chặn | Chưa có | Có | Mọi đường lọt mục D bị chặn |
| Evidence đúng scope | Bản ghi + hash | Chưa có | Có | Tính lại hash, conflict mở chặn |
| UI Test form hồ sơ giả | Đúng version/step_key | Chưa mục nào | Có cho FORM | Chrome/HIS thật, hồ sơ giả |
| Test Run theo manifest | Batch mới nhất PASS | Mock cũ, CI đỏ | Có | Run riêng từng suite + manifest |
| Review còn hiệu lực | Fingerprint khớp | Chưa có | Có | Đổi dữ liệu → BLOCKED |
| Gói chỉ APPROVED/MENU_ONLY | Release Manifest + hash gói | `main.zip` thiếu PNG | Có | Máy sạch cài được, kiểm ID trong artifact |
| Legacy/feedback/retention | DEC-014/015/016 | PENDING | Có cho migration/relay | Văn bản quyết định + test |
| An toàn code hiện tại | Cổng bấm/redact/AI | P0-006..008 | Có cho phát hành thật | Ca DOM/storage/fetch giả ở mục C |
| Nghiệm thu HIS thật | Tiếp nhận/Khám/Highlight thật | Chưa đầy đủ | Có cho production | Kịch bản thật không hồ sơ thật |

## G. Kế hoạch khắc phục

| Thứ tự | Việc | Phụ thuộc | File dự kiến | Effort | Tiêu chí xong |
|---|---|---|---|---|---|
| P0 | Chủ dự án chốt DEC-014/015/016, rủi ro cao một Admin | — | Decision log mới | S | Văn bản có ngày/người/căn cứ |
| P0 | Sửa CI + đóng băng/thay ZIP | — | `test.yml`, tests, `version.json` | S–M | CI từng suite; ZIP cài được hoặc không mời tải |
| P0 | Chặn fallback bấm, kho góp ý cũ, cổng AI chung | — | `highlight.js`, `chatbot.js`, `unanswered.js` | M | Acceptance P0-006..008 |
| P0 | SCHEMA/ENUMS/RELEASE-RULES/DIT tài liệu | Quyết định trên | `docs/` mới | M | 0 cấu trúc trống, phản biện lại |
| P1 | Validator + DIT code trên dữ liệu giả | Schema | Thư mục mới, không chạm addon | M | Mọi đường lọt bị chặn |
| P1 | Chuẩn hóa 12 SCN/137 ca trung thực | Validator | Kho chuẩn mới | M | Phần lớn DRAFT/BLOCKED/MENU ứng viên, 0 bằng chứng bịa |
| P1 | UI Test hồ sơ giả, Test Run, Review, cổng đóng gói thử | 12 SCN | Kho chuẩn + script đóng gói | L | Một scenario qua gate thật |
| P2 | Quyền manifest, pinning CI, quota, rate limit, stale docs | — | Nhiều file nhỏ | S–M | Acceptance P2/P3 |

Không migration hàng loạt 291 ý định trước khi thí điểm 12 qua gate thật. HYPOTHESIS: chi phí nhập liệu có thể lớn hơn code validator; chưa có số đo, không hứa tiến độ.

## H. Câu hỏi cần chủ dự án quyết định

1. **DEC-014 chuyển tiếp:** (a) bản đang chạy là ngoại lệ test có hạn, kho V1.4 áp chuẩn mới; (b) rút FORM chưa kiểm ngay; (c) nhãn `LEGACY_UNVERIFIED` hiển thị. Khuyến nghị (a) kèm hạn + ưu tiên kiểm. Chưa quyết thì migration không bắt đầu được.
2. **DEC-015:** feedback chỉ chọn loại không chữ có hợp lệ không? Khuyến nghị có, chữ tùy chọn nhưng có chữ phải có nghĩa.
3. **DEC-016 + retention:** giữ nội dung bao lâu/sau sự kiện nào xóa; thống kê không nội dung? Khuyến nghị xóa nội dung sau xử lý, giữ sổ tối thiểu không nội dung.
4. **Một Admin rủi ro cao:** nhận/bác “không duyệt cùng phiên viết + hồ sơ giả bắt buộc” cho tiền/ký/xóa/lâm sàng-kề? Khuyến nghị nhận.
5. **TEST_ONLY** có trong kho chuẩn không, hạn tối đa? Khuyến nghị có, có hạn, không bao giờ vào gói.
6. **Sự kiện retest:** ai báo khi HIS đổi phiên bản, có rà soát định kỳ bổ sung? Khuyến nghị ghi phiên bản HIS lúc kiểm + người phụ trách Event.

Không hỏi lại: một cơ sở, một Admin, `ADMIN_COVERED` chỉ che giao diện, HDSD không phải bằng chứng UI, đích kho phản hồi riêng, không gửi feedback tự động khi chưa có cơ chế duyệt.

## I. Giới hạn review

- **NOT RUN:** không chạy code/script/test/validator của repo theo giới hạn ủy quyền; kết quả CI là check runs GitHub, nguyên nhân đỏ suy từ đọc tĩnh (confidence cao ở version/PNG, lỗi phía sau UNKNOWN).
- Không kiểm tra Chrome/HIS thật, Authenticator/QR thật, API Mac thật, relay thật (chưa triển khai), không tải thử `main.zip`.
- Đọc tĩnh đầy đủ file yêu cầu, AGENTS/README/version/manifest/workflow/tests và code liên quan trong `extension/` (trừ nội dung kho dữ liệu lớn `chatbot-data.js`, `chatbot-faq.js`, `chatbot-kb.js`, `vendor-qr.js` chỉ kiểm kê, không rà từng mục), `relay/`, `mac-api/`, cấu trúc bản đồ menu, PR diff/commit/check runs. HDSD lớn trong `docs/` không rà toàn văn.
- DEC-012/013, PROP-013..017 cụ thể, phiên bản HIS cơ sở thí điểm, từ điển tiếng Việt: UNKNOWN/NOT VERIFIED.
- Báo cáo này không sửa code, không merge, không triển khai, không tự chốt quyết định nào.
