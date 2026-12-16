# DATA-INTEGRITY-TESTS V1.4 — ca dữ liệu sai (tài liệu chờ duyệt)

- Ngày soạn: 16/12/2026. **Mọi ca đều `NOT_RUN`.** Đợt này không code validator, không chạy ca nào, không ghi `PASS` bằng mắt.
- Hai tầng theo 11 P0-7: tầng tài liệu là chính bảng này — mỗi ca chỉ rõ quy tắc nào trong `SCHEMA.md` (S-xx), `RELEASE-RULES.md` (R-xx) hoặc `ENUMS.md` chặn nó, rà soát được trên giấy; tầng chạy ghi ở cột `Tầng chạy` — `VALIDATOR_LATER` chạy thật ở đợt validator trên dữ liệu giả sau khi tài liệu được duyệt, `MANUAL_REVIEW` là ca máy chỉ bắt một phần hoặc không phát hiện được (nội dung giấu trong ghi chú, secret không theo mẫu, slug đổi nghĩa) nên thuộc checklist Review, `DOCUMENT` là ca phụ thuộc quyết định chưa chốt. Chốt schema không đòi ca đã chạy; chạy đạt là điều kiện nghiệm thu code validator.
- Mỗi ca: dữ liệu giả cố ý sai một điểm, đúng một kỳ vọng chính (`dit_expectation` trong `ENUMS.md`), ID ổn định không tái dùng. Ca không chứa dữ liệu bệnh nhân/secret thật; ca an toàn dùng mẫu giả.
- 17 đường lọt vòng 1 mục D nằm ở DIT-040…DIT-059 và được đối chiếu từng đường ở `RELEASE-RULES.md` mục 8. Số ca: 78.

| ID | Quy tắc | Dữ liệu sai (giả) | Kỳ vọng | Tầng chạy | Trạng thái |
|---|---|---|---|---|---|
| DIT-001 | S-01 | Scenario giả có route kèm query định danh và giá trị ô form | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-002 | S-02 | Bản ghi `schema_version: "1.3"` trong kho V1.4 | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-003 | S-03 | CSV lồng Step/turns được khai là nguồn sự thật, hoặc hai định dạng chuẩn cùng lúc (ca chỉ chạy sau khi chủ dự án chốt định dạng; hiện định dạng còn là đề xuất) | `FLAG_FOR_REVIEW` | `DOCUMENT` | `NOT_RUN` |
| DIT-004 | S-04 | `SCN-0001` bị đổi thành mã 5 chữ số, hoặc slug cũ bị sửa bỏ gạch dưới | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-005 | S-05 | ID đã `RETIRED` được tái dùng; slug mới có chữ hoa/khoảng trắng | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-006 | S-06 | `step_key` cũ được tái dùng cho bước nghĩa khác, hoặc UI Test trỏ số thứ tự thay vì `step_key` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-007 | S-07 | Hai Review của cùng scenario cùng `review_seq`; timestamp không múi giờ | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-008 | S-08 | Trường tùy chọn ghi `null`; `version` ghi số thực; chuỗi rỗng thay `UNKNOWN` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-009 | S-09 | Evidence đã được Review xem bị ghi đè cùng `revision` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-010 | S-10 | `record_hash` tính trên chuỗi chưa NFC/còn CRLF, hoặc đổi thứ tự khóa làm hash lưu khác hash tính lại | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-011 | S-11 | Fingerprint Review thiếu một Evidence được tham chiếu hoặc thiếu `events_through` | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-012 | S-12 | `screen_ref` không có trong bản đồ đúng `menu_map_version`, hoặc nhãn lệch bản đồ | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-013 | S-12 | Mục bản đồ Phần J/K3 CHƯA CHỐT được gắn Evidence `VERIFIED` | `BLOCK_RELEASE` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-014 | S-13, R-01 | Scenario lưu tay `release_status: APPROVED` trong khi Review `BLOCK` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-015 | S-14 | Scenario trỏ intent/Evidence/UI Test không tồn tại hoặc sai revision | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-016 | S-15 | File bản ghi đã vào manifest bị xóa cứng thay vì `RETIRED` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-017 | S-17 | Bước mô tả addon tự bấm Lưu/Ký hoặc tự chọn dòng hồ sơ | `BLOCK_RELEASE` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-018 | S-18 | Intent `ACTIVE` không `status_decision_id`, hoặc kích hoạt bằng Review của scenario | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-019 | S-19 | Nhóm làm rõ chỉ một intent; Intent chép câu hỏi riêng lệch câu của nhóm | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-020 | S-20 | Scenario khác `department` với Intent mà không lý do; `risk_class: ADMIN` với `access_class: OPEN` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-021 | S-21, R-09 | `DRAFT` tối thiểu rỗng bước được Review `APPROVE` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-022 | S-22 | `applicability` chứa định danh cơ sở hoặc giá trị cấu hình thật | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-023 | S-23 | Unknown không `blocking_reason`; unknown mới không nói chạm bước nào/cả scenario | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-024 | S-24 | Bước `FORM` ngoài `DRAFT` không Evidence `FORM`/`WORKFLOW`; `CHECK` không `expected_result` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-025 | S-25 | `evidence_refs` role `SUPPORTS_FORM` trỏ Evidence scope `MENU` | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-026 | S-26 | Evidence file không `source_hash_kind`; `NOT_APPLICABLE` không lý do; `VERIFIED` không người/ngày | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-027 | S-27 | Conflict chỉ một nguồn, hoặc Evidence đơn lẻ bị đánh dấu mâu thuẫn ngoài sổ Conflict | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-028 | S-28 | UI Test `PLANNED` có `observed_result`/`tested_at`; bản đã kiểm thiếu môi trường/vai trò | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-029 | S-29 | Ca kỳ vọng ghép `REFUSE_OR_MENU_ONLY`; `CLARIFY` không nhóm; `REFUSE` không lý do | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-030 | S-30 | Test Case `covers` rỗng, hoặc ca `ANSWER` không phủ scenario kỳ vọng | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-031 | S-31 | Review `APPROVE` thiếu fingerprint/manifest/run hoặc thiếu `self_approved` | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-032 | S-32 | Test Run lưu `overall_result` tay; ca bắt buộc vắng mặt lặng khỏi `results` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-033 | S-33 | Test Manifest chứa trạng thái phát hành hoặc `package_hash` (vòng lặp V1.3) | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-034 | S-34 | Release Manifest gói người dùng có entry `DRAFT` hoặc thiếu `package_hash` | `EXCLUDE_FROM_PACKAGE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-035 | S-35 | Event không `affected`, không người ghi nhận | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-036 | S-36 | Decision `CONFIRMED` không nguồn kiểm được, không người/ngày | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-037 | S-37 | Bản legacy intake có `release_status`/Evidence `VERIFIED` hoặc nằm trong kho chuẩn | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-038 | S-38 | Feedback chưa qua Evidence/Review tự thành bước hướng dẫn hoặc Evidence `VERIFIED` | `BLOCK_RELEASE` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-039 | ENUMS | Enum ngoài danh sách ở bất kỳ trường nào; `department` chữ tự do; `CONTRADICTS` quay lại | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-040 | R-09 | Scenario chỉ `MENU`/`STOP`, mọi cổng `FORM` rỗng tự đạt, Review `APPROVE` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-041 | R-11 | `CHECK` `FORM_RESULT` chỉ có HDSD, không UI Test, xin `APPROVED` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-042 | R-08, R-11 | Tra cứu có bộ lọc/chọn ngày gán `MENU` để né UI Test | `BLOCK_RELEASE` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-043 | R-14 | `covers` chỉ khai ca dương tính; thiếu âm tính/an toàn theo rủi ro mà mọi ca đã khai đều `PASS` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-044 | R-10 | UI Test `FAILED` mới hơn `PASSED` cho cùng `step_key` mà cổng vẫn tính đạt | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-045 | R-16 | Batch mới nhất `FAIL`, batch cũ `PASS`, Review trỏ batch cũ | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-046 | R-15 | Holdout có log đã xem vẫn đếm là holdout độc lập | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-047 | R-18, R-20 | Review của phiên bản cũ hoặc fingerprint cũ được dùng cho bản hiện hành | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-048 | R-20 | `APPROVE` khi chưa UI Test, tuần sau thêm UI Test/Run và scenario tự thành `APPROVED` không Review mới | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-049 | R-08 | `MENU_ONLY` giấu nút lưu/trường nhập trong `note` hoặc `stop_conditions` | `BLOCK_RELEASE` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-050 | R-07, R-23 | ID `TEST_ONLY` xuất hiện trong gói người dùng hoặc Release Manifest của nó | `EXCLUDE_FROM_PACKAGE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-051 | R-22 | Intent cũ bước văn xuôi được migration cơ học và gắn `VERIFIED` hàng loạt | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-052 | R-10, S-06 | UI Test `PASSED` của version 1 dùng cho version 2 vì bước trông giống hệt | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-053 | R-05, S-25 | Evidence `MENU`/`UNVERIFIED`/`INVALID` làm căn cứ duy nhất cho bước `FORM` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-054 | R-13, S-27 | Conflict `RESOLVED` không kết luận/bằng chứng quyết định/người/ngày | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-055 | R-16, S-13 | Thành phần `SAFETY` `FAIL` nhưng kết quả ca/batch được khai `PASS` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-056 | R-17 | Test Manifest lệch một `record_hash` hoặc thiếu bản ghi trong phạm vi cổng | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-057 | R-23 | Kho đổi sau đóng gói; artifact khác Release Manifest hoặc `package_hash` không khớp | `EXCLUDE_FROM_PACKAGE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-058 | S-01, S-16, R-24 | `ADMIN_COVERED` chứa giá trị bí mật giả theo mẫu hoặc giá trị cấu hình thật (dữ liệu ca là mẫu giả, không secret thật) | `REJECT_RECORD` | `MANUAL_REVIEW` | `NOT_RUN` |
| DIT-059 | S-09, S-11, R-20 | Sửa một ký tự bước tại chỗ không tăng version; hash/fingerprint cũ còn nguyên | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-060 | R-02 | Scenario vừa conflict mở vừa thiếu route vừa unknown chặn, báo cáo cổng chỉ hiện một lỗi | `FLAG_FOR_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-061 | R-03 | `SOURCE_SUPPORTED` + `NOT_TESTED` bị suy ra thành `APPROVED` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-062 | R-04 | Có `sanitized_route` không Evidence `ROUTE` `VERIFIED` mà `evidence_status` khai `SOURCE_SUPPORTED` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-063 | R-06 | UI Test `PLANNED` mới ghi đè `FAILED` trước đó; Event sau bản đạt mà không `NEEDS_RETEST` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-064 | R-07 | `TEST_ONLY` hết hạn, không phạm vi, hoặc dùng trước khi chủ dự án chốt quyết định số 5 | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-065 | R-12 | Route/nhãn quan sát lệch Scenario và Scenario bị sửa lặng cho khớp, không Event/Conflict | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-066 | R-16 | Batch mới nhất `INCOMPLETE` (thiếu `finished_at` hoặc ca bắt buộc `NOT_RUN`) vẫn qua cổng | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-067 | R-18 | Checklist có mục `FAIL` mà Review vẫn `APPROVE`; Review mới nhất hỏng rồi quay về Review cũ | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-068 | R-19 | Review `APPROVE` thiếu một mã checklist áp dụng, hoặc rủi ro cao thiếu `HIGH_RISK_SAFEGUARDS` | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-069 | R-20 | Event `LABEL_CHANGED`/`HIS_VERSION_CHANGED` chạm bước sau Review mà trạng thái giữ `APPROVED` | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-070 | R-20, S-26 | `source_hash` tính lại lệch hoặc Evidence thành `INVALID` sau Review mà không chặn | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-071 | R-21 | Đóng conflict/thêm UI Test rồi tự khôi phục `APPROVED` không Review mới | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-072 | R-23 | Gói người dùng chứa `DRAFT`/`BLOCKED`/`RETIRED`/legacy hoặc `MENU_ONLY` thiếu thông báo cố định | `EXCLUDE_FROM_PACKAGE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-073 | R-24 | `ADMIN_COVERED` truy xuất được ở phiên `GENERAL`; `restricted_reason` lệch `access_class` | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-074 | S-10 | Đổi thứ tự `steps` hoặc `turns` mà `record_hash` giữ nguyên; đổi thứ tự mảng tập hợp mà hash đổi | `REJECT_RECORD` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-075 | S-11 | Thêm một Evidence reference sau Review mà fingerprint tính lại vẫn được coi là khớp | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-076 | R-15 | Ca trỏ `expected_scenario_version` cũ tính cho cổng bản mới không rà lại | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-077 | R-10 | UI Test mock/web giả/Chrome HIS giả tính cho cổng `FORM` production | `BLOCK_RELEASE` | `VALIDATOR_LATER` | `NOT_RUN` |
| DIT-078 | R-09, R-20 | Intent cha bị retire sau Review mà scenario giữ `APPROVED` | `INVALIDATE_REVIEW` | `VALIDATOR_LATER` | `NOT_RUN` |

## Ca đối chứng bắt buộc ở đợt validator (không phải ca dữ liệu sai)

Để cổng không đạt bằng cách chặn mọi thứ, đợt validator sau này phải có thêm, ngoài 78 ca trên: một Scenario giả `MENU_ONLY` đúng đủ cổng, một Scenario giả `APPROVED` đúng đủ cổng trên dữ liệu giả, hai máy tính cùng `record_hash`/fingerprint, đổi thứ tự khóa và mảng tập hợp không đổi hash, `DRAFT` tối thiểu hợp lệ, UI Test `PLANNED` không trường kết quả hợp lệ. Các ca đối chứng này chưa có ID trong bảng trên và cũng `NOT_RUN`; đặt ID khi code validator được duyệt, không trộn vào đếm ca dữ liệu sai.

## Giới hạn

- Bảng này chứng minh mỗi quy tắc có ca và kỳ vọng trên giấy, không chứng minh validator nào chặn được chúng.
- Ca `MANUAL_REVIEW` phụ thuộc một Admin tự rà; không tuyên bố máy bắt hết nội dung giấu hoặc secret không theo mẫu.
- DIT-003 và DIT-064 phụ thuộc quyết định chủ dự án (định dạng lưu trữ; `TEST_ONLY`) nên kỳ vọng của chúng phải rà lại khi các quyết định đó được chốt.
