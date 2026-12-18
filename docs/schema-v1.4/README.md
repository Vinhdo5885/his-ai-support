# Schema HIS V1.4 — bộ tài liệu chờ duyệt

Ngày soạn: 16/12/2026. Chỉ tài liệu: không code validator, không migration 12 Scenario/137 ca/291 intent, không sửa code/AGENTS/README dự án/version, không Git/web/Mac/ZIP. Chủ dự án đã duyệt bảng việc vòng 3; gate code validator là bộ tài liệu này được duyệt, nên đợt này dừng trước validator/pilot.

| File | Nội dung | Hàng vòng 3 |
|---|---|---|
| `SCHEMA.md` | Bảng trường mọi entity/quan hệ, `step_key`, giữ ID/slug cũ, fingerprint/canonicalization, định dạng lưu trữ đề xuất, `DRAFT` tối thiểu | P0-001, P1-001, P1-004, P2-008 |
| `ENUMS.md` | Mọi giá trị đóng; department cấp 1 + module/screen + `UNKNOWN` theo bản đồ menu 655 dòng kiểm thật | P0-001 |
| `RELEASE-RULES.md` | Trạng thái suy ra, latest `FAIL` thắng `PASS`, UI Test đúng version/`step_key`, Review hết hiệu lực, cấm `TEST_ONLY` vào gói, chống vacuous và 17 đường lọt vòng 1 mục D | P0-003 |
| `DATA-INTEGRITY-TESTS.md` | 78 ca dữ liệu sai, mỗi ca một quy tắc/một kỳ vọng, phân tầng, mọi ca `NOT_RUN` | P0-003, P1-004 |
| `DECISION-LOG.md` | DEC-001…013 theo bằng chứng (thiếu ghi `NOT_FOUND`), DEC-014/015/016 chờ chủ dự án, PROP giữ `PROPOSED`, 6 quyết định vòng 3 mục 6 chưa tự chọn | P0-001, P0-002 |

Trạng thái trung thực: Schema V1.4 vẫn **chưa sẵn sàng triển khai** cho tới khi chủ dự án duyệt bộ này; chưa validator, chưa ca nào chạy, chưa Scenario nào qua cổng, chưa nghiệm thu Chrome/HIS thật, không production. Định dạng JSON một file mỗi bản ghi là khuyến nghị trong tài liệu chờ duyệt, chưa phải quyết định chủ dự án đã chốt.
