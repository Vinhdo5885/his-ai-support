# DECISION-LOG V1.4 — HIS AI Support (tài liệu chờ duyệt)

- Ngày soạn: 16/12/2026. Phạm vi: quyết định schema/tri thức V1.4. Quyết định vận hành đang hiệu lực ngoài schema (đích kho phản hồi riêng, quyền chỉ khóa ba nhóm Cấu hình hệ thống/phân quyền/Quản trị hệ thống) nằm trong `AGENTS.md`; file này không gán mã DEC mới cho chúng và không thay `AGENTS.md`.
- Quy ước mỗi dòng: `decision_id, topic, decision, status, source, decided_at, impact, notes`. Nguồn phải kiểm lại được; “các trao đổi thiết kế trước đây” không phải nguồn.
- **Giới hạn căn cứ, ghi thẳng:** bằng chứng trong tay đợt này là phản biện 13 về bản log draft trước, vòng 1–3 và kết luận cuối; bản draft gốc không nằm trong repository/phạm vi đã đọc. 13 đã chỉ ra draft thiếu nguồn/ngày từng dòng. Vì vậy các dòng dưới ghi đúng phần có bằng chứng, phần không có ghi `NOT_FOUND`, không bịa nội dung hay ngày cũ. Cách làm cho bảng có căn cứ đầy đủ theo 13: chủ dự án xác nhận một lần tại chính log này, khi đó `decided_at` là ngày xác nhận và `source` là lần xác nhận đó. **Chưa có xác nhận đó trong đợt tài liệu này**, nên log chưa phải sổ chính thức đã ký.
- Khuyến nghị của Muse/ChatGPT nằm ở cột riêng, không bao giờ là quyết định. `PROPOSED`/`PENDING_OWNER_CONFIRMATION` không được nâng cấp trong file này.

## 1. DEC-001…DEC-013 theo bằng chứng 13 và vòng 1

Trạng thái `CONFIRMED` dưới đây là trạng thái **trong draft được phản biện ở 13**; cột nguồn/ngày cho thấy căn cứ từng dòng còn thiếu tới đâu.

| ID | Chủ đề / quyết định có bằng chứng | Status | Source | Decided at | Impact / notes |
|---|---|---|---|---|---|
| DEC-001 | Nội dung chính xác `NOT_FOUND`. Bằng chứng duy nhất: 13 mục 4 nói draft bác phương án giữ rủi ro cao ở `TEST_ONLY` tới khi có người thứ hai “theo DEC-001/002” | `CONFIRMED` trong draft | 13 mục 4; nguồn gốc từng dòng `NOT_FOUND` | `NOT_FOUND` | Không trích DEC-001 làm căn cứ cổng cho tới khi nội dung được xác nhận lại |
| DEC-002 | Một Admin tự duyệt, gồm rủi ro cao, theo checklist và ghi rủi ro còn lại (13 gộp DEC-002/003; phần riêng từng mã `NOT_FOUND`) | `CONFIRMED` trong draft | 13 mục 3; 10/11/12 cùng nội dung trong draft V1.1/V1.2 | `NOT_FOUND` | Checklist tự chấm không bắt lỗi mù; hai giảm thiểu rẻ (không duyệt cùng phiên viết, hồ sơ giả bắt buộc cho tiền/ký/xóa) chưa được nhận hay bác có lý do — nay là quyết định chủ dự án số 4 |
| DEC-003 | Cùng nhóm một Admin/checklist/rủi ro còn lại như DEC-002; nội dung riêng `NOT_FOUND` | `CONFIRMED` trong draft | 13 mục 3 | `NOT_FOUND` | Như DEC-002 |
| DEC-004 | `NOT_FOUND` — 13 và vòng 1 không nêu nội dung mã này | `NOT_FOUND` | — | `NOT_FOUND` | Không dùng làm căn cứ; chủ dự án xác nhận lại hoặc bỏ mã |
| DEC-005 | HDSD chưa UI Test chỉ `MENU_ONLY`, không phát hành bước `FORM` | `CONFIRMED` trong draft | 13 mục 3, vòng 1 P0-002/D.2, vòng 3 P0-002 | `NOT_FOUND` | Đối đầu addon đang chạy: 291 intent có bước trong repo lúc vòng 1, chưa mục nào UI Test form thật theo chuẩn. Áp cho kho V1.4; bản đang chạy là gì/tới khi nào chờ DEC-014. Dòng “phát hành theo HDSD sau duyệt” cho `SCN-0006` trong ma trận 03 mâu thuẫn quyết định này |
| DEC-006 | Rà soát/kiểm lại UI theo sự kiện, không hạn lịch bịa | `CONFIRMED` trong draft | 13 mục 3; 10/11 | `NOT_FOUND` | Sự kiện chỉ biết khi có người báo; schema ghi `his_version` lúc kiểm và người ghi Event. Ai phụ trách Event, có rà soát định kỳ bổ sung không: quyết định chủ dự án số 6 |
| DEC-007 | Không relay feedback tự động | `CONFIRMED` trong draft | 13 mục 3 | `NOT_FOUND` | Khớp hiện tại (hàng chờ trên máy, relay code chưa triển khai). Relay Admin gửi tay sau này có được không vẫn cần nói rõ khi triển khai relay; chưa triển khai |
| DEC-008 | Xóa nội dung feedback sau khi xử lý | `CONFIRMED` trong draft | 13 mục 3 | `NOT_FOUND` | Chưa triển khai: code hiện không có vòng đời này; xóa khỏi máy không xóa bản đã gửi/backup. Thời hạn, sự kiện xóa và thống kê không nội dung chờ DEC-016 |
| DEC-009 | `NOT_FOUND` — 13 và vòng 1 không nêu nội dung mã này | `NOT_FOUND` | — | `NOT_FOUND` | Như DEC-004 |
| DEC-010 | Feedback có chữ phải là tiếng Việt có nghĩa, kèm kiểm thử tránh từ chối nhầm | `CONFIRMED` trong draft | 13 mục 2–3; 12 P0-6 về rủi ro chặn nhầm | 16/12/2026 theo draft, 13 ghi lại | Chưa triển khai. Mâu thuẫn feedback không chữ hiện tại; ca biên “sai roi”, “CLS khong ra”, “BHYT”, “F4 khong luu”. Chủ dự án đã bác đề xuất bỏ yêu cầu tiếng Việt theo 13 mục 4; rủi ro chặn nhầm phải đo bằng số tuyệt đối trước khi bật. Feedback không chữ chờ DEC-015 |
| DEC-011 | Chưa triển khai khi chưa phê duyệt riêng | `CONFIRMED` trong draft | 13 kết luận mục 6 | `NOT_FOUND` | Giữ nguyên: bộ tài liệu này chờ duyệt; validator/migration/production mỗi đợt cần phê duyệt riêng |
| DEC-012 | `NOT_FOUND` — vòng 1 ghi DEC-012/013 không đối chiếu được vì ENUMS chưa có trong repo, và liệt kê là UNKNOWN/NOT VERIFIED | `NOT_FOUND` | Vòng 1 mục B và I | `NOT_FOUND` | Không suy nội dung từ số mã |
| DEC-013 | `NOT_FOUND` — như DEC-012 | `NOT_FOUND` | Vòng 1 mục B và I | `NOT_FOUND` | Như DEC-012 |

Ghi chú lịch sử có bằng chứng: V1.3 là `NOT_APPROVED` (vòng 1; 13 lưu ý chưa có bằng chứng ai bác/ngày nào để ghi `REJECTED_FOR_REVISION`). Department/Module/Screen không phải thiếu nguồn: bản đồ 655 dòng có thật, nay đã trích cấp 1 và quy tắc tham chiếu ở `ENUMS.md` mục 2. Thống kê tổng hợp sau khi xóa feedback từng bị làm biến mất khỏi log draft (13 mục 1); nay nằm trong DEC-016 dưới đây, không xóa lặng.

## 2. Đang chờ chủ dự án — DEC-014/015/016

| ID | Câu hỏi | Status | Khuyến nghị Muse vòng 3 (không phải quyết định) | Hệ quả khi chưa chốt |
|---|---|---|---|---|
| DEC-014 | Chuyển tiếp legacy: (a) bản đang chạy là ngoại lệ test có hạn, kho V1.4 áp chuẩn mới; (b) rút `FORM` chưa kiểm ngay; (c) nhãn `LEGACY_UNVERIFIED` hiển thị | `PENDING_OWNER_CONFIRMATION` | (a) kèm hạn và ưu tiên kiểm | Migration không bắt đầu; `LEGACY_UNVERIFIED` chưa gán được; không tự rút, không tự hợp thức hóa |
| DEC-015 | Feedback chỉ chọn loại, không nhập chữ, có hợp lệ không? | `PENDING_OWNER_CONFIRMATION` | Có; có chữ thì chữ phải có nghĩa | Không chốt trường vòng đời feedback, không bật cổng feedback mới |
| DEC-016 | Giữ nội dung feedback bao lâu, xóa sau sự kiện nào, thống kê không nội dung giữ thế nào? | `PENDING_OWNER_CONFIRMATION` | Xóa nội dung sau xử lý, giữ sổ tối thiểu không nội dung | Không chốt retention/xóa; phạm vi xóa chỉ hứa phần kiểm được, không hứa mọi bản sao/backup/lịch sử |

## 3. Đề xuất — PROP

| ID | Nội dung | Status | Căn cứ |
|---|---|---|---|
| PROP-001…PROP-012 | Nội dung từng mục không có trong phạm vi đã đọc; 13 ghi nhiều mục là đề xuất của Muse ở 12 và draft thiếu người đề xuất/ngày đề xuất | `PROPOSED` | 13 mục 1 |
| PROP-013 | Nội dung cụ thể không có trong repository/phạm vi đã đọc | `PROPOSED` | Vòng 1 mục B/I, vòng 3 mục 6, kết luận cuối mục 5 |
| PROP-014 | Nội dung cụ thể không có trong repository/phạm vi đã đọc | `PROPOSED` | Như trên |
| PROP-015 | Nội dung cụ thể không có trong repository/phạm vi đã đọc | `PROPOSED` | Như trên |
| PROP-016 | Nội dung cụ thể không có trong repository/phạm vi đã đọc | `PROPOSED` | Như trên |
| PROP-017 | Nội dung cụ thể không có trong repository/phạm vi đã đọc | `PROPOSED` | Như trên |

Không mục PROP nào được diễn giải thêm hay nâng cấp trong bộ tài liệu này. Muốn dùng phải đưa nội dung, người đề xuất và ngày vào log rồi chủ dự án quyết.

## 4. Sáu quyết định chủ dự án ở vòng 3 mục 6 — chưa tự chọn

Ba mục đầu là DEC-014/015/016 ở mục 2. Ba mục còn lại:

| # | Câu hỏi | Khuyến nghị Muse vòng 3 (không phải quyết định) | Trạng thái trong schema khi chưa chốt |
|---|---|---|---|
| 4 | Một Admin rủi ro cao: nhận hay bác “không duyệt cùng phiên viết + hồ sơ giả bắt buộc” cho tiền/ký/xóa/lâm sàng-kề? | Nhận, ghi decision log kèm `self_approved` | `self_approved` và hồ sơ giả cho cổng `FORM` đã có; “không duyệt cùng phiên viết” chưa phải cổng |
| 5 | `TEST_ONLY` có trong kho chuẩn không, hạn tối đa bao lâu? | Có, có hạn, không bao giờ vào gói người dùng | Trạng thái đã định nghĩa nhưng chưa kích hoạt được (R-07) |
| 6 | Sự kiện retest: ai báo khi HIS đổi phiên bản, có rà soát định kỳ bổ sung không? | Ghi phiên bản HIS lúc kiểm và người phụ trách Event | Trường đã có; người phụ trách và rà soát định kỳ chưa chốt |

Cộng thêm một lựa chọn của bộ tài liệu này cần chủ dự án duyệt cùng đợt: **định dạng lưu trữ chuẩn** ở `SCHEMA.md` S-03 (khuyến nghị JSON một file mỗi bản ghi, Markdown/CSV sinh ra) hiện là đề xuất, chưa phải quyết định đã chốt.

## 5. Việc chờ duyệt của chính bộ tài liệu

Chủ dự án đã duyệt bảng việc vòng 3 và gate code validator là tài liệu được duyệt; đợt này dừng trước validator/pilot. Để qua gate đó cần: (1) duyệt hoặc sửa `SCHEMA.md`/`ENUMS.md`/`RELEASE-RULES.md`/`DATA-INTEGRITY-TESTS.md`/log này; (2) xác nhận lại nội dung DEC-001/004/009/012/013 hoặc bỏ các mã `NOT_FOUND`, và ký nguồn/ngày cho các DEC còn lại nếu muốn log thành sổ chính thức; (3) chốt định dạng lưu trữ; (4) các quyết định mục 2 và 4 có thể chốt sau, nhưng phần schema phụ thuộc chúng giữ nguyên trạng thái chờ như đã ghi. Không quyết định nào trong mục này được tự chọn thay chủ dự án.
