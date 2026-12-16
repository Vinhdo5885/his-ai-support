# YÊU CẦU MUSE PHẢN BIỆN — HIS 4.0 CHATBOX SUPPORT / ĐỢT V1.4

- Ngày: 16/12/2026
- Repository: https://github.com/Vinhdo5885/his-chatbot
- Nhánh cần xem: `feat/schema-v1.4-rollout`
- Pull Request liên quan: https://github.com/Vinhdo5885/his-chatbot/pull/1
- Người yêu cầu: Chủ dự án
- Loại review: **Độc lập, nghiêm ngặt, ưu tiên tìm lỗi và rủi ro; chưa phải phê duyệt triển khai.**

## 1. Mục tiêu

Hãy đọc repository và phản biện kế hoạch đưa bộ quản lý tri thức HIS 4.0 lên Schema V1.4. Mục tiêu cuối là một hệ thống có thể quản lý Intent, Scenario hướng dẫn theo bước, Evidence, UI Test, Test Case, Review và quy trình phát hành có kiểm soát; không làm hỏng các chức năng chatbot hiện có.

Đợt này cần xác định chính xác:
1. Những gì repository hiện có thật sự chứa và đang hoạt động.
2. Những gì mới chỉ là tài liệu/đề xuất, chưa có trong repository hoặc chưa được kiểm chứng.
3. Những gì PR #1 đang thay đổi, có lỗi hoặc rủi ro gì.
4. Những gì còn thiếu để triển khai V1.4 an toàn, có thể kiểm thử và bảo trì.
5. Trình tự triển khai ngắn nhất nhưng không bỏ qua các cổng an toàn/nghiệm thu quan trọng.

## 2. Phạm vi phải đọc và đối chiếu

Đọc trực tiếp trên nhánh `feat/schema-v1.4-rollout`, không chỉ dựa vào file này:

- `AGENTS.md`
- `README.md`
- `version.json`
- `extension/manifest.json`
- `docs/BAN-DO-MENU-HIS.md`
- Toàn bộ thư mục `tests/`
- Các mã nguồn liên quan trong `extension/`, `relay/`, `mac-api/`
- `.github/workflows/test.yml` (nếu tồn tại)
- PR #1 và toàn bộ diff/commit của PR.

Nếu có tài liệu hoặc file không tồn tại, ghi rõ **NOT FOUND**; không tự suy đoán rằng file đó đã được tạo hoặc đã được duyệt.

Đối chiếu tài liệu với code thực tế. Khi có mâu thuẫn, chỉ rõ đường dẫn file, hàm/đoạn liên quan và căn cứ. Không coi mô tả README/AGENTS là bằng chứng code đã hoạt động.

## 3. Các nguyên tắc và ranh giới bắt buộc

1. **Chỉ phản biện, không tự sửa.** Không sửa, tạo, xóa, đổi tên file; không commit, push, merge, tạo PR mới hoặc thay đổi cấu hình.
2. Không triển khai production, không phát hành ZIP/release, không cài addon, không gọi HIS thật.
3. Không truy cập hoặc thu thập dữ liệu bệnh nhân, thông tin định danh, tài khoản, mật khẩu, cookie, session/token, API key hay secret.
4. Không đưa dữ liệu nhạy cảm vào báo cáo. Nếu phát hiện secret có vẻ bị lộ, chỉ nêu đường dẫn và loại rủi ro, không sao chép giá trị.
5. Không tự bấm hoặc thực hiện thao tác nghiệp vụ HIS như Lưu, Xóa, Duyệt, In, Gửi, Ký.
6. Test mock/stub, test tĩnh, web giả lập và kiểm thử HIS thật phải được phân biệt rõ. Không gọi test mock là nghiệm thu HIS thật.
7. Không tự nâng một đề xuất thành quyết định đã được chủ dự án phê duyệt.
8. Không đưa Codex hoặc công cụ/người đánh giá khác vào quy trình. Review này chỉ do Muse thực hiện.
9. Không tự thay đổi các quyết định/ràng buộc đã ghi trong repository. Nếu cho rằng quyết định hiện tại sai, hãy phản biện và nêu hệ quả; chủ dự án sẽ quyết định.
10. Không đề xuất rewrite chatbot hoặc thay kiến trúc chỉ vì thuận tiện. Phải chứng minh lý do và so sánh phương án ít xâm lấn hơn.

## 4. Các điểm thiết kế V1.4 cần phản biện sâu

Dùng các nội dung dưới đây làm **định hướng thiết kế cần kiểm chứng**, không mặc định rằng chúng đã được triển khai hoặc đã được phê duyệt đầy đủ.

### 4.1 Mô hình dữ liệu và quan hệ

Đánh giá tính đầy đủ, nhất quán và khả năng mở rộng của các nhóm bản ghi:

- Core: Intent, Scenario (có Step cấu trúc), Evidence, UI Test, Test Case, Review.
- Operational: Test Run, Test Manifest, Release Manifest, Event Log, Conflict Log.
- Các thành phần phụ trợ nếu cần: clarification group, context condition, branch condition, checklist item, unknown/blocking issue, feedback ledger/local queue.

Phải chỉ rõ:
- Entity nào là nguồn dữ liệu gốc; quan hệ 1-n/n-n; khóa chính/khóa ngoại.
- Cách version hóa, ID ổn định, tránh đổi ID cũ.
- Trường bắt buộc/tùy chọn, enum, nullability, uniqueness.
- Cách xử lý xóa, archive, supersede, migration và backward compatibility.
- Nested data nên lưu Markdown/YAML/JSON hay bảng CSV; lý do.
- Những trường nào đang mơ hồ hoặc có thể tạo dữ liệu mâu thuẫn.

### 4.2 Evidence và xác minh

Kiểm tra:
- Phân biệt nguồn tài liệu, bằng chứng UI thật, route, nhãn menu, form, workflow, kết quả và policy.
- Evidence status: UNVERIFIED / VERIFIED / INVALID; không dùng status để thay thế Conflict.
- Vai trò/scope nên nằm ở Evidence Reference nếu một Evidence hỗ trợ nhiều mục đích.
- Hash SHA-256, nguồn, phiên bản, ngày, người xác minh và vị trí lưu.
- Cách phát hiện Evidence lỗi thời khi file nguồn thay đổi.
- Cách quản lý xung đột giữa HDSD, code, ảnh UI và quan sát thực tế.
- Không được coi tài liệu HDSD là bằng chứng UI đã kiểm chứng.

### 4.3 UI Test và trạng thái phát hành

Phản biện các quy tắc:
- UI Test phải gắn đúng scenario_version và covered_steps.
- Không kế thừa PASS từ phiên bản Scenario cũ.
- Thay đổi Evidence hoặc UI có liên quan phải kích hoạt retest.
- Phân biệt Evidence Status và Release Status.
- Release gate phải chặn khi thiếu UI Test cần thiết, có FAIL/INCOMPLETE hoặc Review hết hiệu lực.
- Không cho APPROVED kiểu vacuous pass khi không có FORM nào được kiểm thử.
- MENU_ONLY không được phát hành hướng dẫn FORM chưa xác minh.
- CHECK/STOP và các bước nhạy cảm phải có quy tắc rõ ràng.

Hãy đưa ra bảng trạng thái hợp lệ, chuyển trạng thái hợp lệ và điều kiện chặn. Tìm mọi trường hợp có thể lọt qua gate sai.

### 4.4 Manifest, fingerprint và Review

Đánh giá:
- Test Manifest được chụp trước Review.
- Release Manifest được tạo sau Review.
- Fingerprint SHA-256 có tính ổn định, canonicalization rõ ràng, thứ tự phần tử xác định.
- Review lưu snapshot chính xác những Evidence/UI Test/Test Run đã xem.
- Thay đổi dữ liệu sau Review có làm Review mất hiệu lực đúng cách không.
- Latest FAIL/INCOMPLETE có chặn kết quả PASS cũ không.
- Holdout đã xem có bị tính sai thành mandatory PASS không.
- Review sequence là global hay theo Scenario; chọn phương án và giải thích.

### 4.5 12 Scenario hiện có và chuyển tiếp dữ liệu cũ

Đối chiếu các Scenario SCN-0001 đến SCN-0012 nếu chúng có trong repository hoặc tài liệu hiện có.

Không tự tạo bằng chứng cho các Scenario chưa kiểm chứng. Đặc biệt kiểm tra:
- Tiếp nhận BHYT/viện phí.
- Tra cứu danh sách bệnh nhân.
- Chỉ định CLS.
- Kê đơn/đơn cũ.
- Nhập khoa nội trú.
- Thu viện phí.
- Tra cứu thuốc bán.
- Danh mục địa danh.

Đánh giá nguy cơ khi chuyển nội dung hướng dẫn FORM cũ sang Schema V1.4 mà chưa có UI Test thật. Đề xuất cách bảo toàn dữ liệu cũ và cách gắn trạng thái legacy mà không vô tình coi chúng là nội dung đã duyệt.

### 4.6 Feedback và dữ liệu nhạy cảm

Phải giữ các ranh giới:
- Feedback phải có ý nghĩa bằng tiếng Việt; chấp nhận tiếng Việt không dấu, viết tắt và thuật ngữ HIS trong câu tiếng Việt.
- Không lưu feedback rỗng/vô nghĩa.
- Không dùng Regex đơn thuần để kết luận ngữ nghĩa.
- Không gửi tự động feedback/câu chưa trả lời ra ngoài nếu chưa có cơ chế được duyệt.
- Redact trước khi lưu; không lưu dữ liệu bệnh nhân, secret, token, thông tin định danh.
- Xác định rõ retention, xóa, backup và đồng bộ nếu sau này có relay.
- Không coi Admin UI mask/TOTP phía client là authorization bảo mật máy chủ.

Phản biện tính khả thi và đưa ra cách kiểm soát có thể kiểm thử.

### 4.7 Kiến trúc, bảo mật và vận hành hiện tại

Rà soát:
- Manifest permissions/host permissions.
- Content script và quyền đọc DOM.
- Local storage, feedback, unanswered queue.
- Admin Authenticator và giới hạn bảo mật.
- API Mac, relay Cloudflare và các luồng mạng.
- Secret management, authentication, authorization, tenant isolation nếu có.
- Dependency, supply-chain, CSP, XSS/injection, dữ liệu log.
- GitHub Actions, quyền workflow, phiên bản action/Node, đường dẫn test.
- Khả năng test trên Mac/Chrome và các giới hạn môi trường.

Không kết luận một tính năng an toàn chỉ vì có test mock.

## 5. Phản biện PR #1 và thay đổi hiện tại

Kiểm tra trực tiếp PR #1:
- Sửa `version.json` zipUrl từ repo cũ sang `his-chatbot`.
- Thêm GitHub Actions workflow chạy test.

Hãy đánh giá:
- URL tải ZIP có trỏ đúng artifact thực tế không, hay chỉ đúng tên repository nhưng chưa có ZIP/release tương ứng?
- Workflow có gọi đúng các file test thực sự tồn tại không?
- Node version có tương thích với code?
- Action version, permission, trigger, branch filter có hợp lý?
- Có nguy cơ workflow tạo cảm giác “CI xanh = sản phẩm đã nghiệm thu” không?
- Có test nào destructive, truy cập mạng, đọc secret hoặc phụ thuộc môi trường không?
- Cách phân tầng CI: lint/static/schema/integrity/unit/mock/integration/manual HIS UI.
- Có nên giữ PR này độc lập với phần Schema V1.4 hay không?

## 6. Các quyết định và trạng thái không được tự ý thay đổi

- DEC-014: chuyển tiếp nội dung addon cũ sang V1.4, đề xuất giữ hướng dẫn FORM cũ dưới nhãn LEGACY_UNVERIFIED, đang **PENDING_OWNER_CONFIRMATION**.
- DEC-015: quy tắc feedback tiếng Việt có nghĩa, đang **PENDING_OWNER_CONFIRMATION** nếu tài liệu nguồn ghi như vậy. Yêu cầu cốt lõi đã được chủ dự án nêu: feedback phải có nghĩa; chấp nhận không dấu/viết tắt/thuật ngữ HIS trong câu tiếng Việt.
- DEC-016: thống kê không chứa nội dung sau khi xóa feedback, đang **PENDING_OWNER_CONFIRMATION** nếu tài liệu nguồn ghi như vậy.
- PROP-013 đến PROP-017: vẫn là **PROPOSED**, không tự đổi thành quyết định.
- Các quyết định cũ không đủ căn cứ ngày/người phải ghi NOT_RECONSTRUCTED, không bịa lịch sử.
- Quyết định đích kho phản hồi riêng là `his-ai-support-private`, không gộp với `his-4.0-admin`.
- Không có quyền tự động merge PR hoặc phát hành production.

Nếu repository hiện ghi khác những trạng thái này, hãy chỉ ra chính xác mâu thuẫn để chủ dự án xử lý; không tự sửa.

## 7. Cách thực hiện review

Thực hiện theo thứ tự:

1. Kiểm kê repository/branch/commit/PR và các file thực sự tồn tại.
2. Đọc AGENTS.md trước, sau đó đọc README, manifest, version, workflow, tests và code liên quan.
3. Chạy test chỉ khi môi trường cho phép và không vi phạm nguyên tắc an toàn. Ghi rõ lệnh, môi trường, kết quả và giới hạn. Nếu không thể chạy, ghi NOT RUN; không suy diễn.
4. Đối chiếu tài liệu với code, phân loại dữ kiện đã xác minh, nhận định và giả thuyết.
5. Tìm lỗi logic, lỗ hổng dữ liệu, trạng thái không hợp lệ, đường đi bypass release gate, rủi ro bảo mật và các giả định chưa chứng minh.
6. Đưa ra phương án sửa tối thiểu, thứ tự ưu tiên và tiêu chí nghiệm thu.
7. Kiểm tra lại báo cáo để bảo đảm mọi phát hiện đều có căn cứ cụ thể.

## 8. Định dạng báo cáo bắt buộc

Ghi kết quả vào file:

`docs/reviews/MUSE-REVIEW-RESPONSE-PR1-V1.4.md`

Không ghi đè file yêu cầu này. Nếu file phản hồi đã tồn tại, hãy tạo bản mới có hậu tố ngày/phiên bản và báo rõ.

Báo cáo phải có:

### A. Kết luận điều hành
- REVIEW_STATUS: APPROVE / APPROVE_WITH_CONDITIONS / NOT_READY / REJECTED_WITH_REASON.
- Mức độ sẵn sàng thực tế của PR #1.
- Mức độ sẵn sàng của Schema V1.4.
- Có đủ điều kiện để bắt đầu code/migration hay chưa.
- Ba rủi ro lớn nhất.

Lưu ý: đây là kết luận chuyên môn của Muse, không phải quyết định phê duyệt thay chủ dự án.

### B. Kiểm kê thực tế
Bảng: hạng mục | tồn tại? | đường dẫn | trạng thái | bằng chứng | giới hạn.

### C. Findings
Mỗi finding có:
- ID: MUSE-P0-001, MUSE-P1-001...
- Severity: P0 / P1 / P2 / P3.
- Confidence: HIGH / MEDIUM / LOW.
- File/đường dẫn/hàm/commit liên quan.
- Bằng chứng cụ thể.
- Tác động nếu không sửa.
- Cách tái hiện hoặc cách xác minh.
- Khuyến nghị sửa tối thiểu.
- Acceptance criteria.

Không ghi finding chung chung kiểu “cần cải thiện bảo mật” mà không có căn cứ.

### D. Phản biện thiết kế Schema V1.4
Phân tích từng mục ở phần 4; chỉ ra thiếu sót, mâu thuẫn, trường hợp biên và phương án sửa.

### E. Đánh giá PR #1
Nêu từng thay đổi, kết quả kiểm tra và đề xuất giữ/tách/sửa/đóng PR. Không tự thực hiện hành động Git.

### F. Ma trận release gate
Bảng: điều kiện | bằng chứng cần có | trạng thái hiện tại | có chặn phát hành không | cách nghiệm thu.

### G. Kế hoạch khắc phục
Chia P0/P1/P2; mỗi việc có phụ thuộc, file dự kiến tác động, effort tương đối (S/M/L), rủi ro và tiêu chí xong.

### H. Các câu hỏi cần chủ dự án quyết định
Chỉ hỏi các quyết định thực sự không thể suy ra từ code/tài liệu. Mỗi câu có:
- Vì sao cần quyết định.
- Các phương án.
- Khuyến nghị của Muse.
- Hệ quả nếu chưa quyết định.

Không hỏi lại những điều đã được chốt rõ.

### I. Giới hạn review
Ghi rõ phần nào chưa đọc được, chưa chạy được, chưa có môi trường kiểm chứng, không được tiếp cận. Không tuyên bố đã kiểm tra HIS thật nếu không thực hiện.

## 9. Quy tắc chất lượng

- Viết tiếng Việt, cụ thể, ngắn gọn nhưng đủ sâu.
- Ưu tiên tìm lỗi và phản biện, không cần khen xã giao.
- Phân biệt FACT / INFERENCE / HYPOTHESIS.
- Mọi kết luận quan trọng phải có đường dẫn file, tên hàm, commit hoặc kết quả lệnh.
- Không bịa file, dòng, test, số liệu hoặc kết quả.
- Nếu không đủ bằng chứng, ghi UNKNOWN / NOT VERIFIED.
- Nếu có nhiều phương án, so sánh ưu/nhược điểm, chi phí, rủi ro và khuyến nghị một phương án.
- Không sửa repository. Chỉ tạo file phản hồi theo mục 8.

## 10. Kết quả mong đợi

Một báo cáo độc lập đủ để chủ dự án quyết định:
1. Có giữ/sửa/tách PR #1 không.
2. Schema V1.4 cần chỉnh gì trước khi code.
3. Những gì có thể triển khai ngay trên branch riêng.
4. Những gì phải chờ quyết định của chủ dự án.
5. Các cổng kiểm thử bắt buộc trước khi tạo ZIP/release hoặc triển khai thật.

**Nhắc lại: Nhiệm vụ của Muse là đọc, phản biện và ghi báo cáo. Không sửa code, không tự triển khai, không merge, không phát hành.**
