# His 4.0 Chatbox Support — tài liệu lịch sử addon (bản hiện tại 1.9.4-test local/web giả lập/Git nhánh tích hợp `feat/1.9.4-schema-v1.4-integration`; ZIP/Chrome thật 1.8.9, Mac offline khi kiểm tối 16/12/2026, xem `../AGENTS.md` và `../README.md`)

Chatbox hướng dẫn sử dụng VNPT HIS 4.0 cho người dùng cuối: Side Panel, nút chat nổi, 279 ý định thường, 50 Admin cũ (24 mở/26 khóa), kho 1.015 mục, FAQ 946 mục thô (857 khóa duy nhất), 1.077 mã MSG, bản đồ 101+87 chức năng, Highlight menu từng bước.

> Đây là **bản kiểm tra**, chưa phải bản production đã nghiệm thu. Chưa kiểm chứng trên DOM HIS thật trong đợt tạo bản này.

### Bản 1.9.4-test (16/12/2026) — local/web giả lập/nhánh tích hợp, chưa ZIP/Release/merge

**1.9.4-test (16/12/2026, local + web giả lập + Git nhánh tích hợp `feat/1.9.4-schema-v1.4-integration`; chưa ZIP/Release/merge/production):** Siết an toàn theo phản biện vòng 3. P0-005+P1-010: đóng băng đường tải cập nhật/`main.zip`, allowlist host/repo, SHA-256 bắt buộc, timeout — không có gói cài thật kèm mã kiểm tra thì không mời tải. P0-004: một nguồn version từ manifest; CI sinh 5 PNG từ `assets/logo-base64.json` và tách suite với `if: always()`. P0-006: Tự mở strict theo `NAV_SCOPE`/container cha/ứng viên duy nhất/nhãn chính xác/route và kiểm lại trước click; Highlight thủ công hết fallback toàn trang. P0-007: `hisFeedback` ngừng lưu nguyên văn, export scrub + metadata chặt, **không xóa dữ liệu cũ**. P0-008: `sensitive-policy` dùng chung addon/hàng chờ/export/relay/Mac (3 bản khớp byte). Đã làm P1-005, P1-006, P1-008, P2-002; P1-007/P1-009 và P2-001/P2-003/P2-004/P2-006 mới một phần. `docs/schema-v1.4/` gồm 6 file, 910 dòng, 78 ca DIT đều `NOT_RUN`, **chờ duyệt, chưa validator, chưa migration**; DEC-014/015/016 đang pending và 6 quyết định chưa được chủ dự án chọn — không tự chọn thay. Test giả/mock **240+21+39+38+28 = 366 đạt, 0 fail**. Web giả lập 1.9.4: 18 asset khớp source, probe Tiếp nhận/Highlight 3/3/Tự mở 3/3/feedback/nhạy cảm bị chặn/không `main.zip`, 0 lỗi console/mạng ngoài — không phải Chrome/HIS thật. API Mac code local **0.1.3-test**; Mac offline khi kiểm tối 16/12/2026 nên chưa chép/chạy lại và file dự án Mac chưa cập nhật trong đợt này. Nội dung Admin vẫn dạng rõ trong source công khai, Authenticator/TOTP chỉ che giao diện. Gate còn mở: duyệt schema + validator + 78 DIT, DEC-014/015/016 và 6 quyết định, phần P1/P2 còn lại, gói cập nhật thật kèm SHA-256, relay thật/token, nghiệm thu Chrome/HIS thật; chưa merge/production/ZIP/Release/dữ liệu thật/migration.

**Git 1.9.4 — một nhánh tích hợp, không tách 3 nhánh:** nền local 1.9.3/1.9.4 và remote 1.9.0 + 8 commit vá hẹp của agent khác trên `feat/schema-v1.4-rollout` (sau `22a7d20`, HEAD khi kiểm trước khi tạo nhánh `1ac227120aa193f1aadfb3e5abf257d5bf78c03d`; `main` `3ff5c5513944d03c990c94b5f424a3adc75f2374`, 1.9.0) chồng nhau trên cùng file lõi, nên tách 3 nhánh sẽ tạo ba nền không kiểm được chung. 8 commit đó đã được đối chiếu: local là superset và đã vá thêm 2 điểm remote chặt hơn; CI của nhánh cũ từng có 2 run failure khi audit. Nhánh `feat/1.9.4-schema-v1.4-integration` được tạo từ HEAD `feat/schema-v1.4-rollout` đó để giữ nguyên `docs/reviews/` remote; không sửa `feat/schema-v1.4-rollout`/PR #1/`main`, không merge. Trên nhánh tích hợp mới, bản local 1.9.4 là bản được chọn cho file chồng nhau sau đối chiếu (chủ dự án đã duyệt triển khai local lên Git); commit mới nhất xem HEAD của nhánh. Connector GitHub của Muse chỉ đẩy file text UTF-8 nên 5 PNG binary không vào repo trong đợt này — khác phương án đưa PNG thật vào repo; CI và máy clone sinh lại PNG từ base64 bằng `node scripts/tao-logo-png.js`. Không đẩy `config.txt`/secret/sync records. CI kích hoạt khi push `feat/**`; kết quả thật phải xem trên GitHub Actions của đúng HEAD, tài liệu này không tuyên bố CI xanh trước khi thấy kết quả. **Giới hạn đợt đẩy:** `.github/workflows/test.yml` bản 1.9.4 (5 suite, `if: always()`) bị GitHub từ chối 403 `Resource not accessible by integration` qua connector nên **chưa lên GitHub**; nhánh tích hợp còn workflow cũ của nhánh gốc (sinh PNG + 4 suite, chưa có suite safety 1.9.4/`if: always()`), file workflow mới chỉ ở local cho tới khi có quyền workflows.

### Bản 1.8.2-test (15/12/2026) — gói cài thử API Mac, CHƯA phát hành

Chủ dự án yêu cầu đóng gói để cài thử API. Bản này gồm các sửa sau gói 1.8.1: chào/cảm ơn/ok/tạm biệt đứng một mình; một cửa gửi chống Enter của bộ gõ tiếng Việt/phím lặp/trùng kích hoạt; không thẻ “chưa rõ” thừa; thanh điều hướng thành công tự tắt sau 2 giây; lựa chọn **API HIS trên Mac của tôi**. Khi lưu endpoint localhost, addon xin đúng mẫu quyền `http://127.0.0.1/*` đã khai trong manifest (không gắn cổng vào mẫu quyền; URL gọi vẫn `http://127.0.0.1:8787/v1/chat`). ZIP chỉ addon là `HIS-AI-1.8.2.zip`, thư mục `HIS-AI/`. Chưa đẩy GitHub; API trên Mac đã hiện health thật, nhưng bản addon này chưa được cài/thử Gemini/Groq thật khi đóng gói.

### Bản 1.8.1-test (15/12/2026) — bản sửa sau lần thử Chrome/HIS thật đầu tiên, CHƯA phát hành

Đợt sửa này lúc đầu giữ nguyên số 1.8.0-test nên không phân biệt được với bản cũ; nay nâng lên **1.8.1-test** (manifest `1.8.1` / `1.8.1-test`), chỉ đổi số phiên bản so với gói sửa đó, không đổi hành vi khác. Lịch sử 1.8.0-test giữ ở mục dưới.

- **Tự kết nối trang HIS (15/12/2026, sau lần thử Chrome/HIS thật đầu tiên):** người dùng đã Load unpacked và thử một phần — panel nhận tab HIS, nút Highlight trong chatbox hiện, nhưng tam giác trên menu không hiện và bot không đọc được Trang chủ. Nay thêm quyền `scripting` (host HIS `https://*.vnpthis.vn/*` giữ nguyên): trước Highlight/đọc màn hình addon ping content script, không phản hồi thì tiêm lại `highlight.js` vào đúng tab HIS một lần (từng phần tự đánh dấu, không chạy trùng) rồi gửi lại; tiêm vẫn lỗi thì báo rõ bằng chữ lớn, **không tự reload tab**. Đầu panel phân biệt “Đã kết nối trang HIS” / “Có tab HIS nhưng chưa kết nối” / chưa có tab; content script vắng vẫn nhận diện màn hình bằng route sạch từ `tab.url` (bỏ query/hash/định danh), kể cả Trang chủ. Bỏ chữ cứng “đang ở màn hình Tiếp nhận” trong bot22 (rà toàn bộ bot22, chỉ còn câu điều kiện “Nếu…”); câu một từ mơ hồ như “nhận” hỏi lại kèm lựa chọn có Highlight, không xuống thẻ kho chung; `hasSubmenu()` nhận thêm ▼/▾ và icon chữ Material phổ biến. Selector trên HIS thật **chưa được chứng minh** sau sửa — cần người dùng cài lại và thử.
- **Logo mới (15/12/2026):** robot y tế trên chữ H, nền xanh dương, từ ảnh chủ dự án gửi; cắt vuông quanh họa tiết, bỏ vùng trống thừa và dấu sao nhỏ góc dưới phải; `logo.png` 512×512, icon 16/32/48/128 đúng kích thước, manifest trỏ đủ.
- **ZIP cài đặt chỉ chứa addon:** `his-4.0-chatbox-support-v1.8.1-test-addon.zip` chỉ có file chạy của addon (gồm bản đồ menu trong addon), `manifest.json` ở gốc thư mục giải nén để Load unpacked ngay; không kèm `docs/`, `relay/`, `tests/` hay README dự án. Source đầy đủ vẫn ở thư mục dự án.
- **Test trong gói:** `tests/run-tests.js` (chạy `node tests/run-tests.js`), dữ liệu giả/stub, fetch toàn cục bị chặn — đợt này **74 đạt, 0 fail** (thêm ping fail → tiêm → gửi lại, tiêm fail báo rõ, trạng thái ba mức, route Trang chủ dự phòng, bot22 không chữ cứng, câu ngắn). Test stub không chứng minh Highlight chạy trên DOM HIS thật, selector menu/popup/form thật, hay Chrome thật.

- **API HIS trên Mac, bản thử localhost (15/12/2026 tối):** chủ dự án chọn Mac gọi Gemini chính, Groq dự phòng. Kho trong addon trả trước; lựa chọn `API HIS trên Mac của tôi` chỉ mở xem trước cho `miss` thật của người dùng thường, không câu mẫu/error/Admin/blocked/restricted/hệ thống/lâm sàng/nhạy cảm, xác nhận từng lần và payload chỉ `version + question` (không route/popup/ô/menu/hồ sơ). `mac-api/server.js` dùng Node stdlib, bắt buộc loopback, khóa truy cập riêng, giới hạn body/câu/tốc độ/đồng thời/timeout, kiểm tra lại chủ đề và dữ liệu nhạy cảm, không log câu/đáp án/khóa/IP; Gemini lỗi/429/timeout/rỗng mới sang Groq, cả hai lỗi thì addon giữ hàng chờ. Đáp án AI luôn `menuPath=null` trong bản thử vì chưa có ánh xạ menu đã xác minh. Test mock `tests/test-mac-api.js` **25 đạt**, hồi quy `tests/run-tests.js` **85 đạt**. Chưa có khóa thật, chưa gọi Gemini/Groq thật, chưa HTTPS/tunnel/máy nhân viên, Mac phải bật và cửa sổ API phải mở; chưa đóng ZIP addon hay đẩy GitHub trong đợt này.

### Bản 1.8.0-test (15/12/2026) — sửa Highlight + hàng chờ câu chưa trả lời, CHƯA phát hành

Nền là bản 1.7.0 trên GitHub (commit `605cfe34994ae7e875808ae035e565e75cbec293`); hàng chờ câu chưa trả lời và `relay/` ghép tay từ bản 1.4.2 local (bản 1.4.2 đó chưa từng lên GitHub). Bản này **chưa đẩy GitHub, chưa triển khai Cloudflare**; người dùng đã Load unpacked và thử một phần trên Chrome/HIS thật ngày 15/12/2026 (xem bản sửa 1.8.1-test ở trên), còn kiểm thử tự động dưới đây là dữ liệu giả/stub.

- **Highlight không còn bị nuốt:** FAQ và học liệu (chỉ Admin) thừa hưởng đường menu đã xác minh của ý định khớp; lối tắt khám bệnh có menu/route Khám bệnh; kho dự phòng chỉ gắn menu khi câu hỏi khớp đủ tên chức năng (mơ hồ thì không nút, không đoán); chức năng dùng chung chỉ có nút khi câu có ngữ cảnh khám/điều trị ngoại trú; đang ở đúng màn hình vẫn giữ nút Highlight/Tự mở; Highlight và Tự mở tìm tab HIS giống nhau, không gửi sang tab không phải HIS.
- **FAQ, số thật đo lại bằng test:** 946 mục thô; 925 lập chỉ mục (bỏ FAQ-001..021); **857 tới được bằng khóa duy nhất** (cách hỏi hoặc tiêu đề đầy đủ); **68 còn trùng cả tiêu đề** nên chưa tới được riêng lẻ. Cách hỏi tranh chấp nhiều phân hệ thì hỏi chọn đúng phân hệ, không chọn bừa. **Không tuyên bố 2.839 cách hỏi hay 22 ca BOT đạt**: đó là tuyên bố của bản 1.7.0, kho không có test chứng minh và đợt này không chạy lại toàn bộ.
- **Cổng audience trước mọi kho:** người thường không nhận nội dung cấu hình/Admin qua FAQ, kho, ý định, học liệu hay lối tắt; học liệu dạy tay/file và file xuất góp ý chỉ trong phiên Admin (dữ liệu đã lưu giữ nguyên). API key chỉ thuộc đúng một nhà cung cấp (tùy chỉnh: đúng một endpoint), đổi nơi mà không nhập key mới thì key cũ bị bỏ. `recordFeedback` ghi đúng mảng góp ý, không chạm học liệu.
- **Đọc màn hình hẹp lại:** bỏ đọc chữ toàn trang/dòng bệnh nhân; phân tích mặc định chỉ route đã sạch/module, đếm cấu trúc hay biểu tượng trạng thái chỉ khi người dùng xin rõ; Highlight ô bắt buộc trên form **mặc định tắt**, có công tắc trong Cài đặt. 5 file PNG biểu tượng là file thật; bản đồ menu lọc phần cấu hình khỏi giao diện xem (file gốc vẫn trong gói — chỉ che giao diện).
- **Hàng chờ câu chưa trả lời** (`extension/unanswered.js`): chỉ câu `miss` thật vào hàng chờ trên chính máy; `blocked`/`ambiguous`/`answered`, câu mẫu, phiên Admin, cấu hình/hệ thống, bí mật và popup tự thấy không ghi. Câu được che dữ liệu nhạy cảm, khử trùng, tối đa 200 mục; câu nghi nhạy cảm không gửi đồng bộ được. Chưa cấu hình trung gian thì addon không gọi mạng; chỉ Admin cấu hình, xem trước đúng lô và xác nhận mới gửi. Kho riêng đi kèm là `his-ai-support-private` (Private; theo bản ghi cũ mới có README, chưa có câu hỏi); trung gian Cloudflare trong `relay/` **chưa triển khai, chưa có token/mã thật**.
- **Che giao diện Admin không phải bảo mật thật:** Authenticator chỉ khóa giao diện trên máy này; tài liệu Admin vẫn dạng rõ trong source/gói, ai có file đều đọc được. Không đưa mật khẩu/token/CCCD/dữ liệu bệnh nhân thật vào gói.

### Bản 1.4.2 (15/12/2026)

- Nạp HDSD DMS VNPT HIS 4.0 UM 1.0.0 (tài liệu Word 141 MB chuyển Markdown bằng MarkItDown): nguồn sạch `docs/HDSD-DMS-VNPT-HIS4.0-UM-1.0.0.md`, thêm 489 mục chức năng vào kho kiến thức dự phòng (tổng 1.014 mục), bỏ ảnh chụp màn hình và các mục cấu hình nghiệp vụ. Chưa kiểm chứng Chrome/HIS thật.

### Bản 1.4.3 (15/12/2026)

- Phân biệt rõ hướng dẫn người dùng và cấu hình trong HDSD DMS UM 1.0.0: 399 mục gắn `audience=user`, 90 mục Quản trị hệ thống/Danh mục/cấu hình gắn `audience=admin`, chỉ trả lời khi Admin Authenticator đang mở; người thường không thấy các mục cấu hình.

### Bản 1.4.4 (15/12/2026)

- Biểu tượng trạng thái bệnh nhân trong chat: 🔴 Chờ khám, 🟠 Đang khám, 🟢 Kết thúc khám, 🚩 Chưa thực hiện CLS, 🟧 Đang thực hiện CLS, 🟩 Đã thực hiện CLS, 🔵 BN ưu tiên, 🔴 BN cấp cứu. Hỏi "trạng thái bệnh nhân" để chatbot nhận biết và đếm biểu tượng trên màn hình danh sách hiện tại (chỉ đếm, không đọc thông tin bệnh nhân).

### Bản 1.4.5 (15/12/2026)

- Cập nhật logo robot HIS 4.0 (icon16/32/48/128) cho thẻ extension, biểu tượng thanh công cụ, header khung chat và bong bóng nổi.

### Bản 1.4.6 (15/12/2026)

- Sửa lỗi không thấy menu cấp 1 "Ngoại trú" trên thanh ngang: tìm menu cả ngoài vùng nav ở dải trên cùng, trùng tên thì chọn mục trên cùng/trái nhất.

### Bản 1.4.7 (15/12/2026)

- Quét trực tiếp dải menu trên cùng theo chữ hiển thị để nhận diện menu cấp 1 khi bộ lọc vùng nav không khớp.

### Bản 1.4.8 (15/12/2026)

- Nhận diện menu con trong dropdown đang mở theo nhãn bản đồ menu, phân biệt menu cha có mũi tên và mục lá trùng tên.

### Bản 1.4.9 (15/12/2026)

- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y" để phân biệt với các bước hướng dẫn thao tác.

### Bản 1.5.0 (15/12/2026)

- Đọc hiểu từ viết tắt (BN, CLS, BHYT, BHXH, HĐĐT, BADN, KSK, KCB, CDHA, TDCN, HSBA, EMR...) và câu hỏi không dấu.
- Ghi nhận câu trả lời chưa đúng khi bấm "Không phải..."; xuất file góp ý trong Cài đặt để nạp kho `docs/FEEDBACK.md` trên Git.
- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y", tách khỏi bước hướng dẫn thao tác.

### Bản 1.5.1 (15/12/2026)

- Câu hỏi chưa rõ: chatbot hỏi lại, đưa tối đa 3 mục gần nhất để người dùng bấm chọn đúng hướng dẫn cần thiết.

### Bản 1.5.2 (15/12/2026)

- Hiểu câu nối tiếp "rồi thao tác khám bệnh ntn" sau tiếp nhận; câu mơ hồ thì hỏi lại chọn phần cần hướng dẫn.

### Bản 1.5.3 (15/12/2026)

- Tới đúng chức năng thì thông báo điều hướng tự đóng sau 1,5 giây.

### Bản 1.5.4 (15/12/2026)

- Highlight theo bước hướng dẫn chi tiết: menu có dấu !, form nhập highlight xanh ô bắt buộc chưa nhập, nhập xong tự mất, đủ thì nút Lưu sáng.

### Bản 1.5.5 (15/12/2026)

- Nút Lưu bước tiếp theo highlight ngay cùng các ô nhập, không đợi nhập hết.

### Bản 1.5.6 (15/12/2026)

- Admin dạy kiến thức bằng lệnh "Học: [câu hỏi] => [câu trả lời]", dùng ngay trên máy, xuất file đồng bộ Git.

### Bản 1.5.7 (15/12/2026)

- Chế độ Admin hiện nút + cạnh khung chat để thêm file học liệu, xuất kèm file góp ý nạp Git.

### Bản 1.5.8 (15/12/2026)

- Chatbot tự tìm trong học liệu Admin đã thêm và trích dòng liên quan; học liệu phức tạp vẫn cần agent phân tích nạp kho Git.

### Bản 1.6.0 (15/12/2026)

- Vào đúng form menu tự tắt, highlight form nhập, nút Lưu kèm dấu !.

### Bản 1.6.1 (15/12/2026)

- Highlight ô nhập dấu * màu vàng, dấu ! cùng tông vàng.

### Bản 1.7.0 (15/12/2026)

- Nạp toàn bộ ngân hàng FAQ **946 mục** (`extension/chatbot-faq.js`, nguồn sạch `docs/NGAN-HANG-FAQ-CHATBOT.md`): 2.839 cách hỏi có dấu/không dấu/viết tắt trong dữ liệu (nhiều cách hỏi trùng nhau giữa các mục, xem số thật ở 1.8.0-test); 821 FAQ người dùng cuối trả lời theo HDSD kèm ranh giới không suy diễn và nguồn, 125 FAQ cấu hình/danh mục/quản trị chỉ mở trong Admin Authenticator, người thường bị từ chối lịch sự. Các bước dạng “1) …; 2) …” được trình bày gạch đầu dòng “- Bước 1: …”. Tuyên bố gốc của bản này là đã kiểm thử offline toàn bộ 2.839 cách hỏi + 22 ca BOT, nhưng kho không có test đi kèm và tuyên bố đó chưa được xác minh độc lập; số tới được thật đo lại ở mục 1.8.0-test trên.

### Bản 1.6.9 (15/12/2026)

- Nạp ngân hàng FAQ 21 mục (FAQ-001..021) và kịch bản hội thoại BOT-01..22 vào bot: phân nhánh tiếp nhận BHYT/viện phí, thẻ BHYT sai/hết hạn (không suy diễn chặn lưu), thiếu ngày sinh, trùng CCCD/tên, gọi lại STT, khám lâm sàng/cân nặng/BMI, chỉ định CLS tại tiếp nhận, thanh toán/không tìm thấy bệnh nhân, đổi công khám đã thanh toán, đồng bộ EMR, báo cáo xuất nhập tồn, heading thiếu bước thì nêu giới hạn và đề nghị BA bổ sung. Hiểu cách hỏi có dấu/không dấu/viết tắt (hd, bn, dv, ko, bc, stt...). Nguồn sạch: `docs/NGAN-HANG-FAQ-CHATBOT.md`, `docs/KICH-BAN-HOI-THOAI-BOT22.md`.

### Bản 1.6.8 (15/12/2026)

- Gạch đầu dòng mỗi bước hướng dẫn theo mẫu “- Bước 1: …”, “- Bước 2: …”.

### Bản 1.6.7 (15/12/2026)

- Kiểm thử offline 2.924 câu hỏi (4 dạng gợi ý × 731 chức năng): bổ sung chặn nội dung danh mục, quản lý nhân viên, quản lý kinh doanh, thiết lập đơn vị cho người dùng thường (chỉ mở trong Admin Authenticator); tăng tốc tra cứu kho kiến thức bằng cache bản không dấu.

### Bản 1.6.7 (15/12/2026)

- Chấm đầu dòng mỗi bước hướng dẫn: “• Bước 1: …”, “• Bước 2: …”.
- Tăng tốc trả lời bằng cache bản không dấu của kho kiến thức.

### Bản 1.6.6 (15/12/2026)

- “Chỗ này bị sai, chỉ tôi cách sửa”: bot đọc trực tiếp màn hình HIS đang mở trên máy người dùng — chức năng hiện tại, popup lỗi, trường bị đánh dấu sai, ô đang nhập — rồi chỉ cách sửa tại chỗ, không xin ảnh chụp.

### Bản 1.6.5 (15/12/2026)

- Học 4 dạng câu hỏi gợi ý trong bộ kiểm thử: “Hướng dẫn tôi X”, “Tôi làm X thế nào?”, “Chức năng X ở đâu?” đều hiểu là hỏi hướng dẫn chức năng X; “Chỗ này bị sai, chỉ tôi cách sửa” thì hỏi lại màn hình/ảnh lỗi thay vì đoán.

### Bản 1.6.4 (15/12/2026)

- Hỏi “khám bệnh / khám bệnh ngoại trú thì sao” trả hướng dẫn khám bệnh từng bước (vào menu, chọn bệnh nhân chờ khám, khám lâm sàng, chỉ định CLS/kê đơn, xử trí và Lưu) kèm nút chỉ đường, thay vì mục danh sách chờ khám/màn hình LCD.
- Trình bày câu trả lời từ HDSD DMS sạch hơn: bỏ ký hiệu #### và bảng thành phần, trích đúng Mô tả tóm tắt, Đường dẫn và Các bước thực hiện.

### Bản 1.6.3 (15/12/2026)

- Sửa lỗi cây menu không đóng sau khi điều hướng tới form: dừng vòng hover giữ menu mở, nhả hover/focus khỏi menu cha, gửi Escape và bấm ra vùng trống để đóng dropdown; highlight ô bắt buộc và nút Lưu giữ nguyên.

### Bản 1.6.2 (15/12/2026)

- Highlight đồng bộ màu vàng, viền ôm trọn nút menu, ô nhập và nút Lưu.

## Mới ở v1.4.1

Câu lỗi nêu đúng menu từ đường dẫn trang (không chọn bừa khi route trùng, cấu hình chỉ khi Admin mở) và nhãn ô đang nhập/gần nhất — chỉ nhãn, không giá trị hay vị trí ký tự. Chưa kiểm chứng Chrome/HIS thật.

## Mới ở v1.4.0

Admin Authenticator che 5 giây (mỗi máy QR riêng, không kho mã hóa, chỉ che giao diện), Dashboard động, CV BHXH, H005 Khám bệnh, H006 Điều trị ngoại trú, H013/H014 Cận lâm sàng/PACS, cấu hình HMIS đã làm sạch và 927 tham số/27 nhóm chỉ Admin, Liên thông dược Trạm–Điểm trạm, tra MSG. Form chi tiết theo HDSD; chưa kiểm chứng Chrome/HIS thật.

## Mới ở v1.3.9 — Bỏ dữ liệu trùng

Rà 88 ý định, 534 mục kho dự phòng, 48 mục chọn lọc/chỉ dẫn và 101 chức năng menu: chỉ bỏ 5 mục chỉ dẫn tài liệu đã được nội dung ưu tiên/chi tiết bao phủ; không bỏ mục kho nào vì không có mục trùng nguyên văn và các nhóm gần trùng còn khác chức năng/chi tiết. Chi tiết ở `docs/BAO-CAO-TRUNG-DU-LIEU.md` trong kho GitHub.

## Mới ở v1.3.8 — Cập nhật dữ liệu XML sau duyệt bảo hiểm

- Thêm 23 ý định XML (tổng 88) từ quy trình 8 phần và FAQ 30 câu chủ dự án cung cấp 14/12/2026: mở chức năng, chọn bảng/hồ sơ/cột/dòng, Bảng 2/3 theo mã, cảnh báo đồng bộ xanh/vàng, sửa/hủy ô, lưu và bản ghi thất bại, Log, thao tác tránh khi chưa lưu, kiểm tra trước gửi BHXH và các lỗi thường gặp. Nguyên tắc: ưu tiên sửa ở nghiệp vụ gốc, chỉ sửa XML khi gấp/bất khả kháng.
- Khôi phục dữ liệu đã lưu sai, sửa sau khi gửi BHXH, mở khóa cột không xuất hiện, cấp/sửa quyền và lỗi hệ thống/kết nối: trả lời đúng giới hạn tài liệu, không bịa. Điều hướng chỉ tới Viện phí và bảo hiểm → Duyệt bảo hiểm; addon không chọn hồ sơ, không bấm Cập nhật XML/Sửa/Lưu/gửi BHXH. Nút Cập nhật XML và drawer chưa khảo sát trên HIS thật.

## Mới ở v1.3.7 — Bệnh án dài ngày (BADN)

- Thêm 9 ý định BADN (tổng 65) từ quy trình chủ dự án cung cấp 14/12/2026 (`docs/QUY-TRINH-BENH-AN-DAI-NGAY.md` trong kho GitHub), ưu tiên hơn kho cũ: tạo mới, liên kết lần tái khám, gỡ lần khám gắn nhầm, đóng, bàn giao cuối năm, không thấy nút Mở BADN. Chỉ gõ "bệnh án dài ngày/BADN" thì hỏi rõ 5 trường hợp; thao tác ngoài tài liệu (xóa BADN, sửa ngày đã đóng) nói chưa có trong Knowledge Base.
- Giữ điều kiện checkICDdaingay/moBADNdonthuoc và lưu ý nút Mở BADN có thể không hiện. Điều hướng chỉ tới Ngoại trú → Khám bệnh đã xác minh; addon không chọn bệnh nhân, không bấm Mở BADN/Lưu/Đồng ý/Đóng/Ký. Form BADN thật chưa khảo sát — cần hồ sơ giả để kiểm chứng nhãn nút.

## Mới ở v1.3.4 — bản đồ menu HIS trong addon

- `BAN-DO-MENU-HIS.md` là file bản đồ duy nhất đi kèm source: đường menu cha-con, route sạch, tab, nhãn ô/nút kể cả mờ, cột đã nhìn thấy và Phần J danh sách chưa rõ/không thấy.
- 1.8.9: không còn mục Bản đồ trong Cài đặt; file BAN-DO-MENU-HIS.md giữ trong source cho agent.
- Danh mục chung (22) và Danh mục dược (20) chỉ ghi tên menu theo yêu cầu người dùng. Quản trị hệ thống đã mở 11/11 lá; Hồ Sơ Bệnh Án mở 9/9 nhưng cả 9 trang trắng/xám nên chỉ có tên + route. Form khám chi tiết, form cần hồ sơ/phiếu giả, tham số 73+164 báo cáo và validation vẫn chưa khảo sát — không coi bản đồ là đầy đủ chi tiết form.

## Mới ở v1.3.3 — thông báo bản mới và tải ZIP

- Từ v1.3.6, `UPDATE_MANIFEST_URL` trỏ tới `version.json` của kho GitHub công khai; 1.8.9 không còn mục Cập nhật trong Cài đặt, chỉ dòng báo bản mới tự động.
- File mẫu `version.example.json` gồm `version`, `zipUrl`, `notes`, `publishedAt`, `sha256` tùy chọn. ZIP và JSON phải là HTTPS.
- Khi đã cấu hình, mở panel chỉ kiểm tra tối đa 1 lần/24 giờ; Chỉ GET JSON, không gửi dữ liệu người dùng/bệnh nhân. Quyền đọc được xin riêng cho đúng origin đã cấu hình qua optional host permission.
- (Lịch sử v1.3.3; từ 1.8.6-test bỏ banner/Để sau: chỉ một dòng chú ý nhỏ dưới tiêu đề chat, bấm Tải về mới mở hộp giới thiệu `highlights` với Tải/Hủy; mạng tự động 1 lần/24 giờ + cache bản mới đã biết.) Có bản mới thì hiện banner, ghi chú dạng chữ thuần, nút Tải ZIP và Để sau. Người dùng giải nén ghi đè đúng thư mục cũ rồi bấm Reload trong `chrome://extensions`; Chrome ngoài Web Store không tự cài bản mới.
- ZIP kho có thư mục `extension/`; khi cập nhật chỉ ghi đè nội dung thư mục này vào thư mục addon cũ.

## Mới ở v1.3.2 — menu cha và menu con trùng tên

- Video kiểm tra thật 14/12/2026: "Ngoại trú" mở dropdown; "Tiếp nhận khám bệnh" trong đó là menu CHA có mũi tên, di chuột vào mới hiện menu con bên phải gồm mục lá cũng tên "Tiếp nhận khám bệnh" và "Import Bệnh nhân hợp đồng". Người dùng nhấn mạnh: cấp 3 là menu con của menu trước.
- Highlight/Tự mở đi đủ 3 cấp: 1/3 Ngoại trú → 2/3 Tiếp nhận khám bệnh ▸ (menu cha) → 3/3 Tiếp nhận khám bệnh (menu con). Timeline và nhãn trên trang phân biệt rõ cha/con.
- Cấp sau CHỈ tìm bên trong đúng menu con mà cấp trước mở ra (quan hệ DOM cha-con, aria-controls/owns, hoặc overlay mới hiện sau hover đúng cha), không tìm lại toàn trang theo tên, không lấy phần tử đầu tiên trùng chữ, loại tab/nội dung trang. Cấp cha phải có submenu khi tên lặp; mục lá là mục không submenu trong menu con, đối chiếu thêm href/route nếu có.
- Menu mở bằng hover: addon phát pointer/mouse hover + focus, chờ menu con hiện và giữ chuỗi menu cha mở; Highlight sang cấp khi người dùng đưa chuột vào menu cha, không bắt bấm cha. Tự mở chỉ bấm menu cha khi hover chưa mở được menu con.
- Không phân biệt chắc chắn thì dừng tại cấp đó, timeline báo "chưa thấy chắc chắn, đã dừng"; không bấm đoán, không fallback đổi URL, không nút nghiệp vụ. Cơ chế áp dụng chung cho mọi đường menu có tên lặp.
- Mới đạt test DOM giả mô phỏng video; selector trên HIS thật vẫn cần kiểm tra lại bằng bản này.

## v1.3.1 — nhịp Tự mở nhanh hơn

- Người dùng thử v1.3.0 và phản hồi nhịp Vừa cũ (hiện 750 ms + chờ 400 ms/cấp) còn chậm. v1.3.1 chỉ chỉnh nhịp điều hướng Tự mở và số phiên bản; không đổi câu trả lời, kho kiến thức hay khóa popup/AI.
- Bấm Highlight/Tự mở không thêm bong bóng chat trạng thái nữa; ngay dưới nút là timeline gọn theo số cấp menu thật (ví dụ 1/3 → 2/3 → 3/3), có chấm mốc, tên cấp đang làm, cấp xong có dấu ✓ và một dòng trạng thái ngắn. Dừng/chưa thấy menu thì timeline dừng ở cấp hiện tại. Ảnh kiểm tra thật v1.3.0 cho thấy Tự mở Tiếp nhận chưa chắc chắn qua menu và addon đã chuyển Highlight — selector HIS thật chưa được coi là đạt.
- Chatbox tự nhận biết câu Hướng dẫn thao tác hay Xử lý lỗi từ ý định và dấu hiệu câu, không phải chọn tab/chế độ; thẻ có nhãn nhỏ, câu mơ hồ thật sự mới hỏi hai nút một chạm, nhận diện sai thì bấm nút đổi loại trong thẻ.
- **Vừa (mặc định): hiện ô Highlight + tam giác vàng ! 450 ms, bấm, chờ tối thiểu 200 ms** rồi chờ menu tiếp theo xuất hiện (timeout an toàn như cũ). Chậm: 750 + 400 ms/cấp. Nhanh: 250 + 120 ms/cấp.

## Trả lời theo từng bước (từ v1.3.0)

- Đọc HDSD Tiếp nhận bệnh nhân H004001 và thiết lập 56 ý định: tiếp nhận mới/cũ, BHYT, phòng, lưu, gọi số, lịch hẹn, lịch bác sĩ, khung giờ, import, gói KCB, ký số, in phiếu, hậu tiếp nhận, sinh tồn, phiếu chỉ định, hành chính, lỗi thường gặp và kết ca.
- Chatbot mở đầu “Để …, anh/chị làm như sau:” rồi Bước 1, Bước 2… (3–7 bước), tối đa một lưu ý ngắn. Không đổ đoạn tài liệu dài; kho cũ chỉ là dự phòng ngắn.
- Hiểu câu không dấu, viết tắt BN và sai nhẹ. Câu mơ hồ như chỉ gõ “import” sẽ hỏi lại chế độ.
- Câu có menu xác định có nút điều hướng: Highlight từng cấp với tam giác vàng !, hoặc Tự mở theo cài đặt. Chỉ bấm menu, không bấm Lưu/Xóa/nút nghiệp vụ, không tự đổi URL.
- **Nhịp Tự mở:** Chậm hiện 750 ms + chờ 400 ms/cấp; **Vừa (mặc định) hiện 450 ms + chờ 200 ms/cấp**; Nhanh hiện 250 ms + chờ 120 ms/cấp. Mỗi cấp sáng ô và hiện tam giác trước khi bấm, có nút Dừng điều hướng. Highlight thủ công chỉ sang bước khi anh/chị tự bấm.
- Đang ở đúng màn hình thì chatbot nói rõ và chỉ tiếp bước nhập. Không thấy menu thì báo rõ, vẫn giữ hướng dẫn chữ.
- Xung đột đã ghi nhận: HDSD mô tả Đăng ký lịch khám là lịch bác sĩ và khung giờ dạng mẫu sáng/chiều; giao diện khảo sát 14/12/2026 hiện danh sách lịch hẹn bệnh nhân và khung giờ theo phòng/bác sĩ/thứ. Addon ưu tiên nhãn giao diện đã thấy và cảnh báo dừng nếu màn hình lịch bác sĩ không khớp.

Câu hỏi mẫu để kiểm tra: “hướng dẫn cách nhập tiếp nhận”, “nhap tiep nhan”, “thẻ BHYT hết hạn”, “tiếp nhận từ lịch hẹn”, “import”, “import hẹn khám”, “đổi phòng khám”, “nhập chỉ số sinh tồn”, “không in được phiếu”, “thiết lập khung giờ khám”.

## Thay đổi an toàn giữ từ v1.2.0

- **Biểu tượng chú ý khi Highlight:** tam giác vàng bo góc, viền đen dày, dấu **!** đen ở giữa (SVG tự vẽ, nền trong suốt) ở góc ô đang sáng. Biểu tượng không chặn chuột, bám theo khi cuộn/đổi kích thước, tự tránh mép màn hình, biến mất khi sang bước/dừng, và không nhấp nháy nếu máy bật giảm chuyển động.
- **Học Admin qua chat (1.9.9-test).** Phiên Admin gõ “học” → nhập câu hỏi → bot tự đưa vào Sheet qua relay/hàng chờ rồi hỏi hướng dẫn → phân tích Bước 1, Bước 2... trên máy → xem trước Gửi xác nhận/Sửa lại/Hủy → cập nhật cùng mã ghi nhận, Duyệt học Chưa duyệt, Admin vào Sheet duyệt. Người thường không vào luồng; hết phiên dừng; lọc nhạy cảm; giữ `Học: câu hỏi => trả lời` nháp cục bộ. Relay chưa deploy nên chưa ghi Sheet thật; Sheet đã duyệt chưa tự phát hành vào mọi máy.
- **Định dạng/mascot/tiến trình (1.9.9).** Nhãn “Bước N.” đậm, dòng “Lưu ý:” nghiêng, Copy/Reply chữ thường. Mascot bỏ cung đỏ lệch. Hộp tiến trình panel + góc dưới trái tự đóng sau hoàn tất (~2 giây; lỗi/dừng ~8 giây), có nút Đóng đóng sớm.
- **Selector cấp 1 + chẩn đoán Admin (1.9.9).** Tìm menu cấp 1 bằng hình học cùng hàng ≥3 nhãn đã khảo sát, leo cha bấm được, chịu class tùy biến/nhãn tách node; nút nghiệp vụ trong main 0 click, trùng lặp dừng mơ hồ. Admin bấm “Chép chẩn đoán menu” lấy bản chẩn đoán đã lọc khi vẫn không thấy. Giả lập không chứng minh HIS thật.
- **Popup lỗi không tự đọc (1.9.8-test, thay quy tắc 1.8.3).** Mở panel/mở menu không bong bóng lỗi, không tùy chọn tự đọc trong Cài đặt. Dưới câu trả lời đầu tiên chỉ chip nhỏ “Đọc lỗi màn hình” + ghi chú; bấm mới đọc popup/alert/toast/validation theo allowlist hẹp, loại menu điều hướng, che định danh. Có hướng dẫn khớp thì trả hướng dẫn; chưa có thì tự ghi hàng chờ đã lọc và tự gửi Admin qua relay (Telegram + Google Sheet khi đã cấu hình secret), chưa cấu hình/lỗi gửi giữ hàng chờ và báo hệ thống sẽ tự gửi. Popup không gửi AI/API Mac.
- **AI mặc định tắt, xác nhận từng lần.** Mọi lần hỏi AI đều hiện hộp xem trước đúng nội dung sẽ gửi và nhà cung cấp; bạn sửa/xóa trực tiếp, tick xác nhận rồi mới gửi. Bấm Hủy thì không gửi gì. Không kèm tên đăng nhập, đường dẫn trang hay ngữ cảnh màn hình ngoài nội dung bạn thấy.
- Bộ lọc tự ẩn dấu hiệu nhạy cảm (email, dãy số dài, mã dài, ngày tháng, giá trị sau nhãn như Họ tên/CCCD/Chẩn đoán, token/mật khẩu). **Bộ lọc không bảo đảm bắt hết** — bước đọc lại ở hộp xem trước là bắt buộc.
- Gemini API key gửi bằng header, không nằm trong địa chỉ URL. Endpoint tùy chỉnh phải là HTTPS và phải được bạn cấp quyền mới lưu. API key không hiện lại trong ô cấu hình; chọn “Tắt AI” rồi lưu để xóa key.
- **Giới hạn API key:** key vẫn lưu trong bộ nhớ extension (`chrome.storage.local`) trên máy của bạn. Đây không phải két bí mật an toàn cho production; bản chính thức cần quyết định backend/IAM riêng.
- Sửa lỗi nhớ lựa chọn Tự mở/Highlight; giao diện hiện đúng phiên bản và trạng thái tab HIS thật.
- Tự mở chỉ bấm phần tử trong vùng menu/điều hướng, không bấm nút nghiệp vụ, và **không tự đổi địa chỉ trang** khi không tìm thấy menu — addon báo rồi chuyển sang Highlight.
- Không còn đọc tên đăng nhập. Bỏ nội dung cũ QL Người dùng/reset mật khẩu/thêm nhóm khỏi đường trả lời. Bỏ `logo.png` không dùng; thu hẹp tài nguyên web-accessible còn trang chat và icon nút nổi.
- Không thêm Google Drive, backend, embedding RAG hay Human Review trong đợt này.

## Cài bản kiểm tra (từng bước)

1. Giải nén file ZIP vào một thư mục riêng, hoặc mở thư mục `extension` nếu tải từ GitHub. Mở thư mục và kiểm tra thấy file `manifest.json` nằm ngay trong thư mục đó.
2. Mở Chrome, gõ `chrome://extensions` vào thanh địa chỉ rồi nhấn Enter.
3. Bật **Developer mode** (Chế độ dành cho nhà phát triển) ở góc trên bên phải.
4. Nếu đang có bản His 4.0 cũ, tắt bản cũ trước để tránh hai addon cùng chạy trên HIS.
5. Bấm **Load unpacked** (Tải tiện ích đã giải nén), chọn đúng thư mục ở bước 1.
6. Kiểm tra thẻ addon hiện **His 4.0 Chatbox Support 1.4.1**.
7. Mở lại trang VNPT HIS và tải lại trang một lần (tab cũ có thể còn chạy code cũ).

## Checklist kiểm tra ngắn

- [ ] Header chat hiện v1.4.1 và trạng thái tab HIS đúng thực tế.
- [ ] Hỏi một câu có nút điều hướng, chọn Highlight: ô cam sáng có tam giác vàng dấu ! ở góc, vẫn bấm được menu bên dưới.
- [ ] Cuộn trang: biểu tượng bám theo ô; bấm mục thì sang bước tiếp; bấm “Dừng chỉ đường” thì biểu tượng biến mất.
- [ ] Menu sát mép phải/trên màn hình: biểu tượng không bị cắt mất.
- [ ] Đổi Cách chỉ đường sang Tự mở rồi đóng/mở lại panel: lựa chọn vẫn được nhớ.
- [ ] Popup: mặc định bật; lỗi/cảnh báo tự hiện một lần và chỉ hướng dẫn cục bộ, tắt trong Cấu hình thì không tự đọc.
- [ ] Nếu thử AI bằng câu hỏi giả, không có dữ liệu bệnh nhân: hộp xem trước hiện đúng nội dung; bấm Hủy thì không gửi.
- [ ] Hỏi “hướng dẫn cách nhập tiếp nhận”: đúng 5 bước ngắn, có nút điều hướng.
- [ ] Highlight tiếp nhận: 1/3 Ngoại trú, 2/3 Tiếp nhận khám bệnh ▸ (cha), đưa chuột vào cha thì 3/3 sáng đúng Tiếp nhận khám bệnh trong menu con bên phải.
- [ ] Tự mở tiếp nhận: bấm đúng mục lá trong menu con, không bấm nhầm menu cha/tab.
- [ ] Tự mở ở tốc độ Vừa: mỗi cấp sáng ô + tam giác trước khi bấm, nhịp nhanh hơn v1.3.0; bấm Dừng điều hướng thì dừng.
- [ ] Nút chat nổi và Side Panel đều mở được.

Ghi lại bước nào sai, tên chức năng/menu và ảnh màn hình đã che dữ liệu bệnh nhân để phản hồi tiếp.

## An toàn dữ liệu

Addon không đọc cookie, mật khẩu, session token hay giá trị trường nhập. Phân tích màn hình/form chỉ chạy khi bạn bấm nút hoặc hỏi, và chỉ lấy cấu trúc/nhãn. Không nhập dữ liệu bệnh nhân vào câu hỏi AI.

### Đọc ngữ cảnh lỗi khi người dùng nhắn lỗi (v1.3.1)

- Chỉ khi người dùng tự nhắn câu được phân loại là lỗi (kể cả chỉ "lỗi"), chatbox mới đọc ngay lúc đó theo allowlist hẹp: popup/alert/toast lỗi đang hiện, thông báo validation, NHÃN trường bị đánh dấu lỗi, tên màn hình và route đã bỏ query/hash/định danh. Câu hướng dẫn không kích hoạt; không có watcher nền mới.
- Không đọc toàn bộ trang, dòng/bảng bệnh nhân, giá trị input/form, cookie, storage hay token. Ngữ cảnh xử lý cục bộ, không lưu lịch sử/storage, không gửi AI.
- Thông báo được làm sạch trước khi hiện (dãy số/mã dài, email, ngày tháng, token/mật khẩu, giá trị sau nhãn nhạy cảm); bộ lọc không bảo đảm bắt hết mọi dữ liệu không theo mẫu.
- Không thấy popup lỗi thật thì báo ngắn chưa thấy popup lỗi đang hiện, không ghi menu điều hướng thành lỗi, không bịa nguyên nhân.
- Selector popup/validation trên HIS thật vẫn cần kiểm tra thực tế; mới đạt DOM giả.
