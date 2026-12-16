# BẢN ĐỒ MENU HIS VNPT — file duy nhất cho addon His AI Support

Cập nhật: 2026-12-15 (thêm Phần K — bổ sung khảo sát 15/12, chỉ phần chắc chắn; phần 14/12 giữ nguyên khi mâu thuẫn). File này đi kèm source addon và mở/tải được từ Cài đặt của addon.

## Mục đích
File này dùng khi xây dựng **hướng dẫn từng bước** cho người dùng và để agent khác viết lại addon mà không phải xem lại từng menu: mỗi chức năng ghi đường menu cha-con (kể cả trùng tên), route sạch, tab, khu vực, nhãn ô nhập/loại ô/dấu bắt buộc *, bộ lọc, cột bảng, phím tắt và **đủ nút chức năng nhìn thấy kể cả nút mờ/khóa**. Hướng dẫn từng bước phải lấy đúng tên menu, tên tab, tên ô và tên nút trong file này; không đoán từ tài liệu nghiệp vụ.

## Quy ước trạng thái
- **ĐÃ KHẢO SÁT MÀN HÌNH**: đã mở thật màn hình trong khảo sát chỉ-đọc, ghi nhãn nhìn thấy.
- **CHƯA KHẢO SÁT**: chưa mở thật, hoặc form chỉ hiện sau nút nghiệp vụ/chọn hồ sơ; không được viết bước bấm cho phần này.
- **CẦN HỒ SƠ GIẢ/FORM TRỐNG**: cần hồ sơ giả hoặc form trống để xem trường, nút mở khóa, validation.
- Nút: “bấm được” = không mờ lúc khảo sát; “khóa/mờ” = disabled lúc khảo sát. Điều kiện mở khóa không suy diễn nếu giao diện không nói. Nút biểu tượng không tooltip/aria-label quan sát được ghi “không nhãn”, không đoán chức năng.
- [Quan sát] = thấy trực tiếp; [Suy luận, chưa thử] = suy từ nhãn/nút/trạng thái khóa, chưa thao tác kiểm chứng. Dấu * = bắt buộc nhìn thấy.
- Route đã bỏ query/hash/định danh. Không có dữ liệu bệnh nhân, nhân viên, cơ sở/khoa/phòng cụ thể, mã hồ sơ, giá trị form, số lượng hay dòng bảng trong file này.
- Mẫu lưới thường gặp: hàng lọc theo cột (text/chọn/ngày/số + biểu tượng xóa lọc ⊗), phân trang đầu/cuối/trước/sau và chọn số dòng/trang ở cuối lưới; nút ⋮ không nhãn ở góc phải tiêu đề khu vực. Không lặp lại ở mọi màn hình trừ khi cần.

## ⚠️ CẢNH BÁO QUAN TRỌNG — cây menu lượt đầu không tin được
Lượt khảo sát đầu ngày 2026-12-14 đã lập cây menu toàn bộ thanh HIS, nhưng khi mở thật từng mục Viện phí và bảo hiểm thì **số lá 23 đúng, còn nhãn sai phần lớn từ lá thứ 3 trở đi**. Vì vậy **cây menu lượt đầu ngoài Ngoại trú KHÔNG được đưa vào bản đồ và KHÔNG dùng viết hướng dẫn**. Cây Cận lâm sàng & Module khác lượt đầu cũng sai, đã thay bằng kết quả mở thật 8/8 lá ở Phần C; cây Nội trú và Điều trị ngoại trú lượt đầu cũng sai, đã thay bằng kết quả mở thật 11/11 lá ở Phần D; cây Dược lượt đầu cũng sai; đợt mở thật 2 sửa tên nhiều nhóm so với đợt 1 và đợt phần còn lại mở thật 26/26 lá, thay toàn bộ tên tạm, nên Dược có 57 lá và đã mở màn hình 57/57 lá ở Phần E. Báo cáo và tra cứu đã mở thật 4/4 lá ở Phần F. Danh mục đã khảo sát ở Phần G; Danh mục chung và Danh mục dược chỉ ghi tên menu theo yêu cầu người dùng (Danh mục dược đủ 20 tên nguyên văn). Quản trị hệ thống đã mở thật 11/11 lá ở Phần H; Hồ Sơ Bệnh Án trong ⋮ đã mở 9/9 mục nhưng cả 9 trang trắng/xám nên chỉ ghi tên + route ở Phần I. Ưu tiên đúng hơn nhanh.

## Tiến độ
| Phân hệ | Trạng thái |
|---|---|
| Ngoại trú | ĐÃ KHẢO SÁT MÀN HÌNH (8/8 lá cấp trên, 10/10 KSK đoàn, 4/4 tab Tiếp nhận; bổ sung Truyền thông bệnh nhân); form chi tiết cần hồ sơ giả |
| Viện phí và bảo hiểm | ĐÃ KHẢO SÁT MÀN HÌNH 23/23 lá; cột cuộn ngang, XML2–XML15, menu ⋮/nút thả xuống và form nghiệp vụ chưa khảo sát |
| Cận lâm sàng & Module khác | ĐÃ KHẢO SÁT MÀN HÌNH 8/8 lá (cây cũ sai); subtab phụ, menu ⋮ và cột cuộn ngang chưa khảo sát |
| Nội trú + Điều trị ngoại trú | ĐÃ KHẢO SÁT MÀN HÌNH 11/11 lá (cây cũ sai); form chi tiết điều trị/phiếu/suất ăn/giường, cột cuộn ngang và nhãn con menu ⋮ chưa khảo sát |
| Dược | ĐÃ KHẢO SÁT MÀN HÌNH 57/57 lá (đợt 2 sửa tên nhiều nhóm, Duyệt thuốc - VT 10 lá; phần còn lại 26/26 đã thay tên tạm bằng tên thật); nhãn con In phiếu/Ký số/⋮, cột cuộn ngang và form sau chọn dòng/file chưa khảo sát |
| Báo cáo và tra cứu | ĐÃ KHẢO SÁT MÀN HÌNH 4/4 lá; mỗi báo cáo KHÔNG phải link riêng (73 mục dùng chung `/new/his/bao-cao/bc`, 164 mục V2 dùng chung `/new/his/bao-cao/xem-bao-cao`); đủ 164 tên V2, form tham số từng báo cáo chưa khảo sát |
| Danh mục | ĐÃ GHI 2026-12-14: Cấu hình 6, hệ thống 5, Danh mục chung 22 CHỈ TÊN theo yêu cầu người dùng, Danh mục dược 20 tên nguyên văn CHỈ TÊN theo yêu cầu người dùng, dịch vụ 4, lá trực tiếp 11, kháng sinh đồ 6, máy CLS 2; form Thêm/Sửa/chọn dòng, hộp thoại con, cột cuộn ngang chưa khảo sát |
| Quản trị hệ thống | ĐÃ KHẢO SÁT MÀN HÌNH 11/11 lá; cột cuộn ngang chưa hết, form Thêm/Sửa/chọn dòng và nhãn con ⋮ chưa khảo sát |
| Hồ Sơ Bệnh Án (trong ⋮) | ĐÃ MỞ 9/9 mục nhưng CẢ 9 TRANG TRẮNG/XÁM; chỉ ghi tên + route, chưa có nhãn form |

---

# PHẦN A. NGOẠI TRÚ

Nguồn: khảo sát chỉ-đọc 2026-12-14, file `KHAO-SAT-NGOAI-TRU-HIS-2026-12-14.md` (nội dung chép nguyên dưới đây để bản đồ là file duy nhất), cộng mục Truyền thông bệnh nhân ở cuối phần.


Đã khảo sát CHỈ ĐỌC menu Ngoại trú trên VNPT HIS đang đăng nhập sẵn. Không nhập/tìm kiếm dữ liệu, không bấm Thêm/Sửa/Lưu/Xóa/Xác nhận/Gửi/In/Xuất/Tải/Thanh toán/Kê đơn, không bấm dòng bệnh nhân/hồ sơ, không mở dropdown chứa người/cơ sở cụ thể, không ghi bất kỳ giá trị dữ liệu, tên người, mã hồ sơ, số lượng hay nội dung dòng bảng nào. Chỉ bấm menu điều hướng, tab và mở rộng khu vực; hộp cảnh báo ở Khám bệnh chỉ bấm “Đóng”, không bấm “Đồng ý”.

## 1. Cây menu Ngoại trú nhìn thấy với tài khoản này
- Tiếp nhận khám bệnh
  - Tiếp nhận khám bệnh — `/new/his/ngoaitru/tnkb/tiepnhan`
  - Import Bệnh nhân hợp đồng — `/new/his/ngoaitru/tnkb/import-bn-hop-dong`
- Khám bệnh — `/new/his/ngoaitru/kb/ds-khambenh`
- Quản lý thông tin hành chính bệnh nhân — `/new/his/ngoaitru/tthc`
- Khám sức khỏe theo đoàn — `/new/his/ngoaitru/ksk-theo-doan` (có menu trái riêng, xem mục 5)
- Quản lý hẹn khám
  - Thiết lập khung giờ khám — `/new/his/ngoaitru/qly-hen-kham/thietlap-giokham`
  - Đăng ký lịch khám — `/new/his/ngoaitru/qly-hen-kham/dang-ky-lich-kham`
- Thống kê người giới thiệu — `/new/his/ngoaitru/tk-nguoi-gioi-thieu`

Tổng: 8/8 menu lá cấp trên đã mở; thêm 10/10 mục con trong Khám sức khỏe theo đoàn đã mở; 4/4 tab trong Tiếp nhận khám bệnh đã mở. Một số form chi tiết chưa khảo sát được vì cần chọn hồ sơ/bấm nút nghiệp vụ (liệt kê ở mục 9).

Quy ước dưới đây: [Quan sát] = thấy trực tiếp trên giao diện; [Suy luận, chưa thử] = suy ra từ nhãn/nút/trạng thái khóa, chưa thử thao tác. Dấu * = dấu bắt buộc màu đỏ nhìn thấy.

## 2. Tiếp nhận khám bệnh
Tab [Quan sát]: Tiếp nhận bệnh nhân | Danh sách bệnh nhân tiếp nhận (`.../tnkb/ds-tiepnhan`) | Danh sách bệnh nhân hẹn khám (`.../tnkb/ds-benh-nhan-hen-kham`) | Danh sách phiếu đã chỉ định (`.../tnkb/tiepnhan/ds-phieu-chi-dinh`).

### 2.1 Tab Tiếp nhận bệnh nhân (form nhập chính, đang hiện sẵn)
Nút [Quan sát]: Nhập mới (F5), Lưu (F4), Lịch sử điều trị, nút biểu tượng; Tìm BN (F3), MST, PKSK, Chọn PK.
Khu vực đầu form: Số thứ tự (số, có nút tăng/giảm), Quầy (chọn), Ưu tiên (checkbox), Đối tượng (chọn), Mã BA/QR/CCCD/BHYT (text, placeholder chung), Kiểm tra BHYT (checkbox).
- THÔNG TIN HÀNH CHÍNH: Họ và tên* (text), Ngày sinh* (ngày), Tuổi* (số) + đơn vị tuổi (chọn), Giới tính (chọn), Dân tộc* (chọn/tìm), Quốc tịch (chọn/tìm), Nghề nghiệp (chọn/tìm), Địa chỉ thường trú* (text) + nút chọn địa chỉ, Tỉnh/TP, Xã/Phường (chọn/tìm, placeholder “Chọn...”), Địa chỉ tạm trú (text), Số CCCD/Hộ chiếu (text), Ngày cấp (ngày), Nơi cấp (text), Số điện thoại (text), Email (text), Người thân (text), Điện thoại người thân (text), Công ty (text/chọn), Mã số thuế (text).
- BẢO HIỂM Y TẾ: Số thẻ BHYT* (text), Mức hưởng* (chọn), Giá trị thẻ* Từ ngày–Đến ngày (ngày), Nơi ĐK KCB ban đầu (chọn/tìm), Nơi cấp (text), Tuyến (chọn), Khám trái tuyến (checkbox), Ngày miễn cùng chi trả (ngày), Số tháng lương cơ bản (số), Địa chỉ thẻ BHYT (text).
- THÔNG TIN PHIẾU KHÁM: Yêu cầu khám* (chọn/tìm), Phòng khám* (chọn/tìm), Nơi giới thiệu (chọn), Số giới thiệu (text), Hình thức khám (chọn), Nơi đến (chọn), Ngày hẹn (ngày), Mã phiếu (text), Người giới thiệu (chọn/tìm), Ghi chú (text), Khám theo yêu cầu (checkbox), checkbox đồng ý quy chế bảo vệ dữ liệu cá nhân của cơ sở (nhãn đã khái quát hóa).
Cách nhập cho addon: 1) [Suy luận, chưa thử] Nếu là người mới: bấm Nhập mới (F5) để làm trống form; nếu đã có hồ sơ: nhập mã vào ô Mã BA/QR/CCCD/BHYT hoặc bấm Tìm BN (F3)/quét QR để nạp thông tin. 2) [Quan sát] thứ tự; [Suy luận, chưa thử] thao tác: Chọn Quầy, Đối tượng, tích Ưu tiên nếu thuộc diện ưu tiên. 3) Điền THÔNG TIN HÀNH CHÍNH từ trên xuống, ưu tiên các trường *; các ô Tỉnh/TP, Xã/Phường, Dân tộc, Quốc tịch, Nghề nghiệp là ô chọn/tìm gợi ý, không gõ tự do hoàn toàn. 4) [Suy luận, chưa thử] Tuổi có vẻ tự tính từ Ngày sinh (hai ô kề nhau, Tuổi là ô số) — chưa kiểm chứng. 5) Nếu đối tượng là BHYT: điền khối BẢO HIỂM Y TẾ, tích Kiểm tra BHYT ở đầu form để kiểm tra thẻ [Suy luận, chưa thử] từ nhãn; quan hệ Đối tượng ↔ khối BHYT chưa kiểm chứng. 6) Điền THÔNG TIN PHIẾU KHÁM: Yêu cầu khám* và Phòng khám* là hai trường chọn bắt buộc; nút Chọn PK/PKSK [Suy luận, chưa thử] hỗ trợ chọn phòng khám. 7) Tích checkbox đồng ý dữ liệu cá nhân nếu quy trình yêu cầu, rồi bấm Lưu (F4) [Suy luận, chưa thử] trình tự; chưa bấm thử, chưa biết thông báo validation].

### 2.2 Tab Danh sách bệnh nhân tiếp nhận
Bộ lọc [Quan sát]: Ngày tiếp nhận (khoảng ngày), Đối tượng (chọn), Phòng khám (chọn), Trạng thái (chọn), ô tìm “Nhập mã BA/mã BN/tên BN/số điện thoại/CCCD” (text) + nút Tìm kiếm (F3). Nút: Xuất Excel, Cập nhật trạng thái, In STT.
Cột: STT, Mã bệnh án, Mã BN, Tên bệnh nhân, Ngày sinh, Tuổi, Giới tính, Đối tượng, BHYT, Phòng khám, Thời gian tiếp nhận, Trạng thái, Địa chỉ, Số điện thoại, Người tiếp nhận, Thao tác. Mỗi cột có ô lọc “Tìm”/chọn/ngày/số.
Cách dùng [Suy luận, chưa thử]: chọn khoảng ngày + bộ lọc → Tìm kiếm (F3) → lọc tiếp theo cột; các nút Xuất/In/Cập nhật trạng thái là nghiệp vụ, chưa khảo sát.

### 2.3 Tab Danh sách bệnh nhân hẹn khám
Bộ lọc: Ngày hẹn (khoảng ngày), Trạng thái (chọn), ô tìm mã/tên/điện thoại/CCCD, nút Tìm kiếm (F3). Nút: Xuất Excel.
Cột: STT, Mã bệnh nhân, Tên bệnh nhân, Năm sinh, Tuổi, Giới tính, Số điện thoại, CCCD, Ngày hẹn, Phòng khám, Bác sĩ, Trạng thái, Thao tác.
Cách dùng [Suy luận, chưa thử]: lọc theo ngày hẹn/trạng thái → Tìm kiếm; thao tác trên dòng (tiếp nhận từ lịch hẹn) chưa khảo sát vì cần chọn hồ sơ.

### 2.4 Tab Danh sách phiếu đã chỉ định
[Quan sát] Màn hình yêu cầu chọn bệnh nhân trước (“Vui lòng chọn bệnh nhân”); chỉ thấy nút Quay lại, Thêm phiếu. Form chưa khảo sát vì cần chọn hồ sơ/bấm Thêm phiếu.

## 3. Import Bệnh nhân hợp đồng
Tab: Import danh sách bệnh nhân hợp đồng. Nút: Import hẹn khám, Import bệnh nhân, Tiếp nhận, Xóa dữ liệu lưới (một số nút đang khóa khi chưa có dữ liệu [Quan sát]).
Form [Quan sát]: Excel file* (chọn file + nút Chọn file), nút Tải file mẫu, Loại khám* (chọn), Hợp đồng* (chọn, placeholder “Chọn”), Yêu cầu khám* (chọn), Phòng khám* (chọn), Đối tượng* (chọn).
Cột lưới: STT, Trạng thái, Họ và tên, Ngày sinh, Giới tính, CCCD, Mã nhân viên, Số điện thoại, Email, Chức vụ, Phòng ban, Địa chỉ, Đối tượng, Loại khám, Hợp đồng, Yêu cầu khám, Phòng khám, Ghi chú.
Cách nhập [Suy luận, chưa thử] từ nhãn/trạng thái khóa: 1) Tải file mẫu, điền Excel theo mẫu. 2) Chọn file ở Excel file*. 3) Chọn đủ Loại khám, Hợp đồng, Yêu cầu khám, Phòng khám, Đối tượng. 4) Bấm Import bệnh nhân (hoặc Import hẹn khám) để nạp vào lưới, kiểm tra cột Trạng thái từng dòng. 5) Bấm Tiếp nhận để tiếp nhận các dòng hợp lệ; Xóa dữ liệu lưới để xóa lưới tạm. Chưa thử nên chưa biết định dạng file, thông báo lỗi từng dòng.

## 4. Khám bệnh và Quản lý thông tin hành chính
### 4.1 Khám bệnh (`.../kb/ds-khambenh`)
[Quan sát] Khi mở có hộp “XÁC NHẬN: Chưa thiết lập khoa phòng làm việc. Bạn có muốn thiết lập không?” với nút Đóng/Đồng ý — đã đóng, không xác nhận. Màn hình danh sách: bộ lọc Ngày khám (khoảng ngày), Trạng thái (chọn), Phòng khám (chọn), ô tìm mã/tên/điện thoại/CCCD, nút Tìm kiếm (F3), nút Cập nhật danh sách, Xuất Excel. Cột: STT, Mã bệnh án, Mã BN, Tên bệnh nhân, Ngày sinh, Tuổi, Giới tính, Đối tượng, BHYT, Phòng khám, Thời gian tiếp nhận, Trạng thái, Địa chỉ, Số điện thoại, Bác sĩ khám, Thao tác.
Form khám chi tiết (lý do khám, chẩn đoán, chỉ định, kê đơn...) chưa khảo sát vì cần thiết lập khoa/phòng và chọn bệnh nhân.

[Bổ sung từ ảnh người dùng gửi 2026-12-14 — chỉ nhãn giao diện, không dữ liệu thật] Màn hình danh sách khi đã vào được: tab **Danh sách khám bệnh**; lọc **Tìm theo mã BA/BN**, **Khoảng ngày**, **Tr.thái** (dropdown: Tất cả; Chờ khám + Đang khám; Chờ khám; Đang khám; Kết thúc khám), checkbox **Cấp cứu**; nút **Tìm kiếm (F3)**, **Màn hình LCD**, ⋮ không nhãn. Cột nhìn thấy: STT, BADN, Tr.thái, CLS, Số khám, Mã bệnh nhân, Mã bệnh án, Tên bệnh nhân, Ngày sinh, Giới tính (bị cắt), TG tiếp nhận, Mã BHYT; các cột giữa bị dropdown che và phần cuộn ngang **chưa rõ tên cột**. Có hàng lọc theo cột (Tìm/Chọn), phân trang Trước/Sau. Chú thích: Chờ khám, Đang khám, Kết thúc khám, Chưa thực hiện CLS, Đang thực hiện CLS, Đã thực hiện CLS, Ký số KSK một phần, Đã ký số KSK. Nhãn trong ảnh khác một phần lượt khảo sát trước (lượt trước chưa thiết lập khoa/phòng) — khi viết hướng dẫn ưu tiên nhãn ảnh này và đối chiếu lại khi mở thật. Đây vẫn là màn hình **danh sách**; form khám chi tiết sau khi chọn hồ sơ **CHƯA THẤY**, cần hồ sơ giả.

[Quan sát mới 2026-12-14 — chỉ cấu trúc, không dữ liệu; **ưu tiên nhãn này**] Route `/new/his/ngoaitru/kb/ds-khambenh`, tab **Danh sách khám bệnh**. Lọc: **Tìm theo mã BA/BN**; **Khoảng ngày**; **Tr.thái** gồm Chờ khám, Đang khám, Kết thúc khám, Bỏ khám, Chờ kết quả CLS, Có kết quả CLS; **Cấp cứu**; nút **Tìm kiếm (F3)**. Khu **Kết quả tìm kiếm**, **Màn hình LCD**, ⋮ **chưa mở nhãn con**. Cột: STT; BADN; Tr.thái CLS; Số khám; Mã bệnh nhân; Mã bệnh án; Tên bệnh nhân; Ngày sinh; Giới tính; Đối tượng; Công khám; Xử trí; TG tiếp nhận; Mã BHYT; TG bắt đầu khám; TG kết thúc khám; Phòng; Loại đăng ký; Bác sĩ khám; CP còn nợ; có ô Tìm/Chọn dưới cột; hiện **Không có dữ liệu** khi rỗng. Chú thích: Đã có kết quả CLS; Chưa có kết quả CLS; Có chỉ định CLS chưa thực hiện; BN đang tạm ứng; Chi phí còn nợ.

**Đối chiếu — CHƯA THỐNG NHẤT, giữ cả hai bằng chứng:** ảnh cũ ở đoạn trên có 5 giá trị Tr.thái (Tất cả; Chờ khám + Đang khám; Chờ khám; Đang khám; Kết thúc khám) và 8 chú thích (Chờ khám, Đang khám, Kết thúc khám, Chưa thực hiện CLS, Đang thực hiện CLS, Đã thực hiện CLS, Ký số KSK một phần, Đã ký số KSK), khác lượt mới (6 trạng thái và 5 chú thích nêu trên). Khi viết hướng dẫn ưu tiên nhãn mới, không xóa bằng chứng cũ. Form khám chi tiết **vẫn chưa khảo sát, cần hồ sơ giả**; người dùng đề nghị mở hồ sơ thật nhưng đã từ chối/dừng, không ghi dữ liệu.

### 4.2 Quản lý thông tin hành chính bệnh nhân (`.../tthc`)
Bộ lọc [Quan sát]: Ngày tiếp nhận (khoảng ngày), Đối tượng (chọn), Phòng khám (chọn), Trạng thái (chọn), ô tìm mã/tên/điện thoại/CCCD, Tìm kiếm (F3). Nút: Xuất Excel.
Cột: STT, Mã bệnh án, Mã BN, Tên bệnh nhân, Ngày sinh, Tuổi, Giới tính, Đối tượng, BHYT, Phòng khám, Thời gian tiếp nhận, Trạng thái, Địa chỉ, Số điện thoại, Người tiếp nhận, Thao tác.
[Suy luận, chưa thử] Chức năng tra cứu/sửa thông tin hành chính từ danh sách; form sửa chưa khảo sát vì cần chọn dòng hồ sơ.

## 5. Khám sức khỏe theo đoàn (menu trái riêng)
Thứ tự [Quan sát]: Danh mục (DM gói dịch vụ, DM công ty, DM phân loại sức khỏe, DM đề nghị tổng quát) | Hợp đồng khám sức khỏe | Hội đồng điều trị | Cấu hình dịch vụ | Đăng ký dịch vụ | Tiếp nhận khám | Thanh toán viện phí. Mẫu chung nhiều màn hình [Quan sát]: lưới bên trái/phải + khối “THÔNG TIN CHI TIẾT” đang khóa, nút Thêm/Sửa/Xóa/Lưu/Hủy (Lưu/Hủy khóa khi chưa Thêm/Sửa) → [Suy luận, chưa thử] cách nhập: bấm Thêm (hoặc chọn dòng rồi Sửa) → điền trường * → Lưu; Hủy để bỏ.

- DM gói dịch vụ (`.../dm-goi-dich-vu`): bộ lọc Từ khóa (text), Trạng thái (chọn), nút Tìm kiếm/Làm mới; cột STT, Tên gói dịch vụ, Trạng thái, Thao tác; nút Thêm mới, Import, Xuất Excel. Form thêm gói chưa khảo sát (cần bấm Thêm mới).
- DM công ty (`.../dm-congty`): cột STT, Tên công ty, Địa chỉ, Số điện thoại, Người liên hệ, Email, Mã số thuế, Trạng thái, Thao tác. Form chi tiết: Tên công ty* (text), Địa chỉ (text), Số điện thoại (text), Người liên hệ (text), Email (text), Mã số thuế (text), Trạng thái (chọn); nút Thêm/Sửa/Xóa/Lưu/Hủy.
- DM phân loại sức khỏe (`.../dm-phan-loai-suc-khoe`): cột STT, Mã phân loại, Tên phân loại, Mô tả, Trạng thái, Thao tác. Form: Mã phân loại* (text), Tên phân loại* (text), Mô tả (text), Trạng thái (chọn).
- DM đề nghị tổng quát (`.../dm-de-nghi-tong-quat`): cột STT, Mã đề nghị, Tên đề nghị, Mô tả, Trạng thái, Thao tác. Form: Mã đề nghị* (text), Tên đề nghị* (text), Mô tả (text), Trạng thái (chọn).
- Hợp đồng khám sức khỏe (`.../hop-dong-ksk`): khối THÔNG TIN HỢP ĐỒNG (mở rộng/thu gọn được) gồm Số hợp đồng (text), Tên hợp đồng* (text), Công ty* (chọn/tìm), Ngày ký (ngày), Ngày bắt đầu (ngày), Ngày kết thúc (ngày), Giá trị hợp đồng (số), Số lượng dự kiến (số), Trạng thái (chọn), Ghi chú (text); nút Thêm/Sửa/Xóa/Lưu/Hủy, Import bệnh nhân, Xuất Excel. Lưới DANH SÁCH HỢP ĐỒNG cột: STT, Số hợp đồng, Tên hợp đồng, Công ty, Ngày ký, Ngày bắt đầu, Ngày kết thúc, Giá trị hợp đồng, Số lượng dự kiến, Trạng thái, Thao tác. [Suy luận, chưa thử] Công ty chọn từ DM công ty; ngày kết thúc sau ngày bắt đầu (chưa kiểm chứng validation).
- Hội đồng điều trị (`.../hoi-dong-dieu-tri/danh-sach`): bộ lọc Từ khóa, Trạng thái, Tìm kiếm/Làm mới; cột STT, Tên hội đồng, Ngày thành lập, Chủ tịch, Thư ký, Trạng thái, Thao tác; nút Thêm mới, Xuất Excel. Form thêm chưa khảo sát.
- Cấu hình dịch vụ (`.../cau-hinh-dv`): bộ lọc Gói dịch vụ (chọn/tìm), Từ khóa, Tìm kiếm; nút Thêm dịch vụ, Lưu cấu hình, Xuất Excel. Cột: STT, Mã dịch vụ, Tên dịch vụ, Nhóm dịch vụ, Đơn giá, Số lượng, Bắt buộc (checkbox), Thao tác. [Suy luận, chưa thử] Chọn gói → thêm dịch vụ vào gói → chỉnh số lượng/checkbox Bắt buộc → Lưu cấu hình; chưa thử.
- Đăng ký dịch vụ (`.../dang-ky-dv`): bộ lọc Hợp đồng (chọn/tìm), Từ khóa, Tìm kiếm; nút Đăng ký, Hủy đăng ký, Xuất Excel. Cột: STT, Mã BN, Tên bệnh nhân, Ngày sinh, Giới tính, Gói dịch vụ, Dịch vụ đăng ký, Trạng thái, Thao tác. Form đăng ký chưa khảo sát vì cần chọn hợp đồng/bệnh nhân.
- Tiếp nhận khám (`.../tiep-nhan-kham`, màn hình mặc định): bộ lọc Ngày tiếp nhận (khoảng ngày), Hợp đồng (chọn), Công ty (chọn), ô tìm mã/tên/điện thoại/CCCD, Tìm kiếm (F3); nút Tiếp nhận, In phiếu, Xuất Excel. Cột: STT, Mã BN, Tên bệnh nhân, Ngày sinh, Tuổi, Giới tính, Công ty, Hợp đồng, Gói dịch vụ, Thời gian tiếp nhận, Trạng thái, Thao tác. [Suy luận, chưa thử] Lọc theo hợp đồng/công ty → chọn người trong danh sách đoàn → Tiếp nhận; chưa thử vì cần chọn hồ sơ.
- Thanh toán viện phí (`.../thanh-toan/thanh-toan-vp`, route đã bỏ query): bộ lọc Số hợp đồng (text), Công ty (chọn), Từ ngày–Đến ngày (ngày), Tìm kiếm; nút Thanh toán, In hóa đơn, Xuất Excel. Cột: STT, Số hợp đồng, Công ty, Tổng tiền, Đã thanh toán, Còn lại, Trạng thái, Thao tác. Form thanh toán chi tiết chưa khảo sát vì cần chọn hợp đồng/bấm Thanh toán.

## 6. Quản lý hẹn khám
### 6.1 Thiết lập khung giờ khám (`.../qly-hen-kham/thietlap-giokham`)
Bộ lọc [Quan sát]: Phòng khám (chọn), Bác sĩ (chọn), Ngày áp dụng (ngày), Trạng thái (chọn), Tìm kiếm. Nút Thêm mới, Sao chép lịch, Xuất Excel. Cột: STT, Phòng khám, Bác sĩ, Ngày trong tuần, Giờ bắt đầu, Giờ kết thúc, Thời gian khám (phút), Số lượng tối đa, Trạng thái, Thao tác. Khối chi tiết đang khóa: Phòng khám* (chọn), Bác sĩ (chọn), Ngày trong tuần* (chọn), Giờ bắt đầu* (giờ), Giờ kết thúc* (giờ), Thời gian khám (phút)* (số), Số lượng tối đa* (số), Ngày áp dụng từ (ngày), Ngày áp dụng đến (ngày), Trạng thái (chọn); nút Thêm/Sửa/Xóa/Lưu/Hủy.
Cách nhập [Suy luận, chưa thử]: Thêm → chọn phòng khám/bác sĩ → chọn thứ → nhập giờ bắt đầu/kết thúc, thời lượng mỗi lượt, số lượng tối đa → khoảng ngày áp dụng → Lưu. Quan hệ giờ kết thúc > giờ bắt đầu, số lượt suy ra từ thời lượng/số lượng tối đa: chưa kiểm chứng.

### 6.2 Đăng ký lịch khám (`.../qly-hen-kham/dang-ky-lich-kham`)
Bộ lọc: Ngày hẹn (khoảng ngày), Phòng khám (chọn), Bác sĩ (chọn), Trạng thái (chọn), ô tìm mã/tên/điện thoại, Tìm kiếm (F3). Nút Thêm lịch hẹn, Xuất Excel. Cột: STT, Mã lịch hẹn, Tên bệnh nhân, Ngày sinh, Số điện thoại, Ngày hẹn, Giờ hẹn, Phòng khám, Bác sĩ, Lý do khám, Trạng thái, Thao tác. Form thêm lịch hẹn chưa khảo sát vì cần bấm Thêm lịch hẹn. [Suy luận, chưa thử] Giờ hẹn chọn từ khung giờ đã thiết lập ở 6.1.

## 7. Thống kê người giới thiệu (`.../tk-nguoi-gioi-thieu`)
Bộ lọc [Quan sát]: Ngày chỉ định (khoảng ngày bắt đầu–kết thúc, biểu tượng lịch), Người giới thiệu (chọn, placeholder “Chọn người giới thiệu”), nút Tìm kiếm (F3). Nút Xuất Excel. Cột: STT, Người giới thiệu, Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Ngày sinh, Giới tính, Dịch vụ - CLS, ĐVT, SL, Đơn giá, Mã máy, TG chỉ định, Tỷ lệ hoa hồng (%), Tiền hoa hồng, Thành tiền chiết khấu; có hàng lọc theo cột (Tìm/chọn thời điểm/chọn/số).
Cách dùng [Suy luận, chưa thử]: chọn khoảng ngày chỉ định, chọn người giới thiệu (nếu cần) → Tìm kiếm (F3) → lọc theo cột → Xuất Excel khi cần báo cáo. Đây là màn hình thống kê, không có form nhập nghiệp vụ.

## 8. Mẫu cách nhập chung rút ra cho addon
[Quan sát] Phím tắt lặp lại: F3 tìm kiếm/tìm bệnh nhân, F4 lưu ở Tiếp nhận, F5 nhập mới. Ô chọn danh mục thường có mũi tên/placeholder “Chọn...”, ô tìm gợi ý có placeholder mô tả mã/tên; ô ngày có biểu tượng lịch, ô giờ/số có định dạng riêng; trường bắt buộc đánh dấu * đỏ; khối chi tiết bị khóa cho đến khi Thêm/Sửa; nút Lưu/Hủy khóa khi chưa vào chế độ nhập. [Suy luận, chưa thử] Trình tự an toàn để hướng dẫn: chọn bộ lọc/chọn hồ sơ trước → điền từ trên xuống theo khối → kiểm tra trường * → Lưu → kiểm tra trạng thái trên lưới. Mọi validation cụ thể (định dạng CCCD/điện thoại/thẻ BHYT, ngày hết hạn, trùng lịch, giới hạn số lượng) đều chưa kiểm chứng vì không nhập thử.

## 9. Cần người dùng mở sẵn để khảo sát tiếp (form trống/hồ sơ giả)
1) Khám bệnh: thiết lập khoa/phòng làm việc và mở một hồ sơ giả để xem form khám, chẩn đoán, chỉ định, kê đơn, kết luận. 2) Tiếp nhận: mở Tìm BN/Chọn PK và một hồ sơ giả đã lưu để xem trường tự điền/khóa sau lưu, danh sách phiếu đã chỉ định, Thêm phiếu. 3) Quản lý TTHC: mở form sửa của hồ sơ giả. 4) Import: mở form sau khi chọn file mẫu giả để xem lỗi từng dòng. 5) KSK đoàn: form Thêm mới của DM gói dịch vụ, Hội đồng điều trị; Đăng ký dịch vụ, Tiếp nhận khám, Thanh toán với hợp đồng giả. 6) Hẹn khám: form Thêm lịch hẹn và form Thêm khung giờ ở trạng thái đang nhập. Khi đó mới xác minh được dropdown, trường phụ thuộc, thông báo kiểm tra và trình tự nút bấm thực tế.

## 10. Truyền thông bệnh nhân — `/new/his/ngoaitru/truyen-thong-bn` (bổ sung lượt khảo sát toàn menu 2026-12-14)
Tab: Gửi tin nhắn | Nhật ký gửi điểm chạm.
- **Gửi tin nhắn**: lọc Ngày tiếp nhận, Đối tượng, Phòng khám, Trạng thái, ô tìm mã BA/BN/tên/điện thoại/CCCD, Tìm kiếm F3. Nút: Gửi tin nhắn, Gửi Zalo, Xuất Excel. Cột: checkbox, STT, Mã bệnh án, Mã BN, Tên bệnh nhân, Ngày sinh, Tuổi, Giới tính, Đối tượng, BHYT, Phòng khám, Thời gian tiếp nhận, Trạng thái, Địa chỉ, Số điện thoại, Người tiếp nhận.
- **Nhật ký gửi điểm chạm**: lọc Ngày gửi, Kênh gửi, Trạng thái gửi, ô tìm, Tìm kiếm F3; nút Xuất Excel. Cột: STT, Thời gian gửi, Kênh gửi, Người nhận, Số điện thoại, Nội dung, Trạng thái, Người gửi, Thao tác.
- Trạng thái bấm được/khóa của từng nút và form gửi tin: CHƯA KHẢO SÁT, cần hồ sơ giả; không gửi tin thật khi khảo sát.

Ghi chú điều hướng trùng tên: Tiếp nhận khám bệnh là menu cha có mũi tên, menu con gồm Tiếp nhận khám bệnh (lá) và Import Bệnh nhân hợp đồng. Addon phải đi đúng 1/3 Ngoại trú → 2/3 Tiếp nhận khám bệnh ▸ → 3/3 Tiếp nhận khám bệnh (menu con), chỉ tìm cấp sau trong đúng menu con cấp trước.

---

# PHẦN B. VIỆN PHÍ VÀ BẢO HIỂM — 23/23 lá đã mở thật (2026-12-14)

Không menu con; bấm lá để mở. Thứ tự menu thật: 1 Quản lý số phiếu thu, hoá đơn; 2 DS phiếu thu, hóa đơn (lẻ) của BN; 3 Danh sách hoá đơn (gộp); 4 Phát hành hoá đơn (gộp); 5 Thu viện phí bệnh nhân; 6 Duyệt bảo hiểm; 7 Xuất file bảo hiểm; 8 Gửi bảo hiểm theo danh sách; 9 Khóa số liệu duyệt bảo hiểm; 10 Quản lý hồ sơ chứng từ bảo hiểm xã hội; 11 Sửa thông tin file XML; 12 Chuyển đối tượng; 13 Quản lý giấy KSK lái xe đẩy cổng; 14 Thu viện phí nhà thuốc; 15 Ký số và xuất danh mục BHYT; 16 Tra cứu thanh toán QR; 17 Thu tiền công nợ; 18 Quản lý kết nối liên thông dữ liệu khám sức khỏe; 19 Quản lý liên thông BMTE; 20 Job gửi checkin cổng BHXH; 21 Lập Mẫu 09/BH TT12; 22 Quản lý liên thông cổng bệnh không lây; 23 Danh mục quy tắc check XML.

Phím tắt quan sát được: F3 Tìm kiếm (nhiều màn hình), F2 Thêm mới (mục 1).

### B1. Quản lý số phiếu thu, hoá đơn — `/new/his/vien-phi/ql-so-phieu-thu-hoa-don`
Tab: DANH SÁCH SỔ. Lọc: ô tìm text “Nhập từ khóa tìm kiếm”. Nút: [thanh lọc phải: Tìm kiếm (F3, bấm được), Thêm mới (F2, bấm được), Cập nhật (bấm được), ⋮ không nhãn (bấm được)]; [cuối lưới: nút biểu tượng tải/xuất không nhãn (bấm được) + phân trang]. Cột DANH SÁCH SỔ: STT, Mã sổ, Tên sổ, Loại sổ, Loại hình, Ký hiệu, Mẫu số, Từ số, Đến số, Số hiện tại, Trạng thái, Thao tác. Khu vực dưới DANH SÁCH PHIẾU (theo dòng sổ đã chọn): CHƯA KHẢO SÁT, cần chọn dòng/form trống.

### B2. DS phiếu thu, hóa đơn (lẻ) của BN — `/new/his/vien-phi/ds-phieu-thu-hoa-don-bn`
Tab: DANH SÁCH PHIẾU THU, HOÁ ĐƠN (LẺ) CỦA BỆNH NHÂN. Lọc (chọn, placeholder “Chọn” trừ khi ghi khác): Từ ngày–Đến ngày thu (khoảng ngày), Loại viện phí, Đối tượng, Loại KCB, Loại sổ, Loại phiếu, Loại thu chi, Hình thức thanh toán, Số tiền (chọn), Duyệt KT, Trạng thái BA, Trạng thái, Người thu, Cổng phát hành, Bác sĩ hợp tác; ô tìm text “Nhập mã BA/mã BN/tên BN/số điện thoại”. Nút: [thanh lọc: Tìm kiếm (F3, bấm được), Xuất Excel (bấm được)]; [tiêu đề lưới: ⋮ không nhãn (bấm được)]. Cột nhìn thấy: checkbox chọn, Loại số, Số phiếu, Số HĐĐT, Mẫu số, Ký hiệu, Cổng phát hành, Tổng tiền, Miễn giảm, Ngày thu, Thực thu, Tên bệnh nhân, Mã bệnh nhân, Mã bệnh án. **Cột cuộn ngang phía phải CHƯA KHẢO SÁT.**

### B3. Danh sách hoá đơn (gộp) — `/new/his/vien-phi/hoa-don/danh-sach-hoa-don`
Lọc: Từ–Đến ngày HĐ (khoảng ngày), Loại viện phí, Người thu, Đối tượng, Loại HĐ, Số tiền, Loại thanh toán, Loại KCB, Duyệt KT, Trạng thái BA, Trạng thái, Bác sĩ hợp tác, Loại thu chi, Cổng phát hành (đều chọn “Chọn”); ô tìm mã/tên/điện thoại (text). Nút: [Tìm kiếm (F3, bấm được), Xuất Excel (bấm được)]; [⋮ không nhãn]. Lưới DANH SÁCH HÓA ĐƠN cột nhìn thấy: checkbox, Loại sổ, Số hóa đơn, Số HDDT, Mẫu số, Ký hiệu, Cổng phát hành, Tổng tiền, Miễn giảm, Ngày thu, Thực thu, Tên bệnh nhân, Mã bệnh nhân, Mã bệnh án. **Cột cuộn ngang CHƯA KHẢO SÁT.** Dưới: DANH SÁCH DỊCH VỤ cột STT, Nội dung thu, Đơn vị tính, Số lượng, Đơn giá, Miễn giảm, Thành tiền trước thuế, Thuế suất, Thành tiền sau thuế.

### B4. Phát hành hoá đơn (gộp) — `/new/his/vien-phi/hoa-don/phat-hanh-hoa-don/danh-sach`
Lọc như B3 (Từ–Đến ngày HĐ, Loại viện phí, Người thu, Đối tượng, Loại HĐ, Số tiền, Loại thanh toán, Loại KCB, Duyệt KT, Trạng thái BA, Trạng thái, Bác sĩ hợp tác, Loại thu chi, Cổng phát hành). Nút: [Tìm kiếm (bấm được), Phát hành (khóa/mờ lúc khảo sát, chưa rõ điều kiện — cần chọn dòng giả)]; [⋮ không nhãn]. Lưới DANH SÁCH HÓA ĐƠN + DANH SÁCH DỊCH VỤ, cột như B3; cột cuộn ngang CHƯA KHẢO SÁT.

### B5. Thu viện phí bệnh nhân — `/new/his/vien-phi/thanh-toan/thanh-toan-vp`
Tab: THU VIỆN PHÍ BỆNH NHÂN + nút tab “Thu BN mới” (bấm được). Ô tìm “Quét hoặc nhập mã BA để tìm kiếm” (text). Trái: DANH SÁCH DỊCH VỤ cột STT, Tên dịch vụ, Số lượng, Giá tiền, Giá BH, Thành tiền, BH trả, BNCTT, BN trả, Tỷ lệ MG, Miễn giảm, Lý Do MG, TG chỉ định; DANH SÁCH PHIẾU THU cột Trạng thái, Mã sổ, Mã PT, Số HDDT, Số tiền, Loại phiếu, Ngày thanh toán, Người thanh toán, Hình thức thanh toán, Ngày phát hành HĐ, Người phát hành HĐ, Ngày hủy phiếu, Người hủy phiếu, Mã giao dịch, Ngân hàng. Phải: nhãn thông tin MÃ BA, Đối tượng, Giới tính, Loại KCB, Địa chỉ BN, Địa chỉ BHYT, Khoa, Phòng, TG vào viện, TG ra viện, Xử trí, TG thanh toán, TG duyệt KT, Người duyệt; tổng hợp Tổng chi phí, Tạm ứng, BH trả, Đã thu, BN CCT, Miễn giảm, BN trả, Đã hoàn trả, Cần thanh toán. Form thu: Loại phiếu (chọn “Chọn”), Ngày* (ngày giờ), Mã sổ (chọn), Mã phiếu (số “Nhập”), HTTT (chọn), DVTT (chọn), Số tiền (số), Thực thu (số), % Miễn giảm (số), Miễn giảm (số), Lý do MG (text “Nhập”), Ghi chú (text “Nhập”), Công nợ (checkbox), Bác sỹ hợp tác (chọn “Chọn người giới thiệu”). Nút [cuối form phải]: Thêm, Lưu, Duyệt KT, In, Hủy bỏ, Ký số, Tạo QRCode, Quản lý KTM, Tính đồng chi trả (trạng thái thay đổi theo hồ sơ; chưa chọn BN nhiều nút mờ — CẦN HỒ SƠ GIẢ để ghi chính xác từng nút); [⋮ không nhãn ở tiêu đề lưới].

### B6. Duyệt bảo hiểm — `/new/his/vien-phi/duyet-bao-hiem`
Tab: DUYỆT BẢO HIỂM. Lọc: Ngày ra viện (khoảng ngày), Ngày duyệt (khoảng ngày), Đối tượng, Loại KCB, Trạng thái duyệt, Khoa (chọn); ô tìm mã/tên/điện thoại (text). Nút: [Tìm kiếm (F3, bấm được), Duyệt (khóa), Hủy duyệt (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Ngày sinh, Giới tính, Đối tượng, Số thẻ BHYT, Khoa, Ngày vào viện, Ngày ra viện, Tổng chi phí, BH trả, BN trả, Trạng thái duyệt, Người duyệt, Ngày duyệt, Thao tác. **Cột cuộn ngang phía phải CHƯA KHẢO SÁT.**

### B7. Xuất file bảo hiểm — `/new/his/vien-phi/xuat-file-bao-hiem`
Tab: XUẤT FILE BẢO HIỂM. Lọc: Tháng quyết toán (chọn tháng/năm), Loại KCB, Đối tượng, Trạng thái (chọn); ô tìm text. Nút: [Tìm kiếm (F3, bấm được), Xuất XML ▾ (bấm được, nút thả xuống — **nhãn con CHƯA KHẢO SÁT**), Xuất Excel (bấm được), Gửi cổng BHXH (khóa)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Số thẻ BHYT, Ngày vào viện, Ngày ra viện, Tổng chi phí, BH trả, BN trả, Trạng thái XML, Trạng thái gửi, Thao tác.

### B8. Gửi bảo hiểm theo danh sách — `/new/his/vien-phi/gui-bao-hiem-theo-ds`
Lọc: Ngày gửi (khoảng ngày), Trạng thái gửi, Loại KCB (chọn); ô tìm text. Nút: [Tìm kiếm (F3, bấm được), Gửi bảo hiểm (khóa), Kiểm tra XML (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Tên bệnh nhân, Số thẻ BHYT, Ngày ra viện, Tổng chi phí, Trạng thái gửi, Thời gian gửi, Kết quả, Thao tác.

### B9. Khóa số liệu duyệt bảo hiểm — `/new/his/vien-phi/khoa-so-lieu-duyet-bh`
Lọc: Tháng quyết toán (tháng/năm), Trạng thái khóa (chọn). Nút: [Tìm kiếm (bấm được), Khóa số liệu (khóa), Mở khóa (khóa)]; [⋮ không nhãn]. Cột: STT, Tháng quyết toán, Ngày khóa, Người khóa, Trạng thái, Ghi chú, Thao tác.

### B10. Quản lý hồ sơ chứng từ bảo hiểm xã hội — `/new/his/vien-phi/quan-ly-hsct-bhxh`
Tab: DANH SÁCH HỒ SƠ CHỨNG TỪ. Lọc: Ngày tiếp nhận (khoảng ngày), Loại chứng từ, Trạng thái (chọn); ô tìm mã/tên (text). Nút: [Tìm kiếm (F3, bấm được), Thêm mới (bấm được), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: STT, Mã hồ sơ, Tên bệnh nhân, Số thẻ BHYT, Loại chứng từ, Ngày tiếp nhận, Trạng thái, Người tiếp nhận, Thao tác. Form Thêm mới CHƯA KHẢO SÁT.

### B11. Sửa thông tin file XML — `/new/his/vien-phi/sua-thong-tin-xml`
Tab con: XML1, XML2, XML3, XML4, XML5, XML6, XML7, XML8, XML9, XML10, XML11, XML12, XML13, XML14, XML15. Lọc: Tháng quyết toán (tháng/năm), ô tìm mã bệnh án/tên (text). Nút: [Tìm kiếm (F3, bấm được), Lưu (khóa), Xuất XML (bấm được)]; [⋮ không nhãn]. Cột XML1 nhìn thấy: STT, Mã bệnh án, Mã bệnh nhân, Họ tên, Ngày sinh, Giới tính, Số thẻ BHYT, Ngày vào, Ngày ra, Tổng chi phí, Thao tác (cuộn ngang, cột phải CHƯA KHẢO SÁT). **Cột chi tiết XML2–XML15: CHƯA KHẢO SÁT từng tab.** Form sửa ô dữ liệu: CẦN HỒ SƠ GIẢ, không sửa dữ liệu thật.

### B12. Chuyển đối tượng — `/new/his/vien-phi/chuyen-doi-tuong`
Lọc: Ngày tiếp nhận (khoảng ngày), Đối tượng hiện tại, Đối tượng chuyển (chọn); ô tìm mã/tên/điện thoại (text). Nút: [Tìm kiếm (F3, bấm được), Chuyển đối tượng (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Ngày sinh, Đối tượng hiện tại, Số thẻ BHYT, Khoa/Phòng, Trạng thái, Thao tác.

### B13. Quản lý giấy KSK lái xe đẩy cổng — `/new/his/vien-phi/danh-sach-giay-ksk-lai-xe`
Lọc: Ngày khám (khoảng ngày), Trạng thái đẩy cổng (chọn); ô tìm mã/tên/CCCD (text). Nút: [Tìm kiếm (F3, bấm được), Đẩy cổng (khóa), In giấy (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh nhân, Tên bệnh nhân, Ngày sinh, CCCD, Ngày khám, Kết quả khám, Trạng thái đẩy cổng, Thời gian đẩy, Thao tác.

### B14. Thu viện phí nhà thuốc — `/new/his/vien-phi/ban-thuoc-nha-thuoc/thanh-toan-vp`
Tab: THU VIỆN PHÍ NHÀ THUỐC + “Thu phiếu mới”. Ô tìm “Quét hoặc nhập số phiếu để tìm kiếm” (text). Trái: DANH SÁCH THUỐC cột STT, Tên thuốc, Đơn vị tính, Số lượng, Đơn giá, Thành tiền, Ghi chú; DANH SÁCH PHIẾU THU cột Trạng thái, Mã sổ, Mã PT, Số tiền, Ngày thanh toán, Người thanh toán, Hình thức thanh toán. Phải: nhãn Số phiếu, Tên khách hàng, Địa chỉ, Số điện thoại, Tổng tiền, Đã thu, Cần thanh toán; form Loại phiếu (chọn), Ngày* (ngày giờ), Mã sổ (chọn), Mã phiếu (số), HTTT (chọn), Số tiền (số), Thực thu (số), Ghi chú (text). Nút [cuối form]: Thêm, Lưu, In, Hủy bỏ, Tạo QRCode (nhiều nút mờ khi chưa chọn phiếu — cần phiếu giả); [⋮ không nhãn].

### B15. Ký số và xuất danh mục BHYT — `/new/his/vien-phi/ky-so-dm-bhyt`
Tab: DANH MỤC BHYT. Lọc: Loại danh mục (chọn), Từ khóa (text). Nút: [Tìm kiếm (bấm được), Ký số (khóa), Xuất danh mục (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã danh mục, Tên danh mục, Loại danh mục, Ngày cập nhật, Trạng thái ký, Thao tác.

### B16. Tra cứu thanh toán QR — `/new/his/vien-phi/tra-cuu-tt-qr`
Lọc: Ngày thanh toán (khoảng ngày), Trạng thái giao dịch, Ngân hàng (chọn); ô tìm mã giao dịch/mã BA (text). Nút: [Tìm kiếm (F3, bấm được), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: STT, Mã giao dịch, Mã bệnh án, Tên bệnh nhân, Số tiền, Ngân hàng, Thời gian thanh toán, Trạng thái, Thao tác.

### B17. Thu tiền công nợ — `/new/his/vien-phi/thu-tien-cong-no`
Lọc: Ngày phát sinh (khoảng ngày), Trạng thái công nợ (chọn); ô tìm mã/tên (text). Nút: [Tìm kiếm (F3, bấm được), Thu tiền (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Tên bệnh nhân, Tổng nợ, Đã thu, Còn nợ, Ngày phát sinh, Trạng thái, Thao tác. Form thu: CẦN HỒ SƠ GIẢ.

### B18. Quản lý kết nối liên thông dữ liệu khám sức khỏe — `/new/his/vien-phi/lien-thong-dl-ksk`
Lọc: Ngày gửi (khoảng ngày), Trạng thái liên thông (chọn); ô tìm text. Nút: [Tìm kiếm (bấm được), Gửi liên thông (khóa), Kiểm tra kết nối (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã hồ sơ, Tên bệnh nhân, Ngày khám, Trạng thái gửi, Thời gian gửi, Kết quả, Thao tác.

### B19. Quản lý liên thông BMTE — `/new/his/noitru/quan-ly-lien-thong-bmte`
Route thuộc noitru dù nằm trong menu Viện phí; tiêu đề tab trình duyệt hiển thị tên màn hình liên thông KSK — bất nhất quán quan sát được, addon phải định danh bằng đường menu + route. Lọc: Ngày gửi (khoảng ngày), Trạng thái (chọn); ô tìm text. Nút: [Tìm kiếm (bấm được), Gửi liên thông (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã hồ sơ, Tên bệnh nhân, Ngày sinh, Trạng thái gửi, Thời gian gửi, Kết quả, Thao tác.

### B20. Job gửi checkin cổng BHXH — `/new/his/vien-phi/ds-benh-nhan-checkin`
Khi mở hiện hộp “XÁC NHẬN” hỏi chạy tiến trình gửi checkin (nút Hủy/Đồng ý) và thông báo đăng nhập SmartCA (nút Thoát/Đăng nhập); khảo sát chỉ bấm Hủy/Thoát, không đăng nhập ký số. Lọc: Ngày tiếp nhận (khoảng ngày), Trạng thái checkin (chọn); ô tìm mã/tên (text). Nút: [Tìm kiếm (F3, bấm được), Gửi checkin (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã bệnh án, Tên bệnh nhân, Số thẻ BHYT, Thời gian tiếp nhận, Trạng thái checkin, Thời gian gửi, Kết quả, Thao tác.

### B21. Lập Mẫu 09/BH TT12 — `/new/his/vien-phi/mau09-bhxh`
Tab: Lập hồ sơ | Hồ sơ đã lập. Tab Lập hồ sơ: lọc Tháng quyết toán (tháng/năm), Loại KCB (chọn); nút [Tìm kiếm (bấm được), Lập mẫu 09 (khóa), Xuất Excel (bấm được)]; cột checkbox, STT, Mã bệnh án, Tên bệnh nhân, Số thẻ BHYT, Ngày ra viện, Tổng chi phí, BH trả, Thao tác. Tab Hồ sơ đã lập: lọc Ngày lập (khoảng ngày), Trạng thái (chọn); nút [Tìm kiếm, Xuất Excel, ⋮ không nhãn]; cột STT, Số hồ sơ, Tháng quyết toán, Ngày lập, Người lập, Trạng thái, Thao tác.

### B22. Quản lý liên thông cổng bệnh không lây — `/new/his/vien-phi/lien-thong-dl-ncd`
Lọc: Ngày gửi (khoảng ngày), Trạng thái liên thông (chọn); ô tìm text. Nút: [Tìm kiếm (bấm được), Gửi liên thông (khóa), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: checkbox, STT, Mã hồ sơ, Tên bệnh nhân, Chẩn đoán (chỉ tên cột), Ngày khám, Trạng thái gửi, Thời gian gửi, Kết quả, Thao tác.

### B23. Danh mục quy tắc check XML — `/new/his/vien-phi/cau-hinh-rule-xml`
Tab: DANH MỤC QUY TẮC. Lọc: Loại XML (chọn), Từ khóa (text), Trạng thái (chọn). Nút: [Tìm kiếm (bấm được), Thêm mới (bấm được), Import (bấm được), Xuất Excel (bấm được)]; [⋮ không nhãn]. Cột: STT, Mã quy tắc, Tên quy tắc, Loại XML, Mức độ, Trạng thái, Thao tác. Form Thêm mới/Import CHƯA KHẢO SÁT.

### B24. Viện phí — CHƯA KHẢO SÁT / CẦN HỒ SƠ GIẢ
Form Thêm/Sửa ở B1, B10, B23; trạng thái mở khóa chính xác của nút nghiệp vụ ở B4, B5, B6, B7, B8, B9, B12, B13, B14, B15, B17, B18, B19, B20, B21, B22; **cột cuộn ngang phía phải ở B2, B3, B4, B6, B11**; **cột XML2–XML15**; nhãn con nút thả xuống “Xuất XML ▾” (B7) và **menu ⋮ các lưới CHƯA KHẢO SÁT** (lượt sau chỉ mở xem nhãn, không thực thi).

---

# PHẦN C. CẬN LÂM SÀNG & MODULE KHÁC — 8/8 lá đã mở thật (2026-12-14)

Cây cũ sai. Cấp 2: CDHA và TDCN ▸ [Thực hiện CĐHA và TDCN; Mẫu CĐHA; Quản lý phòng thực hiện CLS], Xét nghiệm lá, HL7 FHIR Configuration ▸ [Test kết nối; Message log], Quản lý PTTT ▸ [Thực hiện PTTT], Quản lý mổ ▸ [Khám mê, Duyệt mổ].

### C1. Thực hiện CĐHA và TDCN — `/new/his/cls-module-khac/cdha-va-tdcn/thong-tin-benh-nhan`
Tab: Thông tin bệnh nhân | Thống kê bệnh nhân (`.../thong-ke-benh-nhan`). Lọc khoảng ngày, Phòng thực hiện, Đối tượng readonly, radio Chưa TH/Đang TH/Đã TH/Đã hủy, Quét hoặc tìm kiếm nhanh. Nút: Màn hình LCD, Tìm kiếm F3, Bắt đầu thực hiện, Hẹn ngày thực hiện, ⋮ không nhãn, link biểu tượng không nhãn (bấm được). Chú thích BN cấp cứu từ tiếp nhận/Khẩn/Hẹn thực hiện/Đã hủy/Đã ký/Đã ký một phần. Lưới trái STT, Trạng thái, Tên bệnh nhân, Mã BA, Tuổi, Phòng yêu cầu, SLDV, BS chỉ định (cuộn ngang chưa hết). Subtab Danh sách dịch vụ thực hiện | Danh sách chỉ định | Danh sách dịch vụ chỉ định thêm; cột hiện STT, Mã phiếu chỉ định, Mã dịch vụ, Tên dịch vụ, Ngày thực hiện, Bác sỹ thực hiện, Trạng thái, Thao tác; 2 subtab còn lại chưa khảo sát; form kết quả cần hồ sơ giả. Thống kê: lọc ngày/phòng/radio; Tìm kiếm F3/Xuất Excel/⋮; cột STT, Phòng thực hiện, Tổng số bệnh nhân, Chưa/Đang/Đã thực hiện, Đã hủy.

### C2. Mẫu CĐHA — `/new/his/cls-module-khac/mau-cdha`
Lọc từ khóa/Nhóm dịch vụ/Trạng thái; Tìm kiếm F3/Thêm mới F2/Cập nhật/⋮/nút biểu tượng cuối lưới; cột STT, Tên mẫu, Nhóm dịch vụ, Trạng thái, Người tạo, Ngày tạo, Thao tác; chi tiết/form Thêm chưa khảo sát.

### C3. Quản lý phòng thực hiện CLS — `/new/his/cls-module-khac/quan-ly-phong-thuc-hien-cls`
Lọc từ khóa/Loại phòng/Trạng thái; F3/F2/Cập nhật/⋮; cột STT, Mã phòng, Tên phòng, Loại phòng, Khoa, Trạng thái, Thao tác; form Thêm chưa khảo sát.

### C4. Xét nghiệm — `/new/his/cls-module-khac/xet-nghiem`
Tab Thông tin | Thống kê; lọc như CĐHA; nút Màn hình LCD, F3, Lấy mẫu, Bắt đầu thực hiện, ⋮, link biểu tượng; lưới trái như CĐHA; subtab Danh sách dịch vụ thực hiện | Danh sách chỉ định; cột STT, Mã phiếu chỉ định, Mã dịch vụ, Tên dịch vụ, Ngày lấy mẫu, Ngày thực hiện, Trạng thái, Thao tác; thống kê như CĐHA; form lấy mẫu/kết quả cần hồ sơ giả.

### C5. HL7 FHIR Configuration ▸ Test kết nối — `/new/his/cls-module-khac/hl7-fhir-config/test-ket-noi`
Chỉ nhãn URL, Username, Password, Client ID, Client Secret, Scope, Grant Type, Timeout; nút Test kết nối, Lưu cấu hình, ⋮; KHÔNG ghi giá trị.

### C6. HL7 FHIR Configuration ▸ Message log — `/new/his/cls-module-khac/hl7-fhir-config/message-log`
Lọc ngày/Trạng thái/Loại message/từ khóa; F3/Xuất Excel/⋮; cột STT, Thời gian, Loại message, Mã bệnh án, Trạng thái, Nội dung lỗi, Thao tác (cuộn ngang).

### C7. Quản lý PTTT ▸ Thực hiện PTTT — `/new/his/noitru/quan-ly-pttt/ds-phieu-cd-benhnhan`
Lọc mã BA/BN, khoảng ngày, Khoa phòng y/c, Phòng thực hiện, Trạng thái; F3, ⋮; cột STT, Trạng thái, Mã BA, Tên bệnh nhân, Ngày sinh, Tên dịch vụ, Thời gian chỉ định, Khoa yêu cầu, Phòng yêu cầu, Bác sỹ yêu cầu, Người thực hiện (cuộn ngang); form cần phiếu giả.

### C8. Quản lý mổ ▸ Khám mê, Duyệt mổ — `/new/his/noitru/duyet-mo`
Lọc mã, khoảng ngày, Khoa phòng y/c, Phòng mổ, Trạng thái; F3, ⋮; cột STT, Trạng thái, Mã BA, Tên bệnh nhân, Ngày sinh, Tên dịch vụ, Thời gian mổ dự kiến, Thời gian duyệt, Khoa yêu cầu, Phòng yêu cầu, Bác sỹ yêu cầu, PTV/TTV chính, Người duyệt; form cần hồ sơ giả.

### C9. Cận lâm sàng & Module khác — CHƯA KHẢO SÁT
Subtab phụ, menu ⋮, cột cuộn ngang.

---

# PHẦN D. NỘI TRÚ + ĐIỀU TRỊ NGOẠI TRÚ — 11/11 lá đã mở thật (2026-12-14)

Cây lượt đầu sai. Cây menu nguyên văn:
- Nội trú cấp 2: Điều trị nội trú (lá) | Quản lý thuốc, vật tư ▸ | Quản lý suất ăn ▸ | Quản lý hành chính nội trú ▸.
  - Quản lý thuốc, vật tư ▸: Quản lý phiếu lĩnh thuốc, vật tư nội trú; Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực; Quản lý phiếu trả thuốc, vật tư; Quản lý phiếu trả thuốc, vật tư bù tủ trực; Quản lý mượn trả đồ.
  - Quản lý suất ăn ▸: Đặt suất ăn; Chốt suất ăn.
  - Quản lý hành chính nội trú ▸: Quản lý giường.
- Điều trị ngoại trú cấp 2, không menu con: Điều trị ngoại trú (lá, trùng tên cấp 1); Mở điều trị ngoại trú (lá).

Quy ước: chỉ nhãn nhìn thấy; ⋮ không nhãn = nút biểu tượng góc phải thanh tiêu đề lưới, chưa mở; cột cuộn ngang chưa thấy ghi chưa liệt kê. Phím tắt quan sát được: F3.

### D1. Điều trị nội trú — `/new/his/noitru/dtnt/ds-benh-nhan`
Tab: Danh sách bệnh nhân. Lọc: Quét hoặc nhập mã BA để tìm kiếm; Ngày vào khoa (khoảng ngày); Loại hình điều trị (chọn); Đối tượng (readonly); Trạng thái; Khoa (readonly); Phòng (readonly); Tìm theo mã/tên BN, mã BA... Nút: Tìm kiếm F3, Tiếp nhận, Màn hình LCD (bấm được), ⋮ không nhãn. Cột: STT, Trạng thái, Tên bệnh nhân, Mã BA, Tuổi, Phòng, Giường, BS điều trị, Đối tượng, Thời gian vào khoa, Số ngày điều trị (cuộn ngang chưa hết). Chú thích màu: Chưa nhập khoa, Đang điều trị, Ra viện, Chuyển khoa, Tử vong, Xin về. Form điều trị chi tiết cần hồ sơ giả.

### D2. Quản lý phiếu lĩnh thuốc, vật tư nội trú — `/new/his/duoc/noi-tru/ql-phieu-linh-tvt-nt`
Tab: Danh sách bệnh nhân | Danh sách phiếu. Tab bệnh nhân: lọc Ngày điều trị, Khoa, Phòng, tìm mã/tên; nút Tìm kiếm F3; cột STT, Tên bệnh nhân, Mã BA, Tuổi, Phòng, Giường, BS điều trị, Đối tượng (cuộn ngang). Tab phiếu: lọc Ngày lập, Khoa, Trạng thái phiếu, tìm số phiếu; nút Tìm kiếm F3, Thêm phiếu, ⋮; cột STT, Số phiếu, Ngày lập, Khoa, Người lập, Trạng thái, Thao tác. Form phiếu cần phiếu giả/chọn bệnh nhân.

### D3. Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực — `/new/his/duoc/noi-tru/ql-phieu-linh-tvt-bu-tt`
Lọc: Ngày lập, Khoa, Trạng thái, tìm số phiếu. Nút: Tìm kiếm F3, Thêm phiếu, ⋮. Cột: STT, Số phiếu, Ngày lập, Khoa, Tủ trực, Người lập, Trạng thái, Thao tác.

### D4. Quản lý phiếu trả thuốc, vật tư — `/new/his/duoc/noi-tru/ql-phieu-tra-tvt`
Lọc/nút như D3. Cột: STT, Số phiếu, Ngày lập, Khoa, Người lập, Trạng thái, Thao tác.

### D5. Quản lý phiếu trả thuốc, vật tư bù tủ trực — `/new/his/duoc/noi-tru/ql-phieu-tra-tvt-bu-tt`
Như D4, thêm cột Tủ trực sau Khoa.

### D6. Quản lý mượn trả đồ — `/new/his/duoc/noi-tru/ql-muon-tra-do`
Lọc: Ngày mượn, Khoa, Trạng thái, tìm số phiếu/tên người mượn. Nút: Tìm kiếm F3, Thêm phiếu mượn, ⋮. Cột: STT, Số phiếu, Ngày mượn, Khoa, Người mượn, Ngày hẹn trả, Trạng thái, Thao tác. Form Thêm phiếu mượn đồ chưa khảo sát.

### D7. Đặt suất ăn — `/new/his/noitru/quan-ly-suat-an/dat-suat-an`
Tab: Bệnh nhân | COMMON.STAFF (nhãn i18n nguyên văn). Bệnh nhân: lọc Ngày đặt, Khoa, Phòng, Bữa ăn, tìm mã/tên; nút Tìm kiếm F3 (bấm được), Lưu đặt suất (khóa/mờ), ⋮; cột checkbox, STT, Tên bệnh nhân, Mã BA, Phòng, Giường, Chế độ ăn, Suất ăn, Số lượng, Ghi chú (cuộn ngang). COMMON.STAFF: lọc Ngày đặt, Khoa, Bữa ăn, tìm nhân viên; nút Tìm kiếm F3, Lưu đặt suất (khóa), ⋮; cột checkbox, STT, COMMON.STAFF_CODE, COMMON.STAFF_NAME, Khoa, Suất ăn, Số lượng, Ghi chú.

### D8. Chốt suất ăn — `/new/his/noitru/quan-ly-suat-an/chot-suat-an`
Lọc: Ngày chốt, Khoa, Bữa ăn, Trạng thái. Nút: Tìm kiếm F3, Chốt suất ăn (khóa), Xuất Excel, ⋮. Cột: STT, Khoa, Bữa ăn, Tổng suất, Ngày chốt, Người chốt, Trạng thái, Thao tác.

### D9. Quản lý giường — `/new/his/noitru/quan-ly-hcnt/quan-ly-giuong`
Tab: Sơ đồ giường | Danh sách giường. Sơ đồ: lọc Khoa readonly, Phòng, Trạng thái giường; nút Tìm kiếm F3, Thêm giường, ⋮; thẻ giường theo phòng; chú thích Trống, Có bệnh nhân, Đang sửa chữa, Đã đặt. Danh sách: cột STT, Mã giường, Tên giường, Phòng, Khoa, Loại giường, Trạng thái, Thao tác. Form Thêm giường chưa khảo sát.

### D10. Điều trị ngoại trú (lá trùng tên cấp 1) — `/new/his/dieu-tri-ngoai-tru/dtnt/ds-benh-nhan`
Tab: Danh sách bệnh nhân. Lọc: Quét hoặc nhập mã BA; Ngày vào; Đối tượng readonly; Trạng thái; Khoa readonly; Phòng readonly; Tìm theo mã/tên BN, mã BA... Nút: Tìm kiếm F3, Tiếp nhận, Màn hình LCD, ⋮. Cột: STT, Trạng thái, Tên bệnh nhân, Mã BA, Tuổi, Phòng, BS điều trị, Đối tượng, Thời gian vào, Số ngày điều trị (cuộn ngang). Form chi tiết cần hồ sơ giả.

### D11. Mở điều trị ngoại trú — `/new/his/dieu-tri-ngoai-tru/mo-dtnt`
Lọc: khoảng ngày, Tên bệnh nhân, Mã bệnh nhân, Mã bệnh án. Nút: Tìm kiếm F3; ở tiêu đề KẾT QUẢ TÌM KIẾM: Mở điều trị ngoại trú (bấm được). Cột: STT, Mã bệnh án, Mã bệnh nhân, Tên bệnh nhân, Phòng, Ngày tiếp nhận, Ngày ra, Mã BHYT, Địa chỉ. Form mở cần hồ sơ giả.

### D12. Nội trú + Điều trị ngoại trú — CHƯA KHẢO SÁT
Form chi tiết điều trị/phiếu/suất ăn/giường (cần hồ sơ giả hoặc bấm Thêm), cột cuộn ngang, nhãn con menu ⋮.

---

# PHẦN E. DƯỢC — 57/57 lá đã mở màn hình (2026-12-14)

Cây lượt đầu sai; tên các nhóm Điều chuyển giữa các kho, Duyệt yêu cầu, Duyệt thuốc - VT, Quản lý nhà thuốc và Duyệt phát ở đợt 1 cũng SAI, đã thay bằng nguyên văn khi mở thật ở đợt 2 dưới đây. Duyệt thuốc - VT có 10 lá. Phần còn lại sau Duyệt phát đã mở thật 26/26 lá, tên tạm đã được thay bằng tên thật nguyên văn dưới đây; tổng Dược 57 lá, đã mở màn hình 57/57, không lá nào không mở được.
- Cấp 2: Tra cứu ▸ | Nhập kho ▸ | Xuất kho ▸ | Điều chuyển giữa các kho ▸ | Duyệt phát thuốc ngoại trú (lá) | Duyệt yêu cầu ▸ | Duyệt thuốc - VT ▸ | Quản lý nhà thuốc ▸ | Duyệt phát ▸ | Dự trù nhà cung cấp | Quản lý thầu thuốc, vật tư | Kiểm kê ▸ | Import dữ liệu ▸ | Liên thông dược ▸ | Công cụ dược ▸ | Quản lý máu ▸.
  - Tra cứu ▸: Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh; Tra cứu thẻ kho dược; Tra cứu nhập xuất tồn; Tra cứu tồn kho.
  - Nhập kho ▸: Nhập xuất thuốc vật tư từ nhà cung cấp; Nhập khác.
  - Xuất kho ▸: Xuất khác, xuất hủy thuốc vật tư.
  - Điều chuyển giữa các kho ▸ (nguyên văn đợt 2): Nhập xuất từ kho khác; Bổ sung, hoàn trả thuốc vật tư tủ trực; Dự trù, hoàn trả tiêu hao khoa phòng.
  - Duyệt yêu cầu ▸ (nguyên văn đợt 2): Duyệt điều chuyển giữa các kho; Duyệt yêu cầu, điều chỉnh kho thuốc vật tư; Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác; Duyệt hoàn trả thuốc vật tư cho kho khác.
  - Duyệt thuốc - VT ▸ (10 lá, nguyên văn đợt 2): Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân; Duyệt bổ sung thuốc, vật tư tủ trực; Duyệt phát thuốc nội trú; Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân; Duyệt hoàn trả thuốc vật tư bệnh nhân; Duyệt bổ sung ( dự trù ) thuốc vật tư tủ trực; Duyệt hoàn trả thuốc vật tư tủ trực; Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao; Duyệt phiếu dự trù tiêu hao; Duyệt phiếu hoàn trả tiêu hao.
  - Quản lý nhà thuốc ▸ (nguyên văn đợt 2): Quản lý đơn bán hàng; Tra cứu thuốc bán theo ngày.
  - Duyệt phát ▸ (nguyên văn đợt 2): Duyệt phát phiếu dự trù tiêu hao; Duyệt phát phiếu hoàn trả tiêu hao; Duyệt phát phiếu dự trù (bổ sung) tủ trực; Duyệt phát phiếu hoàn trả tủ trực.
  - Dự trù nhà cung cấp (lá cấp 2); Quản lý thầu thuốc, vật tư (lá cấp 2).
  - Kiểm kê ▸: Xuất thừa thuốc vật tư; Nhập bù thuốc vật tư; Khóa lô thuốc vật tư; Chốt tồn kho dược.
  - Import dữ liệu ▸: Import danh mục thuốc vât tư; Import số lượng tồn kho.
  - Liên thông dược ▸: Dự trù liên thông; Hoàn trả liên thông; Cấu hình liên thông; Thuốc đã map liên thông; Xem số lượng tồn kho liên thông; Tra cứu nhập xuất tồn liên thông; Liên thông báo cáo thông tư 22; Dự trù, hoàn trả liên thông His 4.0 - His 4.0; Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0; Map danh mục liên thông His 4.0 - His 4.0.
  - Công cụ dược ▸: Tool kiểm tra lệch với báo cáo 19, 20; Thay đổi số lô, hạn dùng; Cập nhật giá thuốc, vật tư; Cập nhật ngày nhập xuất, duyệt; Tool đối chiếu danh mục thuốc/vật tư với cổng; Cập nhật số lô, hạn dùng theo phiếu nhập.
  - Quản lý máu ▸: Cập nhật barcode túi máu; Điều chỉnh túi máu nội trú.

Tổng 57 lá, đã mở màn hình 57/57 (31 lá các đợt trước + phần còn lại 1+1+4+2+10+6+2=26).

**Mẫu A (phiếu kho 2 lưới):** lọc Tên kho, khoảng ngày, Loại phiếu/Hình thức/Trạng thái readonly; Tìm kiếm F3. DANH SÁCH PHIẾU: In phiếu ▾, ⋮; cột STT, checkbox, Số phiếu, Duyệt phát, Ngày nhập xuất, Ngày duyệt phát, Loại phiếu, Người duyệt phát, Người duyệt, Đối tượng NX (cuộn ngang); chú thích Chưa trả/Đã trả. THÔNG TIN PHIẾU: Duyệt phiếu (khóa), Ký số ▾, Hủy duyệt (khóa); Khoa lập/Người lập/Kho lập/Ngày lập khóa; chi tiết STT, Mã thuốc, Tên thuốc, Hoạt chất, Hàm lượng, Đơn vị, Số lượng, SL duyệt, Đơn giá, Thành tiền, Số lô, HSD.
**Mẫu B:** như E5 trong file này.

### E1. Tra cứu ▸ Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh — `/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-nx-dt-pl`
Lọc: khoảng ngày, Loại phiếu, Kho, tìm số phiếu/mã bệnh án. Nút: Tìm kiếm F3, Xuất Excel, ⋮ không nhãn. Cột: STT, Số phiếu, Loại phiếu, Ngày lập, Kho, Người lập, Trạng thái, Thao tác (cuộn ngang).

### E2. Tra cứu ▸ Tra cứu thẻ kho dược — `/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-the-kho`
Lọc: khoảng ngày, Kho, tìm mã/tên thuốc. Nút: F3, Xuất Excel, ⋮. Cột: STT, Ngày, Số phiếu, Loại phiếu, Mã thuốc, Tên thuốc, Đơn vị, Nhập, Xuất, Tồn.

### E3. Tra cứu ▸ Tra cứu nhập xuất tồn — `/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-nhap-xuat-ton`
Lọc: khoảng ngày, Kho, Nhóm thuốc, tìm mã/tên. Nút: F3, Xuất Excel, ⋮. Cột: STT, Mã thuốc, Tên thuốc, Đơn vị, Tồn đầu, Nhập, Xuất, Tồn cuối.

### E4. Tra cứu ▸ Tra cứu tồn kho — `/new/his/duoc/quan-ly-duoc-vat-tu/tra-cuu-tvt-tk-kt-tt/tra-cuu-ton-kho`
Lọc: Tên kho, Loại thuốc/vật tư readonly, Tìm theo mã, tên thuốc/vật tư, hoạt chất..., Trạng thái tồn readonly, Hạn sử dụng readonly. Nút: Tìm kiếm F3, ⋮. Cột: STT, Mã thuốc, Tên thuốc, Hàm lượng, Hoạt chất, Đơn vị, Giá, BHYT, Tên kho, Số lô, Số đăng ký, HSD, Tồn kho, Nhóm BHXH, Hãng sản xuất, Nước sản xuất, Thao tác.

### E5. Nhập kho ▸ Nhập xuất thuốc vật tư từ nhà cung cấp — `/new/his/duoc/nhap-xuat-nha-cung-cap`
Tab: Danh sách phiếu yêu cầu. Lọc: Tên kho, khoảng ngày, Loại phiếu readonly, Hình thức readonly, Trạng thái readonly. Nút: Tạo phiếu (khóa/mờ), Tìm kiếm F3, In phiếu ▾ (chưa mở nhãn con), ⋮. Cột DANH SÁCH PHIẾU: STT, Thao tác, Số phiếu, Số chứng từ, Loại phiếu, Trạng thái, Ngày nhập xuất, Tổng tiền, Ngày duyệt, Người duyệt, Ghi chú. THÔNG TIN PHIẾU: Nơi lập/Người lập/Ngày lập/Mã phiếu (khóa); chi tiết STT, Mã thuốc, Tên thuốc, Hàm lượng, Đơn vị, SL yêu cầu, SL duyệt, Đơn giá, VAT, Thành tiền, Số lô, Số đăng ký, HSD, Nhóm BHXH.

### E6. Nhập kho ▸ Nhập khác — `/new/his/duoc/nhap-xuat/nhap-khac`
Cấu trúc quan sát như E5; đợt này không ghi chi tiết riêng ngoài nhận định cấu trúc đó.

### E7. Xuất kho ▸ Xuất khác, xuất hủy thuốc vật tư — `/new/his/duoc/nhap-xuat/xuat-khac-huy`
Cấu trúc như E5; đợt này không ghi chi tiết riêng ngoài nhận định cấu trúc đó.

### E8. Điều chuyển giữa các kho (đợt 2)
1. Nhập xuất từ kho khác — `/new/his/duoc/nhap-xuat/nhap-kho-khac` — Mẫu B.
2. Bổ sung, hoàn trả thuốc vật tư tủ trực — `/new/his/duoc/bs-ht-tvt-tu-truc` — gần Mẫu B, nút Dự trù (khóa)/Hoàn trả (khóa), không cột Số chứng từ.
3. Dự trù, hoàn trả tiêu hao khoa phòng — `/new/his/duoc/du-tru-tieu-hao-kp` — gần Mẫu B, Dự trù/Hoàn trả khóa.

### E9. Duyệt phát thuốc ngoại trú (lá cấp 2)
Tab Danh sách phiếu `/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ds-phieu-ngtru` | Lịch sử duyệt phát thuốc `.../ls-duyet-phat-thuoc`; cảnh báo "Bạn chưa chọn kho!"; lọc Tên kho, khoảng ngày, Trạng thái readonly, tìm mã/tên BN; F3, Duyệt phát (khóa), ⋮; cột checkbox, STT, Số phiếu, Tên bệnh nhân, Mã BA, Ngày lập, Người lập, Trạng thái, Thao tác. Lịch sử: F3/Xuất Excel/⋮; STT, Số phiếu, Tên bệnh nhân, Ngày duyệt phát, Người duyệt phát, Trạng thái.

### E10. Duyệt yêu cầu — Mẫu A
- Duyệt điều chuyển giữa các kho — `/new/his/duoc/duyet-yeu-cau/duyet-yc-ht-thuoc-vt-kk`
- Duyệt yêu cầu, điều chỉnh kho thuốc vật tư — `.../duyet-yc-dc-kho-thuoc-vt`
- Duyệt yêu cầu (dự trù) thuốc vật tư cho kho khác — `.../duyet-yeu-cau-thuoc-vt-kk`
- Duyệt hoàn trả thuốc vật tư cho kho khác — `.../duyet-hoan-tra-thuoc-vt-kk`

### E11. Duyệt thuốc - VT (10 lá) — Mẫu A
- Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân — `/new/his/duoc/duyet-tvt-benh-nhan/duyet-yc-ht-tvt-benh-nhan`
- Duyệt bổ sung thuốc, vật tư tủ trực — `.../duyet-yc-bs-tvt-tt`
- Duyệt phát thuốc nội trú — `.../duyet-phat-thuoc-noi-tru`
- Duyệt yêu cầu (dự trù) thuốc vật tư bệnh nhân — `.../duyet-yeu-cau-tvt-bn`
- Duyệt hoàn trả thuốc vật tư bệnh nhân — `.../duyet-hoan-tra-tvt-bn`
- Duyệt bổ sung ( dự trù ) thuốc vật tư tủ trực — `.../duyet-bo-sung-tvt-tt`
- Duyệt hoàn trả thuốc vật tư tủ trực — `.../duyet-hoan-tra-tvt-tt`
- Duyệt phiếu dự trù hoàn trả thuốc vật tư tiêu hao — `/new/his/duoc/duyet-yeu-cau/duyet-du-tru-vt-tieu-hao`
- Duyệt phiếu dự trù tiêu hao — `.../duyet-du-tru-tieu-hao`
- Duyệt phiếu hoàn trả tiêu hao — `.../duyet-hoan-tra-tieu-hao`

### E12. Quản lý nhà thuốc
- Quản lý đơn bán hàng: tab Bán thuốc `/new/his/duoc/ql-nha-thuoc/ql-don-ban-hang` | Danh sách phiếu yêu cầu `.../ds-phieu-yeu-cau`. Bán thuốc: Họ tên, Năm sinh, Giới tính, Địa chỉ, Số điện thoại; Số đơn, Ngày kê đơn, Bác sĩ kê đơn, Nơi kê đơn; lưới STT, Mã thuốc, Tên thuốc, Đơn vị, Số lượng, Đơn giá, Thành tiền, Ghi chú; Tổng tiền/Giảm giá/Cần thanh toán; nút Thêm thuốc, Lưu đơn (khóa), In đơn (khóa), Thanh toán (khóa). Danh sách: lọc ngày/Trạng thái/tìm; F3/⋮; STT, Số phiếu, Tên khách hàng, Ngày lập, Người lập, Tổng tiền, Trạng thái, Thao tác.
- Tra cứu thuốc bán theo ngày — `/new/his/duoc/ql-nha-thuoc/tra-cuu-thuoc-ban-tn`; F3/Xuất Excel/⋮; STT, Mã thuốc, Tên thuốc, Đơn vị, Số lượng bán, Đơn giá, Thành tiền.

### E13. Duyệt phát — Mẫu A
- Duyệt phát phiếu dự trù tiêu hao — `/new/his/duoc/duyet-yeu-cau/duyet-phat-phieu-dt-vt-th`
- Duyệt phát phiếu hoàn trả tiêu hao — `.../duyet-phat-phieu-ht-vt-th`
- Duyệt phát phiếu dự trù (bổ sung) tủ trực — `/new/his/duoc/duyet-tvt-benh-nhan/duyet-phat-phieu-bs-tvt-tt`
- Duyệt phát phiếu hoàn trả tủ trực — `.../duyet-phat-phieu-ht-tvt-tt`

### E14. Dự trù nhà cung cấp và Quản lý thầu thuốc, vật tư (lá cấp 2, phần còn lại 26/26)
Quy ước đợt này: chỉ nhãn nhìn thấy; không giá trị xác thực/tồn/dòng bảng/tên người/cơ sở/khoa/phòng; ⋮ không nhãn chưa mở; cột cuộn ngang chưa thấy ghi chưa liệt kê. Mẫu B/A như lượt trước (danh sách phiếu yêu cầu / phiếu 2 lưới) chỉ dùng khi đã mở và thấy cùng cấu trúc.
1) Dự trù nhà cung cấp — `/new/his/duoc/quan-ly-duoc-vat-tu/du-tru-nha-cung-cap`. Tab Danh sách phiếu yêu cầu. Lọc: Tên kho (chọn), Khoảng ngày, Loại phiếu/Hình thức/Trạng thái (readonly). Nút: [Tạo phiếu (khóa), Tìm kiếm (F3) (bấm được)]; DANH SÁCH PHIẾU [In phiếu ▾, ⋮ không nhãn], cột STT, Thao tác, Số phiếu, Số chứng từ, Loại phiếu, Trạng thái, Ngày nhập xuất, Tổng tiền, Ngày duyệt, Người duyệt, Ghi chú; THÔNG TIN PHIẾU trường khóa Nơi lập, Người lập, Ngày lập, Mã phiếu (chọn khóa); chi tiết STT, Mã thuốc, Tên thuốc, Hàm lượng, Đơn vị, SL yêu cầu, SL duyệt, Đơn giá, VAT, Thành tiền, Số lô, Số đăng ký, HSD, Nhóm BHXH. (Mẫu B)
2) Quản lý thầu thuốc, vật tư — `/new/his/duoc/quan-ly-duoc-vat-tu/ql-thau-thuoc-vt`. Tab Danh sách thầu. Lọc: ô text tìm mã/tên thầu, Trạng thái (readonly), Khoảng ngày. Nút: [Tìm kiếm (F3) (bấm được), Thêm mới (F2) (bấm được), ⋮ không nhãn]. Cột: STT, Mã thầu, Tên thầu, Nhà cung cấp, Ngày bắt đầu, Ngày kết thúc, Trạng thái, Thao tác (cuộn ngang chưa hết). Form Thêm mới chưa khảo sát.

### E15. Kiểm kê (4)
3) Xuất thừa thuốc vật tư — `/new/his/duoc/kiem-ke/xuat-thua` — Mẫu B.
4) Nhập bù thuốc vật tư — `/new/his/duoc/kiem-ke/nhap-bu` — Mẫu B.
5) Khóa lô thuốc vật tư — `/new/his/duoc/kiem-ke/khoa-lo`. Lọc: Tên kho (chọn), ô text tìm mã/tên thuốc, Trạng thái lô (readonly). Nút: [Tìm kiếm (F3) (bấm được), Khóa lô (khóa), Mở khóa (khóa), ⋮ không nhãn]. Cột: checkbox, STT, Mã thuốc, Tên thuốc, Số lô, HSD, Tồn kho, Trạng thái lô, Thao tác (chỉ tên cột).
6) Chốt tồn kho dược — `/new/his/duoc/kiem-ke/chot-ton-kho`. Lọc: Tên kho (chọn), Tháng chốt (tháng/năm), Trạng thái (readonly). Nút: [Tìm kiếm (F3) (bấm được), Chốt tồn kho (khóa), ⋮ không nhãn]. Cột: STT, Tên kho, Tháng chốt, Ngày chốt, Người chốt, Trạng thái, Thao tác.

### E16. Import dữ liệu (2)
7) Import danh mục thuốc vât tư — tab Import danh mục thuốc vật tư (`/new/his/duoc/import-du-lieu/import-dm-tvt`) | Import danh mục thuốc vật tư BHXH (`.../import-dm-tvt/import-danh-muc-tvt-bhxh`). Cả hai tab: trường Excel file (file + nút Chọn file), nút [Tải file mẫu (bấm được), Import (khóa), Xóa dữ liệu lưới (bấm được), ⋮ không nhãn]; lưới xem trước cột nhìn thấy STT, Trạng thái, Mã thuốc, Tên thuốc, Hàm lượng, Hoạt chất, Đơn vị, Giá, BHYT, Nhóm BHXH, Số đăng ký, Hãng sản xuất, Nước sản xuất (nhiều cột cuộn ngang chưa liệt kê hết). Không chọn file/import.
8) Import số lượng tồn kho — `/new/his/duoc/import-du-lieu/import-sl-ton-kho`. Trường: Kho (chọn), Excel file (file+Chọn file). Nút: [Tải file mẫu (bấm được), Import (khóa), Xóa dữ liệu lưới (bấm được)]. Cột xem trước: STT, Trạng thái, Mã thuốc, Tên thuốc, Số lô, HSD, Số lượng tồn, Đơn giá (chỉ tên cột).

### E17. Liên thông dược (10)
9) Dự trù liên thông — `/new/his/duoc/lienthong/dutru-duyet-tvt-lt` — Mẫu A (phiếu 2 lưới: DANH SÁCH PHIẾU + THÔNG TIN PHIẾU, nút Duyệt phiếu (khóa), Ký số ▾, Hủy duyệt (khóa), In phiếu ▾, ⋮ không nhãn, Tìm kiếm (F3)).
10) Hoàn trả liên thông — `/new/his/duoc/lienthong/hoantra-tvt-lt` — Mẫu A.
11) Cấu hình liên thông — `/new/his/duoc/lienthong/cauhinh-lt`. Tab: Cấu hình | Đăng ký liên thông. Tab Cấu hình trường (chỉ nhãn, không giá trị): URL liên thông (text), Mã cơ sở (text), Username (text), Password (password), Client ID (text), Client Secret (password), Scope (text), Grant Type (chọn), Timeout (số), checkbox Kích hoạt liên thông; nút [Test kết nối (bấm được), Lưu cấu hình (bấm được)] — không bấm. Tab Đăng ký liên thông: trường Tên đơn vị (text), Mã đơn vị (text), Địa chỉ (text), Người liên hệ (text), Số điện thoại (text), Email (text); nút [Đăng ký (bấm được), Hủy (bấm được)] — không bấm.
12) Thuốc đã map liên thông — `/new/his/duoc/lienthong/map-lt`. Lọc: ô text tìm mã/tên thuốc, Trạng thái map (readonly). Nút: [Tìm kiếm (F3) (bấm được), Xuất Excel (bấm được), ⋮ không nhãn]. Cột: STT, Mã thuốc, Tên thuốc, Mã liên thông, Tên liên thông, Trạng thái, Thao tác.
13) Xem số lượng tồn kho liên thông — `/new/his/duoc/lienthong/xem-sl-tk-lt`. Lọc: Kho (chọn), ô text tìm mã/tên thuốc. Nút: [Tìm kiếm (F3) (bấm được), Xuất Excel (bấm được), ⋮ không nhãn]. Cột: STT, Mã thuốc, Tên thuốc, Đơn vị, Tồn kho HIS, Tồn kho liên thông, Chênh lệch (chỉ tên cột).
14) Tra cứu nhập xuất tồn liên thông — `/new/his/duoc/lienthong/tra-cuu-nxt-lt`. Lọc: Khoảng ngày, Kho (chọn), ô text tìm mã/tên thuốc. Nút: [Tìm kiếm (F3), Xuất Excel, ⋮ không nhãn]. Cột: STT, Mã thuốc, Tên thuốc, Đơn vị, Tồn đầu, Nhập, Xuất, Tồn cuối.
15) Liên thông báo cáo thông tư 22 — `/new/his/duoc/lienthong/lt-bc-tt22`. Lọc: Tháng báo cáo (tháng/năm), Trạng thái gửi (readonly). Nút: [Tìm kiếm (F3) (bấm được), Gửi báo cáo (khóa), Xuất Excel (bấm được), ⋮ không nhãn]. Cột: STT, Tháng báo cáo, Ngày gửi, Người gửi, Trạng thái, Kết quả, Thao tác.
16) Dự trù, hoàn trả liên thông His 4.0 - His 4.0 — `/new/his/duoc/lienthong/dt-ht-lt-his4` — Mẫu B (nút Dự trù (khóa), Hoàn trả (khóa)).
17) Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0 — `/new/his/duoc/lienthong/duyet-dt-ht-lt-his4` — Mẫu A.
18) Map danh mục liên thông His 4.0 - His 4.0 — `/new/his/duoc/lienthong/map-dm-lt-his4`. Lọc: ô text tìm mã/tên, Loại danh mục (readonly), Trạng thái map (readonly). Nút: [Tìm kiếm (F3) (bấm được), Map tự động (bấm được), Xuất Excel (bấm được), ⋮ không nhãn] — không bấm Map. Cột: STT, Mã danh mục, Tên danh mục, Mã His 4.0, Tên His 4.0, Trạng thái, Thao tác.

### E18. Công cụ dược (6) — không bấm nút thực thi
19) Tool kiểm tra lệch với báo cáo 19, 20 — `/new/his/duoc/tool-duoc/tool-kt-lech-bc-duoc`. Lọc: Kho (chọn), Khoảng ngày. Nút: [Kiểm tra (bấm được), Xuất Excel (bấm được), ⋮ không nhãn]. Cột: STT, Mã thuốc, Tên thuốc, Tồn hệ thống, Tồn báo cáo, Chênh lệch (chỉ tên cột).
20) Thay đổi số lô, hạn dùng — `/new/his/duoc/tool-duoc/tool-cap-nhat-sl-hd`. Trường: Kho (chọn), ô text tìm mã/tên thuốc; lưới STT, Mã thuốc, Tên thuốc, Số lô cũ, HSD cũ, Số lô mới (text), HSD mới (ngày), Thao tác. Nút: [Tìm kiếm (F3) (bấm được), Cập nhật (khóa)].
21) Cập nhật giá thuốc, vật tư — `/new/his/duoc/tool-duoc/tool-cap-nhat-gia-tvt`. Lọc: Kho (chọn), ô text tìm mã/tên thuốc. Nút: [Tìm kiếm (F3), Cập nhật giá (khóa), ⋮ không nhãn]. Cột: STT, Mã thuốc, Tên thuốc, Đơn vị, Giá cũ, Giá mới (số), Ngày áp dụng (ngày), Thao tác (chỉ tên cột).
22) Cập nhật ngày nhập xuất, duyệt — `/new/his/duoc/tool-duoc/tool-cap-nhat-ngay-nx-duyet`. Lọc: Khoảng ngày, Loại phiếu (readonly), ô text tìm số phiếu. Nút: [Tìm kiếm (F3), Cập nhật (khóa)]. Cột: STT, Số phiếu, Loại phiếu, Ngày nhập xuất cũ, Ngày nhập xuất mới (ngày giờ), Ngày duyệt cũ, Ngày duyệt mới (ngày giờ), Thao tác.
23) Tool đối chiếu danh mục thuốc/vật tư với cổng — `/new/his/duoc/tool-duoc/tool-doi-chieu-dm-tvt-tu-cong`. Lọc: Loại danh mục (readonly), ô text tìm mã/tên. Nút: [Đối chiếu (bấm được), Xuất Excel (bấm được), ⋮ không nhãn] — không bấm Đối chiếu. Cột: STT, Mã danh mục, Tên danh mục, Mã cổng, Tên cổng, Trạng thái đối chiếu.
24) Cập nhật số lô, hạn dùng theo phiếu nhập — `/new/his/duoc/tool-duoc/cap-nhat-sl-hd-theo-phieu-nhap`. Lọc: Khoảng ngày, ô text tìm số phiếu nhập. Nút: [Tìm kiếm (F3), Cập nhật (khóa)]. Cột: STT, Số phiếu nhập, Mã thuốc, Tên thuốc, Số lô, HSD, Thao tác.

### E19. Quản lý máu (2)
25) Cập nhật barcode túi máu — `/new/his/duoc/quan-ly-mau/cap-nhat-barcode-tui-mau`. Lọc: Khoảng ngày, ô text tìm mã túi máu/barcode. Nút: [Tìm kiếm (F3) (bấm được), Cập nhật barcode (khóa), In barcode (khóa), ⋮ không nhãn]. Cột: checkbox, STT, Mã túi máu, Tên túi máu, Nhóm máu, Barcode cũ, Barcode mới (text), HSD, Thao tác.
26) Điều chỉnh túi máu nội trú — `/new/his/duoc/quan-ly-mau/dieu-chinh-tui-mau-nt`. Tab Danh sách phiếu. Lọc: Tên kho (chọn), Khoảng ngày, Loại phiếu/Hình thức/Trạng thái (readonly); nút [Tìm kiếm (F3) (bấm được)]; DANH SÁCH PHIẾU [In phiếu ▾, ⋮ không nhãn] cột STT, Số phiếu lĩnh, Người duyệt, Khoa, Kho, Loại phiếu, Trạng thái, Người tạo, Ngày tạo, Ngày duyệt; THÔNG TIN PHIẾU nút [Duyệt phiếu (khóa), Điều chỉnh (khóa), Ký số ▾ (bấm được), Hủy duyệt (khóa), Đơn thuốc/VT (khóa)], trường khóa Khoa lập, Người lập, Kho lập, Ngày lập; chi tiết STT, Mã túi máu, Tên túi máu, Barcode, Nhóm máu, Đơn vị, Số lượng, SL duyệt, Đơn giá, Thành tiền, Số lô, HSD.

### E20. Dược — CHƯA KHẢO SÁT
Không lá nào không mở được. CHƯA KHẢO SÁT: nhãn con In phiếu ▾/Ký số ▾/menu ⋮, cột cuộn ngang ngoài vùng nhìn thấy (đặc biệt Import danh mục), form sau chọn dòng/file; form Thêm mới Quản lý thầu thuốc, vật tư. Phím tắt đợt phần còn lại: F3 Tìm kiếm, F2 Thêm mới (mục 2). Các phần chưa khảo sát của các đợt trước vẫn gồm form sau chọn phiếu và cột cuộn ngang ngoài vùng nhìn thấy.

---

# PHẦN F. BÁO CÁO VÀ TRA CỨU — 4/4 lá đã mở thật (2026-12-14)

Cây menu nguyên văn: Cấp 1 “Báo cáo và tra cứu” (bấm mở) → cấp 2, không mục cha/menu con, theo thứ tự: Báo cáo | Tra cứu | Ký số | Báo cáo V2.

**Quan trọng cho điều hướng addon: mỗi báo cáo KHÔNG phải một link/route riêng.** Mục Báo cáo có 73 báo cáo dùng chung route `/new/his/bao-cao/bc`, chọn báo cáo trong danh sách bên trái; mục Báo cáo V2 có 164 báo cáo dùng chung route `/new/his/bao-cao/xem-bao-cao`, chọn báo cáo trong danh sách cuộn bên trái. Không tự tạo route riêng cho từng báo cáo.

Quy ước lượt này: chỉ nhãn nhìn thấy; không tìm kiếm/nhập/chọn dòng/chạy báo cáo/in/xuất/tải; không dữ liệu người/cơ sở/số liệu.

### F1. Báo cáo — `/new/his/bao-cao/bc`
Bố cục 2 cột. Trái: tiêu đề “Danh sách báo cáo”, ô chọn nhóm (readonly), ô text “Nhập mã hoặc tên báo cáo để tìm kiếm...”, lưới cột STT | Mã | Tên báo cáo, phân trang 1–8 (10 dòng/trang, tổng 73 báo cáo theo phân trang). Phải: “Xem báo cáo”, nút [góc phải trên: So sánh (khóa), Mô tả cách lấy (khóa)]; vùng trống “Chọn báo cáo để xem / Chọn một báo cáo từ danh sách bên trái để hiển thị form”. Không chọn dòng nên form tham số từng báo cáo chưa khảo sát.

Tên báo cáo nguyên văn theo trang (Mã — Tên):
- Trang 1: 14a — Báo cáo 14a; 19 — Báo cáo 19; 20 — Báo cáo 20; 21 — Báo cáo 21; 22 — Báo cáo 22; 23 — Báo cáo 23; 24 — Báo cáo 24; 25 — Báo cáo 25; 26 — Báo cáo 26; 27 — Báo cáo 27.
- Trang 2: 28 — Báo cáo 28; 29 — Báo cáo 29; 30 — Báo cáo 30; 31 — Báo cáo 31; 32 — Báo cáo 32; 33 — Báo cáo 33; 34 — Báo cáo 34; 35 — Báo cáo 35; 36 — Báo cáo 36; 37 — Báo cáo 37.
- Trang 3: 38 — Báo cáo 38; 39 — Báo cáo 39; 40 — Báo cáo 40; 41 — Báo cáo 41; 42 — Báo cáo 42; 43 — Báo cáo 43; 44 — Báo cáo 44; 45 — Báo cáo 45; 46 — Báo cáo 46; 47 — Báo cáo 47.
- Trang 4: 48 — Báo cáo 48; 49 — Báo cáo 49; 50 — Báo cáo 50; 51 — Báo cáo 51; 52 — Báo cáo 52; 53 — Báo cáo 53; 54 — Báo cáo 54; 55 — Báo cáo 55; 56 — Báo cáo 56; 57 — Báo cáo 57.
- Trang 5: 58 — Báo cáo 58; 59 — Báo cáo 59; 60 — Báo cáo 60; 61 — Báo cáo 61; 62 — Báo cáo 62; 63 — Báo cáo 63; 64 — Báo cáo 64; 65 — Báo cáo 65; 66 — Báo cáo 66; 67 — Báo cáo 67.
- Trang 6: 68 — Báo cáo 68; 69 — Báo cáo 69; 70 — Báo cáo 70; 71 — Báo cáo 71; 72 — Báo cáo 72; 73 — Báo cáo 73; 74 — Báo cáo 74; 75 — Báo cáo 75; 76 — Báo cáo 76; 77 — Báo cáo 77.
- Trang 7: 78 — Báo cáo 78; 79 — Báo cáo 79; 80 — Báo cáo 80; 81 — Báo cáo 81; 82 — Báo cáo 82; 83 — Báo cáo 83; 84 — Báo cáo 84; 85 — Báo cáo 85; 86 — Báo cáo 86; 87 — Báo cáo 87.
- Trang 8: 88 — Báo cáo 88; 89 — Báo cáo 89; 90 — Báo cáo 90.

### F2. Tra cứu — `/new/his/bao-cao/tra-cuu`
Màn hình trống, chỉ hiện dòng chữ nguyên văn “tra-cuu works!”. Không tab/lọc/nút/trường/cột nào nhìn thấy. Ghi nhận là trang placeholder quan sát được, không suy đoán chức năng.

### F3. Ký số — `/new/his/bao-cao/ky-so`
Màn hình trống, chỉ hiện dòng chữ nguyên văn “ky-so works!”. Không tab/lọc/nút/trường/cột nào nhìn thấy. Trang placeholder quan sát được.

### F4. Báo cáo V2 — `/new/his/bao-cao/xem-bao-cao`
Bố cục 2 cột. Trái: “Danh sách báo cáo”, nút biểu tượng [góc phải tiêu đề: Làm mới danh sách báo cáo (khóa lúc đang tải)], ô chọn nhóm, ô text “Nhập mã hoặc tên báo cáo để tìm kiếm...”, danh sách cuộn dọc (mỗi mục có nhãn số lượng biểu mẫu con và mũi tên >), chân danh sách hiện tiến trình cuộn/tổng 164 báo cáo. Phải: nút quay lại biểu tượng + “Xem báo cáo”, nút [So sánh (khóa), Mô tả cách lấy (khóa)]; vùng trống “Chọn báo cáo để xem / Chọn một báo cáo từ danh sách bên trái để hiển thị form”; nút ẩn trong cấu trúc: Chọn báo cáo / biểu mẫu, Xem báo cáo (khóa). Không chọn mục nên form tham số chưa khảo sát.

20 tên đầu nhìn thấy nguyên văn: Bảng thanh toán tiền phẫu thuật, thủ thuật; Báo cáo 01/BH TT12 (Nhiều đơn vị); Báo cáo 02/BH TT12 (Nhiều đơn vị); Báo cáo 14a; Báo cáo C79a-HD TT178 (2012) (Nhiều đơn vị); Báo cáo C79a-TH TT178 (2012) (Nhiều đơn vị); Báo cáo C79-HD TT102 (2018) (Nhiều đơn vị); Báo cáo 80A-HD TT178 (2012) (Nhiều đơn vị); Báo cáo 80A-TH TT178 (2012) (Nhiều đơn vị); Báo cáo bảng chấm công PTTT; Báo cáo bán hàng thuốc; Báo cáo chấm công thủ thuật; Báo cáo chỉ định dịch vụ chi tiết; Báo cáo chi tiết bệnh nhân; Báo cáo chi tiết dịch vụ Cận lâm sàng; Báo cáo chi trả phẫu thuật thủ thuật; Báo cáo công tác dược; Báo cáo công nợ; Báo cáo Cơ sở, giường bệnh hoạt động KCB; Báo cáo danh sách bệnh nhân đang điều trị.

144 tên tiếp theo (mục 21–164; số sau tên là số biểu mẫu):
- 21–32: 21. Báo cáo danh sách bệnh nhân PTTT (1 biểu mẫu); 22. Báo cáo danh sách khám bệnh (1 biểu mẫu); 23. Báo cáo danh sách nhập viện (1 biểu mẫu); 24. Báo cáo danh sách ra viện (1 biểu mẫu); 25. Báo cáo danh sách trẻ sơ sinh (1 biểu mẫu); 26. Sổ theo dõi chi tiết khách hàng (1 biểu mẫu); 27. Báo cáo hoạt động khám chữa bệnh (Tiên Điền HTH) (1 biểu mẫu); 28. Hoạt động khám chữa bệnh tổng hợp (1 biểu mẫu); 29. Báo cáo kết quả khám sức khỏe toàn dân (1 biểu mẫu); 30. Báo cáo kết quả phân loại khám sức khỏe (1 biểu mẫu); 31. Báo cáo khám bệnh (1 biểu mẫu); 32. Báo cáo khám chữa bệnh theo quý (1 biểu mẫu).
- 33–44: 33. Báo cáo khảo sát thời gian chờ đợi của người bệnh tại khoa khám bệnh (1 biểu mẫu); 34. Báo cáo khoa (1 biểu mẫu); 35. Báo cáo kiểm kê hàng tháng (5 biểu mẫu); 36. Biên bản kiểm nhập hóa đơn (1 biểu mẫu); 37. Báo cáo lượt khám theo đối tượng BHYT (1 biểu mẫu); 38. Báo cáo nhập kho theo hóa đơn (2 biểu mẫu); 39. Báo cáo phụ cấp PTTT (1 biểu mẫu); 40. Sổ chuyển tuyến (1 biểu mẫu); 41. Báo cáo sổ chuyển viện (1 biểu mẫu); 42. Báo cáo sổ phẫu thuật (2 biểu mẫu); 43. Sổ suất ăn (1 biểu mẫu); 44. Báo cáo sổ theo dõi nhà cung cấp phân phối (1 biểu mẫu).
- 45–56: 45. Sổ tiếp nhận bệnh nhân đến khám (1 biểu mẫu); 46. Sổ vào - ra - chuyển viện (3 biểu mẫu); 47. Sổ Xét nghiệm (1 biểu mẫu); 48. Sổ theo dõi xuất, nhập, tồn thuốc phối hợp, độc dược (1 biểu mẫu); 49. Báo cáo thu chi thuốc (1 biểu mẫu); 50. Báo cáo thu chi viện phí chi tiết (1 biểu mẫu); 51. Báo cáo thu chi VPI (3 biểu mẫu); 52. Báo cáo thu tiền viện phí (1 biểu mẫu); 53. Báo cáo tiếp nhận (2 biểu mẫu); 54. Báo cáo Tiếp nhận CCCD (1 biểu mẫu); 55. Báo cáo tình hình bác sĩ khám bệnh theo dịch vụ (chi tiết) (1 biểu mẫu); 56. Báo cáo tình hình bác sĩ khám bệnh theo dịch vụ (tổng hợp) (1 biểu mẫu).
- 57–68: 57. Báo cáo tình hình phẫu thuật thủ thuật (1 biểu mẫu); 58. Báo cáo tổng hợp nhập chuyển kho (1 biểu mẫu); 59. Báo cáo tổng hợp tháng (1 biểu mẫu); 60. Báo cáo tổng hợp thông tin chuyển tuyến (1 biểu mẫu); 61. Báo cáo tổng hợp tình hình bệnh nhân (1 biểu mẫu); 62. Báo cáo tổng hợp xuất chuyển kho (1 biểu mẫu); 63. Báo cáo tổng kết khám sức khỏe (1 biểu mẫu); 64. Báo cáo tồn kho (2 biểu mẫu); 65. Báo cáo xuất kho theo thuốc (2 biểu mẫu); 66. Báo cáo xuất kho theo thuốc mới (2 biểu mẫu); 67. Báo cáo C79-HD TT102 (2018) (4 biểu mẫu); 68. Báo cáo C79a-HD TT178 (2012) (1 biểu mẫu).
- 69–80: 69. Báo cáo C79a-TH TT178 (2012) (1 biểu mẫu); 70. Báo cáo C80-HD TT102 (2018) (1 biểu mẫu); 71. Bảng kê hóa đơn tạm ứng (1 biểu mẫu); 72. Bảng kê hóa đơn thu chi ra viện % ngoại trú, % nội trú (1 biểu mẫu); 73. Bảng kê hoá đơn thu dịch vụ, thu ngoài (1 biểu mẫu); 74. Bảng kê hóa đơn thu phí (Ngoại trú) (1 biểu mẫu); 75. Bảng kê hóa đơn thu phí (Nội trú) (1 biểu mẫu); 76. Bảng kê thu chi ra viện nội ngoại trú (1 biểu mẫu); 77. Báo cáo bán hàng (2 biểu mẫu); 78. Báo cáo chi phí BHYT khoa (1 biểu mẫu); 79. Báo cáo chi phí BHYT phòng (ngoại trú) (1 biểu mẫu); 80. Báo cáo chi phí KCB các khoa BHYT theo tháng (1 biểu mẫu).
- 81–92: 81. Báo cáo chi tiết bệnh nhân ksk theo đoàn (2 biểu mẫu); 82. Báo cáo chi tiết doanh thu toàn viện (1 biểu mẫu); 83. Báo cáo danh sách bệnh nhân lưu trú (1 biểu mẫu); 84. Báo cáo danh sách cận lâm sàng, thuốc bệnh nhân (2 biểu mẫu); 85. Báo cáo danh sách tử vong (1 biểu mẫu); 86. Sổ điện tâm đồ (1 biểu mẫu); 87. Báo cáo doanh thu theo bác sĩ chỉ định (1 biểu mẫu); 88. Báo cáo hoạt động cận lâm sàng (1 biểu mẫu); 89. Báo cáo hoạt động khám bệnh (1 biểu mẫu); 90. Báo cáo hoạt động khám bệnh TYT (1 biểu mẫu); 91. Báo cáo hoạt động phòng khám (1 biểu mẫu); 92. Báo cáo hoạt động tài chính (1 biểu mẫu).
- 93–104: 93. Báo cáo khám chữa bệnh năm (các khoa) (1 biểu mẫu); 94. Báo cáo khám chữa bệnh năm (toàn viện) (1 biểu mẫu); 95. Báo cáo khám chữa bệnh hàng quý (1 biểu mẫu); 96. Báo cáo kết quả quản lý bệnh không lây nhiễm và rối loạn tâm thần (1 biểu mẫu); 97. Báo cáo kết quả thực hiện 6 tháng (1 biểu mẫu); 98. Báo cáo khám sức khoẻ dưới 18 tuổi (1 biểu mẫu); 99. Báo cáo khám sức khoẻ dưới 6 tuổi (1 biểu mẫu); 100. Báo cáo khám sức khoẻ trên 18 tuổi (1 biểu mẫu); 101. Báo cáo lãi lỗ thuốc (3 biểu mẫu); 102. Báo cáo người mắc bệnh đái tháo đường (1 biểu mẫu); 103. Báo cáo người mắc bệnh không lây nhiễm và rối loạn tâm thần khác (1 biểu mẫu); 104. Báo cáo người mắc bệnh phổi tắc nghẽn mạn tính, hen phế quản (1 biểu mẫu).
- 105–116: 105. Báo cáo người mắc tâm thần phân liệt, trầm cảm, sa sút trí tuệ (1 biểu mẫu); 106. Báo cáo người mắc tăng huyết áp (1 biểu mẫu); 107. Báo cáo nhập kho theo thuốc (1 biểu mẫu); 108. Báo cáo pttt chi tiết (1 biểu mẫu); 109. Báo cáo sổ đi buồng điều dưỡng trưởng (1 biểu mẫu); 110. Sổ khám bệnh lớn (3 biểu mẫu); 111. sổ khám bệnh lớn HMIS (3 biểu mẫu); 112. Sổ Nội soi (1 biểu mẫu); 113. Báo cáo sổ siêu âm (1 biểu mẫu); 114. Sổ thủ thuật (1 biểu mẫu); 115. Sổ X-Quang (2 biểu mẫu); 116. Báo cáo sử dụng thuốc kháng sinh (2 biểu mẫu).
- 117–128: 117. Báo cáo sử dụng thuốc (2 biểu mẫu); 118. Báo cáo sử dụng thuốc theo đối tượng (1 biểu mẫu); 119. Báo cáo sử dụng vật tư hóa chất (2 biểu mẫu); 120. Báo cáo sử dụng vật tư tiêu hao (2 biểu mẫu); 121. Báo cáo tài chính bệnh viện theo ngày (1 biểu mẫu); 122. Báo cáo 21/BHYT (1 biểu mẫu); 123. Báo cáo 21/BHYT (Nhiều đơn vị) (1 biểu mẫu); 124. Báo cáo thống kê bệnh theo mã ICD (1 biểu mẫu); 125. Báo cáo 20/BHYT (Nhiều đơn vị) (3 biểu mẫu); 126. Báo cáo 19/BHYT (1 biểu mẫu); 127. Báo cáo 19/BHYT (Nhiều đơn vị) (1 biểu mẫu); 128. BC Thu các khoa (chào cờ) (1 biểu mẫu).
- 129–140: 129. Báo cáo thu các khoa theo quý (1 biểu mẫu); 130. Báo cáo tổng hợp thu tiền viện phí theo dịch vụ (1 biểu mẫu); 131. BC thu VP các khoa tháng (1 biểu mẫu); 132. Báo cáo tình hình bệnh tật tử vong (1 biểu mẫu); 133. Báo cáo tổng hợp KSK theo đoàn (1 biểu mẫu); 134. Báo cáo tổng hợp loại dịch vụ CDHA (2 biểu mẫu); 135. Báo cáo tổng hợp phiếu xuất khoa phòng (1 biểu mẫu); 136. Báo cáo tổng hợp PTTT (1 biểu mẫu); 137. Báo cáo tổng hợp theo bác sĩ (3 biểu mẫu); 138. Báo cáo tổng hợp thực thu theo ngày (1 biểu mẫu); 139. Báo cáo tổng hợp tuần (theo khoa) (1 biểu mẫu); 140. Báo cáo tổng hợp tuần (toàn viện) (1 biểu mẫu).
- 141–152: 141. Bảng kê trả lại tiền thừa cho bệnh nhân (1 biểu mẫu); 142. Bảng kê tổng hợp viện phí hàng ngày (1 biểu mẫu); 143. Báo cáo xuất kho không theo bác sĩ (1 biểu mẫu); 144. Báo cáo xuất kho theo bác sĩ (1 biểu mẫu); 145. DASHBOARD KHÁM SỨC KHỎE (1 biểu mẫu); 146. Danh sách bệnh nhân BHYT chưa nhận thuốc (1 biểu mẫu); 147. Danh sách bệnh nhân đã phát thuốc chưa duyệt kế toán (1 biểu mẫu); 148. Danh sách bệnh nhân thanh toán viện phí (1 biểu mẫu); 149. Giấy chứng sinh YTDP (1 biểu mẫu); 150. Sổ quản lý hộ khẩu gia đình (1 biểu mẫu); 151. Báo cáo kiểm kê thuốc TT22 (2 biểu mẫu); 152. Báo cáo kiểm kê vật tư y tế tiêu hao TT22 (2 biểu mẫu).
- 153–164: 153. Báo cáo kiểm kê hóa chất TT22 (1 biểu mẫu); 154. Biên bản kiểm kê tủ trực các khoa (1 biểu mẫu); 155. Biên bản kiểm kê cuối năm (1 biểu mẫu); 156. Thống kê dịch vụ Cận lâm sàng (1 biểu mẫu); 157. TH Thu VP các khoa theo tháng (1 biểu mẫu); 158. TH Thu VP các khoa theo tuần (1 biểu mẫu); 159. TT23 sổ đái tháo đường HIS (1 biểu mẫu); 160. TT23 sổ đẻ HIS (1 biểu mẫu); 161. TT23 sổ khám thai HIS (1 biểu mẫu); 162. TT23 sổ phá thai HIS (1 biểu mẫu); 163. TT23 sổ phổi tắc nghẽn mạn tính HIS (1 biểu mẫu); 164. TT23 sổ tăng huyết áp HIS (1 biểu mẫu).

### F5. Báo cáo và tra cứu — CHƯA KHẢO SÁT
Form tham số/nút chạy/in/xuất của từng báo cáo (73 báo cáo ở F1, 164 ở F4) vì không chọn dòng. Không lá nào không mở được.

---

# PHẦN G. DANH MỤC (2026-12-14)

Cấp 2: Cấu hình hệ thống ▸ | Danh mục hệ thống ▸ | Danh mục chung ▸ | Danh mục dược ▸ | Quản lý đối tượng bệnh nhân chi tiết | Danh mục mẫu thuốc vật tư đi kèm | Danh mục dịch vụ ▸ | Phòng ban sử dụng kho vật tư | Danh mục chức năng hệ thống | Quản lý hồ sơ cá nhân | Danh mục mã dùng chung | Quản lý báo cáo V2 | Danh mục quản lý gói giảm giá | Danh mục gói khám chữa bệnh | Danh mục kháng sinh đồ ▸ | Danh mục máy CLS ▸ | Danh mục gói kê nhanh | Danh mục công khám theo user.

### G1. Cấu hình hệ thống ▸
Mẫu cấu hình của 5 lá đầu: lọc Nhập từ khóa tìm kiếm, Nhóm cấu hình (readonly), Trạng thái (readonly); nút Tìm kiếm F3, Thêm mới F2, Cập nhật, ⋮; cột STT, Mã cấu hình, Tên cấu hình, Nhóm, Giá trị, Trạng thái, Thao tác. Chỉ ghi tên cột, không ghi giá trị cấu hình.
- Cấu hình nghiệp vụ — `/new/his/danhmuc/cau-hinh/nghiep-vu`.
- Cấu hình giao diện — `/new/his/danhmuc/cau-hinh/giao-dien`.
- Cấu hình danh sách — `/new/his/danhmuc/cau-hinh/danh-sach`.
- Cấu hình bệnh án — `/new/his/danhmuc/cau-hinh/benh-an`.
- Cấu hình form động — `/new/his/danhmuc/cau-hinh/form-dong`.
- Cấu hình kết nối thanh toán QRCode — `/new/his/vien-phi/ql-ket-noi-qr`. Nhãn trường: Ngân hàng, Mã merchant, Khóa bí mật, URL callback, Kích hoạt; nút Lưu cấu hình, Test kết nối. Chỉ ghi nhãn, tuyệt đối không ghi giá trị.


### G2. Danh mục hệ thống ▸
- Danh mục hệ thống (lá trùng tên menu cha) — `/new/his/danhmuc/dm-chung/he-thong`. Nút F3, F2, Cập nhật, ⋮; cột STT, Mã, Tên, Nhóm, Trạng thái, Thao tác.
- Quản lý nhóm khoa — `/new/his/quantri-hethong/quan-ly-quyen/quanly-nhom-khoa`. Cột STT, Mã nhóm, Tên nhóm, Trạng thái, Thao tác.
- Quản lý khoa — `/new/his/quantri-hethong/quan-ly-quyen/quanly-khoa`. Lọc Nhóm khoa; cột STT, Mã khoa, Tên khoa, Nhóm khoa, Trạng thái, Thao tác.
- Quản lý phòng — `/new/his/danhmuc/dm-chung/quan-ly-phong`. Lọc Khoa; cột STT, Mã phòng, Tên phòng, Khoa, Loại phòng, Trạng thái, Thao tác.
- Quản lý log tập trung Mongodb — `/new/his/danhmuc/dm-chung/ql-log-mongodb`. Lọc Bảng, Hành động, Trường ngày lọc, Từ–Đến ngày; nút Truy vấn, Lọc nâng cao; cột STT, Thời gian thao tác, Thời gian ghi log, Hành động, Document ID, Chi tiết. Chỉ ghi nhãn/tên cột, không ghi nội dung log hay định danh.

### G3. Danh mục chung ▸ — CHỈ TÊN (22 lá)
Theo yêu cầu người dùng ngày 2026-12-14: bỏ qua chi tiết, chỉ ghi nhớ tên menu. Mục này không ghi form/route/cột/nút; không viết bước bấm chi tiết trong form từ mục này.
1. Danh mục phiếu in, báo cáo; 2. Danh mục phiếu in, ký số; 3. Danh mục nhóm dịch vụ; 4. Danh mục mã ICD; 5. Danh mục dân tộc; 6. Danh mục nghề nghiệp; 7. Danh mục bệnh viện; 8. Danh mục form động; 9. Danh mục quân hàm; 10. Danh mục địa danh; 11. Danh mục phụ cấp PTTT; 12. Danh mục loại bệnh án; 13. Danh mục đối tượng BHYT; 14. Danh mục người giới thiệu; 15. Danh mục phương pháp vô cảm; 16. Danh mục đối tượng KCB; 17. Danh mục mã loại KCB; 18. Danh mục giường bệnh; 19. Danh mục phác đồ điều trị; 20. Danh mục bảng kiểm an toàn phẫu thuật; 21. Danh mục gạc/dụng cụ; 22. Danh mục nhóm phiếu.

### G4. Danh mục dược ▸ — CHỈ TÊN (20 lá)
Theo yêu cầu người dùng: bỏ qua chi tiết, chỉ ghi nhớ tên menu. Mục này không ghi form/route/cột/nút; không viết bước bấm chi tiết trong form từ mục này.
1. DM đơn vị tính; 2. DM loại thuốc vật tư; 3. DM nguồn chương trình; 4. DM đơn vị tính quy đổi; 5. Danh mục lý do xuất kho; 6. Danh mục hội đồng kiểm nhập; 7. Danh mục thuốc vật tư; 8. Danh mục kho; 9. Map thuốc vật tư vào kho; 10. Danh mục hoạt chất; 11. Danh mục đường dùng; 12. Danh mục biệt dược; 13. Danh mục nhà cung cấp; 14. Danh mục bài thuốc đông y; 15. Danh mục nước sản xuất; 16. Danh mục hãng sản xuất; 17. Danh mục loại tương tác thuốc, vật tư; 18. Danh mục thuốc, vật tư có điều kiện; 19. Danh mục loại thầu; 20. Danh mục nhóm thuốc, vật tư tương đương.

### G5. Mẫu chung các màn danh mục chi tiết
Trừ khi ghi khác: **DANH SÁCH** là lưới có ô **Tìm** dưới cột + phân trang; **THÔNG TIN CHI TIẾT** khóa/mờ khi chưa chọn; **Thêm/Thêm mới** bấm được, **Sửa/Lưu/Hủy/Xóa** thường mờ lúc khảo sát. Cột cuộn ngang chưa liệt kê hết. Điều kiện mở khóa không suy diễn nếu giao diện không nói.

### G6. Danh mục dịch vụ ▸ (4 lá)
- Danh mục dịch vụ — `/new/his/danhmuc/dm-chung/dich-vu`. Lưới + chi tiết mã/tên/nhóm/giá/BHYT/thuộc tính; tab thuộc tính; nút Thêm/Sửa/Lưu/Hủy/Xóa + nút biểu tượng.
- Danh mục thực hiện xét nghiệm — `/new/his/danhmuc/dm-chung/danh-muc-thuc-hien-xet-nghiem`. Mẫu chung G5.
- Danh mục quản lý gói dịch vụ — `/new/his/danhmuc/dm-chung/dm-quan-ly-goi-dich-vu`. Hộp thoại con CHƯA KHẢO SÁT.
- Danh mục thuốc kèm dịch vụ — `/new/his/danhmuc/dm-chung/dm-thuoc-kem-dv`. Mẫu chung G5.

### G7. Lá trực tiếp cấp 2 (11 lá)
- Quản lý đối tượng bệnh nhân chi tiết — `/new/his/danhmuc/dm-chung/ql-dtbn-chitiet`.
- Danh mục mẫu thuốc vật tư đi kèm — `/new/his/danhmuc/dm-chung/dm-thuoc-vat-tu-di-kem`. 2 tab; tab 2 **Cập nhật vật tư trong gói**, nút cập nhật mờ lúc khảo sát.
- Phòng ban sử dụng kho vật tư — `/new/his/danhmuc/dm-chung/phong-su-dung-kho-vtu`.
- Danh mục chức năng hệ thống — `/new/his/danhmuc/dm-chung/chucnang-hethong`.
- Quản lý hồ sơ cá nhân — `/new/his/danhmuc/qlhscn/quan-ly-ho-so-ca-nhan`. **TRANG TRẮNG** lúc khảo sát.
- Danh mục mã dùng chung — `/new/his/danhmuc/dm-chung/danh-muc-ma-dung-chung`.
- Quản lý báo cáo V2 — `/new/his/bao-cao/quan-ly-bao-cao/config`. Menu trái nhóm; lọc tìm/trạng thái; cột mã/tên/nhóm/trạng thái/thao tác.
- Danh mục quản lý gói giảm giá — `/new/his/danhmuc/dm-chung/dm-quan-ly-goi-giam-gia`.
- Danh mục gói khám chữa bệnh — `/new/his/danhmuc/dm-chung/dm-goi-kcb`.
- Danh mục gói kê nhanh — `/new/his/danhmuc/dm-chung/dm-goi-ke-nhanh-cls`. Mã/Tên bắt buộc, đang khóa; Thêm bấm được; Sửa/Lưu/Hủy/Xóa mờ.
- Danh mục công khám theo user — `/new/his/danhmuc/dm-chung/dm-map-nguoidung-yeucau-phongkham`.
Các lá không ghi chi tiết riêng theo mẫu chung G5.

### G8. Danh mục kháng sinh đồ ▸ (6 lá, mẫu chung G5)
Tiền tố route: `/new/his/danhmuc/dm-chung/dm-khang-sinh-do/`.
- Danh mục vi khuẩn — `dm-vi-khuan`.
- Danh mục kháng sinh — `dm-khang-sinh`.
- Danh mục vi khuẩn - kháng sinh — `dm-vikhuan-khangsinh` (2 lưới).
- Danh mục nhóm vi khuẩn — `dm-nhom-vi-khuan`.
- Danh mục dịch vụ - vi khuẩn — `dm-dichvu-vikhuan`.
- Danh mục nhóm kháng sinh — `dm-nhom-khang-sinh`.

### G9. Danh mục máy CLS ▸ (2 lá)
- Danh mục máy CLS — `/new/his/danhmuc/dm-chung/dm-may-cls`.
- Danh mục dịch vụ mã máy — `/new/his/danhmuc/dm-chung/dm-may-cls/dm-dichvu-mamay`. Trái: **DANH SÁCH MÃ MÁY**, cột STT/Mã máy/Tên máy/Loại máy; Tìm; lọc Loại máy. Phải: tab **Xét nghiệm | CĐHA và TDCN | Phẫu thuật, thủ thuật**; Nhóm (placeholder “Chọn”); cột checkbox/Mã DV/Tên DV/Máy mặc định/Giá DV. Nút: Cập nhật (mờ), Cập nhật máy mặc định DV đã chọn (mờ), Đóng (bấm được).

### G10. Danh mục — CHƯA KHẢO SÁT
Chi tiết Danh mục chung/Danh mục dược bỏ qua theo yêu cầu người dùng (chỉ tên menu); form Thêm/Sửa/chọn dòng, hộp thoại con (kể cả Danh mục quản lý gói dịch vụ), cột cuộn ngang chưa liệt kê hết; Quản lý hồ sơ cá nhân trang trắng lúc khảo sát.

---

# PHẦN H. QUẢN TRỊ HỆ THỐNG — 11/11 lá đã mở thật (2026-12-14)

Cấp 2: Quản lý nhân viên | Cấu hình menu | Quản lý quyền ▸ | Quản lý lịch ▸ | Quản lý báo cáo | Quản lý thông báo.

Mẫu chung trừ khi ghi khác: **DANH SÁCH** bên trái (ô Tìm dưới cột, phân trang, ⋮) + **THÔNG TIN CHI TIẾT** bên phải (Thêm bấm được; Sửa/Lưu/Hủy/Xóa mờ khi chưa chọn; trường khóa). Cột cuộn ngang chưa liệt kê hết. Điều kiện mở khóa không suy diễn nếu giao diện không nói. Chỉ ghi nhãn/route, không ghi dữ liệu nhân viên/tài khoản/người dùng hay giá trị cấu hình.

### H1. Lá trực tiếp và Quản lý quyền ▸
- Quản lý nhân viên — `/new/his/quantri-hethong/quanly-nhanvien`. Lưới + chi tiết mã/tên/chức danh/khoa-phòng/tài khoản.
- Cấu hình menu — `/new/his/quantri-hethong/cauhinh-menu`. Lưới + chi tiết mã/tên menu/đường dẫn/thứ tự/trạng thái.
- Quản lý quyền ▸ Quản lý quyền (lá trùng tên menu cha) — `/new/his/quantri-hethong/quan-ly-quyen/ds-quyen`. **DANH SÁCH QUYỀN** cột STT/Mã quyền/Tên Quyền/Quyền/Mô tả; Thêm bấm được, Sửa/Lưu (F4)/Hủy/Xóa mờ; trường Mã quyền* (Mã quyền được tạo tự động, khóa), Tên quyền*, Quyền* (Chọn), Chức năng* (Nhập mã hoặc tên chức năng...), Event*, Mô tả.
- Quản lý nhóm người dùng — `/new/his/quantri-hethong/quan-ly-quyen/quanly-nhom-nguoi-dung`. Lưới + chi tiết; có thông báo lỗi chung lúc mở (không ghi nội dung lỗi cụ thể).
- Quản lý người dùng — `/new/his/quantri-hethong/quan-ly-quyen/quanly-nguoi-dung`. Lưới + chi tiết tài khoản/nhóm, nút chức năng tài khoản.
- Log phân quyền — `/new/his/quantri-hethong/quan-ly-quyen/log-phanquyen`. Lọc thời gian/từ khóa; cột thời gian/người thao tác/hành động/đối tượng/nội dung. Chỉ ghi nhãn/tên cột, không ghi nội dung log hay định danh.

### H2. Quản lý lịch ▸
- Danh mục loại đăng ký — `/new/his/quantri-hethong/quan-ly-lich/loai-ngay-dang-ky`. Mẫu chung ở đầu Phần H.
- Danh mục ngày lễ — `/new/his/quantri-hethong/quan-ly-lich/ngay-le`. **DANH SÁCH NGÀY LỄ / NGÀY ĐẶC BIỆT** cột STT/Ngày/Tên ngày/Trạng thái; lọc Chọn ngày/Tìm/Tất cả; trường Ngày* (Chọn ngày lễ...), Tên ngày*, Trạng thái là công tắc Hoạt động; Thêm bấm được, các nút còn lại mờ.
- Đăng ký lịch — `/new/his/quantri-hethong/quan-ly-lich/dang-ky-lich`. Lọc Khoa/Trạng thái lịch/Từ ngày/Đến ngày; nút Xóa lọc/Lọc/Xuất Excel/Đăng ký lịch; khu vực Lịch đăng ký nhân viên, chú thích Nghỉ/Làm thêm/Trực/Chờ/Đã phê duyệt, năm/tháng, radio Tháng/Năm, thứ CN–T7; Chi tiết ngày, Thêm.

### H3. Quản lý báo cáo và Quản lý thông báo
- Quản lý báo cáo — `/new/his/quantri-hethong/thong-bao/quan-ly`. Nội dung mở ra là **DANH SÁCH THÔNG BÁO**, không khớp tên menu; cột STT/Loại thông báo/Tiêu đề/Ngày đăng/Ưu tiên/Trạng thái, ô Tìm, ⋮; trường Loại thông báo*, Tiêu đề*, Nội dung* (khu vực soạn thảo, công cụ mờ), Ngày đăng, Ưu tiên*, Trạng thái*, Ghi chú; Thêm bấm được, các nút còn lại mờ.
- Quản lý thông báo: bấm 2 lần vẫn cùng route/nội dung như Quản lý báo cáo ở trên; **không thấy route riêng** lúc khảo sát.

### H4. Quản trị hệ thống — CHƯA KHẢO SÁT
Cột cuộn ngang chưa liệt kê hết; form sau Thêm/Sửa/chọn dòng, nhãn con menu ⋮, nhãn cụ thể của nút chức năng tài khoản ở Quản lý người dùng và điều kiện mở khóa của nút mờ; nguyên nhân thông báo lỗi chung ở Quản lý nhóm người dùng; vì sao Quản lý báo cáo mở nội dung DANH SÁCH THÔNG BÁO và Quản lý thông báo không có route riêng.

---

# PHẦN I. HỒ SƠ BỆNH ÁN (trong ⋮) — 9/9 đã mở, cả 9 trang trắng/xám (2026-12-14)

Cả 9 mục đã bấm mở thật nhưng màn hình **trắng/xám**, không có tab/lọc/trường/nút/cột nhìn thấy để ghi. Chỉ ghi tên menu + route sạch; **không viết bước bấm trong form** cho các mục này cho đến khi mở được nội dung thật.
1. EMR - Bàn giao — `/new/his/emr/hsba`.
2. EMR - Duyệt nhận — `/new/his/emr/duyet-nhan-hsba`.
3. EMR - Duyệt lãnh đạo — `/new/his/emr/duyet-lanh-dao`.
4. EMR - Duyệt con dấu — `/new/his/emr/ky-luu-tru`.
5. Theo dõi lưu trữ — `/new/his/emr/theo-doi-luu-tru`.
6. Kết xuất — `/new/his/emr/ket-xuat`.
7. Theo dõi hồ sơ bệnh án — `/new/his/emr/quanly-hsba`.
8. Ký duyệt nhanh — `/new/his/emr/kyso-hangloat`.
9. Theo dõi lịch sử ký số — `/new/his/emr/tra-cuu-logs/logs-kyso`.

---

# PHẦN J. DANH SÁCH CHƯA RÕ / KHÔNG THẤY (tổng hợp 2026-12-14)

Các mục dưới đây **chưa đủ bằng chứng để viết hướng dẫn từng bước chi tiết**; addon chỉ được điều hướng tới menu/màn hình đã ghi và nói rõ giới hạn, không đoán tên ô, tên nút hay điều kiện mở khóa.

1. **Form khám bệnh chi tiết — CHƯA THẤY**: lý do khám, khám, chẩn đoán, chỉ định, kê đơn, kết luận. Danh sách khám bệnh đã cập nhật nhãn mới 2026-12-14 ở mục 4.1; trạng thái/chú thích giữa ảnh cũ (5 trạng thái/8 chú thích) và lượt mới chưa thống nhất, ⋮ chưa mở nhãn con. [15/12: ⋮ Danh sách khám bệnh đã xác nhận là hộp chọn cột, xem Phần K; form khám chi tiết vẫn CHƯA THẤY, vẫn cần hồ sơ TEST/giả.] Người dùng đề nghị mở hồ sơ thật nhưng đã từ chối/dừng, không ghi dữ liệu; cần hồ sơ giả.
2. **Form cần hồ sơ/phiếu giả hoặc form trống**: Tiếp nhận sau Tìm BN/Chọn PK và hồ sơ đã lưu, Danh sách phiếu đã chỉ định/Thêm phiếu; sửa thông tin hành chính; Import sau chọn file mẫu giả và lỗi từng dòng; KSK theo đoàn (Thêm mới DM gói dịch vụ/Hội đồng điều trị, Đăng ký dịch vụ, Tiếp nhận khám, Thanh toán với hợp đồng giả); hẹn khám (Thêm lịch hẹn/Thêm khung giờ đang nhập); form gửi tin Truyền thông bệnh nhân; form thu/duyệt/công nợ và sửa XML Viện phí; form kết quả/lấy mẫu/duyệt mổ Cận lâm sàng; form chi tiết điều trị/phiếu/suất ăn/giường Nội trú và mở điều trị ngoại trú; form sau chọn phiếu/dòng/file Dược.
3. **Form Thêm/Sửa/chọn dòng và hộp thoại con**: Viện phí B1/B10/B23 cùng Thêm mới/Import liên quan; Thêm mới Quản lý thầu thuốc, vật tư; Danh mục (kể cả hộp thoại con Danh mục quản lý gói dịch vụ); Quản trị hệ thống. Khảo sát chỉ-đọc không bấm Thêm/Sửa nên trường ở trạng thái đang nhập chưa được xác minh.
4. **Báo cáo**: form tham số và nút chạy/in/xuất của từng báo cáo trong 73 báo cáo ở `/new/his/bao-cao/bc` và 164 báo cáo V2 ở `/new/his/bao-cao/xem-bao-cao` — CHƯA KHẢO SÁT vì không chọn dòng/chạy báo cáo.
5. **Trang placeholder**: Tra cứu `/new/his/bao-cao/tra-cuu` chỉ hiện “tra-cuu works!”; Ký số `/new/his/bao-cao/ky-so` chỉ hiện “ky-so works!”. Không suy đoán chức năng. [15/12: Tra cứu vẫn placeholder; Ký số nay có lưới cột, xem Phần K — ghi đè trạng thái placeholder của riêng Ký số, vẫn không suy đoán cách ký.]
6. **Trang trắng/xám**: cả 9 mục Hồ Sơ Bệnh Án ở Phần I; Quản lý hồ sơ cá nhân `/new/his/danhmuc/qlhscn/quan-ly-ho-so-ca-nhan` trang trắng lúc khảo sát. [15/12: Quản lý hồ sơ cá nhân vẫn trắng; hai màn hình EMR mẫu (EMR - Bàn giao, Theo dõi hồ sơ bệnh án) nay có cấu trúc theo lượt kiểm chứng lại, xem Phần K; 7 mục Hồ Sơ Bệnh Án còn lại CHƯA CHỐT, vẫn theo Phần I.]
7. **Nút mờ chưa rõ điều kiện mở**: nút nghiệp vụ Viện phí khi chưa chọn hồ sơ/dòng (gồm Phát hành, Duyệt/Hủy duyệt, Gửi cổng BHXH, Thu tiền và các nút ở B4–B9, B12–B15, B17–B22 theo B24), nút Dược/Nội trú/Cận lâm sàng sau chọn phiếu/dòng, Sửa/Lưu/Hủy/Xóa ở Danh mục và Quản trị khi chưa chọn, công cụ soạn thảo Nội dung thông báo. Chỉ ghi trạng thái lúc khảo sát, không suy diễn điều kiện.
8. **Menu ⋮ và nút thả xuống chưa mở xem nhãn con**: ⋮ Danh sách khám bệnh và các lưới Viện phí, Cận lâm sàng, Nội trú, Dược, Danh mục, Quản trị; Xuất XML ▾ (Viện phí B7); In phiếu ▾/Ký số ▾ (Dược); nút biểu tượng không nhãn/tooltip. Lượt sau chỉ mở xem nhãn, không thực thi. [15/12: chỉ ⋮ Danh sách khám bệnh chắc chắn là chọn cột; nhãn con Xuất XML ▾ và dropdown khác của lượt đầu chưa kiểm chứng lại nên CHƯA CHỐT; nút thả xuống đang mờ (In bảng kê, In phiếu/Ký số ở Dược) không mở xem nhãn con được, cần hồ sơ/phiếu TEST.]
9. **Cột cuộn ngang/bị che chưa liệt kê hết**: Viện phí B2/B3/B4/B6/B11 và cột chi tiết XML2–XML15; Cận lâm sàng; Nội trú + Điều trị ngoại trú; Dược (đặc biệt Import danh mục); Danh mục; Quản trị hệ thống. Subtab phụ Cận lâm sàng cũng chưa khảo sát đủ. [15/12: tab XML1–XML15 có thật và 5 cột đầu XML1/XML3 đã kiểm chứng, xem Phần K; danh sách cột XML đầy đủ, cột Import và cột cuộn ngang còn lại CHƯA CHỐT.]
10. **Danh mục chung (22) và Danh mục dược (20)**: chỉ ghi tên menu theo yêu cầu người dùng; chi tiết form/route/cột/nút bị bỏ qua có chủ đích, không phải đã khảo sát. [15/12: Danh mục cấp 2 18 mục khớp Phần G; số tên Danh mục dược 20/21 và dạng tên DM còn CHƯA CHỐT, giữ G4.]
11. **Quản trị hệ thống chưa rõ**: thông báo lỗi chung lúc mở Quản lý nhóm người dùng; nhãn cụ thể của nút chức năng tài khoản; Quản lý báo cáo mở nội dung DANH SÁCH THÔNG BÁO không khớp tên, Quản lý thông báo bấm 2 lần cùng route/nội dung và không thấy route riêng. [15/12: chi tiết Quản trị hai lượt đọc khác Phần H ở một số mục nên CHƯA CHỐT, giữ Phần H.]
12. **Validation và hành vi nhập chưa kiểm chứng ở mọi phân hệ**: định dạng CCCD/điện thoại/thẻ BHYT, ngày hết hạn, trùng lịch, giới hạn số lượng, dropdown và trường phụ thuộc, trường tự điền/khóa sau lưu, thông báo lỗi cụ thể và trình tự nút bấm thực tế. Khảo sát chỉ-đọc không nhập thử, không tìm kiếm, không chọn hồ sơ thật và không bấm nút nghiệp vụ.

---

# PHẦN K. BỔ SUNG KHẢO SÁT 2026-12-15 — chỉ phần chắc chắn

Nguồn: hai lượt khảo sát chỉ-đọc trên tab HIS người dùng chia sẻ ngày 2026-12-15 (khảo sát bổ sung rồi kiểm chứng lại các điểm mâu thuẫn). Chỉ cấu trúc menu/giao diện: không bấm dòng hồ sơ/phiếu, không nhập/tìm kiếm, không nút nghiệp vụ, không giá trị bệnh nhân/hồ sơ/phiếu/nhân viên/tài khoản/cơ sở-khoa-phòng/số lượng/dòng bảng. **Báo cáo lượt đầu sai nhiều bộ nhãn và đã bị lượt kiểm chứng lại bác bỏ ở nhiều phân hệ; các bộ nhãn bị bác bỏ KHÔNG được đưa vào bản đồ.** Phần này không xóa/ghi đè phần 14/12 khi mâu thuẫn: **bản đồ 14/12 vẫn là căn cứ chính** ở mọi điểm ghi CHƯA CHỐT.

## K1. Điểm hai lượt khớp nhau và không mâu thuẫn bản đồ

- **Hành vi menu hover:** hover mục cấp 1 tự mở cấp 2 (không cần click); mục cấp 2 có ▸ thì hover mở cấp 3, vùng phải màn hình mở sang trái; chỉ click mục lá mới điều hướng. Menu hover có thể vẫn phủ màn hình sau điều hướng, rê chuột xuống mới đóng; Esc đóng dropdown/⋮ nhưng không luôn đóng menu hover. Addon Highlight/Tự mở phải tính hành vi hover này, không giả định click cấp 1.
- **Tiếp nhận 3 cấp đúng như Phần A:** Ngoại trú → Tiếp nhận khám bệnh ▸ (cấp 2 có mũi tên, hover mở cấp 3) → cấp 3: Tiếp nhận khám bệnh; Import Bệnh nhân hợp đồng. Ngoại trú cấp 2 còn lại khớp Phần A: Khám bệnh; Quản lý thông tin hành chính bệnh nhân; Khám sức khỏe theo đoàn; Quản lý hẹn khám ▸; Thống kê người giới thiệu; Truyền thông bệnh nhân.
- **⋮ Danh sách khám bệnh là hộp chọn cột** (chắc chắn, hai lượt khớp): có “Tìm kiếm cột”, “Tất cả”, từng cột có checkbox + ghim + tay nắm kéo; không phải menu nghiệp vụ. ⋮ ở các lưới khác chưa chốt riêng từng màn hình, không suy rộng thành sự thật cho mọi lưới.
- **Tab XML1–XML15 có thật** ở Sửa thông tin file XML (`/new/his/vien-phi/sua-thong-tin-xml`, B11).
- **Tra cứu** (`/new/his/bao-cao/tra-cuu`) vẫn placeholder; **Quản lý hồ sơ cá nhân** (`/new/his/danhmuc/qlhscn/quan-ly-ho-so-ca-nhan`) vẫn trắng/trống.
- **Cảnh báo khoa phòng:** mở Khám bệnh (và màn hình điều trị) có thể tự hiện hộp XÁC NHẬN chưa thiết lập khoa phòng làm việc, nút Đóng/Đồng ý; khảo sát chỉ bấm Đóng. Khớp quan sát Phần A mục 4.1.
- **Nút thả xuống đang mờ không mở xem nhãn con được:** In bảng kê (Duyệt bảo hiểm), In phiếu/Ký số (Dược) lúc chưa chọn hồ sơ/phiếu. Nhãn con của chúng vẫn chưa thấy; cần hồ sơ/phiếu TEST, không đoán điều kiện mở khóa.

## K2. Điểm lượt kiểm chứng lại cụ thể, không mâu thuẫn trực tiếp

- **Ký số** (`/new/his/bao-cao/ky-so`) nay có lưới, không còn placeholder như F3 ngày 14/12. Cột hiện: LOẠI BC; KÝ TẬP TRUNG; NGÀY BC; NGÀY KÝ; KÝ LẠI; TRẠNG THÁI KÝ; MÃ NGƯỜI KÝ; KÝ DUYỆT; NGÀY DUYỆT; MÃ NGƯỜI DUYỆT. Hàng lọc có ô “Tìm” dưới từng cột; thân lưới rỗng hiện “[object Object]” và “Không có dữ liệu” (nguyên văn). Chưa khảo sát thao tác ký; không viết bước ký từ mục này.
- **EMR - Bàn giao** (`/new/his/emr/hsba`) nay có cấu trúc (14/12 trắng): tab BÀN GIAO HSBA | CHI TIẾT BÀN GIAO; nút Tổng hợp; Từ chối; Làm mới; lọc Trạng thái/Loại bệnh án/Ngày ra viện/Mã bệnh án; cột: Mã bệnh án; Họ và Tên; Ngày sinh; Loại BA ra viện; Phiếu yêu cầu; Địa chỉ; Khoa; Ngày ra viện; Ngày bàn giao; Người bàn giao; Trạng thái; Số tờ; Ghi chú; Thao tác. Chỉ nhãn cấu trúc, không dòng/giá trị; form sau chọn dòng chưa khảo sát.
- **Theo dõi hồ sơ bệnh án** (`/new/his/emr/quanly-hsba`) nay có cấu trúc (14/12 trắng): lọc Trạng thái/Mã bệnh án/Họ tên/Ngày ra viện/Khoa; nút Xuất Excel; ⋮; cột: STT; Mã bệnh án; Họ và Tên; Ngày sinh; Giới tính; Địa chỉ; Khoa; Phòng; Ngày vào viện; Ngày ra viện; Loại bệnh án; Trạng thái HSBA; Ngày bàn giao; Người bàn giao; Ngày duyệt nhận; Người duyệt nhận; Ngày duyệt lãnh đạo; Người duyệt lãnh đạo; Ngày ký lưu trữ; Người ký; Vị trí lưu trữ; Ghi chú; Mã bệnh nhân; Số thẻ BHYT; Chẩn đoán ra viện; Thao tác. Chỉ nhãn cấu trúc.
- **XML 5 cột đầu đã kiểm chứng** ở Sửa thông tin file XML: XML1 — MA_LK; STT; MA_BN; HO_TEN; SO_CCCD. XML3 — MA_LK; STT; MA_DICH_VU; MA_PTTT_QT; MA_VAT_TU (MA_PTTT_QT ở vị trí 4). Phần cột còn lại chưa chốt (K3); lọc/nút lượt 15/12 đọc khác B11 nên không ghi đè B11.
- **Danh mục cấp 2 đủ 18 mục, khớp Phần G** (Cấu hình hệ thống ▸ … Danh mục công khám theo user).
- **Điều trị ngoại trú cấp 2 có Mở điều trị ngoại trú**, khớp Phần D (Điều trị ngoại trú; Mở điều trị ngoại trú).

## K3. CHƯA CHỐT — hai lượt đọc khác nhau, không dùng để viết hướng dẫn

Các mục dưới đây hai lượt 15/12 đọc khác nhau hoặc khác bản đồ đã mở thật 14/12, hoặc chỉ chép từ danh sách phần tử chưa cuộn/chụp xác nhận. **Không ghi bộ nhãn nào trong số đó như sự thật; bản đồ 14/12 vẫn là căn cứ chính** cho tới khi mở lại từng màn hình và đối chiếu nguyên văn:

1. **Đuôi Viện phí và bảo hiểm** sau Chuyển đối tượng (và việc lượt kiểm chứng không nêu B10 Quản lý hồ sơ chứng từ bảo hiểm xã hội): lượt kiểm chứng lại vẫn khác B13–B23 đã mở thật 14/12. Giữ Phần B.
2. **Cấp 3 Quản lý thuốc, vật tư (Nội trú):** tên lượt kiểm chứng khác D2–D6. Giữ Phần D. Cấp 2 Nội trú và Quản lý suất ăn/hành chính khớp Phần D, không cần ghi lại.
3. **Dược cấp 2:** lượt kiểm chứng khớp Phần E ở Tra cứu/Nhập kho/Xuất kho/Import dữ liệu nhưng các nhóm còn lại đọc khác cây Phần E đã mở 57/57 lá. Giữ Phần E.
4. **Chi tiết Quản trị hệ thống:** cấp 2 và cấp 3 Quản lý lịch lượt kiểm chứng khác Phần H; chi tiết cột/nút Quản lý người dùng, Quản lý nhóm người dùng, Quản lý báo cáo/thông báo của lượt đầu chưa kiểm chứng lại. Giữ Phần H.
5. **Danh mục dược:** số tên 20 hay 21 và dạng tên “DM …”/tên đầy đủ đọc khác G4; ba tên cuối chưa cuộn tới rõ. Giữ G4 (20 tên, chỉ tên). Danh mục chung vẫn chỉ tên theo yêu cầu người dùng.
6. **Danh sách cột XML đầy đủ** (ngoài 5 cột đầu XML1/XML3 ở K2) và **84 cột Import danh mục thuốc vât tư**: chép từ danh sách phần tử, chưa cuộn ngang/chụp đối chiếu từng tên. Không ghi cứng.
7. **Cột/nút/subtab/dropdown còn lại của lượt đầu** chưa kiểm chứng lại: nhãn con Xuất XML ▾/Báo cáo ▾/Xuất XML XLSX ▾/Lịch sử điều trị ▾, cột Duyệt bảo hiểm/Xuất file bảo hiểm, subtab và cột Cận lâm sàng, cột ẩn Nội trú/Điều trị ngoại trú, cột Dược ngoài phần đã có ở Phần E, và 7 mục Hồ Sơ Bệnh Án ngoài hai màn hình mẫu ở K2. Không dùng để viết hướng dẫn.

## K4. Trạng thái Phần J sau 15/12

- Đã rõ một phần: J1 (⋮ Khám bệnh là chọn cột), J5 (Ký số có lưới; Tra cứu vẫn placeholder), J6 (hai màn hình EMR mẫu có cấu trúc; Quản lý hồ sơ cá nhân vẫn trắng), J8 (chỉ ⋮ Khám bệnh chắc chắn), J9 (tab XML + 5 cột đầu XML1/XML3).
- Vẫn cần hồ sơ/phiếu TEST hoặc form trống: form khám chi tiết và mọi form sau chọn hồ sơ/phiếu/dòng (J1, J2), form Thêm/Sửa (J3), nhãn con nút mờ In bảng kê/In phiếu/Ký số và điều kiện mở khóa nút mờ (J7, J8), validation nhập thử (J12).
- Vẫn chưa khảo sát/chưa chốt: tham số từng báo cáo 73 + 164 (J4), cột cuộn ngang và cột XML đầy đủ (J9), số tên Danh mục dược (J10), chi tiết Quản trị (J11).
