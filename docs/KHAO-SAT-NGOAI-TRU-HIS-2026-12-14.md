# Khảo sát menu Ngoại trú HIS VNPT — 2026-12-14

> Khảo sát chỉ-đọc cấu trúc giao diện trên tab HIS người dùng chia sẻ. File này chỉ chứa tên menu, route đã làm sạch (bỏ query/hash/định danh), nhãn trường/tab/nút/cột và cách nhập suy ra từ giao diện. Không có dữ liệu bệnh nhân, nhân viên, mã hồ sơ, giá trị form, nội dung dòng bảng hay dữ liệu thật nào. Cách nhập gắn [Suy luận, chưa thử] chưa được thao tác kiểm chứng; validation cụ thể chưa biết.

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
