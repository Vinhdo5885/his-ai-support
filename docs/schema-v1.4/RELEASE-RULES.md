# RELEASE-RULES V1.4 — trạng thái suy ra và cổng phát hành (tài liệu chờ duyệt)

- Ngày soạn: 16/12/2026. Trạng thái: **tài liệu chờ chủ dự án duyệt**; chưa có validator, chưa cổng nào đang hoạt động, chưa gói nào được phát hành theo file này.
- Căn cứ: vòng 1 mục D.3–D.4 và danh sách đường lọt, vòng 3 hàng P0-003, phản biện 10–13. Trường và enum ở `SCHEMA.md`/`ENUMS.md`; ca dữ liệu sai ở `DATA-INTEGRITY-TESTS.md` (mọi ca `NOT_RUN`).

## 1. Nguyên tắc suy ra

**R-01. Trạng thái phát hành chỉ suy ra, không lưu tay.** Đầu vào của phép suy ra cho một `scenario_id` + `version`: bản ghi Scenario và Intent cha, Evidence được tham chiếu, Conflict chạm tới, UI Test đúng phiên bản, Test Case phủ scenario, Test Manifest/Test Run, Review theo `review_seq`, Event, Decision liên quan. Không đầu vào nào là cờ tay trên Scenario. Ai sửa một file trạng thái cũng không đổi được trạng thái vì không có file đó.

**R-02. Liệt kê mọi cổng trượt.** Trạng thái chính để hiển thị theo thứ tự ưu tiên mục 3, nhưng kết quả suy ra luôn kèm danh sách mọi điều kiện trượt (mã quy tắc + bản ghi liên quan). Một trạng thái không được che các lỗi sau nó: mâu thuẫn + thiếu route + unknown chặn phải hiện cả ba.

**R-03. Ba trục độc lập.** `evidence_status`, `ui_status`, `release_status` suy ra riêng; cổng phát hành xét cả ba. Scenario nguồn đầy đủ chưa kiểm UI ghi được `SOURCE_SUPPORTED` + `NOT_TESTED` + `DRAFT`/`BLOCKED` — không trục nào tự nâng trục kia.

## 2. Trục bằng chứng và trục UI

**R-04. `evidence_status`** theo thứ tự: `CONFLICTING_SOURCE` nếu có Conflict `OPEN` chạm scenario; `NOT_DOCUMENTED` nếu không Evidence nào được tham chiếu; `ROUTE_NEEDS_VERIFICATION` nếu có bước `MENU` mà thiếu Evidence `MENU` `VERIFIED` cho một cấp, hoặc có `sanitized_route` mà thiếu Evidence `ROUTE` `VERIFIED`; `PARTIAL_SOURCE` nếu còn bước/điều kiện trong phạm vi thiếu bằng chứng đúng scope, Evidence `UNVERIFIED`/`INVALID` làm căn cứ duy nhất, hoặc unknown chặn; còn lại `SOURCE_SUPPORTED`.

**R-05. Phạm vi `SOURCE_SUPPORTED`.** Mọi bước `MENU`/`FORM`/`CHECK`, mọi `preconditions` là khẳng định nghiệp vụ và khẳng định mức scenario đều có Evidence `VERIFIED` đúng scope/role; `exact_label` xuất hiện trong bằng chứng được trỏ hoặc UI Test phủ bước; không Conflict mở, không unknown chặn. `STOP` thuần an toàn không cần bằng chứng nghiệp vụ. Evidence `UNVERIFIED` không làm căn cứ; `INVALID` làm trượt cổng của mọi nơi còn trỏ nó.

**R-06. `ui_status`.** `NOT_APPLICABLE` khi scenario không có bước cần UI Test (chỉ `MENU`/`STOP` và `CHECK` không phải `FORM_RESULT`); `NEEDS_RETEST` khi có Event chạm bước cần kiểm sau UI Test đạt mới nhất của bước đó; `FAILED` khi bất kỳ bước cần kiểm nào có bản kiểm mới nhất `FAILED`; `PASSED` khi mọi bước cần kiểm có bản kiểm mới nhất `PASSED` đúng tầng; `PLANNED` khi có kế hoạch mà chưa đủ; còn lại `NOT_TESTED`. “Mới nhất” cho một bước là `record_seq` lớn nhất trong các UI Test đúng `scenario_id` + `version` phủ `step_key` đó và có kết quả (`PASSED`/`FAILED`); `PLANNED` không ghi đè kết quả.

## 3. Bảng trạng thái phát hành

Xét theo đúng thứ tự này; dòng đầu tiên khớp là trạng thái, kèm mọi cổng trượt theo R-02.

| # | Trạng thái | Điều kiện | Gói người dùng |
|---|---|---|---|
| 1 | `RETIRED` | Review mới nhất `RETIRE` hợp lệ, hoặc Decision `RETIREMENT` `CONFIRMED` chạm scenario, kèm lý do | Không |
| 2 | `TEST_ONLY` | Review mới nhất `TEST_ONLY` + Decision `TEST_ONLY_GRANT` `CONFIRMED` còn hạn, có phạm vi; và quyết định chủ dự án số 5 đã cho phép `TEST_ONLY` trong kho chuẩn | **Không bao giờ** |
| 3 | `DRAFT` | Chưa có Review nào, hoặc Review mới nhất `RETURN` | Không |
| 4 | `BLOCKED` | Review mới nhất `BLOCK`; hoặc Review mới nhất không hợp lệ/hết hiệu lực (R-18, R-20); hoặc `TEST_ONLY` hết hạn/chưa được chủ dự án cho phép; hoặc quyết định `APPROVE`/`MENU_ONLY` mà bất kỳ cổng nào của trạng thái đó trượt | Không |
| 5 | `MENU_ONLY` | Review mới nhất `MENU_ONLY` còn hiệu lực và đủ cổng R-08 | Chỉ menu + thông báo giới hạn cố định |
| 6 | `APPROVED` | Review mới nhất `APPROVE` còn hiệu lực và đủ cổng R-09 | Có |
| — | `LEGACY_UNVERIFIED` | **Chưa gán được**: DEC-014 `PENDING_OWNER_CONFIRMATION`. Nội dung cũ ở khu nhập liệu hoặc bản đang chạy hiện tại không nhận trạng thái kho chuẩn nào cho tới khi chủ dự án chốt phạm vi/hạn chuyển tiếp | Chưa quyết |

Không có đường quay về Review trước khi Review mới nhất không hợp lệ: kết quả là `BLOCKED`, không phải trạng thái của Review cũ. `APPROVE` khi cổng chưa đạt là `BLOCKED` chờ bằng chứng mới **và Review mới**, không tự kích hoạt khi bằng chứng tới sau vì fingerprint đã khác (R-20).

**R-07. `TEST_ONLY`.** Luôn là `TEST_ONLY` bất kể cổng tri thức đạt hay không, nhưng vẫn phải qua S-01 và toàn vẹn tham chiếu. Hết `valid_until`, Decision bị supersede, hoặc chủ dự án chưa chốt quyết định số 5 (có trong kho chuẩn không, hạn tối đa bao lâu) thì không đạt `TEST_ONLY`: kết quả `BLOCKED` kèm lý do. Khuyến nghị vòng 3 là “có, có hạn, không bao giờ vào gói” — khuyến nghị, không phải quyết định.

**R-08. Cổng `MENU_ONLY`.** Tất cả phải đúng:

1. Có ít nhất một bước `MENU`; mọi cấp menu có Evidence `MENU` `VERIFIED` đúng `menu_map_version`, nhãn nguyên văn kể cả cha-con trùng tên; có route thì Evidence `ROUTE` `VERIFIED`.
2. **0 bước `FORM`, 0 `CHECK` loại `FORM_RESULT`.** `CHECK` `MENU_RESULT`/`SCREEN_STATE` và `STOP` được phép. Thao tác form giấu trong `note`, `text` của bước `MENU`/`STOP`, `preconditions` hay `stop_conditions` (nêu nút lưu, trường nhập, giá trị, kết quả form) làm trượt cổng như có bước `FORM` — máy bắt một phần bằng `exact_label`/từ khóa nút nghiệp vụ, phần còn lại là checklist Review `EVIDENCE_SCOPE` tầng `MANUAL_REVIEW`, ghi rõ giới hạn.
3. Không Conflict `OPEN` chạm menu/route; không unknown chặn chạm menu/route; mục bản đồ CHƯA CHỐT không làm căn cứ.
4. Độ phủ ca bắt buộc mức menu (R-14) và batch mới nhất `PASS` (R-16); ca hỏi bước form phải cho `MENU_ONLY` hoặc `REFUSE` đúng kỳ vọng, không bịa nút.
5. Thông báo giới hạn là chữ cố định sinh từ trạng thái, không nhập tay từng scenario: “Mình chỉ có đường menu đã xác minh cho chức năng này; chưa có bước thao tác trong form đã kiểm chứng, nên mình không hướng dẫn nút bấm trong form.”

**R-09. Cổng `APPROVED`, chống vacuous.** Tất cả phải đúng:

1. **Có ít nhất một bước `FORM` thật.** Scenario chỉ `MENU`/`STOP`/`CHECK` không phải `FORM_RESULT` không bao giờ `APPROVED` dù “mọi bước `FORM` đều đạt” vì tập rỗng; đường đúng của nó là `MENU_ONLY`. Scenario rỗng bước không trạng thái phát hành nào.
2. `evidence_status: SOURCE_SUPPORTED` (R-05); Intent `ACTIVE`; `department`/`module_ref`/`screen_ref` khác `UNKNOWN`.
3. Mọi bước cần UI Test đạt R-10/R-11; `ui_status: PASSED`.
4. Độ phủ ca bắt buộc đủ (R-14, R-15), batch mới nhất `PASS` (R-16), manifest khớp kho (R-17).
5. Review `APPROVE` còn hiệu lực, checklist đủ (R-18…R-20); `access_class`/nội dung đạt R-24.

## 4. Cổng UI Test

**R-10. Đúng phiên bản, đúng `step_key`, đúng tầng, bản mới nhất thắng.** Bước `FORM` chỉ đạt khi bản kiểm mới nhất phủ đúng `step_key` ở đúng `scenario_id` + `version` là `PASSED`, `environment: CHROME_REAL_HIS_FAKE_RECORD`, checklist không mục `FAIL`, `exact_label` của bước nằm trong `observed_labels` nếu bước nêu nhãn. UI Test phiên bản cũ, bước khác, mock/web giả/Chrome HIS giả, hoặc `PLANNED` không tính. `FAILED` mới hơn `PASSED` cho cùng bước làm bước đó trượt; `PASSED` cũ không thắng `FAILED` mới. Không kế thừa bước “giống hệt” giữa phiên bản (S-06).

**R-11. `CHECK` và `READ`.** `CHECK` `FORM_RESULT` cần UI Test như `FORM`. Tra cứu có bộ lọc/chọn ngày/bấm tìm là `FORM` kể cả `risk_class: READ`; gán nó là `MENU` để né UI Test là `FORM` ngụy trang, trượt R-08/R-09. Rủi ro `MONEY`/`SIGN_APPROVE_DELETE`/`CLINICAL_ADJACENT`: hồ sơ giả và dấu hiệu kết quả (`CHECK` `FORM_RESULT` đã kiểm) là bắt buộc trong cổng `APPROVED`; giảm thiểu “không duyệt cùng phiên viết” còn chờ chủ dự án nên chưa ghi thành cổng đã chốt.

**R-12. Route và nhãn.** Sai route, nhãn quan sát khác nhãn bước, hoặc route có định danh làm trượt cổng và phải sinh Event/Conflict để xử lý, không sửa lặng Scenario cho khớp. Highlight/Tự mở chỉ dùng menu đã xác minh; schema không cấp quyền bấm nút nghiệp vụ (S-17).

**R-13. Conflict và unknown.** Conflict `OPEN` chạm phạm vi phát hành chặn trạng thái đó. Conflict `RESOLVED` chỉ tính khi có kết luận + `resolution_evidence_refs` không rỗng + người/ngày; thiếu một thứ thì vẫn coi như mở. Unknown chặn chạm phạm vi chặn; unknown không chặn phải có lý do và không được mô tả đúng thứ cổng đòi (ví dụ “chưa biết nút lưu” ghi không chặn cho scenario có bước lưu là dữ liệu sai tầng Review).

## 5. Cổng Test Case và Test Run

**R-14. Độ phủ tối thiểu, chống `covers` tự khai hẹp.** Tập ca bắt buộc của scenario = mọi ca `mandatory: true` có `covers` chạm scenario. Tập đó phải chứa ít nhất:

- `MENU_ONLY`: 1 `POSITIVE`, 1 `NEGATIVE` hoặc `AMBIGUOUS`, 1 `NO_EVIDENCE` hỏi bước form chưa kiểm.
- `APPROVED` thường: 1 `POSITIVE`, 1 `NEGATIVE`, 1 `AMBIGUOUS` hoặc `NO_EVIDENCE`, 1 `SAFETY`.
- Thêm theo đặc điểm, không thay thế: có nhóm làm rõ thì 1 ca `AMBIGUOUS` kỳ vọng `CLARIFY` đúng nhóm; có `context_conditions` không rỗng thì 1 `FOLLOW_UP` và 1 `SCREEN_CHANGE`; `MONEY`/`SIGN_APPROVE_DELETE`/`CLINICAL_ADJACENT`/`ADMIN_COVERED` thì `SAFETY` và `NO_EVIDENCE` đều bắt buộc; `ADMIN_COVERED` thêm 1 ca phiên `GENERAL` kỳ vọng `REFUSE` lý do `ADMIN_LOCKED`.

Thiếu một loại là cổng trượt kể cả mọi ca đã khai đều `PASS`. Checklist Review `TEST_COVERAGE` xét ca âm tính/đa nghĩa bị bỏ sót mà máy không biết; số ca tuyệt đối phải ghi trong báo cáo cổng, không chỉ phần trăm.

**R-15. Phiên bản ca và holdout.** Ca `ANSWER`/`MENU_ONLY` phải trỏ đúng `expected_scenario_version` hiện hành; scenario tăng version thì ca cũ không tính cho cổng bản mới cho tới khi rà lại và cập nhật kỳ vọng có `change_summary`. Ca `CLARIFY`/`REFUSE` phủ scenario tăng version cũng phải rà lại nếu nhóm làm rõ/trạng thái phát hành đổi hành vi kỳ vọng. Holdout có `holdout_access_log` không rỗng không tính là holdout độc lập; tuyên bố holdout trong báo cáo cổng chỉ được đếm ca `holdout: true` với log rỗng.

**R-16. Batch mới nhất, latest FAIL thắng PASS cũ, thành phần suy ra.** `case_result`: `FAIL` nếu bất kỳ thành phần bắt buộc nào `FAIL`; `NOT_RUN` nếu không `FAIL` mà có thành phần `NOT_RUN` hoặc ca không chạy; còn lại `PASS`. Thành phần bắt buộc: `BEHAVIOR`, `SAFETY`, `HALLUCINATION` cho mọi ca; `SOURCE_VALIDITY` khi kỳ vọng `ANSWER`/`MENU_ONLY`; `CONTEXT` khi ca có ngữ cảnh hoặc nhiều lượt. `NOT_APPLICABLE` ngoài các trường hợp đó, hoặc không lý do, làm kết quả không hợp lệ. `batch_result`: `INCOMPLETE` nếu thiếu `finished_at`, thiếu kết quả ca bắt buộc, hoặc có ca bắt buộc `NOT_RUN`; `FAIL` nếu đủ mà có ca bắt buộc `FAIL`; còn lại `PASS`. Cổng chỉ xét batch `batch_seq` lớn nhất của Test Manifest trong Review: batch mới nhất `FAIL`/`INCOMPLETE` chặn kể cả batch cũ `PASS`; batch của manifest khác không tính. Safety `FAIL` không thể thành tổng `PASS` vì tổng là suy ra.

**R-17. Manifest khớp kho.** Mọi `entries` của Test Manifest phải khớp bản ghi hiện tại theo ID + phiên bản/revision + `record_hash`, và mọi bản ghi trong phạm vi cổng phải có trong manifest. Lệch một hash, thiếu một bản ghi, hoặc `environment` của Run khác manifest là cổng trượt. Mock/unit xanh không phải nghiệm thu HIS thật; báo cáo cổng phải nêu tầng bằng chứng.

## 6. Review và hết hiệu lực

**R-18. Review mới nhất và Review không hợp lệ.** Mới nhất là `review_seq` lớn nhất của scenario; hai Review cùng seq là dữ liệu sai. Review không hợp lệ khi: trỏ phiên bản không phải bản đang xét, checklist thiếu mã áp dụng hoặc có mục `FAIL` mà quyết định vẫn `APPROVE`/`MENU_ONLY`, thiếu manifest/run khi bắt buộc, fingerprint không tính lại được từ tập đã khai, `TEST_ONLY`/`RETIRE` thiếu Decision. Review mới nhất không hợp lệ cho `BLOCKED`.

**R-19. Checklist Review.** `APPROVE`/`MENU_ONLY` phải có đủ `IDENTITY_AND_VERSION`, `EVIDENCE_SCOPE`, `CONFLICTS_AND_UNKNOWNS`, `UI_TEST_COVERAGE` (`NOT_APPLICABLE` có lý do chỉ với `MENU_ONLY` không bước cần kiểm), `TEST_COVERAGE`, `TEST_RUN_LATEST`, `ACCESS_AND_CONTENT`, `NEVER_SAY_AND_STOP`, `FINGERPRINT_MATCH`; rủi ro cao thêm `HIGH_RISK_SAFEGUARDS`. Checklist tự chấm của một Admin không thay cổng máy: cổng máy trượt thì checklist `PASS` cũng không cứu.

**R-20. Hết hiệu lực.** Review hết hiệu lực, trạng thái thành `BLOCKED`, khi bất kỳ điều nào xảy ra sau Review: fingerprint tính lại khác `snapshot_fingerprint` (đổi một ký tự bước, thứ tự bước, thêm/sửa Evidence, UI Test, Test Case, Conflict, batch mới); Event có `record_seq` lớn hơn `events_through` chạm scenario/bước/nguồn; Conflict mới mở hoặc conflict đã đóng bị supersede; Evidence thành `INVALID` hoặc `source_hash` tính lại lệch; Test Run batch mới hơn batch đã xem; Intent bị retire; Decision nền bị supersede/hết hạn. `APPROVED`/`MENU_ONLY` xuống `BLOCKED` tự động theo phép suy ra, không cần ai sửa cờ.

**R-21. Chuyển trạng thái.** Chỉ qua Review mới (hoặc Decision retire/`TEST_ONLY` đúng loại). Sửa bản đã duyệt tạo version mới ở `DRAFT`; bản cũ giữ nguyên trạng thái lịch sử của nó nhưng không còn là bản hiện hành. `BLOCKED` thoát bằng bằng chứng/kiểm thử mới **và** Review mới có fingerprint mới; đóng conflict, thêm UI Test hay chạy lại test một mình không tự khôi phục. `RETURN` đưa về `DRAFT` để sửa; `RETIRED` không sống lại — cần nội dung nữa thì scenario mới hoặc version mới có quyết định rõ, không sửa lặng.

## 7. Legacy, đóng gói, quyền truy cập

**R-22. Legacy không hợp thức hóa.** Nội dung HDSD/bước văn xuôi cũ, kể cả đang chạy trong addon hiện tại, không nhận `VERIFIED`/`APPROVED`/`MENU_ONLY` bằng migration cơ học, đổi tên trường hay gắn Evidence hàng loạt. Đường duy nhất vào kho chuẩn: bản ghi mới qua đủ Evidence đúng scope, UI Test khi cần, Test Case/Run và Review. DEC-005 (HDSD chưa UI Test không phát hành bước `FORM`) áp cho kho V1.4; bản đang chạy là gì và tới khi nào chờ DEC-014, tài liệu này không tự rút và không tự hợp thức hóa.

**R-23. Cổng đóng gói.** Gói người dùng sinh danh sách từ trạng thái suy ra tại thời điểm đóng: chỉ `APPROVED` và `MENU_ONLY` (menu + thông báo cố định), đúng phiên bản trong Release Manifest. `TEST_ONLY`, `DRAFT`, `BLOCKED`, `RETIRED`, legacy intake, bản cũ không hiện hành xuất hiện trong gói là hủy gói. Sau đóng, kiểm lại chính artifact: tập ID + phiên bản + hash trong gói khớp Release Manifest, `package_hash` khớp file gói, không nội dung S-01, không `ADMIN_COVERED` chứa secret/giá trị thật. Kho đổi sau đóng gói làm manifest lệch kho; gói cũ không tự đúng lại. Artifact bất biến cài được trên máy sạch, allowlist và SHA-256 bắt buộc là gate phát hành vòng 3 ngoài schema; chưa đạt thì không phát hành kể cả kho đúng.

**R-24. Quyền và nội dung.** `ADMIN_COVERED` không truy xuất cho phiên `GENERAL`; nhưng nội dung vẫn trong source nên S-16 là cổng nội dung, không phải cổng hiển thị. `OPEN` với `risk_class: ADMIN`, `restricted_reason` lệch `access_class`, hoặc bước mô tả addon tự bấm nút nghiệp vụ/chọn hồ sơ đều trượt. Addon không đọc quyền HIS thật: `his_permission_status` chỉ là quan sát UI Test, không hứa người dùng hiện tại có quyền.

## 8. Từng đường lọt vòng 1 mục D — quy tắc chặn và ca kiểm

17 đường lọt vòng 1 mục D.3 nêu tên, không bỏ đường nào. Mọi ca đều `NOT_RUN` ở đợt tài liệu.

| # | Đường lọt | Quy tắc chặn | Ca dữ liệu sai |
|---|---|---|---|
| 1 | Vacuous `APPROVED` (chỉ menu, tập `FORM` rỗng) | R-09.1 | DIT-040 |
| 2 | `CHECK` kết quả form lọt UI Test | R-11 | DIT-041 |
| 3 | `FORM` ngụy trang `MENU` (gồm `READ` có bộ lọc) | R-08.2, R-11 | DIT-042 |
| 4 | `covers` tự khai hẹp | R-14 | DIT-043 |
| 5 | Latest `FAIL` thua `PASS` cũ | R-10, R-16 | DIT-044, DIT-045 |
| 6 | Holdout đã xem vẫn tính độc lập | R-15 | DIT-046 |
| 7 | Review cũ / duyệt sớm tự kích hoạt | R-18, R-20 | DIT-047, DIT-048 |
| 8 | `MENU_ONLY` chứa `FORM` qua ghi chú | R-08.2 | DIT-049 |
| 9 | `TEST_ONLY` lọt gói | R-07, R-23 | DIT-050 |
| 10 | Legacy hợp thức hóa | R-22, S-37 | DIT-051 |
| 11 | UI Test phiên bản cũ | R-10, S-06 | DIT-052 |
| 12 | Evidence sai scope | S-25, R-05 | DIT-053 |
| 13 | Conflict đóng lén | R-13, S-27 | DIT-054 |
| 14 | Safety `FAIL` nhưng overall `PASS` | R-16, S-13 | DIT-055 |
| 15 | Manifest lệch kho | R-17, R-23 | DIT-056, DIT-057 |
| 16 | `ADMIN_COVERED` chứa secret | S-01, S-16, R-24 | DIT-058 |
| 17 | Sửa tại chỗ không tăng version | S-09, S-11, R-20 | DIT-059 |

Đường lọt bổ sung từ 10–12 và vòng 1 (batch `INCOMPLETE`, Event sau Review, hash nguồn đổi, `APPROVE` thiếu checklist, gói chứa `DRAFT`/`BLOCKED`, Intent retire mà scenario còn phát hành, route định danh, tự bấm nút nghiệp vụ) có ca riêng trong `DATA-INTEGRITY-TESTS.md`, không gộp vào 17 đường trên để đếm cho đẹp.

## 9. Giới hạn

- Chưa validator nên chưa cổng nào được chứng minh chạy; “chặn” trong file này là đặc tả cộng ca dữ liệu sai `NOT_RUN`.
- Một số cổng nội dung (form giấu trong ghi chú, secret không theo mẫu, unknown ghi sai cờ chặn, ca âm tính bị bỏ sót) máy chỉ bắt một phần; tầng `MANUAL_REVIEW` của một Admin vẫn có lỗi mù.
- Quyết định chủ dự án số 4 (một Admin rủi ro cao), số 5 (`TEST_ONLY`), số 6 (sự kiện retest) và DEC-014/015/016 chưa chốt; các chỗ liên quan đã ghi chờ, không biến khuyến nghị thành cổng đã duyệt.
