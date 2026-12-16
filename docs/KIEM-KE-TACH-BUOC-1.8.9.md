# Kiểm kê tách bước 1.8.9-test (16/12/2026, script harness + test tự động)

## Ý định có bước: 288 (271 thường + 50 Admin = 321; 32 clarify không bước, 1 baseIntent)

| | Trước 1.8.9 | Sau 1.8.9 |
|---|---|---|
| Đã tách từng cấp | 1 (`tiep-nhan-moi`) | 248 nav chắc chắn + 35 shared khi có ngữ cảnh |
| Nav chắc chắn nhưng gộp đường menu vào Bước 1 | 245 (244 trường nav còn lại + `bot22-thanh-toan` qua INTENT_MENU_TITLES) | 0 |
| Shared hai nơi | 35 gộp cả khi có ngữ cảnh | có ngữ cảnh: tách; không ngữ cảnh: giữ bước gốc hai nơi |
| Không nav chắc chắn | 7 | 5 (bổ sung nav 2) |

Bổ sung nav (căn cứ bước gốc đúng đường STEP_NAV + docs/LIEN-THONG-DUOC-TRAM-DIEM-TRAM.md + bản đồ menu): `admin-lt-tram-kho-tuyen-duoi` → danhMucKho; `admin-lt-tram-dong-bo-danh-muc` → danhMucThuocVatTu (bước menu là bước 2, điều kiện đăng nhập giữ trước).

Ngoại lệ từng mã (5): `badn-ban-giao` (tài liệu chưa nêu tên menu/nút bàn giao), `bao-ho-tro` (không phải màn hình HIS), `admin-lt-tram-menu` (route tài liệu không khớp lá Quản lý nhóm người dùng trong bản đồ, form phân quyền chưa khảo sát — giữ đường tài liệu nguyên văn, không gắn điều hướng), `admin-lt-tram-dms` (chức năng trên site đang được phát triển, DMS cấu hình), `admin-lt-tram-tong` (tổng quan nhiều màn hình + DMS, hỏi riêng từng bước).

Shared không ngữ cảnh (35, giữ gốc): cls-lich-su-trong-tinh, cls-lich-su-bhxh, cls-lich-su-csyt, cls-suat-an, cls-hoi-chan, cls-cong-kham, cls-dich-vu-khac-tab, cls-sao-chep-xn, cls-sao-chep-cdha, cls-sao-chep-pttt, cls-sinh-thiet-cdha, cls-sinh-thiet-nhap, cls-giai-phau-nhap, cls-kq-sinh-thiet, cls-kq-giai-phau, cls-kq-soi-dom, cls-kq-xpert, cls-kq-vi-khuan-lao, cls-kq-khang-sinh-do, cls-kq-pap-smear, cls-kq-papanicolaou, cls-mri, cls-vltl, cls-pttt-nhieu, cls-pttt-cap-nhat, cls-pttt-doi-dich-vu, cls-pttt-ty-le, cls-pttt-chuyen-loai, cls-phcn, cls-tvt-danh-sach, cls-tvt-tao, cls-truoc-mo, cls-mien-giam-ds, cls-mien-giam, cls-phieu-da-chi-dinh.

## FAQ / KB / gợi ý

- FAQ lập chỉ mục 925: dữ liệu 452 có bước thật, 473 không; tới được theo tiêu đề 446 có bước (68 trùng tiêu đề ambiguous). Đúng 7 FAQ chứa toàn bộ đường menu trong bản đồ ngay đầu bước (FAQ-766..772, Admin) được tách từng cấp + nav. 26 FAQ có mũi tên trong bước là mũi tên trong form/kết quả (thông báo thành công, nút trong form), không phải đường menu — giữ nguyên. Còn lại bước tài liệu không ghi đường menu đầy đủ; nav suy từ tiêu đề/câu hỏi không đủ chắc để viết lại bước.
- KB 1.015 doc: 387 có bước thật, 628 không bước (không bịa); curated 36 mục 0 bước. 21 doc có mũi tên trong bước (ba chấm/tab/kết quả/câu bị cắt). Chỉ 1 doc chứa đường menu đúng nhưng bước trộn ảnh minh họa bị cắt nên không tách an toàn; code chỉ tách khi bước chứa đúng đường menu đã xác minh ngay đầu bước.
- Gợi ý menu 188 (101 thường + 87 Admin, 43 không route): toàn bộ ra bước liên tục, 0 mũi tên/Đường menu; chưa có form thì đúng từng cấp menuPath + nói rõ chưa có hướng dẫn trong form (không route thì nói rõ bản đồ chỉ ghi tên/đường menu).

## Cách biến đổi

Tập trung lúc chạy trong chatbot.js (`menuLevelSteps`/`parseMenuStep`/`expandStepsForMenu`) từ menuPath đã xác minh + phần trước/sau của bước menu cũ; chỉ tách khi bước gốc chứa đúng toàn bộ đường menu. Tiếp nhận 1.8.8 giữ nguyên vẹn. Đang ở đúng màn hình chỉ bỏ cấp menu, giữ điều kiện/form. Mũi tên trong form của ý định (ba chấm, tab, sắp xếp, Khác, Bệnh án chi tiết...) viết lại thành câu thao tác trong dữ liệu, không đổi nội dung.

Test giả/mock lúc đầu: run-tests 201, menu-suggestions 21, feedback 39, mac-api 36 — 0 fail (số cuối sau sửa nốt ở mục dưới). Không phải Chrome/HIS thật.

## Sửa nốt sau probe web (cùng đợt 1.8.9-test, chưa phát hành)

Web đã đồng bộ 1.8.9 trước sửa nốt này (`chatbot.js` `03492b8a655f` trước sửa nốt; probe giả lập: Tiếp nhận Bước 1–5, Khám bệnh tách từng cấp, bấm gợi ý Xét nghiệm Bước 1–2, Cài đặt người thường chỉ Cấu hình hỗ trợ, Phản hồi dùng được, 0 lỗi console, 0 mạng ngoài). Probe đó bắt được: hỏi thẳng `duyet bao hiem o dau` vẫn ra `Viện phí và bảo hiểm → Duyệt bảo hiểm`. Sẽ đồng bộ lại web với bản sửa nốt rồi đẩy Git trong cùng đợt.

**Nguyên nhân:** phần tách bước trước chỉ phủ ý định/FAQ/KB có bước và bấm gợi ý. Câu vị trí trực tiếp không có đường riêng nên xuống kho dự phòng; mục bản đồ menu thắng điểm rồi bị `shortKbParts`/`formatKbAnswer` trình bày như tài liệu, lấy câu `Chức năng ... nằm ở menu A → B` ghi sẵn trong dữ liệu làm tóm tắt, không có Bước nào. Tái hiện harness trước sửa, câu `<tên> ở đâu`: 101 menu thường = 74 đường mũi tên + Trang chủ không bước + 10 bị heuristic cổng chặn oan + 8 ý định khớp nhầm menu khác + 8 ý định đúng; 87 Admin = 82 đường mũi tên + 4 ý định khớp nhầm + 1 ý định đúng.

**Đã sửa tập trung (`verifiedMenuLocation`/`menuGuideResult`/`menuLevelSteps`, dùng chung gợi ý):**

- Hỏi vị trí/tìm menu trực tiếp (`ở đâu`, `nằm ở/chỗ nào/mục nào`, `đường dẫn`, `chỉ đường`, `điều hướng`, `tìm/mở menu/chức năng`, `cách vào`, `vào ... như thế nào`, `highlight/tự mở`, đồng nghĩa đã xác minh cũ) với menuPath chắc chắn: ý định tương ứng đã đối chiếu giữ nguyên vẹn (Tiếp nhận 5 bước + nhánh), còn lại Bước 1..n từng cấp + nút Highlight/Tự mở như cũ; chưa có hướng dẫn form nói ngắn như gợi ý, có form thì mời hỏi thao tác cụ thể thay vì thay vị trí bằng bước form. Mã MSG và câu lỗi cưỡng bức không đi đường này. Mục thường bị heuristic chặn oan (vd Quản lý phòng thực hiện CLS, Ký số và xuất danh mục BHYT) ra đúng mục người dùng cuối; người thường không bao giờ xét menu Admin.
- Mục bản đồ thắng điểm trong kho dự phòng kể cả không có chữ "ở đâu"; `replyContextResult` từng cấp một Bước (tin Admin đã trích không mở lại khi phiên khóa); lối tắt Khám bệnh vốn đã tách Bước 1–2; shared không ngữ cảnh viết hai nơi không mũi tên; clarify CLS tại tiếp nhận bỏ mũi tên.
- FAQ: đầu mục `Theo HDSD: A 🡪 B 🡪 C` (76 đầu có mũi tên trong dữ liệu; 7 khớp đúng bản đồ được nav, tổng 14 FAQ nav cùng FAQ-766..772, còn lại đúng nhãn HDSD không tự gắn nav), chuỗi `Từ màn hình... 🡪 Chọn...`, bước `Đường dẫn: A/ B` và `Nhấn/Vào menu A/B` đều tách thành bước. KB: không hiện dòng `Đường dẫn:` thô nữa (489/1.015 doc có; nhiều dòng bị cắt 120 ký tự, trộn thao tác form, khác nhãn/thiếu cấp so với bản đồ đã khảo sát nên tách nguyên văn là chỉ sai cấp), bỏ phần đường dẫn trích nhầm vào tóm tắt/bước cụt, bước Nhấn menu/Đường dẫn trong bước vẫn tách. KB/FAQ form có nav suy từ câu hỏi vẫn giữ nguyên bước tài liệu như quyết định trước, không viết lại bước khi chưa chắc cùng đường.
- Screen/trạng thái trong chat: chỉ tên chức năng/nhóm + nút nav, không đường mũi tên (đang ở đúng màn hình thì bước bấm lại là sai ngữ cảnh). MSG (964/1.077 có nav) không có chữ đường menu, chỉ nút nav tùy chọn vì người dùng đang ở màn hình lỗi; toàn bộ 927 tham số đã từng cấp menu.

**Mũi tên giữ lại, từng loại:**

- Meta không phải đáp án: đường menu dưới tên gợi ý Smart Menu, Menu trong Screen Intelligence (chẩn đoán chỉ phiên Admin), `relatedMenu`/menu trong hàng chờ phản hồi/câu chưa trả lời, khóa nội bộ `join('→')`, timeline Highlight 1/3–3/3 (chấm tiến trình, không phải bước).
- HDSD form/kết quả: 27 FAQ tới được còn mũi tên nhập điều kiện → tìm kiếm/thông báo thành công → trạng thái (gồm FAQ-145 đoạn form không tách an toàn), 21 doc KB bước form và 18 tóm tắt luồng nghiệp vụ/chuyển trạng thái, 2 mô tả tham số điều kiện → cảnh báo. Không phải đường menu.
- Lưu ý: `kham-benh-tong-quat` (tiếp nhận trước), `cv-tom-tat-hsba` (trích file ghi menu bản đồ không mở được, cố ý không bịa). Ngoại lệ từng mã `admin-lt-tram-menu` giữ đường tài liệu nguyên văn vì route không khớp bản đồ. Học liệu Admin/đáp án AI ngoài là nội dung nguyên văn không tự viết lại; tài liệu `docs/`/bản đồ cho agent giữ mũi tên.

Test giả/mock sau sửa nốt: run-tests 208, menu-suggestions 21, feedback 39, mac-api 36 — 0 fail; gồm 101 + 87 câu vị trí thật, cổng Admin toàn bộ, reply, FAQ/KB path, MSG/param/screen/lối tắt. Không phải Chrome/HIS thật.
