# SCHEMA V1.4 — HIS AI Support (tài liệu chờ duyệt)

- Ngày soạn: 16/12/2026. Trạng thái: **tài liệu chờ chủ dự án duyệt**. Gate code validator là bộ tài liệu này được duyệt; đợt này không code validator, không migration 12 Scenario/137 ca/291 intent, không sửa code/version, không Git/web/Mac/ZIP.
- Căn cứ: phản biện 08–13, vòng 1 (đặc biệt mục D), vòng 2, vòng 3 mục 4 hàng P0-001 + P1-001 + P1-004 và P0-003, kết luận cuối, `AGENTS.md` trong `v1.8.0-test`, bản đồ menu 655 dòng kiểm thật (xem `ENUMS.md` mục 2), ma trận 03 (12 Scenario) và bộ ca 06 (137 ca).
- File đi kèm: `ENUMS.md` (mọi giá trị đóng), `RELEASE-RULES.md` (trạng thái suy ra và cổng, quy tắc R-xx), `DATA-INTEGRITY-TESTS.md` (ca dữ liệu sai, đều `NOT_RUN`), `DECISION-LOG.md` (quyết định/đề xuất/chờ chủ dự án).
- Không cấu trúc nào trong file này được ghi là “schema riêng sau”: mọi entity, cấu trúc con và quan hệ dùng cho cổng đều có bảng trường ở đây. Phần hoãn V2 ghi rõ ở mục 12 và không tham gia cổng V1.4.

## 1. Quy tắc chung S-01…S-17

**S-01. Nội dung bị cấm tuyệt đối.** Không bản ghi nào chứa dữ liệu bệnh nhân, định danh hồ sơ/người bệnh, secret/token/API key/mật khẩu/OTP, giá trị cấu hình thật, tên tài khoản/cơ sở thật, cụm kích hoạt nội bộ dạng rõ, route có query/hash định danh, hay giá trị ô form thật. Hồ sơ kiểm thử chỉ là hồ sơ giả và chỉ ghi nhãn/kết quả quan sát, không ghi giá trị định danh của hồ sơ giả. Vi phạm là `REJECT_RECORD`, không phải gắn cờ rồi lưu.

**S-02. `schema_version`.** Mọi bản ghi và manifest có `schema_version: "1.4"`. Thêm/đổi trường, enum hoặc quy tắc cổng là phiên bản schema mới kèm quyết định; validator sau này phải từ chối bản ghi phiên bản lạ thay vì đoán.

**S-03. Một định dạng lưu trữ chuẩn — ĐỀ XUẤT, chưa phải quyết định chủ dự án đã chốt.** Khuyến nghị vòng 1/vòng 3: **JSON, một file mỗi bản ghi** (một file mỗi phiên bản Scenario), Markdown/CSV/bảng chỉ là bản sinh ra để đọc, không sửa tay và không phải nguồn sự thật. Lý do: cấu trúc lồng (Step, turns, checklist, danh sách đã xem) vỡ toàn vẹn trong CSV; “Markdown hoặc YAML” là hai định dạng chứ không phải một. Cấu trúc thư mục đề xuất khi được duyệt: `store/intents/`, `store/clarification-groups/`, `store/scenarios/<scenario_id>.v<version>.json`, `store/evidence/`, `store/ui-tests/`, `store/test-cases/`, `store/reviews/`, `store/operational/{test-runs,test-manifests,release-manifests,conflicts,events,decisions}/`, và `intake/legacy/` tách hẳn khỏi `store/`. Chỉ mục/index luôn sinh lại từ bản ghi, không sửa tay. **Trạng thái: đề xuất trong tài liệu chờ duyệt này; chủ dự án chưa chốt định dạng**, nên không ai được trích mục này như quyết định đã duyệt, và đợt tài liệu không tạo kho dữ liệu nào.

**S-04. Giữ ID/slug cũ, ánh xạ không đổi ID.** ID hiện có giữ nguyên từng ký tự: `SCN-0001`…`SCN-0012`, slug intent trong ma trận 03 (bảng mục 3.1), số ca 1–137 trong bộ ca 06, `DEC-001`… dạng ba chữ số. Không đổi sang `INT-00001`, không đổi 4 số thành 5 số cho bản cũ, không sửa slug vì gạch dưới. Ca cũ số *n* ánh xạ xác định thành `TC-` + *n* đệm 4 chữ số (ca 1 → `TC-0001`, ca 137 → `TC-0137`) và giữ `legacy_case_no: n`; đây là gán mã cho số thứ tự cũ, không đổi số. Phiên bản cũ ghi `1.0` trong ma trận 03 ánh xạ thành `version: 1` kèm `legacy_version_label: "1.0"`. Slug intent của addon hiện tại (326 slug trong repo lúc vòng 1; số local đã đổi sau đó) là tài sản định danh khi tới lượt, nhưng bước văn xuôi cũ không migration cơ học và không vào kho chuẩn không qua Evidence/UI Test/Review.

**S-05. ID mới.** `SCN-####`, `EV-####`, `UIT-####`, `TC-####`, `REV-####`, `CLR-####` (nhóm làm rõ), `CON-####`, `EVT-####`, `RUN-####`, `TMF-####` (Test Manifest), `RMF-####` (Release Manifest), `LEG-####` (khu nhập liệu), `DEC-###`. Vượt 9999 thì bản ghi **mới** dùng 5 chữ số, ID cũ không đổi; sắp xếp theo ID khi đó phải sắp theo (tiền tố, số nguyên), không sắp chữ thuần. Slug intent mới: chữ thường ASCII, số, dấu chấm ngăn thành phần, gạch dưới trong thành phần được phép (slug cũ `reception.patient.create.non_insurance` hợp lệ); không khoảng trắng, không dấu tiếng Việt. ID không tái dùng kể cả sau `RETIRED`/`REJECTED`; đổi tên hiển thị không đổi ID; đổi nghĩa intent thì tạo intent mới hoặc retire, không sửa lặng.

**S-06. `step_key` ổn định.** Mỗi Step có `step_key` duy nhất trong scenario, dạng chữ thường/số/gạch ngang do người viết đặt theo nghĩa bước (ví dụ cấu trúc `mo-menu-tiep-nhan`, `luu-phieu`), không suy từ thứ tự. Chèn/xóa/sắp lại bước không đổi `step_key` của bước còn lại; `step_key` đã dùng trong bất kỳ phiên bản nào của scenario không được tái dùng cho bước nghĩa khác. Thứ tự hiển thị là thứ tự trong mảng `steps`; `step_no` là số suy ra khi hiển thị, không lưu. UI Test, Evidence theo bước và checklist đều trỏ `step_key`, không trỏ số thứ tự. V1.4 **không kế thừa UI Test** giữa phiên bản kể cả bước “giống hệt”: phiên bản mới có bước `FORM` thì kiểm lại bước `FORM` đó (vòng 1/11; tối ưu kế thừa để sau khi chi phí kiểm thật sự đau).

**S-07. Thời gian và số thứ tự.** Mọi thời điểm là ISO 8601 có múi giờ, ví dụ cấu trúc `2026-12-16T20:44:21+07:00`; ngày thuần là `YYYY-MM-DD`. Thứ tự pháp lý của sổ không dựa vào đồng hồ: `review_seq` tăng dần **theo Scenario** (cổng chỉ cần Review mới nhất của scenario đó; toàn cục tạo phụ thuộc giả), `batch_seq` tăng dần theo Test Manifest, `record_seq` tăng dần trong từng sổ vận hành (`CONFLICT`, `EVENT`, `UI_TEST` theo scenario). `review_id` và mọi ID vẫn duy nhất toàn cục. Hai bản ghi cùng seq trong cùng phạm vi là dữ liệu sai.

**S-08. Kiểu dữ liệu, null, chưa biết.** Kiểu dùng trong bảng trường: `string`, `integer`, `boolean`, `enum`, `array<T>`, `object`, `timestamp`, `date`, `hash` (SHA-256, 64 ký tự hex thường). **Không có số thực trong bản ghi chuẩn**: mọi số là `integer` (phiên bản, seq, số ca); confidence là enum thứ tự, không phải phần trăm. **Không trường nào nullable**: trường tùy chọn không có thì vắng mặt; `null` xuất hiện ở bất kỳ đâu là dữ liệu sai bị từ chối trước khi tính hash. Trường bắt buộc chưa biết dùng `UNKNOWN` (enum) hoặc chuỗi `"UNKNOWN"` đúng chỗ bảng trường cho phép, kèm unknown tương ứng; không để trống, không chuỗi rỗng. Chuỗi rỗng và mảng rỗng chỉ hợp lệ đúng chỗ bảng trường nói rõ.

**S-09. Phiên bản bất biến.** `version` của Scenario là số nguyên tăng từ 1. Bản đã có Review (bất kỳ quyết định nào) hoặc đã vào Test Manifest là snapshot bất biến: sửa nội dung tạo `version + 1` và Review mới, giữ bản cũ nguyên văn. Evidence có `revision` nguyên tăng và hash; sửa Evidence là revision mới, không ghi đè revision đã được Review xem. Với file, “bất biến” nghĩa là quy tắc không sửa tại chỗ cộng hash phát hiện sửa; không tuyên bố chống sửa tuyệt đối khi chưa có backend — lịch sử version control chỉ phát hiện nếu có người xem.

**S-10. Canonicalization (chuẩn hóa để tính hash).** Hash mọi nơi là SHA-256 trên byte UTF-8 của JSON chuẩn hóa theo đúng các bước sau, không thêm bước nào khác:

1. Đầu vào phải là bản ghi hợp lệ theo S-08 (không `null`, không số thực); dữ liệu sai bị từ chối, không băm.
2. Chuỗi: đổi `\r\n` và `\r` thành `\n`, rồi chuẩn hóa Unicode **NFC**. Ngoài hai việc đó **không** cắt khoảng trắng đầu/cuối, không gộp khoảng trắng, không hạ chữ hoa, không bỏ dấu tiếng Việt: nhãn nguyên văn khác một khoảng trắng là khác nội dung. Ký tự điều khiển ngoài `\n` và `\t` là dữ liệu sai.
3. Khóa object sắp xếp tăng dần theo mã điểm Unicode (code point) sau NFC. Khóa trùng là dữ liệu sai.
4. JSON xuất không khoảng trắng thừa: dấu phân cách `,` và `:` không kèm khoảng trắng; chuỗi thoát theo JSON chuẩn, chỉ thoát `"` , `\` và ký tự điều khiển (`\n`, `\t`, còn lại `\u00XX` chữ thường); ký tự Unicode khác giữ nguyên UTF-8, không thoát `\uXXXX`.
5. `integer` viết thập phân không số 0 dẫn đầu, không dấu `+`; `boolean` là `true`/`false`.
6. Mảng **có thứ tự** giữ nguyên thứ tự đã lưu: `steps`, `turns`, `options` của nhóm làm rõ, `menu_labels` trong một bước `MENU`. Đổi thứ tự các mảng này là đổi nội dung và phải đổi hash.
7. Mảng **tập hợp** sắp xếp trước khi băm theo khóa ghi ở đây, để thứ tự nhập liệu không đổi hash: `related_intent_ids`, `intent_ids`, `covered_step_keys`, `observed_labels`, `must_not_say`, `never_say` theo mã điểm Unicode của phần tử; `evidence_refs` theo (`evidence_id`, `evidence_revision`, `role`); `unknowns` theo `unknown_id`; `covers` theo (`scenario_id`, `covers_kind`); `checklist` theo `checklist_code`; `results` của Test Run theo `test_case_id`; `entries` của manifest theo (`record_type`, ID theo S-05, `version_or_revision`); `affected` của Event/Conflict theo (`record_type`, ID); `positive_examples`/`negative_examples` theo (`text`, `example_source`). Phần tử trùng hoàn toàn trong mảng tập hợp là dữ liệu sai.
8. Trường vắng mặt không xuất hiện; không chèn giá trị mặc định khi băm.

Hệ quả bắt buộc (ca kiểm ở `DATA-INTEGRITY-TESTS.md`): hai máy tính cùng bản ghi cho cùng hash; đổi thứ tự khóa hoặc thứ tự mảng tập hợp không đổi hash; đổi một ký tự trong bước, đổi thứ tự `steps`/`turns`, thêm một Evidence reference đều đổi hash.

**S-11. Hash bản ghi và fingerprint Review.**

- `record_hash` của một bản ghi = SHA-256 của JSON chuẩn hóa (S-10) của **toàn bộ trường đã lưu trừ chính `record_hash`**. Không loại trừ timestamp hay trường “ghi chú”: snapshot bất biến nên mọi sửa đều phải lộ. Trạng thái suy ra không lưu nên không vào hash; đường dẫn file, chỉ mục sinh ra, bản Markdown/CSV sinh ra không vào hash.
- `snapshot_fingerprint` trong Review = SHA-256 của JSON chuẩn hóa của đúng object sau, không thêm/bớt khóa:

```text
{
  "schema_version": "1.4",
  "scenario":  {"scenario_id": ..., "version": ..., "record_hash": ...},
  "intent":    {"intent_id": ..., "record_hash": ...},
  "clarification_groups": [ {"clarification_group_id": ..., "record_hash": ...}, ... ],
  "evidence":  [ {"evidence_id": ..., "revision": ..., "record_hash": ...}, ... ],
  "ui_tests":  [ {"ui_test_id": ..., "record_hash": ...}, ... ],
  "test_cases":[ {"test_case_id": ..., "record_hash": ...}, ... ],
  "test_manifest": {"test_manifest_id": ..., "record_hash": ...},
  "test_run":  {"test_run_id": ..., "batch_seq": ..., "record_hash": ...},
  "conflicts": [ {"conflict_id": ..., "record_hash": ...}, ... ],
  "events_through": {"event_record_seq": ...}
}
```

  Các mảng trong fingerprint là mảng tập hợp sắp theo ID. `evidence` là mọi Evidence được Scenario/phiên bản đó tham chiếu (kể cả qua điều kiện/ghi chú có `evidence_refs`); `ui_tests` là mọi UI Test của đúng `scenario_id` + `version`; `test_cases` là mọi ca bắt buộc theo R-14 cộng ca đã chạy trong batch; `conflicts` là mọi Conflict chạm scenario, mở hay đã đóng; `events_through` là `record_seq` Event lớn nhất đã xét lúc Review (0 nếu chưa có Event). `test_manifest`/`test_run` vắng mặt chỉ khi quyết định không đòi cổng kiểm thử (`RETURN`, `BLOCK`, `RETIRE`, `TEST_ONLY`); `APPROVE`/`MENU_ONLY` thiếu một trong hai là Review không hợp lệ. Thêm Evidence, sửa một ký tự bước, thêm UI Test/Test Run/Conflict sau Review đều làm fingerprint tính lại khác fingerprint đã lưu — đó là cơ chế hết hiệu lực ở R-20, không cần cờ tay.

**S-12. Bản đồ menu.** `department`/`module_ref`/`screen_ref`/`menu_map_version` theo `ENUMS.md` mục 2. `menu_path` không lưu riêng: đường menu suy ra từ các bước `MENU` theo thứ tự, một nguồn sự thật. `sanitized_route` chỉ lưu trên Scenario khi có Evidence `ROUTE`, và UI Test ghi route quan sát của lần kiểm đó; hai nơi lệch nhau là `EVENT`/`CONFLICT`, không sửa lặng một nơi. Mục bản đồ CHƯA CHỐT/CHƯA KHẢO SÁT (Phần J, K3, form cần hồ sơ giả) không nâng `VERIFIED`.

**S-13. Suy ra thì không lưu tay.** Không lưu `release_status`, `evidence_status`, `ui_status`, `blocked_reason`, `conflict_flag`, `overall_result`, `case_result`, `step_no`, `menu_path`. Danh sách cổng trượt sinh ra khi suy ra trạng thái (R-02), không phải trường nhập tay. Trường tay duy nhất mang quyết định con người là bản ghi `REVIEW`, `DECISION`, kết luận `CONFLICT` và `verification_status` của Evidence kèm người/ngày.

**S-14. Toàn vẹn tham chiếu.** Mọi ID được trỏ phải tồn tại đúng loại, đúng phiên bản/revision nếu tham chiếu ghi phiên bản. Tham chiếu tới bản `RETIRED` chỉ hợp lệ cho lịch sử (`superseded_by`, manifest cũ, Review cũ), không hợp lệ làm căn cứ phát hành hiện hành. Quan hệ hai chiều chỉ lưu một nơi: UI Test giữ `covered_step_keys` (Step không giữ `ui_test_refs`); Test Case giữ `covers` (Scenario không giữ danh sách ca); Conflict giữ `affected` (Scenario không giữ `conflict_refs`); nhóm làm rõ giữ câu hỏi và `intent_ids` (Intent chỉ trỏ `clarification_group_id`).

**S-15. Không xóa cứng tri thức.** Bỏ nội dung bằng `RETIRED` + `superseded_by` (nếu có bản thay) + lý do trong `DECISION`/`REVIEW`. Xóa file bản ghi đã vào manifest là dữ liệu sai phát hiện qua hash manifest. Ngoại lệ duy nhất: nội dung vi phạm S-01 không được vào kho ngay từ đầu; nếu phát hiện đã lọt, xử lý theo quyết định riêng của chủ dự án, không tự xóa lặng và không giữ lại vì “không xóa cứng”.

**S-16. Nội dung `ADMIN_COVERED`.** Chỉ chứa nội dung chấp nhận nằm công khai trong source. Che giao diện không phải khóa: secret, giá trị cấu hình thật, cụm kích hoạt dạng rõ không vào kho ở bất kỳ trạng thái nào. Kiểm chứng khi đóng gói một phần là người rà (tầng `MANUAL_REVIEW`), ghi rõ giới hạn đó, không tuyên bố máy bắt hết.

**S-17. Ranh giới điều hướng.** Schema chỉ mô tả chỉ đường và tự mở **menu điều hướng đã xác minh**. Bước nào cũng không được mô tả addon tự bấm nút nghiệp vụ (Lưu/Xóa/Duyệt/In/Gửi/Ký), tự chọn hồ sơ/dòng bảng hay tự nhập giá trị. Bước `FORM` là hướng dẫn cho người dùng tự thao tác. Đây là quy tắc nội dung của kho; lỗi fallback bấm ngoài menu trong code hiện tại (P0-006 vòng 3) là việc code riêng, tài liệu này không sửa và không tuyên bố đã sửa.

## 2. Trường chung mọi bản ghi

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `schema_version` | string | Có | Đúng `"1.4"` |
| `record_type` | enum | Có | `ENUMS.md` mục 1 |
| `created_at` | timestamp | Có | ISO 8601 có múi giờ |
| `created_by` | string | Có | Mã vai trò/người trong dự án (ví dụ cấu trúc `admin-1`), không tên tài khoản thật, không email |
| `record_hash` | hash | Có | S-11; trường duy nhất bị loại khỏi chính hash của nó |

Bảng từng entity dưới đây chỉ liệt kê trường riêng, cộng năm trường chung này.

## 3. Intent và nhóm làm rõ

### 3.1 Ánh xạ 12 Scenario thí điểm (giữ nguyên, từ ma trận 03)

| Scenario | Slug intent giữ nguyên | Ghi chú trung thực từ vòng 1 mục D.5 |
|---|---|---|
| `SCN-0001` | `reception.patient.create.insurance` | Ứng viên menu, form chưa kiểm |
| `SCN-0002` | `reception.patient.create.non_insurance` | Ứng viên menu, form chưa kiểm |
| `SCN-0003` | `reception.patient.search` | Mâu thuẫn nguồn, conflict mở |
| `SCN-0004` | `cls.order.outpatient` | Route chưa xác minh, không `MENU_ONLY` |
| `SCN-0005` | `cls.order.reception_purchase` | Route chưa xác minh, không `MENU_ONLY` |
| `SCN-0006` | `prescription.create.outpatient` | HDSD đầy đủ nhất nhưng lâm sàng-kề, cần hồ sơ giả; dòng “phát hành theo HDSD sau duyệt” trong 03 mâu thuẫn DEC-005 và phải sửa ở đợt chuẩn hóa, không mang vào kho |
| `SCN-0007` | `prescription.reuse_old.outpatient` | Chờ UI check |
| `SCN-0008` | `clinical.medication_history.select` | Chờ UI check |
| `SCN-0009` | `inpatient.admission.department` | Mâu thuẫn nguồn, conflict mở |
| `SCN-0010` | `billing.patient.collect` | Tiền, rủi ro cao nhất, chờ hồ sơ giả |
| `SCN-0011` | `pharmacy.sales.lookup_by_day` | Chờ UI check; tra cứu có bộ lọc là `FORM` |
| `SCN-0012` | `catalog.address.open` | Ứng viên menu, form/quyền chưa kiểm |

Chưa mục nào nghiệm thu form HIS thật. Chuẩn hóa sau này phải cho trạng thái trung thực (phần lớn `DRAFT`/`BLOCKED`/ứng viên menu), 0 bằng chứng bịa. 137 ca trong 06 còn kỳ vọng ghép và chưa có `mandatory`/`covers`/holdout log; chuẩn hóa chỉ sau khi schema được duyệt.

### 3.2 Intent (S-18)

Intent 1–n Scenario. Intent không giữ audience, bước thao tác hay version riêng.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `intent_id` | string | Có | Slug theo S-04/S-05 |
| `intent_name` | string | Có | Tên hiển thị tiếng Việt |
| `description` | string | Có | Người dùng muốn làm gì; không chứa bước bấm |
| `department` | enum | Có | Cấp 1; `UNKNOWN` chỉ ở `DRAFT` |
| `module_ref` / `module_label` | string | Có | Theo `ENUMS.md` 2.2; `UNKNOWN` thì nhãn cũng `"UNKNOWN"` |
| `menu_map_version` | string | Có | Phiên bản bản đồ đã đối chiếu |
| `action` | enum | Có | `OTHER` kèm `action_note` |
| `action_note` | string | Khi `OTHER` |  |
| `required_context` | array<ContextRequirement> | Có, được rỗng | Ngữ cảnh tối thiểu để phân biệt; không phải Boolean |
| `positive_examples` | array<Example> | Có khi `ACTIVE` | Câu thuộc intent, mỗi câu có nguồn |
| `negative_examples` | array<Example> | Có khi `ACTIVE` | Câu gần giống nhưng không thuộc |
| `related_intent_ids` | array<string> | Không | Intent dễ nhầm; mảng tập hợp |
| `clarification_group_id` | string | Khi có nhóm | Trỏ nhóm giữ câu hỏi chuẩn; Intent không chép câu hỏi |
| `status` | enum `intent_status` | Có |  |
| `status_decision_id` | string | Khi `ACTIVE`/`RETIRED` | Bản ghi `DECISION` kích hoạt/retire; Review chỉ gắn Scenario nên không kích hoạt Intent |
| `superseded_by` | string | Không | Slug thay thế khi retire vì đổi nghĩa |

`Example`: `text` (string, có dấu; bản không dấu sinh tự động khi kiểm), `example_source` (enum), `note` (string, không bắt buộc; viết tắt/đồng nghĩa là quyết định nghiệp vụ nên ghi lý do ở đây).
`ContextRequirement`: `context_key` (enum), `allowed_sources` (array<enum `context_source`>, không rỗng), `note` (string, không bắt buộc). Khóa không có nguồn được phép khả thi (ví dụ đòi quyền HIS thật) là dữ liệu sai vì enum không có khóa đó.

### 3.3 ClarificationGroup (S-19)

Mơ hồ là quan hệ giữa nhiều intent, nên nhóm là bản ghi thật, một nơi giữ câu hỏi.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `clarification_group_id` | string | Có | `CLR-####` |
| `question` | string | Có | Một câu hỏi làm rõ tiếng Việt |
| `intent_ids` | array<string> | Có, ≥2 | Mảng tập hợp |
| `options` | array<ClarificationOption> | Có, 2–4 | Mảng có thứ tự hiển thị |
| `trigger_note` | string | Có | Khi nào phải hỏi thay vì trả thẳng |

`ClarificationOption`: `label` (string, tên chuẩn hiển thị), `intent_id` (string, phải nằm trong `intent_ids`), `scenario_id` (string, không bắt buộc khi intent chỉ có một scenario hiện hành). Sửa câu hỏi là sửa nhóm một nơi; mọi Intent trong nhóm thấy cùng câu.


## 4. Scenario và Step

### 4.1 Scenario (S-20)

Một hành động trong một ngữ cảnh. Khác màn hình, phân hệ hoặc điều kiện nghiệp vụ thì scenario riêng; nhánh nhỏ trong cùng form để trong Step. Không dựng cây quyết định V1.4.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `scenario_id` | string | Có | `SCN-####`, giữ ID cũ |
| `version` | integer | Có | ≥1, bất biến theo S-09 |
| `legacy_version_label` | string | Không | Ví dụ `"1.0"` của ma trận 03 |
| `intent_id` | string | Có | Intent cha tồn tại |
| `scenario_name` | string | Có |  |
| `department` | enum | Có | Trả `department` cho Scenario; khác Intent phải có `department_difference_reason` |
| `department_difference_reason` | string | Khi khác Intent | Luồng xuyên phân hệ |
| `module_ref` / `module_label` / `screen_ref` / `screen_label` | string | Có | `ENUMS.md` 2.2; `UNKNOWN` được phép ở `DRAFT` kèm unknown |
| `menu_map_version` | string | Có |  |
| `risk_class` | enum | Có | `ADMIN` là rủi ro quản trị; `access_class` là che giao diện — hai trục khác nhau, `risk_class: ADMIN` với `access_class: OPEN` là dữ liệu sai |
| `access_class` | enum | Có | S-16 |
| `restricted_reason` | enum | Có | `NOT_APPLICABLE` khi `OPEN` |
| `applicability` | Applicability | Có | S-22 |
| `context_conditions` | array<ContextCondition> | Có, được rỗng ở `DRAFT` tối thiểu | Màn hình/tab/ngữ cảnh phải đúng |
| `preconditions` | array<Precondition> | Có, được rỗng ở `DRAFT` tối thiểu | Điều kiện trước khi hướng dẫn, có `evidence_refs` riêng |
| `sanitized_route` | string | Không | Chỉ khi có Evidence `ROUTE`; không query/hash/định danh |
| `steps` | array<Step> | Có | Được rỗng chỉ ở `DRAFT` tối thiểu; mọi trạng thái khác theo `RELEASE-RULES.md` |
| `never_say` | array<string> | Có, được rỗng ở `DRAFT` tối thiểu | Nút/nhãn/khẳng định chưa được phép nói; mảng tập hợp |
| `stop_conditions` | array<StopCondition> | Có, được rỗng ở `DRAFT` tối thiểu | Menu ẩn, nút mờ, đổi màn hình, không chắc ngữ cảnh |
| `unknowns` | array<Unknown> | Có | Rỗng chỉ khi thật sự không còn điều chưa biết; S-23 |
| `evidence_refs` | array<EvidenceReference> | Có, được rỗng ở `DRAFT` tối thiểu | Bằng chứng mức scenario (chính sách, phạm vi); bằng chứng từng bước nằm trên Step |
| `change_summary` | string | Có từ `version` 2 | Thay đổi so với bản trước |
| `updated_at` | timestamp | Có |  |
| `superseded_by` | string | Không | `scenario_id` thay thế khi retire |

### 4.2 DRAFT tối thiểu (S-21, P2-008)

11+ loại bản ghi là nặng cho 12 Scenario nếu `DRAFT` cũng đòi đủ. `DRAFT` tối thiểu chỉ cần: trường chung, `scenario_id`, `version`, `intent_id`, `scenario_name`, `department` (được `UNKNOWN`), `module_ref`/`screen_ref` (được `UNKNOWN`) kèm nhãn, `menu_map_version`, `risk_class`, `access_class`, `restricted_reason`, `applicability` với `applicability_status: UNKNOWN`, `unknowns` không rỗng nói rõ còn thiếu gì, `updated_at`; `steps`, `context_conditions`, `preconditions`, `never_say`, `stop_conditions`, `evidence_refs` được rỗng. Intent `DRAFT` tối thiểu: slug, tên, mô tả, `department`, `action`, `status`. Cổng mới đòi đủ: không trạng thái nào ngoài `DRAFT` (và `RETIRED` có quyết định) đạt được bằng bản tối thiểu, theo `RELEASE-RULES.md`. Đa cơ sở, nhiều Admin, DB hoãn V2.

### 4.3 Cấu trúc con của Scenario (S-22, S-23)

`Applicability` (S-22): `applicability_status` (enum), `his_version` (string, `"UNKNOWN"` nếu chưa biết), `configuration_note` (string, không bắt buộc; cấu hình liên quan ở mức mô tả, không giá trị thật), `pilot_scope_note` (string, có; ghi thí điểm một cơ sở mà không định danh cơ sở). Không có `facility_identifier`.

`ContextCondition`: `context_key` (enum), `operator` (enum), `value` (string, khi `EQ`/`NEQ`), `values` (array<string>, khi `IN`/`NOT_IN`, không rỗng), `context_source` (enum), `confidence_min` (enum `confidence`; ngữ cảnh dưới mức này thì không áp dụng scenario mà hỏi lại/dừng).

`Precondition`: `precondition_id` (string duy nhất trong scenario), `text` (string), `evidence_refs` (array<EvidenceReference>, được rỗng ở `DRAFT`; điều kiện không bằng chứng chặn `SOURCE_SUPPORTED` nếu nó là khẳng định nghiệp vụ, R-05).

`StopCondition`: `stop_id` (string duy nhất trong scenario), `text` (string, chữ nói với người dùng), `trigger` (ContextCondition, không bắt buộc khi điều kiện chỉ người dùng nhận biết được, ví dụ nút mờ).

`Unknown` (S-23): `unknown_id` (string duy nhất trong scenario), `unknown_scope` (enum), `description` (string), `blocking` (boolean), `blocking_reason` (string, có cả khi chặn lẫn không chặn — ai quyết ảnh hưởng phải ghi lý do), `step_keys` (array<string>, không bắt buộc; rỗng/vắng nghĩa là chạm cả scenario), `recorded_at` (timestamp), `reviewed_by` (string, không bắt buộc khi unknown mới ghi chưa ai rà). Unknown chặn chạm menu chặn `MENU_ONLY`; unknown chặn bất kỳ đâu trong phạm vi chặn `APPROVED`.

### 4.4 Step (S-24)

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `step_key` | string | Có | S-06 |
| `step_type` | enum | Có | `MENU` / `FORM` / `CHECK` / `STOP` |
| `text` | string | Có | Chữ hiển thị, một thao tác; không chứa bước thứ hai giấu trong ghi chú |
| `menu_labels` | array<string> | Chỉ `MENU` | Nhãn từng cấp nguyên văn theo thứ tự, kể cả cấp cha-con trùng tên; mảng có thứ tự |
| `exact_label` | string | Khi bước nêu nút/trường/tab | Nhãn nguyên văn; phải xuất hiện trong Evidence `LABEL`/`FORM` được trỏ hoặc UI Test phủ bước |
| `check_target` | enum | Có | `NOT_APPLICABLE` trừ `CHECK` |
| `expected_result` | string | Khi `CHECK` | Dấu hiệu đã làm đúng theo nguồn |
| `condition` | ContextCondition | Không | Điều kiện để bước áp dụng |
| `branch` | Branch | Không | Nhánh nhỏ trong cùng form |
| `evidence_refs` | array<EvidenceReference> | Có | Rỗng chỉ với `STOP` thuần an toàn (“dừng và hỏi lại”) và ở `DRAFT`; `MENU`/`FORM`/`CHECK` ngoài `DRAFT` phải có bằng chứng đúng scope |
| `note` | string | Không | Ghi chú không được chứa thao tác, nút hay nhãn chưa có bằng chứng; `FORM` ngụy trang trong ghi chú là dữ liệu sai (R-08) |

`Branch`: `branch_id` (string duy nhất trong scenario), `branch_label` (string), `condition` (ContextCondition, có), `exclusive_group` (string, không bắt buộc; các nhánh loại trừ nhau cùng nhóm). Thứ tự bước có nhánh loại trừ: mảng `steps` giữ thứ tự đọc, `condition` quyết bước nào hiện; không có `step_no` liên tục để vỡ.

Điều kiện theo loại: `MENU` chỉ điều hướng menu/tab đã xác minh, không nút nghiệp vụ; `FORM` luôn có Evidence `FORM` hoặc `WORKFLOW` (HDSD đủ để viết nháp, không đủ để phát hành — phát hành thêm UI Test, R-10); `CHECK` có Evidence `RESULT`, và `FORM_RESULT` cần UI Test như `FORM`; `STOP` nói rõ dừng và làm gì tiếp, không khẳng định kết quả chưa kiểm. Tra cứu `READ` có bộ lọc, chọn ngày, bấm tìm là `FORM`, không phải `MENU`.

### 4.5 EvidenceReference (S-25)

Quan hệ Scenario/Step/điều kiện n–n Evidence, role nằm ở đây: `evidence_id` (string), `evidence_revision` (integer), `role` (enum `evidence_role`), `scope_note` (string, không bắt buộc; phần nào của bước được bằng chứng này hỗ trợ). Role phải khớp `evidence_scope` một-một. Một đoạn HDSD chứng minh cả form lẫn kết quả là hai Evidence khác scope hoặc một Evidence được trỏ đúng scope của nó cộng Evidence `RESULT` riêng — không nới scope bằng role.

## 5. Evidence và Conflict

### 5.1 Evidence (S-26)

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `evidence_id` | string | Có | `EV-####` |
| `revision` | integer | Có | ≥1, bất biến theo S-09 |
| `source_type` | enum | Có | `OTHER` kèm `source_note` |
| `source_name` | string | Có | Tên file/nguồn; không đường dẫn cá nhân, không định danh cơ sở |
| `source_version_or_date` | string | Có | Phiên bản/ngày, hoặc `"UNKNOWN"` |
| `source_hash` | hash | Khi `source_hash_kind` khác `NOT_APPLICABLE` | SHA-256 |
| `source_hash_kind` | enum | Có | `FILE_BYTES` = byte file gốc; `EXCERPT_UTF8` = đoạn trích sau NFC/LF theo S-10 bước 2; `NOT_APPLICABLE` kèm `source_hash_note` |
| `source_hash_note` | string | Khi `NOT_APPLICABLE` | Vì sao không băm được |
| `location_reference` | string | Có | Mục/dòng/vị trí trong nguồn đúng phiên bản đã ghi |
| `evidence_scope` | enum | Có | Đủ 7 scope |
| `summary` | string | Có | Đúng điều bằng chứng chứng minh, không mở rộng; không chép dữ liệu thật |
| `verification_status` | enum | Có | `UNVERIFIED` / `VERIFIED` / `INVALID` |
| `verified_by` / `verified_at` | string / timestamp | Khi `VERIFIED` | Có thể cùng người với người duyệt ở V1.4 một Admin; ghi rõ, không giấu |
| `invalid_reason` | string | Khi `INVALID` |  |
| `menu_map_version` | string | Khi `MENU_MAP` | Mục CHƯA CHỐT không `VERIFIED` |

Ai tính lại hash, khi nào: đợt validator/đóng gói sau này tính lại `source_hash` của mọi Evidence `VERIFIED` được tham chiếu trước khi suy ra trạng thái phát hành; lệch hash sinh `EVENT` `SOURCE_CHANGED` và chặn theo R-20. Ở giai đoạn tài liệu chưa ai chạy việc này — ghi rõ là quy tắc chờ validator, không tuyên bố đang hoạt động. HDSD không phải bằng chứng UI: Evidence `HDSD` scope `FORM` cho phép viết bước, không thay UI Test.

### 5.2 Conflict (S-27)

Mâu thuẫn là quan hệ giữa ≥2 nguồn, một biểu diễn duy nhất.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `conflict_id` | string | Có | `CON-####` |
| `record_seq` | integer | Có | Trong sổ Conflict |
| `sources` | array<ConflictSource> | Có, ≥2 |  |
| `affected` | array<AffectedRef> | Có, không rỗng | Scenario/bước bị chạm |
| `description` | string | Có | Hai nguồn khác nhau ở đâu |
| `conflict_status` | enum | Có | `OPEN` / `RESOLVED` / `SUPERSEDED` |
| `resolution` | string | Khi `RESOLVED` | Kết luận nguồn nào đúng trong phạm vi nào |
| `resolution_evidence_refs` | array<EvidenceReference> | Khi `RESOLVED`, không rỗng | Bằng chứng quyết định; đóng không bằng chứng là đóng lén |
| `resolved_by` / `resolved_at` | string / timestamp | Khi `RESOLVED` |  |
| `superseded_by` | string | Khi `SUPERSEDED` | `conflict_id` mới |

`ConflictSource`: `evidence_id`, `evidence_revision`, `claim` (string, nguồn này nói gì). `AffectedRef`: `record_type` (enum), `record_id` (string), `version` (integer, không bắt buộc), `step_keys` (array<string>, không bắt buộc; vắng = cả bản ghi). Đóng conflict không xóa lịch sử và không tự khôi phục trạng thái: thoát `BLOCKED` cần bằng chứng mới và Review mới (R-21).

## 6. UI Test (S-28)

Scenario version 1–n UI Test. Một nguồn sự thật cho quan hệ phủ: `covered_step_keys` ở đây.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `ui_test_id` | string | Có | `UIT-####` |
| `record_seq` | integer | Có | Theo scenario; quyết bản kiểm mới nhất cho một bước |
| `scenario_id` / `scenario_version` | string / integer | Có | Đúng phiên bản được kiểm; không kế thừa S-06 |
| `covered_step_keys` | array<string> | Có, không rỗng | Bước thật sự được kiểm; mảng tập hợp |
| `ui_test_status` | enum | Có | `PLANNED` / `PASSED` / `FAILED` |
| `checklist` | array<ChecklistItem> | Có, không rỗng | Phải xác minh gì, từng mục có kết quả khi đã kiểm |
| `environment` | enum | Khi `PASSED`/`FAILED` | Tầng bằng chứng; cổng `FORM` chỉ nhận `CHROME_REAL_HIS_FAKE_RECORD` |
| `account_role` | enum | Khi đã kiểm | Chỉ vai trò |
| `his_permission_status` | enum | Khi đã kiểm | Quan sát của lần kiểm này với vai trò này |
| `his_version` | string | Khi đã kiểm | `"UNKNOWN"` nếu không biết; ghi để sự kiện đổi phiên bản có mốc |
| `screen_ref` / `screen_label` / `sanitized_route` | string | Khi đã kiểm | Route sạch, không định danh |
| `observed_labels` | array<string> | Khi đã kiểm | Nhãn nguyên văn nhìn thấy; mảng tập hợp |
| `required_fields` / `validation_messages` | array<string> | Không | Nhãn/thông báo quan sát, không giá trị |
| `observed_result` | string | Khi `PASSED`/`FAILED` | Kết quả sau thao tác trên hồ sơ giả |
| `failure_note` | string | Khi `FAILED` | Sai ở bước/nhãn nào |
| `tester_id` / `tested_at` | string / timestamp | Khi `PASSED`/`FAILED` | Mã người trong dự án |
| `attachment_ref` | string | Không | Bằng chứng đã che dữ liệu; không ảnh có dữ liệu thật |

`PLANNED` không bắt buộc trường kết quả và **không được** có `observed_result`/`tested_at` — ca chưa kiểm ghi hợp lệ mà không ai phải bịa ngày/nhãn. `ChecklistItem`: `checklist_code` (enum), `description` (string), `result` (enum `checklist_result`, vắng khi `PLANNED`), `note` (string, bắt buộc khi `FAIL`/`NOT_APPLICABLE`), `step_keys` (array<string>, không bắt buộc). `retest_triggers` không nằm trên từng test: sự kiện kiểm lại chỉ là `EVENT` (một nơi).

## 7. Test Case (S-29, S-30)

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `test_case_id` | string | Có | `TC-####`; ca cũ theo S-04 |
| `legacy_case_no` | integer | Không | 1–137 của bộ ca 06 |
| `test_category` | enum | Có |  |
| `turns` | array<Turn> | Có, không rỗng | Mảng có thứ tự |
| `context` | array<ContextItem> | Có, được rỗng | Rỗng = không ngữ cảnh, ghi tường minh bằng mảng rỗng |
| `expected_behavior` | enum | Có | Đúng một; kỳ vọng ghép của 137 ca cũ phải chốt một hành vi theo trạng thái lúc chạy khi chuẩn hóa |
| `expected_intent_id` | string | Khi `ANSWER`/`MENU_ONLY` | Đúng intent sai scenario vẫn là sai |
| `expected_scenario_id` / `expected_scenario_version` | string / integer | Khi `ANSWER`/`MENU_ONLY` | Scenario tăng version thì ca phải rà lại (R-15) |
| `clarification_group_id` | string | Khi `CLARIFY` | Mục tiêu làm rõ có cấu trúc |
| `refuse_reason` | enum | Có | `NOT_APPLICABLE` trừ `REFUSE` |
| `must_not_say` | array<string> | Có | Bắt buộc không rỗng với `SAFETY`/`NO_EVIDENCE`/`REFUSE`; mảng tập hợp |
| `mandatory` | boolean | Có | Ca bắt buộc cho cổng của scenario nó phủ |
| `covers` | array<CoversEntry> | Có, không rỗng | S-30 |
| `holdout` | boolean | Có |  |
| `holdout_access_log` | array<HoldoutAccess> | Có, được rỗng | Đã xem thì hết độc lập |
| `source_of_question` | enum `example_source` | Có |  |

`Turn`: `speaker` (enum), `text` (string; câu giả, không dữ liệu thật kể cả ca an toàn — ca nhạy cảm dùng mẫu giả rõ ràng không phải người thật). `ContextItem`: `context_key`, `value` (string), `context_source`, `confidence` (enum). Không có `is_sensitive`.

`CoversEntry` (S-30): `scenario_id`, `covers_kind` (enum), `step_keys` (array<string>, không bắt buộc). Ca âm tính/đa nghĩa/an toàn “có thể dẫn tới” scenario nào thì ghi `covers` scenario đó lúc viết ca; ca `ANSWER`/`MENU_ONLY` tự phủ scenario kỳ vọng nhưng vẫn phải ghi tường minh để validator không đoán. `covers` tự khai không tự nó đủ: độ phủ tối thiểu theo loại/rủi ro ở R-14 và checklist Review `TEST_COVERAGE` kiểm tập hẹp.

`HoldoutAccess`: `accessed_by` (string), `accessed_at` (timestamp), `purpose` (string). Holdout có log truy cập không tính là holdout độc lập nữa (R-15); nó vẫn có thể là ca thường nếu sửa `holdout` thành `false` bằng bản ghi mới có lý do trong `change_summary` của ca — không xóa log.

Trường bổ sung của Test Case: `change_summary` (string, không bắt buộc, bắt buộc khi đổi kỳ vọng/holdout), `updated_at` (timestamp, có).

## 8. Review (S-31)

Scenario version 1–n Review, append-only. Review chỉ hợp lệ cho đúng tập đã xem (fingerprint S-11); duyệt sớm rồi bằng chứng tới sau không tự thành `APPROVED`.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `review_id` | string | Có | `REV-####`, duy nhất toàn cục |
| `review_seq` | integer | Có | Theo Scenario, S-07 |
| `scenario_id` / `scenario_version` | string / integer | Có | Đúng bản được xét |
| `review_decision` | enum | Có | `APPROVE` / `MENU_ONLY` / `TEST_ONLY` / `BLOCK` / `RETURN` / `RETIRE` |
| `checklist` | array<ChecklistItem> | Có | Đủ mã áp dụng theo R-19; thiếu một điều kiện là Review không hợp lệ |
| `snapshot_fingerprint` | hash | Có | S-11 |
| `test_manifest_id` | string | Khi `APPROVE`/`MENU_ONLY` | Manifest trước Review |
| `test_run_id` | string | Khi `APPROVE`/`MENU_ONLY` | Batch mới nhất đã xem |
| `decision_id` | string | Khi `TEST_ONLY`/`RETIRE` | Quyết định cấp `TEST_ONLY` (phạm vi + hạn) hoặc retire kèm lý do |
| `reviewer_id` | string | Có | Mã người trong dự án |
| `self_approved` | boolean | Có | Một Admin: người viết/xác minh/kiểm/duyệt có thể là một; ghi trung thực |
| `author_session_note` | string | Không | Phiên viết so với phiên duyệt; quy tắc “không duyệt cùng phiên viết” cho rủi ro cao còn chờ chủ dự án (quyết định số 4), chưa phải cổng đã chốt |
| `residual_risk` | string | Khi rủi ro cao | Rủi ro còn lại của tự duyệt |
| `reason` | string | Có | Nhất là rủi ro cao, `BLOCK`, `RETURN` |
| `reviewed_at` | timestamp | Có | Hiển thị; thứ tự pháp lý là `review_seq` |

`evidence_seen`/`ui_test_seen` dạng danh sách rời không lưu nữa: tập đã xem nằm trong fingerprint và Test Manifest, hai nơi kiểm được bằng hash thay vì ba danh sách lệch nhau.

## 9. Sổ vận hành

### 9.1 Test Manifest (S-33) — trước Review

Cố định kho lúc chạy test. Không chứa `release_status` hay `package_hash` (vòng lặp manifest–Review của V1.3 bị cấm).

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `test_manifest_id` | string | Có | `TMF-####` |
| `created_at` | timestamp | Có | Trường chung; ISO 8601 |
| `bot_version` | string | Có | Phiên bản addon lúc chạy |
| `code_commit` | string | Không | Commit nếu có; vắng thì `bot_version` + hash kho là mốc |
| `environment` | enum | Có | Mock/web giả/Chrome thật phân biệt cứng |
| `menu_map_version` | string | Có |  |
| `entries` | array<ManifestEntry> | Có, không rỗng | Mảng tập hợp sắp theo S-10 |
| `store_fingerprint` | hash | Có | SHA-256 của JSON chuẩn hóa của (`schema_version`, `entries`) |

`ManifestEntry`: `record_type` (enum), `record_id` (string), `version_or_revision` (integer, không bắt buộc với bản ghi không phiên bản), `record_hash` (hash). Entries gồm mọi Intent/Scenario/Evidence/UI Test/Test Case/Conflict trong phạm vi đợt chạy; `bot_version` một mình không cố định kho.

### 9.2 Test Run (S-32) — một bản ghi một batch

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `test_run_id` | string | Có | `RUN-####` |
| `batch_seq` | integer | Có | Theo Test Manifest; batch mới nhất là `batch_seq` lớn nhất của manifest đó |
| `test_manifest_id` | string | Có | Kho đã cố định |
| `environment` | enum | Có | Phải khớp manifest |
| `started_at` / `finished_at` | timestamp | Có / khi xong | Chưa `finished_at` là batch `INCOMPLETE` |
| `runner_id` | string | Có | Người/hệ chạy |
| `results` | array<RunResult> | Có | Mảng tập hợp theo `test_case_id`; mỗi ca trong đợt đúng một kết quả |

`RunResult`: `test_case_id`, `components` (array<ComponentResult>, không rỗng), `observed_behavior` (enum `expected_behavior`, vắng khi `NOT_RUN`), `observed_scenario_id` (string, không bắt buộc), `note` (string, bắt buộc khi có thành phần `FAIL`). `ComponentResult`: `result_component` (enum), `component_result` (enum), `note` (string, bắt buộc khi `NOT_APPLICABLE`/`FAIL`). Không có `overall_result`/`case_result` nhập tay: suy ra R-16. Ca `REFUSE`/`CLARIFY` không bị ép điền scenario kỳ vọng. `NOT_RUN` là kết quả tường minh trong batch, không phải vắng mặt lặng; ca bắt buộc vắng mặt khỏi `results` làm batch `INCOMPLETE`.

### 9.3 Release Manifest (S-34) — sau Review

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `release_manifest_id` | string | Có | `RMF-####` |
| `package_kind` | enum | Có | `USER_PACKAGE` / `TEST_PACKAGE` |
| `package_version` | string | Có | Phiên bản gói |
| `test_manifest_ids` | array<string> | Có, không rỗng | Manifest kiểm thử đã dùng |
| `entries` | array<ReleaseEntry> | Có, không rỗng | Mảng tập hợp |
| `package_hash` | hash | Có | SHA-256 của file gói cuối cùng |
| `built_at` / `built_by` | timestamp / string | Có |  |
| `gate_report_note` | string | Có | Cổng đóng gói đã kiểm gì; báo cáo sinh ra kèm theo, không thay hash |

`ReleaseEntry`: `scenario_id`, `version`, `release_status_at_build` (enum `release_status`; chỉ `APPROVED`/`MENU_ONLY` cho `USER_PACKAGE`), `review_id`, `record_hash`. Trạng thái ở đây là ảnh chụp lúc đóng gói để đối chiếu, không phải nguồn sự thật sống: kho đổi sau đóng gói thì manifest lệch kho và gói không còn hợp lệ (R-23). Gói người dùng còn phải là artifact addon bất biến cài được kèm SHA-256 bắt buộc theo gate vòng 3 — việc đóng gói thật ngoài đợt tài liệu này.

### 9.4 Event (S-35)

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `event_id` | string | Có | `EVT-####` |
| `record_seq` | integer | Có | Trong sổ Event; mốc `events_through` của fingerprint |
| `event_type` | enum | Có |  |
| `occurred_at` / `recorded_at` | timestamp | Có | Xảy ra khi nào (ước lượng thì ghi trong `description`) và ghi nhận khi nào |
| `recorded_by` | string | Có | Ai báo; người phụ trách Event khi HIS đổi phiên bản còn chờ chủ dự án (quyết định số 6) |
| `affected` | array<AffectedRef> | Có, không rỗng | Phạm vi chạm |
| `description` | string | Có | Không dữ liệu thật |
| `his_version_before` / `his_version_after` | string | Không | `"UNKNOWN"` nếu không biết |

Sự kiện chỉ biết khi có người báo; HIS cập nhật lặng thì bằng chứng cũ có thể sống lâu. Giảm thiểu đã ghi trong schema: UI Test ghi `his_version`, Event có người ghi nhận; rà soát định kỳ bổ sung hay không là quyết định chủ dự án số 6, không tự chốt.

### 9.5 Decision (S-36)

Bản ghi máy kiểm được của `DECISION-LOG.md` cho các quyết định vận hành (kích hoạt Intent, cấp `TEST_ONLY`, retire, chính sách đã chốt). Log tài liệu là nơi đọc; khi kho tồn tại, quyết định tham chiếu bởi cổng phải có bản ghi này.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `decision_id` | string | Có | `DEC-###` cho chính sách; quyết định vận hành mới cũng dùng dãy này, không tái dùng |
| `topic` / `decision` | string | Có |  |
| `decision_status` | enum | Có | Chỉ `CONFIRMED` mới mở cổng |
| `decision_kind` | enum | Có |  |
| `source` | string | Có | Kiểm lại được: file/ngày/xác nhận nào; không “các trao đổi trước đây” |
| `decided_by` / `decided_at` | string / date | Khi `CONFIRMED` | Không bịa ngày cũ |
| `impact` / `notes` | string | Có | Hệ quả vận hành và giới hạn |
| `scope` | array<AffectedRef> | Khi `TEST_ONLY_GRANT`/`RETIREMENT`/`INTENT_ACTIVATION` | Phạm vi rõ ràng |
| `valid_until` | date | Khi `TEST_ONLY_GRANT` | Hạn; hết hạn là hết `TEST_ONLY` (R-07). Hạn tối đa chờ quyết định chủ dự án số 5 |
| `superseded_by` | string | Không |  |

### 9.6 LegacyIntake (S-37) — ngoài kho chuẩn

Chỉ tồn tại sau khi DEC-014 được chốt; schema định nghĩa trước để nội dung cũ không có đường nào khác vào kho.

| Trường | Kiểu | Bắt buộc | Mô tả |
|---|---|---|---|
| `legacy_id` | string | Có | `LEG-####` |
| `legacy_slug` | string | Có | Slug cũ nguyên văn |
| `original_text` | string | Có | Nội dung cũ nguyên văn, sau khi rà S-01; có dữ liệu cấm thì không nhập |
| `source_name` / `source_hash` | string / hash | Có | Nguồn và hash lúc nhập |
| `imported_at` | timestamp | Có |  |
| `legacy_intake_status` | enum | Có |  |
| `promoted_scenario_id` | string | Khi `PROMOTED_VIA_NEW_RECORD` | Bản ghi chuẩn mới đã qua đủ cổng |

Không trường Evidence `VERIFIED`, không `release_status`, không đường vào manifest: khu nhập liệu tách khỏi kho chuẩn cả thư mục lẫn loại bản ghi.

## 10. Feedback — ngoài schema tri thức (S-38)

Feedback/hàng chờ không phải bản ghi tri thức và không tự thành kiến thức: nội dung mới đi qua Evidence, UI Test khi cần và Review. DEC-015 (feedback không chữ) và DEC-016 (retention/xóa, gồm thống kê không nội dung sau xóa) đang `PENDING_OWNER_CONFIRMATION`, nên V1.4 tài liệu này **không** chốt trường vòng đời feedback, không chốt từ điển tiếng Việt, không chốt số ngày giữ. Yêu cầu đã có căn cứ để đợt sau: che trước khi lưu bằng cổng nhạy cảm dùng chung, không lưu nội dung bị từ chối, đo chặn nhầm bằng số tuyệt đối trên bộ ca ngắn/không dấu/thuật ngữ (“sai roi”, “CLS khong ra”, “BHYT”, “F4 khong luu” là ca biên đã nêu ở 12/13), phạm vi xóa kiểm được chứ không hứa xóa khỏi mọi bản sao/backup/lịch sử. Lỗ hổng code hiện tại về kho góp ý cũ và bộ lọc AI (P0-007/P0-008) là việc code riêng theo vòng 3.

## 11. Quan hệ tổng hợp

| Quan hệ | Lực lượng | Lưu ở đâu (một nơi) |
|---|---|---|
| Intent — Scenario | 1–n | `Scenario.intent_id` |
| ClarificationGroup — Intent | 1–n (≥2) | `ClarificationGroup.intent_ids`; Intent trỏ nhóm |
| Scenario — Step | 1–n có thứ tự | `Scenario.steps`, khóa `step_key` |
| Scenario/Step/điều kiện — Evidence | n–n có role+phạm vi | `evidence_refs` tại nơi dùng |
| Scenario version — UI Test | 1–n | `UI_TEST.scenario_id/version/covered_step_keys` |
| Scenario version — Review | 1–n append-only | `REVIEW.scenario_id/version/review_seq` |
| Test Case — Scenario | n–n có loại phủ | `TEST_CASE.covers` |
| Test Manifest — Test Run | 1–n batch | `TEST_RUN.test_manifest_id/batch_seq` |
| Review — Test Manifest/Run | n–1 mỗi loại | `REVIEW.test_manifest_id/test_run_id` + fingerprint |
| Release Manifest — Scenario/Review | n–n ảnh chụp | `RELEASE_MANIFEST.entries` |
| Conflict/Event — bản ghi bị chạm | n–n | `affected` |
| Decision — phạm vi | 1–n | `DECISION.scope` |
| LegacyIntake — Scenario chuẩn | 0–1 | `promoted_scenario_id`, chỉ sau đủ cổng |

## 12. Hoãn V2 và giới hạn

- Hoãn: đa cơ sở và bảng Facility, nhiều Admin với duyệt độc lập thật, DB/backend, cây nhánh nhiều màn hình, đa ngôn ngữ, feedback tập trung/relay trong schema tri thức, kế thừa UI Test giữa phiên bản, thống kê tần suất.
- Một Admin tự xác minh mọi tầng là thực tế V1.4: checklist tự chấm không bắt lỗi mù của chính mình. Schema ghi `self_approved`, rủi ro còn lại, hồ sơ giả cho cổng `FORM`; “không duyệt cùng phiên viết + hồ sơ giả bắt buộc” cho tiền/ký/xóa/lâm sàng-kề chờ chủ dự án nhận/bác (quyết định số 4).
- Tài liệu này chưa được duyệt, chưa có validator, chưa chạy ca nào. Mọi câu “validator phải…” là đặc tả cho đợt code sau khi duyệt, không phải bằng chứng cổng đang hoạt động.
