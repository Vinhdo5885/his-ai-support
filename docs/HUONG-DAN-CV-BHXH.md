# Hướng dẫn CV BHXH — bản sạch phân loại

Nguồn: tài liệu chủ dự án cung cấp ngày 14/12/2026. Bản này chỉ giữ phần chữ cần cho chatbot, không ảnh, số liệu trong ảnh, dữ liệu bệnh nhân hay secret. Các Google Docs/Sheets ngoài file chưa được mở trong đợt này. Chưa kiểm chứng Chrome/HIS thật.

## 1. Cấu hình hệ thống — chỉ Admin

Điều hướng: Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ.

- `COM_TINH_TIEN.luongThangCoBan`: tài liệu ghi Nghị định 161/2026/NĐ-CP từ 01/07/2026, lương cơ sở 2.530.000 đồng/tháng; ngưỡng 6 tháng là 15.180.000 đồng. Admin phải đối chiếu văn bản chính thức và thời điểm áp dụng.
- `CHECKICD - checkIcd`: 0 giữ hiện tại; 1 xác nhận Tiếp tục/Hủy bỏ cho 6 trường hợp Thông tư 06; 2 cảnh báo và chặn cứng. `canhBaoIcdDaiNgay` giữ cơ chế hiện tại. Nội dung cảnh báo cụ thể của mức 2 chưa có trong nguồn.
- `VPI_BAOHIEM.ngayApDungNghiDinh188`: ngày dd/MM/yyyy. `VPI_BAOHIEM.thongTuyenHuong100`: 1 thông tuyến hưởng 100% phạm vi quyền lợi, 0 phụ thuộc mức hưởng thẻ.
- `XUTRI_KHAMBENH.ICDkhongkhopDoiTuongKCB`: 0 mặc định hỏi xác nhận, 1 chặn lưu, 2 cảnh báo cho lưu.
- `XUTRI_KHAMBENH.checkDKMaLoaiKCB`: 0 MSG3160, 1 MSG3161 chặn, 2 cảnh báo cho lưu. `autoLoadLoaiKCB`: 0/1, mặc định 1. `goiyMaLoaiKCBKhongCongKham`: 0 không gợi ý; 2/5/8/10 gợi ý 02/05/08/10.
- `VPI_XML.layMaLoaiKcb`: 0 mã cuối ở tiếp nhận, 1 tất cả mã ở khám bệnh. `VPI_XML.layMaGiuongXml3`: 0 MAGIUONG, 1 MAGIUONGBYT. Tài liệu ghi `mucHuongXmlTheoQd3276 = 1`, nhưng không ghi đầy đủ cấu hình cha.

Chưa chốt: `checkDKMaLoaiKCB=0` có hai biến thể Có/Không cần task chính thức; cảnh báo mức 2 chưa có nội dung cụ thể; tên/giá trị khóa giao diện Mã loại KCB chưa được cung cấp.

Người dùng thường chỉ được nêu tên tham số liên quan để báo Admin khi gặp lỗi, không nhận giá trị hay cách sửa.

## 2. Hướng dẫn Admin

- Bảng kê QĐ 697: Danh mục → Danh mục chung → Danh mục phiếu in, báo cáo; đổi template code của `BANG_KE`, `BANG_KE_BHYT`, `BANG_KE_DICHVU` thành `RPT000056_BANG_KE_CV697`. Bản đồ chỉ ghi tên menu, chưa khảo sát form/route.
- Danh mục dịch vụ/giường theo QĐ 4750/3556 và danh mục dược: file chỉ trỏ tới HDSD import/cập nhật hàng loạt bên ngoài, chưa đọc nên không viết bước import. Menu đã biết: Danh mục dịch vụ; Danh mục chung → Danh mục giường bệnh; Danh mục dược → Danh mục thuốc vật tư.
- Rà soát ICD-10 Thông tư 06, PTTT ICD-9-CM QĐ 387, khoa theo BHXH/QĐ 1804, chỉ số CLS QĐ 1227, dịch vụ, thuốc/vật tư và giường. Bản đồ chưa xác minh menu riêng cho chỉ số CLS.

## 3. Hướng dẫn người dùng

### ICD Thông tư 06

Sáu trường hợp: mã không được làm bệnh chính; không khuyến khích làm bệnh chính; cần mã 4/5 ký tự; chỉ mã hóa nguyên nhân tử vong; chỉ/chủ yếu ở nữ; chỉ/chủ yếu ở nam. Kiểm tra ICD chính/phụ trên khám, chỉ định, xử trí, phiếu điều trị, bệnh án, PTTT, tóm tắt và nhập khoa. Chatbot không chọn chẩn đoán thay bác sĩ.

### Đối tượng KCB QĐ 3276

Trường ở Tiếp nhận và Xử trí, lọc theo loại tiếp nhận/cấp/điểm bệnh viện/ORG_TYPE. Đồng bộ hai chiều với Tuyến. Tự đổi không khớp thì cảnh báo và không cho tiếp nhận theo tài liệu. Chờ khám được sửa tại Tiếp nhận; Đang khám/Đã xử trí bị khóa tại Tiếp nhận. Đổi đối tượng có thể tính lại chi phí/mức hưởng.

### Mã loại KCB QĐ 1804

01 khám; 02 điều trị ngoại trú không dài ngày; 03 nội trú; 04 ban ngày; 05 dài ngày có khám và lĩnh thuốc; 06 lưu tại phòng khám đa khoa/khu vực, nhà hộ sinh, trạm y tế; 07 nhận thuốc theo hẹn; 08 dài ngày có khám và dịch vụ kỹ thuật và/hoặc thuốc; 09 nội trú dưới 4 giờ; 10 khác; 11–16 lưu động, tại nhà, y học gia đình, từ xa, khám sức khỏe định kỳ, sàng lọc. Có dịch vụ kỹ thuật thì 08 thay 05.

Tiếp nhận khám bệnh chỉ hiện nhóm Ngoại trú; Nhận thuốc theo hẹn là 07, bỏ tích là 01 trong ví dụ nguồn. Xử trí thường dùng Ngoại trú, Nhập viện dùng Nội trú, Điều trị ngoại trú dùng BANT 02/05/06/08/10. Popup không khớp phải kiểm tra ICD, thời gian, BADN, dịch vụ và thuốc; biến thể Có/Không chưa chốt.

### BNCCT, ra viện, tóm tắt

BNCCT lũy kế hiện tại Tiếp nhận/Chuyển đối tượng và mục 17 bảng kê nếu có. Giấy ra viện bổ sung hướng dẫn Phương pháp điều trị/Ghi chú. Tóm tắt HSBA bổ sung mục 6 Phương pháp điều trị và mục 7 Hướng điều trị/chế độ tiếp theo. File ghi Bệnh án → Tóm tắt bệnh án, nhưng bản đồ khảo sát không có menu này mở được; addon chỉ tới Ngoại trú → Khám bệnh và nêu giới hạn.

### Check-in và XML QĐ 3556

Nhân viên viện phí/BHYT tra trường tại Viện phí và bảo hiểm → Duyệt bảo hiểm; addon không chọn hồ sơ. Ưu tiên sửa nghiệp vụ gốc.

- Check-in: thẻ/thời hạn đầy đủ; MA_DOITUONG_KCB DMDC; MA_LOAI_KCB QĐ 1804, nhiều mã bằng dấu chấm phẩy; TEN_VAT_TU ưu tiên tên thương mại trúng thầu.
- XML1: địa chỉ cư trú, tỉnh/xã QĐ 19/2025, huyện null; chẩn đoán vào/chính/khác, PTTT; đối tượng/loại KCB, giấy chuyển; T_THUOC/T_VTYT null; miễn CCT, BNCCT lũy kế, BNCCT/BHTT, khoa, TTDV.
- XML2: SO_DANG_KY, TT_THAU, DON_GIA, MUC_HUONG, T_BNTT/T_BNCCT, MA_KHOA, MA_DICH_VU.
- XML3: MA_DICH_VU, MA_VAT_TU, TEN_VAT_TU, SO_LUONG, mức hưởng/tiền, MA_KHOA, MA_GIUONG X.Y.ZZZ, NGUOI_THUC_HIEN.
- XML4: mã/tên chỉ số QĐ 1227. XML5: diễn biến lâm sàng. XML6: MAHUYEN_CU_TRU null.
- XML7: ngày vào nội trú, phương pháp điều trị, ghi chú, TTDV/bác sĩ/thẻ tạm. XML8: mã loại KCB, phương pháp điều trị, TTDV/thẻ tạm.
- XML9: mã người nuôi dưỡng/thẻ, cư trú, tỉnh/xã, huyện null, TTDV. XML10: seri/chứng từ Mẫu 11, đơn vị, chẩn đoán ra viện, TTDV.
- XML11: SO_KCB Mẫu 07, đơn vị, mã BHXH/thẻ tạm, chẩn đoán, cha/mẹ, TTDV. XML12: tỉnh/xã, huyện null, mã BHXH/thẻ.
- XML13: hồ sơ/chuyển tuyến Phụ lục VI Thông tư 01/2025, MA_BAC_SI null. XML14: giấy hẹn Phụ lục V, ngày hẹn, đối tượng KCB, MA_TTDV null.

## Giới hạn

Chưa kiểm chứng selector, form chi tiết, quyền VNPT, popup thật hay tổng hợp XML trên HIS thật. Link import và bảng phân tích ngoài file chưa đọc. Addon chỉ điều hướng menu, không chọn hồ sơ hay bấm nút nghiệp vụ.
