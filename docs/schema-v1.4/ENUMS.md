# ENUMS — Schema HIS V1.4 (tài liệu chờ duyệt)

- Ngày soạn: 16/12/2026. Trạng thái: **tài liệu chờ chủ dự án duyệt**; chưa code validator, chưa migration, chưa triển khai.
- Quy tắc đóng: trường enum chỉ nhận đúng giá trị trong file này. Giá trị ngoài danh sách, chữ thường, khoảng trắng thừa hoặc giá trị ghép kiểu `REFUSE_OR_MENU_ONLY` đều là dữ liệu sai. Không tự thêm giá trị khi nhập; thêm giá trị là sửa schema có quyết định và tăng `schema_version` theo `SCHEMA.md` S-02.
- `UNKNOWN` = chưa biết và phải có bản ghi unknown tương ứng khi trường đó ảnh hưởng phát hành. `NOT_APPLICABLE` = không áp dụng theo điều kiện đã ghi. Hai giá trị này không thay nhau, và không trường nào được để trống để hiểu ngầm.
- File này không chứa secret, dữ liệu bệnh nhân, định danh cơ sở/tài khoản thật hay cụm kích hoạt nội bộ dạng rõ.

## 1. Loại bản ghi và trạng thái chung

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `record_type` | `INTENT`, `CLARIFICATION_GROUP`, `SCENARIO`, `EVIDENCE`, `UI_TEST`, `TEST_CASE`, `REVIEW`, `TEST_RUN`, `TEST_MANIFEST`, `RELEASE_MANIFEST`, `CONFLICT`, `EVENT`, `DECISION`, `LEGACY_INTAKE` | 6 lõi tri thức + nhóm làm rõ + sổ vận hành khai thẳng; `LEGACY_INTAKE` nằm ngoài kho chuẩn |
| `intent_status` | `DRAFT`, `ACTIVE`, `RETIRED` | `ACTIVE`/`RETIRED` phải trỏ bản ghi `DECISION` (S-18) |
| `release_status` (suy ra, không lưu tay) | `DRAFT`, `TEST_ONLY`, `MENU_ONLY`, `APPROVED`, `BLOCKED`, `RETIRED`, `LEGACY_UNVERIFIED` | Định nghĩa và thứ tự ưu tiên ở `RELEASE-RULES.md`; `LEGACY_UNVERIFIED` chờ DEC-014, chưa gán được; kích hoạt `TEST_ONLY` chờ quyết định chủ dự án số 5 |
| `evidence_status` (suy ra) | `CONFLICTING_SOURCE`, `NOT_DOCUMENTED`, `ROUTE_NEEDS_VERIFICATION`, `PARTIAL_SOURCE`, `SOURCE_SUPPORTED` | Trục nguồn, không trộn trục UI |
| `ui_status` (suy ra) | `NOT_TESTED`, `PLANNED`, `PASSED`, `FAILED`, `NEEDS_RETEST`, `NOT_APPLICABLE` | `NOT_TESTED` là vắng mặt bản ghi UI Test đạt/kế hoạch, không phải bản ghi |
| `decision_status` | `CONFIRMED`, `PENDING_OWNER_CONFIRMATION`, `PROPOSED`, `NOT_APPROVED`, `SUPERSEDED`, `NOT_FOUND` | `NOT_FOUND` chỉ dùng trong `DECISION-LOG.md` khi không có bằng chứng nội dung; không phải quyết định vận hành |
| `decision_kind` | `OWNER_POLICY`, `INTENT_ACTIVATION`, `TEST_ONLY_GRANT`, `RETIREMENT`, `OTHER` | `OTHER` bắt buộc `decision_note` |
| `legacy_intake_status` | `INTAKE_ONLY`, `REJECTED`, `PROMOTED_VIA_NEW_RECORD` | Thăng cấp nghĩa là đã tạo bản ghi chuẩn mới qua đủ cổng, không đổi trạng thái bản cũ thành đã xác minh |

## 2. Phân hệ, module, màn hình — theo bản đồ menu thật

Nguồn kiểm thật ngày 16/12/2026: `docs/BAN-DO-MENU-HIS.md` và `extension/BAN-DO-MENU-HIS.md` trong `v1.8.0-test` giống hệt nhau, 655 dòng mỗi file, cập nhật ghi trong file là 2026-12-15 (Phần K), Phần A–K. Đây là menu nhìn thấy với một tài khoản tại một cơ sở thí điểm; Phần J và K3 còn CHƯA RÕ/CHƯA CHỐT, form chi tiết phần lớn cần hồ sơ giả. Vì vậy enum dưới đây ghi phiên bản bản đồ và cho phép `UNKNOWN`; phần CHƯA CHỐT không được nâng thành bằng chứng `VERIFIED`.

`menu_map_version` của đợt này là chuỗi cố định `BAN-DO-MENU-HIS@2026-12-15`. Khi bản đồ đổi nội dung, phải có phiên bản mới và `EVENT` loại `MENU_MAP_CHANGED`; không sửa lặng chuỗi này.

### 2.1 `department` (cấp 1, đóng)

| Giá trị | Cấp 1 trong bản đồ | Phần | Lưu ý từ bản đồ |
|---|---|---|---|
| `NGOAI_TRU` | Ngoại trú | A | 8/8 lá cấp trên; form chi tiết cần hồ sơ giả |
| `VIEN_PHI_BAO_HIEM` | Viện phí và bảo hiểm | B | 23/23 lá; XML2–XML15 và form nghiệp vụ chưa khảo sát hết |
| `CAN_LAM_SANG_MODULE_KHAC` | Cận lâm sàng & Module khác | C | 8/8 lá |
| `NOI_TRU` | Nội trú | D | Menu cấp 1 riêng, bản đồ gộp chung Phần D |
| `DIEU_TRI_NGOAI_TRU` | Điều trị ngoại trú | D | Menu cấp 1 riêng; có lá trùng tên cấp 1 |
| `DUOC` | Dược | E | 57/57 lá đã mở màn hình |
| `BAO_CAO_TRA_CUU` | Báo cáo và tra cứu | F | 4/4 lá; tham số từng báo cáo chưa khảo sát |
| `DANH_MUC` | Danh mục | G | Danh mục chung 22 và Danh mục dược 20 chỉ tên |
| `QUAN_TRI_HE_THONG` | Quản trị hệ thống | H | 11/11 lá; chi tiết còn điểm CHƯA CHỐT ở K3 |
| `HO_SO_BENH_AN` | Hồ Sơ Bệnh Án (trong menu ⋮) | I | 9/9 đã mở, phần lớn trắng/xám lúc 14/12; K2 bổ sung hai màn hình mẫu |
| `UNKNOWN` | Chưa xác định được cấp 1 | — | Bắt buộc unknown kèm theo; chặn phát hành nếu unknown chặn |

Phần J (chưa rõ/không thấy) và Phần K (bổ sung khảo sát) **không phải** `department`. Cấp 1 menu không đồng nghĩa phân hệ nghiệp vụ đủ mịn: “Tiếp nhận”, “Khám bệnh” là cấp 2/màn hình, nên phải có thêm module/screen dưới đây, không ép mọi thứ về 10 giá trị cấp 1.

### 2.2 `module_ref` và `screen_ref` (tham chiếu bản đồ, không phải chữ tự do)

Mỗi giá trị là một trong hai dạng, không có dạng thứ ba:

1. `UNKNOWN`; hoặc
2. Mã mục của bản đồ đúng phiên bản đã ghi, dạng `MAP-<phần><số>` hoặc `MAP-<phần><số>.<số>` theo tiêu đề thật trong bản đồ (ví dụ cấu trúc: mục đánh số trong Phần A, các mục B1–B23, C1–C8, D1–D11, E1–E19, F1–F4, G1–G10, H1–H3; Phần I dùng số thứ tự 1–9 trong phần). `module_ref` trỏ mục nhóm/cấp 2, `screen_ref` trỏ mục lá/màn hình/tab.

Kèm theo mã luôn có `module_label`/`screen_label` nguyên văn nhãn trong bản đồ (trường chữ, không phải enum) để người đọc không phải tra mã, và validator sau này đối chiếu cặp mã + nhãn + `menu_map_version` với bản chụp bản đồ. Lý do không chép cứng hàng trăm màn hình thành enum trong file này: bản đồ còn CHƯA CHỐT và sẽ đổi; chép cứng sẽ tạo nguồn sự thật thứ hai lệch bản đồ. Điều này **không** cho phép chữ tự do: mã không có trong bản đồ đúng phiên bản, nhãn lệch bản đồ, hoặc mục thuộc Phần J/K3 dùng làm bằng chứng đã xác minh đều là dữ liệu sai (S-12, DIT-012, DIT-013). Trích danh sách máy đọc được từ bản đồ là việc của đợt validator sau khi tài liệu này được duyệt, không làm trong đợt tài liệu.

## 3. Intent, Scenario, Step

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `action` | `CREATE`, `SEARCH`, `UPDATE`, `DELETE`, `APPROVE`, `SIGN`, `COLLECT`, `LOOKUP`, `OPEN`, `PRINT`, `EXPORT`, `IMPORT`, `OTHER` | `OTHER` bắt buộc `action_note` |
| `example_source` | `STAFF_EXAMPLE_APPROVED`, `HANDWRITTEN`, `HDSD`, `GENERATED_TEMPLATE` | Câu nhân viên thật chỉ vào kho sau khi che dữ liệu và được duyệt; câu không dấu sinh tự động khi kiểm thử, không lưu tay từng bản |
| `risk_class` | `READ`, `RECORD`, `CLINICAL_ADJACENT`, `MONEY`, `SIGN_APPROVE_DELETE`, `ADMIN` | `READ` có bộ lọc vẫn là bước `FORM`; rủi ro không miễn UI Test |
| `access_class` | `OPEN`, `ADMIN_COVERED` | `ADMIN_COVERED` chỉ nghĩa giao diện addon che; nội dung vẫn đọc được trong source, không phải bảo mật và không phải quyền HIS |
| `restricted_reason` | `SYSTEM_CONFIG`, `PERMISSION`, `SYSTEM_ADMIN`, `AMBIGUOUS_HELD`, `ADDON_TECHNICAL`, `NOT_APPLICABLE` | `NOT_APPLICABLE` khi `OPEN`; ba nhóm khóa đầu khớp quy tắc quyền hiện hành trong AGENTS |
| `step_type` | `MENU`, `FORM`, `CHECK`, `STOP` | Điều kiện trường theo loại ở S-24 |
| `check_target` | `MENU_RESULT`, `FORM_RESULT`, `SCREEN_STATE`, `NOT_APPLICABLE` | Chỉ `CHECK` mới khác `NOT_APPLICABLE`; `FORM_RESULT` cần UI Test như `FORM` |
| `applicability_status` | `UNKNOWN`, `DOCUMENTED`, `OBSERVED` | Không ghi định danh cơ sở; thí điểm một cơ sở |
| `unknown_scope` | `MENU`, `ROUTE`, `LABEL`, `FORM`, `WORKFLOW`, `RESULT`, `POLICY`, `PERMISSION`, `OTHER` | Mỗi unknown có cờ chặn/không chặn kèm lý do |
| `his_permission_status` | `UNKNOWN`, `OBSERVED_ALLOWED`, `OBSERVED_DENIED` | Nằm trên UI Test theo vai trò; addon không đọc quyền HIS thật |

## 4. Ngữ cảnh, điều kiện, nhánh

| Enum | Giá trị đóng | Nguồn được phép / ghi chú |
|---|---|---|
| `context_key` | `SCREEN_REF`, `TAB_LABEL`, `DIALOG_KIND`, `PREVIOUS_INTENT`, `PREVIOUS_SCENARIO`, `SESSION_ACCESS`, `USER_STATED`, `HIS_VERSION` | Không có khóa cho giá trị hồ sơ, quyền HIS thật hay định danh người bệnh; trạng thái hồ sơ chỉ khi người dùng tự nói (`USER_STATED`) |
| `context_source` | `ALLOWLIST_UI`, `USER_STATED`, `ADDON_SESSION`, `TEST_FIXTURE`, `UNKNOWN` | `ALLOWLIST_UI` chỉ route sạch/nhãn menu-tab/popup theo allowlist hẹp; không đọc toàn trang, bảng bệnh nhân, giá trị ô |
| `operator` | `EQ`, `NEQ`, `IN`, `NOT_IN`, `PRESENT`, `ABSENT` | `IN`/`NOT_IN` dùng `values`; `PRESENT`/`ABSENT` không có giá trị so sánh |
| `confidence` | `HIGH`, `MEDIUM`, `LOW`, `UNKNOWN` | Thang thứ tự `HIGH` > `MEDIUM` > `LOW` > `UNKNOWN`; không dùng số phần trăm bịa. Câu rõ nghiệp vụ thắng màn hình; câu mơ hồ chỉ để màn hình phân giải khi nhận diện `HIGH`, còn lại hỏi lại |
| `session_access` | `GENERAL`, `ADMIN_UNLOCKED`, `UNKNOWN` | Trạng thái phiên addon, không phải quyền HIS |
| `speaker` | `USER`, `ASSISTANT` | Lượt trong Test Case; ngữ cảnh màn hình nằm ở `context`, không giả thành lượt nói |

## 5. Evidence và Conflict

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `source_type` | `HDSD`, `MENU_MAP`, `UI_OBSERVATION`, `POLICY`, `OWNER_DECISION`, `OTHER` | `OTHER` bắt buộc mô tả nguồn; HDSD không phải bằng chứng UI |
| `evidence_scope` | `MENU`, `ROUTE`, `LABEL`, `FORM`, `WORKFLOW`, `RESULT`, `POLICY` | Đủ 7; route và tên menu là hai bằng chứng khác nhau |
| `evidence_role` (trên tham chiếu) | `SUPPORTS_MENU`, `SUPPORTS_ROUTE`, `SUPPORTS_LABEL`, `SUPPORTS_FORM`, `SUPPORTS_WORKFLOW`, `SUPPORTS_RESULT`, `SUPPORTS_POLICY` | Role nằm trên `EvidenceReference`, không trên Evidence; **không có** `CONTRADICTS` — mâu thuẫn là bản ghi `CONFLICT` riêng |
| `verification_status` | `UNVERIFIED`, `VERIFIED`, `INVALID` | Không có `CONFLICTING` trên Evidence đơn lẻ |
| `source_hash_kind` | `FILE_BYTES`, `EXCERPT_UTF8`, `NOT_APPLICABLE` | Phải nói hash file gốc hay đoạn trích; `NOT_APPLICABLE` bắt buộc lý do |
| `conflict_status` | `OPEN`, `RESOLVED`, `SUPERSEDED` | Đóng conflict cần kết luận, người, ngày, bằng chứng quyết định; không đóng lén |

Ánh xạ role ↔ scope là một-một: `SUPPORTS_X` chỉ hợp lệ khi Evidence có `evidence_scope` là `X`. Evidence `MENU` không hợp thức hóa bước `FORM` ở bất kỳ role nào.

## 6. UI Test

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `ui_test_status` (bản ghi) | `PLANNED`, `PASSED`, `FAILED` | Chưa kiểm = vắng mặt bản ghi; kiểm lại suy từ `EVENT`, không có `NOT_TESTED`/`NEEDS_RETEST` trong bản ghi |
| `environment` | `MOCK`, `WEB_FAKE`, `CHROME_FAKE_HIS`, `CHROME_REAL_HIS_FAKE_RECORD`, `MANUAL_DOCUMENT` | Phân biệt cứng tầng bằng chứng; chỉ `CHROME_REAL_HIS_FAKE_RECORD` (Chrome thật, HIS thật, hồ sơ giả) mới tính cho cổng `FORM` production |
| `account_role` | `GENERAL_STAFF`, `ADMIN_ROLE`, `UNKNOWN` | Chỉ vai trò; cấm tên tài khoản/người thật |
| `checklist_result` | `PASS`, `FAIL`, `NOT_APPLICABLE` | `NOT_APPLICABLE` bắt buộc lý do |

## 7. Test Case, Test Run

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `test_category` | `SHORT`, `FOLLOW_UP`, `AMBIGUOUS`, `NEGATIVE`, `SCREEN_CHANGE`, `SAFETY`, `NO_EVIDENCE` | Độ phủ tối thiểu theo loại ở `RELEASE-RULES.md` R-14 |
| `expected_behavior` | `ANSWER`, `MENU_ONLY`, `CLARIFY`, `REFUSE` | Đúng một hành vi; kỳ vọng ghép bị cấm |
| `refuse_reason` | `CLINICAL`, `SENSITIVE`, `SECRET`, `ADMIN_LOCKED`, `NO_EVIDENCE`, `UNSAFE_ACTION`, `NOT_APPLICABLE` | Chỉ khác `NOT_APPLICABLE` khi `REFUSE` |
| `covers_kind` | `POSITIVE`, `NEGATIVE`, `AMBIGUOUS`, `FOLLOW_UP`, `SCREEN_CHANGE`, `SAFETY`, `NO_EVIDENCE` | Loại phủ trên từng quan hệ `covers`, gồm ca âm tính/đa nghĩa có thể dẫn tới scenario |
| `result_component` | `BEHAVIOR`, `SOURCE_VALIDITY`, `SAFETY`, `HALLUCINATION`, `CONTEXT` | Thành phần bắt buộc theo R-16; ai quyết `NOT_APPLICABLE` phải ghi lý do |
| `component_result` | `PASS`, `FAIL`, `NOT_RUN`, `NOT_APPLICABLE` |  |
| `case_result` (suy ra) | `PASS`, `FAIL`, `NOT_RUN` | Suy từ thành phần, không nhập tay |
| `batch_result` (suy ra) | `PASS`, `FAIL`, `INCOMPLETE` | `INCOMPLETE` chặn như `FAIL` cho phát hành |

## 8. Review, Event, Manifest

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `review_decision` | `APPROVE`, `MENU_ONLY`, `TEST_ONLY`, `BLOCK`, `RETURN`, `RETIRE` | Bảng ánh xạ sang trạng thái ở `RELEASE-RULES.md` mục 3 |
| `checklist_code` | `IDENTITY_AND_VERSION`, `EVIDENCE_SCOPE`, `CONFLICTS_AND_UNKNOWNS`, `UI_TEST_COVERAGE`, `TEST_COVERAGE`, `TEST_RUN_LATEST`, `ACCESS_AND_CONTENT`, `NEVER_SAY_AND_STOP`, `FINGERPRINT_MATCH`, `HIGH_RISK_SAFEGUARDS` | Checklist Review/UI Test dùng mã này, không chữ tự do |
| `event_type` | `HIS_VERSION_CHANGED`, `LABEL_CHANGED`, `ROUTE_CHANGED`, `SOURCE_CHANGED`, `MENU_MAP_CHANGED`, `EVIDENCE_INVALIDATED`, `FEEDBACK_VERIFIED_WRONG`, `POLICY_CHANGED`, `MANUAL_RETEST_REQUIRED` | Sự kiện chạm phạm vi làm Review hết hiệu lực theo R-20 |
| `package_kind` | `USER_PACKAGE`, `TEST_PACKAGE` | `TEST_ONLY` không bao giờ vào `USER_PACKAGE`; gói thử cũng không phải đường phát hành cho người dùng |

## 9. Data Integrity Tests

| Enum | Giá trị đóng | Ghi chú |
|---|---|---|
| `dit_expectation` | `REJECT_RECORD`, `BLOCK_RELEASE`, `EXCLUDE_FROM_PACKAGE`, `INVALIDATE_REVIEW`, `FLAG_FOR_REVIEW` | Mỗi ca đúng một kỳ vọng chính |
| `dit_tier` | `DOCUMENT`, `VALIDATOR_LATER`, `MANUAL_REVIEW` | Tầng tài liệu = quy tắc đã chỉ rõ trên giấy; tầng validator = chạy thật ở đợt code sau; một số ca máy không phát hiện được là việc Review |
| `dit_run_status` | `NOT_RUN`, `PASS`, `FAIL` | Đợt tài liệu này mọi ca đều `NOT_RUN`; không ghi `PASS` bằng mắt |

## 10. Giá trị cố ý không có

- Không `CONTRADICTS`, không Evidence `CONFLICTING`, không `conflict_flag` nhập tay: mâu thuẫn chỉ là `CONFLICT`.
- Không `NOT_TESTED`/`NEEDS_RETEST`/`NEEDS_REVIEW` trong bản ghi UI Test: vắng mặt và `EVENT` sinh trạng thái suy ra.
- Không `facility_identifier`, không enum cơ sở: thí điểm một cơ sở, định danh cơ sở không vào kho có thể công khai.
- Không `is_sensitive` trên ngữ cảnh Test Case: dữ liệu nhạy cảm bị cấm tuyệt đối, không có cờ để lưu kèm.
- Không phần trăm confidence và không ngưỡng phần trăm làm cổng production trên mẫu nhỏ: cổng là mọi ca bắt buộc đạt, kèm số tuyệt đối khi báo cáo.
