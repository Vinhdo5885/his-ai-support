# QUY TRÌNH THAO TÁC – BỆNH ÁN DÀI NGÀY
## VNPT HIS 4.0

> Nguồn: tài liệu chủ dự án cung cấp ngày 14/12/2026. Không chứa dữ liệu bệnh nhân. Addon viết lại thành ý định từng bước trong `extension/chatbot-intents.js`; điều hướng chỉ tới menu đã xác minh Ngoại trú → Khám bệnh, không tự chọn bệnh nhân hay bấm nút nghiệp vụ.

## QUY TRÌNH 01 – KHỞI TẠO BỆNH ÁN DÀI NGÀY

### Điều kiện
- Bệnh nhân đã được tiếp nhận và hệ thống đã sinh lượt khám.
- Bác sĩ thực hiện khám và nhập chẩn đoán chính.
- Điều kiện mở BADN được hệ thống kiểm tra theo cấu hình.

### Các bước thực hiện

Bước 1. Tiếp nhận và khám bệnh.
- Bệnh nhân đến khám lần đầu.
- Hệ thống sinh lượt khám.

Bước 2. Kiểm tra điều kiện mở BADN.
- Bác sĩ nhập chẩn đoán chính.
- Hệ thống kiểm tra điều kiện theo các tham số checkICDdaingay và moBADNdonthuoc.
- Nếu không đáp ứng điều kiện, hệ thống có thể không hiển thị nút Mở BADN.

Bước 3. Mở chức năng.
Có hai cách:
- Chọn bệnh nhân → Bệnh án chi tiết → Mở BADN.
- Tại màn hình Danh sách khám bệnh, chọn bệnh nhân → Mở BADN.

Bước 4. Khởi tạo bệnh án.
Nếu đủ điều kiện:
- Chọn loại bệnh án “Bệnh án ngoại trú dài ngày”.
- Nhập Điều trị từ ngày.
- Nhập Đến ngày.
- Nhấn Lưu.
- Hệ thống thông báo thành công.

Bước 5. Nhập thông tin chi tiết.
- Bác sĩ nhập thông tin bệnh án dài ngày chung.

Bước 6. Hoàn thành lượt khám.
- Chỉ định dịch vụ cận lâm sàng (CLS).
- Thực hiện y lệnh dịch vụ CLS, thuốc.
- Nhập tờ điều trị ngoại trú.
- Ký số.
- Kết thúc khám.

## QUY TRÌNH 02 – CẬP NHẬT LẦN KHÁM VÀO BADN ĐÃ TẠO

### Trường hợp áp dụng
Bệnh nhân đến tái khám, nhận thuốc dài ngày từ lần khám thứ hai trở đi.

### Các bước thực hiện

Bước 1. Chọn bệnh nhân.
- Vào Bệnh án chi tiết → Mở BADN.
- Hoặc vào Danh sách khám bệnh → Chọn bệnh nhân → Mở BADN.

Bước 2. Xác nhận mở BADN.
- Hệ thống hiển thị xác nhận Mở BADN.
- Chọn BADN đã mở ở lần khám đầu tiên.
- Nhấn Đồng ý.

Bước 3. Kiểm tra kết quả.
- Hệ thống chuyển sang form Nhập bệnh án chi tiết.
- Hệ thống tải các thông tin đã nhập ở lần khám đầu.
- Hiển thị thông báo “Cập nhật thông tin bệnh án thành công”.

Bước 4. Nhập thông tin lần khám hiện tại.

Bước 5. Hoàn thành lượt khám.
- Chỉ định và thực hiện y lệnh dịch vụ CLS, thuốc.
- Nhập tờ điều trị ngoại trú.
- Ký số.
- Kết thúc khám.

## QUY TRÌNH 03 – ĐƯA LẦN KHÁM RA KHỎI BADN

### Trường hợp áp dụng
Lần khám của bệnh nhân bị gắn nhầm vào BADN và cần gỡ ra.

### Các bước thực hiện
1. Nhấn Mở BADN.
2. Xác nhận Có.
3. Chọn chức năng Đưa ra khỏi BA.
4. Xác nhận thao tác theo yêu cầu hệ thống.
5. Kiểm tra thông báo “Đưa ra khỏi BA thành công”.

Lưu ý:
Tài liệu chỉ mô tả chức năng gỡ lần khám khỏi BADN trong trường hợp gắn nhầm. Không tự mở rộng thành quy trình xóa bệnh án hoặc xóa dữ liệu khám.

## QUY TRÌNH 04 – ĐÓNG BADN

### Trường hợp áp dụng
Khi xác định lần khám hiện tại là lần cuối cùng.

### Các bước thực hiện
1. Thực hiện chức năng đóng bệnh án.
2. Nhập đến ngày kết thúc HSBA.
3. Chọn Đóng BA.
4. Kiểm tra thông báo “Kết thúc bệnh án thành công”.
5. Thực hiện rà soát bàn giao.

## QUY TRÌNH 05 – BÀN GIAO BADN CUỐI NĂM

### Thời điểm
Khi kết thúc năm.

### Đơn vị thực hiện
Khoa phòng quản lý bệnh án dài ngày.

### Các bước được tài liệu mô tả
1. Cập nhật lại thông tin trên bệnh án.
2. Ký số bệnh án dài ngày.
3. Thực hiện bàn giao bệnh án dài ngày.
4. Bàn giao bộ hồ sơ gồm:
   - Bệnh án dài ngày.
   - Các phiếu chỉ định.
   - Kết quả.
   - Xét nghiệm.
   - Các tài liệu của những lượt khám đã được liên kết vào BADN.

## QUY TẮC HỖ TRỢ NGƯỜI DÙNG

Khi hướng dẫn người dùng, phải xác định họ đang muốn:
- Tạo BADN mới.
- Liên kết lần khám tái khám.
- Gỡ lần khám bị liên kết nhầm.
- Đóng BADN.
- Bàn giao BADN.

Không hướng dẫn nhầm quy trình giữa các trường hợp trên.

Nếu người dùng hỏi về thao tác không có trong tài liệu, hãy thông báo chưa có hướng dẫn tương ứng trong Knowledge Base.
