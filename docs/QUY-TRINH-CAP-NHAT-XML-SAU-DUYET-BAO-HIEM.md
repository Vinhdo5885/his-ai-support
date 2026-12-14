# QUY TRÌNH THAO TÁC
## Cập nhật dữ liệu XML sau khi duyệt bảo hiểm – VNPT-HIS 4.0

### Quy trình 1. Mở chức năng Cập nhật XML

**Bước 1. Đăng nhập**
- Đăng nhập phần mềm VNPT-HIS 4.0.

**Bước 2. Mở màn hình Duyệt bảo hiểm**
- Chọn menu Viện phí và bảo hiểm.
- Chọn Duyệt bảo hiểm.

**Bước 3. Tìm kiếm hồ sơ**
- Nhập điều kiện tìm kiếm như khoảng ngày, mã hồ sơ, tên bệnh nhân hoặc trạng thái.
- Nhấn Tìm kiếm hoặc phím F3.

**Bước 4. Chọn bệnh nhân**
- Đánh dấu chọn một hoặc nhiều bệnh nhân đã duyệt bảo hiểm.
- Chỉ những hồ sơ đã duyệt mới đủ điều kiện cập nhật XML.

**Bước 5. Mở Cập nhật XML**
- Nhấn nút Cập nhật XML.
- Hệ thống mở drawer toàn màn hình “Cập nhật dữ liệu XML”.
- Các bệnh nhân đã chọn được nạp vào vùng Mã LK và mặc định chọn hết.

### Quy trình 2. Chọn bảng, hồ sơ, cột và dòng dữ liệu

**Bước 1. Chọn bảng XML**
- Chọn tab Bảng 1 đến Bảng 15.
- Đọc phần mô tả bảng bằng biểu tượng (?) cạnh tên bảng nếu cần.

**Bước 2. Chọn hồ sơ**
- Kiểm tra vùng Mã LK.
- Mặc định các hồ sơ được chọn hết.
- Có thể chọn hoặc bỏ chọn hồ sơ.
- Nếu bỏ chọn hết, dữ liệu dòng tương ứng sẽ bị xóa khỏi vùng dữ liệu.

**Bước 3. Chọn cột**
- Mở vùng Chọn cột dữ liệu.
- Chọn cột cần sửa.
- Chỉ các cột được phép cập nhật mới xuất hiện.
- Có thể chọn nhiều cột.
- Đọc “Hướng dẫn cột” qua biểu tượng (?) trước khi nhập.

**Bước 4. Chọn dòng**
- Mở vùng Chọn dòng dữ liệu.
- Chọn dòng tương ứng với hồ sơ cần sửa.
- Kiểm tra tên bệnh nhân, mã hồ sơ và ID để tránh nhầm dòng.

**Lưu ý riêng với Bảng 2 và Bảng 3**
- Nếu cần chọn dữ liệu theo mã thuốc, sử dụng checkbox “Chọn theo mã thuốc” ở Bảng 2.
- Nếu cần chọn dữ liệu theo mã dịch vụ/vật tư, sử dụng checkbox tương ứng ở Bảng 3.
- Khi bật, chọn hoặc bỏ chọn một dòng sẽ tự động áp dụng cho các dòng cùng mã, kể cả giữa các hồ sơ.
- Dòng không có mã không được tự động chọn theo quy tắc này.

### Quy trình 3. Kiểm tra quy tắc đồng bộ trước khi sửa

**Bước 1. Quan sát cảnh báo đồng bộ**
- Kiểm tra cảnh báo màu xanh hoặc màu vàng của bảng.

**Bước 2. Nếu là cảnh báo màu xanh**
- Hiểu rằng thay đổi chỉ cập nhật XML, không tác động hồ sơ gốc.
- Lưu ý rằng khi gỡ duyệt rồi duyệt lại, dữ liệu hồ sơ gốc có thể ghi đè dữ liệu XML đã sửa.

**Bước 3. Nếu là cảnh báo màu vàng**
- Đọc tên các cột được liệt kê trong cảnh báo.
- Kiểm tra biểu tượng hai mũi tên vòng tròn trên tiêu đề cột.
- Hiểu rằng các cột được đánh dấu có thể đồng bộ về hồ sơ gốc khi lưu.

**Bước 4. Xác nhận đúng cột**
- Đọc Hướng dẫn cột trước khi nhập dữ liệu.
- Không mặc định tất cả cột trong cùng một bảng đều có quy tắc đồng bộ giống nhau.

### Quy trình 4. Sửa dữ liệu XML

**Bước 1. Xác định ô cần sửa**
- Kiểm tra đúng hồ sơ, bảng, dòng và cột.
- Xem giá trị hiện tại.
- Ô trống được hiển thị là “(trống)”.

**Bước 2. Mở chế độ sửa**
- Nhấn nút Sửa tại ô cần thay đổi.

**Bước 3. Nhập dữ liệu**
Tùy theo loại trường, hệ thống hiển thị một trong các kiểu nhập:
- Văn bản.
- Số.
- Ngày.
- Ngày giờ.
- Danh sách chọn.
- Mã ICD/YHCT.

Nhập hoặc chọn giá trị theo hướng dẫn của trường.

**Bước 4. Kiểm tra thay đổi**
- Kiểm tra lại giá trị vừa nhập.
- Ô đã sửa được tô nền.
- Khi rê chuột lên ô, hệ thống hiển thị “Ô đã sửa, chưa lưu”.
- Nhãn tổng số ô sửa hiển thị “N ô đã sửa”.

**Bước 5. Hủy sửa nếu cần**
- Nhấn Hủy tại ô đang sửa.
- Hệ thống đóng ô và hoàn tác phiên sửa của ô đó.

### Quy trình 5. Lưu dữ liệu XML

**Bước 1. Kiểm tra số ô sửa**
- Kiểm tra nhãn số ô đã sửa.
- Đảm bảo chỉ những ô cần thiết được chỉnh sửa.

**Bước 2. Nhấn Lưu**
- Nút Lưu ở thanh công cụ dưới cùng chỉ sáng khi có ít nhất một ô được sửa.
- Nhấn Lưu để bắt đầu quá trình lưu.

**Bước 3. Kiểm tra xác thực**
Hệ thống kiểm tra:
- Trường bắt buộc nhập.
- Độ dài tối đa.
- Độ dài bắt buộc.
- Giới hạn số.
- Luật nhóm dữ liệu và ràng buộc liên cột/ngày.

**Bước 4. Xác nhận lưu**
- Hệ thống hiển thị hộp xác nhận số ô chỉnh sửa.
- Kiểm tra số lượng và xác nhận lưu.

**Bước 5. Theo dõi tiến trình**
- Hệ thống hiển thị “Lưu dữ liệu XML”.
- Theo dõi tiến trình từng bản ghi.
- Không thể đóng cửa sổ khi đang lưu.

**Bước 6. Kiểm tra kết quả**
- Kiểm tra tổng số Thành công và Thất bại.
- Xem chi tiết lý do của bản ghi thất bại.
- Với bản ghi thất bại, có thể mở lại ô cần sửa và lưu lại.

**Bước 7. Kiểm tra dữ liệu sau lưu**
- Sau khi hoàn tất, hệ thống nạp lại lưới với giá trị mới.
- Các ô trở về chế độ chỉ đọc.

### Quy trình 6. Tra cứu Log cập nhật

**Bước 1. Mở tab Log cập nhật**
- Chọn tab Log cập nhật trên màn hình Cập nhật dữ liệu XML.

**Bước 2. Chọn điều kiện lọc**
- Hồ sơ: bắt buộc, mặc định hồ sơ đầu tiên.
- Bảng: chọn Tất cả hoặc một bảng cụ thể.
- Sắp xếp: Mới → cũ hoặc Cũ → mới.
- Có thể bật “Chỉ hiện dòng có thay đổi”.

**Bước 3. Tìm kiếm**
- Nhấn Tìm kiếm.

**Bước 4. Kiểm tra kết quả**
Kiểm tra:
- Thời gian.
- Bảng.
- Cột.
- Bản ghi (ID).
- Giá trị cũ và giá trị mới.
- Số dòng.
- Người sửa.

**Lưu ý:** Log chỉ ghi nhận những lần cập nhật thành công.

### Quy trình 7. Các thao tác cần tránh khi chưa lưu

Không thực hiện những thao tác sau khi còn ô sửa chưa lưu:
- Chuyển sang bảng khác.
- Bỏ chọn cột dữ liệu.
- Đóng cửa sổ cập nhật.

Các thao tác này có thể làm mất thay đổi chưa lưu.

### Quy trình 8. Kiểm tra trước khi gửi BHXH

Trước khi gửi dữ liệu BHXH:
1. Kiểm tra kết quả lưu.
2. Kiểm tra các bản ghi thất bại và xử lý nếu cần.
3. Mở Log cập nhật để xác nhận lịch sử thay đổi.
4. Kiểm tra giá trị XML sau khi lưu.
5. Lưu ý các cột chỉ cập nhật XML có thể bị dữ liệu hồ sơ gốc ghi đè nếu thực hiện gỡ duyệt và duyệt lại.

### Nguyên tắc nghiệp vụ quan trọng
Ưu tiên chỉnh sửa dữ liệu tại chức năng nghiệp vụ gốc. Chỉ sử dụng Cập nhật XML để hiệu chỉnh XML trước khi gửi BHXH trong trường hợp gấp hoặc bất khả kháng.
