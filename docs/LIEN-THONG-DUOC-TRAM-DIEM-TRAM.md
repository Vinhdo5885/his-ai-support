# Liên thông dược Trạm–Điểm trạm — nguồn sạch tóm tắt

Nguồn: `5. HDSD LIÊN THÔNG DƯỢC TRẠM.docx.md` — VNPT-HMIS, "Hướng dẫn cấu
hình liên thông dược Trạm - Điểm trạm HMIS 4.0", phiên bản 1.0, 7 mục.
Chỉ đọc toàn văn chữ sau khi loại ảnh base64 (12 ảnh). Trường/nút chỉ nằm
trong ảnh chụp màn hình chưa được đọc, không suy diễn. Ví dụ mã/tên cơ sở
trong tài liệu gốc đã bỏ, chỉ giữ nhãn trường. Không có giá trị xác thực
trong phần chữ của tài liệu này.

## Nội dung 7 mục

1. **Cấu hình liên thông kho dược Trạm - Điểm trạm.** Chức năng trên site
   đang được phát triển. Hiện tại đơn vị cung cấp thông tin cho DMS hỗ trợ
   cấu hình gồm: Mã Trạm Chính - Tên Trạm; Mã Điểm Trạm - Tên điểm trạm
   tương ứng. (Ví dụ cơ sở thật trong gốc: đã bỏ.)
2. **Cấu hình Menu.** Quản trị hệ thống -> Quản lý Quyền -> Quản lý nhóm
   người dùng -> Phân quyền chức năng. Phân quyền các cụm menu Liên thông
   dược cho nhóm người dùng cần sử dụng.
3. **Cấu hình Kho vật tư.** Danh mục -> Danh mục dược -> Danh mục Kho.
   Chọn kho cần liên thông đến điểm trạm -> check vào Tuyến Dưới.
4. **Liên thông Dược Trạm - Điểm trạm.** Phải đăng nhập tài khoản ở trạm
   chính.
   - Cách 1, đồng bộ danh mục từ trạm chính và điểm trạm. Điều kiện bắt
     buộc: các mã vật tư trạm chính phải chưa tồn tại ở điểm trạm. Tại trạm
     chính: Danh mục -> Danh mục Dược -> Danh mục thuốc vật tư -> tab Liên
     thông his 4.0 - 4.0 -> chọn Điểm trạm -> check các thuốc cần liên
     thông -> nhấn Liên Thông.
   - Cách 2, map thuốc giữa trạm chính và trạm con. Tại trạm chính: Dược ->
     Liên thông -> Map danh mục Liên Thông HIS 4.0 - HIS 4.0. Chọn Điểm
     trạm, Download File mẫu, map theo file mẫu và Import. Lưu ý cột
     THUOCVATTUID_TD phải điền ID thuốc vật tư tuyến dưới, không phải mã
     thuốc tuyến dưới.
5. **Dự trù / Hoàn trả dược liên thông.** Tài khoản phải ở điểm trạm. Tại
   trạm con: Dược -> Liên Thông dược -> Dự trù, Hoàn Trả liên thông
   HIS 4.0 - His 4.0. Chọn kho -> nút Dự Trù hoặc Hoàn Trả. Chọn kho dự
   trù/hoàn trả tuyến trên -> nhập thuốc cần dự trù/hoàn trả -> Thêm thuốc
   -> Gửi yêu cầu.
6. **Duyệt dự trù / Hoàn trả liên thông.** Tài khoản phải ở trạm chính.
   Dược -> Liên thông dược -> Duyệt dự trù/Hoàn trả liên thông
   His 4.0 - His 4.0. Chọn phiếu dự trù/hoàn trả của trạm con -> Duyệt
   phiếu hoặc từ chối.
7. **Tra cứu liên thông.** Ba đường menu dưới Dược -> Liên thông dược:
   Xem số lượng tồn kho liên thông; Tra cứu xuất nhập tồn liên thông;
   Liên thông báo cáo thông tư 22. Tài liệu không mô tả bộ lọc, cột hay
   thao tác gửi báo cáo bằng chữ.

## Đối chiếu bản đồ menu E17 và lựa chọn nav

Kết luận: **Trạm–Điểm trạm khớp nhóm His 4.0 - His 4.0**, không phải lá
liên thông thường, trừ 3 màn hình tra cứu mục 7.

| Mục | Lá E17 | Khóa nav dùng |
|---|---|---|
| 4 cách 2 Map danh mục His 4.0 - His 4.0 | 18, route map-dm-lt-his4 trùng tài liệu | `ltHis4Map` |
| 5 Dự trù, hoàn trả His 4.0 - His 4.0 | 16, route dt-ht-lt-his4 trùng, nút Dự trù/Hoàn trả | `ltHis4DuTru` |
| 6 Duyệt phiếu dự trù, hoàn trả His 4.0 - His 4.0 | 17, route duyet-dt-ht-lt-his4; tài liệu thêm đoạn con ds-phieu-yc-duyet-dt-ht-lt | `ltHis4Duyet` |
| 7 Xem số lượng tồn kho liên thông | 13, xem-sl-tk-lt | `ltXemTon` |
| 7 Tra cứu nhập/xuất tồn liên thông | 14, tra-cuu-nxt-lt | `ltTraCuuNxt` |
| 7 Liên thông báo cáo thông tư 22 | 15, lt-bc-tt22 | `ltBcTt22` |

Giới hạn và điểm không khớp, không bịa:

- Tài liệu ghi route Tra cứu xuất nhập tồn trùng route Xem tồn
  (xem-sl-tk-lt), coi là lỗi chép; nhãn bản đồ là "Tra cứu nhập xuất tồn
  liên thông", ý định dùng nhãn bản đồ và nêu rõ.
- Bộ lọc/cột của mục 7 trong ý định lấy từ bản đồ E17 đã khảo sát (kho,
  khoảng ngày, tìm mã/tên thuốc, F3, Xuất Excel, cột tồn/chênh lệch;
  TT22: Tháng báo cáo, Trạng thái gửi), không phải từ chữ HDSD. Nút Gửi
  báo cáo TT22 khóa lúc khảo sát; không hướng dẫn gửi/sửa số liệu.
- Không dùng `ltDuTru`, `ltHoanTra` (lá thường 9/10, tài liệu không mô
  tả), `ltThuocMap` (lá 12 Thuốc đã map thường), `ltCauHinh` (lá 11 màn
  hình cấu hình/đăng ký liên thông trong E17 không xuất hiện trong HDSD;
  mục 1 nói chức năng đang phát triển, DMS hỗ trợ), `cauHinhNghiepVu`.
- Mục 2, 3 và mục 4 cách 1 không có khóa trong danh sách parent giao nên
  ý định để trống nav. Mục 2: route kèm trong tài liệu là lá Quản lý nhân
  viên theo bản đồ, trong khi chữ ghi Quản lý nhóm người dùng -> Phân
  quyền chức năng; form phân quyền chưa khảo sát. Mục 3: Danh mục kho chỉ
  có tên menu trong bản đồ. Mục 4 cách 1: Danh mục thuốc vật tư chỉ có tên
  menu, tab Liên thông his 4.0 - 4.0 chưa khảo sát thật.
- Tài liệu không mô tả: thông báo lỗi, trùng mã khi đồng bộ, dòng import
  lỗi, sửa/xóa map, Map tự động (nút thấy trong E17), sửa số lượng khi
  duyệt, gỡ duyệt/hủy phiếu, lý do từ chối, điều kiện lô/hạn dùng khi hoàn
  trả, nguyên nhân chênh lệch tồn, gửi báo cáo TT22. Ý định nêu các giới
  hạn này thay vì suy diễn.

## Phân loại ý định

- `LT_ADMIN_INTENTS` (6): mục 1-3, mục 4 cả hai cách (thiết lập danh mục
  ở trạm chính), và tổng quan cấu hình. Pattern đều chứa cau hinh / phan
  quyen / menu / map / dong bo danh muc / dms / tuyen duoi; đã kiểm không
  bắt example người dùng nào.
- `LT_USER_INTENTS` (9): ai làm ở đâu (clarify), duyệt/từ chối, dự trù +
  hoàn trả gộp, dự trù, hoàn trả, tra cứu nhập xuất tồn, xem tồn, báo cáo
  thông tư 22, làm rõ câu cụt. Dự trù/hoàn trả/duyệt bắt buộc ngữ cảnh
  tram/his 4 để không cướp "dự trù liên thông" của lá thường hoặc luồng L2.
- File cấu hình cơ bản HMIS làm song song có thể trùng mức cấu hình chung;
  parent gộp và khử trùng khi merge.

## Rà trùng kho cũ

`chatbot-kb.js` (CHATBOT_DOCS, chỉ nêu tiêu đề, không chép nội dung nhạy cảm):

- **Trùng nguyên văn chính tài liệu này, ứng viên bỏ khi gộp ý định:**
  7 mục "Liên thông dược trạm · Cấu hình liên thông kho dược Trạm - Điểm
  trạm / Cấu hình Menu / Cấu hình Kho vật tư / Liên thông Dược Trạm - Điểm
  trạm / Dự trù / Hoàn trả dược liên thông / Duyệt dự trù / Hoàn trả liên
  thông / Các chức năng tra cứu liên thông". Riêng mục đầu còn chứa ví dụ
  mã/tên cơ sở của tài liệu gốc — nên bỏ bất kể có gộp ý định hay không.
- **Luồng khác, không phải trùng Trạm–Điểm trạm:** 5 mục "Liên thông dự
  trù dược L2 — cấu hình và gửi phiếu dự trù (phần 1/5 đến 5/5)" là liên
  thông VNPT HIS L2 với His 4.0 (tuyến trên L2, ánh xạ/import, duyệt trên
  L2). CẢNH BÁO CHO PARENT: phần 1/5 chứa giá trị giống thông tin xác thực
  tích hợp và mã cơ sở theo tỉnh trong kho cũ; không chép lại ở đây, cần
  rà và che/bỏ khỏi source, đồng thời bảo đảm các mục L2 bị chặn ở chế độ
  người dùng thường. Ý định mới không dùng nội dung L2.
- "Liên thông đơn thuốc quốc gia" là chủ đề khác, không trùng.

`chatbot.js`:

- Stub checklist ứng viên bỏ/thay bằng ý định: "Liên thông dược giữa
  HIS 4.0 – HIS 4.0", "Liên thông dược trạm y tế" (câu cụt đã có ý định
  làm rõ; stub chỉ trỏ Google Sheet/Drive). Stub "Liên thông dự trù dược
  L2 và His 4.0" thuộc luồng L2, parent quyết riêng.
- Mục menu-only Liên thông dược (Dự trù/Hoàn trả thường, Thuốc đã map, Xem
  tồn, Tra cứu nhập xuất tồn, TT22, Dự trù-hoàn trả His 4.0, Duyệt phiếu
  His 4.0) là chỉ mục điều hướng, không phải nội dung trùng; giữ cho lá
  thường, nhưng parent cần kiểm thứ tự ưu tiên để ý định theo bước thắng
  câu hỏi thao tác Trạm–Điểm trạm. Chưa thấy mục menu-only Map danh mục
  His 4.0 và Cấu hình liên thông trong đoạn đã rà.
- `chatbot-intents.js` hiện không có ý định liên thông dược nào.

## Kiểm tra

Parse bằng Node, normalize sao đúng `normalizeQuestion` trong chatbot.js:
mọi example khớp đúng ý định của nó theo thứ tự mảng, Admin không chặn
example người dùng, câu âm "dự trù liên thông", "hoàn trả liên thông",
"thuốc đã map liên thông", "dự trù nhà cung cấp", "liên thông đơn thuốc
quốc gia", "cấu hình nghiệp vụ" không bị bắt. Số liệu cụ thể ở báo cáo
bàn giao. Chưa test Chrome/HIS thật, chưa sửa source.
