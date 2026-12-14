# FAQ – CẬP NHẬT DỮ LIỆU XML
## VNPT-HIS 4.0

### 1. Chức năng Cập nhật XML dùng để làm gì?
Cho phép chỉnh sửa trực tiếp dữ liệu XML đã tổng hợp của hồ sơ sau khi đã duyệt bảo hiểm, không cần gỡ duyệt bảo hiểm để tổng hợp lại.

### 2. Tìm chức năng Cập nhật XML ở đâu?
Vào menu Viện phí và bảo hiểm → Duyệt bảo hiểm. Tìm kiếm hồ sơ, chọn bệnh nhân đã duyệt rồi nhấn Cập nhật XML.

### 3. Có thể cập nhật XML cho bệnh nhân chưa duyệt bảo hiểm không?
Không. Chỉ bệnh nhân đã duyệt bảo hiểm mới đủ điều kiện cập nhật XML.

### 4. Vì sao hệ thống báo “Chọn ít nhất một bệnh nhân đã duyệt bảo hiểm”?
Do chưa chọn bệnh nhân nào ở trạng thái đã duyệt bảo hiểm. Cần tìm kiếm và chọn ít nhất một hồ sơ đã duyệt.

### 5. Chức năng có bao nhiêu bảng XML?
Có 15 bảng dữ liệu XML và một tab Log cập nhật.

### 6. Có thể sửa tất cả các cột trong bảng XML không?
Không. Chỉ các cột được phép cập nhật mới hiển thị trong danh sách chọn. Một số cột quan trọng hoặc có rủi ro, ví dụ MA_LK và cột tiền bạc, không cho cập nhật.

### 7. Làm thế nào để biết ý nghĩa của một cột XML?
Nhấn biểu tượng (?) cạnh tên cột để mở “Hướng dẫn cột”. Nên đọc hướng dẫn trước khi nhập dữ liệu.

### 8. Làm thế nào để xem mô tả của một bảng XML?
Nhấn biểu tượng (?) cạnh tên bảng để xem mô tả và ghi chú.

### 9. Vì sao đổi bảng lại mất dữ liệu đang sửa?
Khi đổi bảng, hệ thống làm mất lựa chọn cột, dòng và các ô đang sửa chưa lưu của bảng cũ. Cần lưu trước khi chuyển bảng.

### 10. Những thao tác nào có thể làm mất thay đổi chưa lưu?
- Đổi sang bảng khác.
- Bỏ chọn cột dữ liệu.
- Đóng cửa sổ cập nhật.

### 11. Khi nào nút Lưu được bật?
Nút Lưu chỉ sáng khi có ít nhất một ô được sửa.

### 12. Hệ thống kiểm tra những gì khi lưu?
Hệ thống kiểm tra trường bắt buộc, độ dài tối đa, độ dài bắt buộc, giới hạn số và các luật nhóm dữ liệu như ràng buộc liên cột hoặc ngày.

### 13. Khi lưu, hệ thống có ghi đè tất cả các ô không?
Không. Chỉ những ô đã sửa được gửi đi. Những ô không sửa không bị ghi đè.

### 14. Có thể đóng cửa sổ khi đang lưu không?
Không. Trong khi hệ thống đang thực hiện tiến trình lưu dữ liệu XML, người dùng không thể đóng cửa sổ.

### 15. Nếu một bản ghi lưu thất bại thì làm thế nào?
Kiểm tra chi tiết bản ghi thất bại và lý do. Có thể mở lại ô cần sửa rồi thực hiện lưu lại.

### 16. Làm thế nào để biết dữ liệu đã cập nhật thành công?
Kiểm tra kết quả Thành công/Thất bại sau khi lưu. Sau đó có thể tra cứu Log cập nhật để kiểm tra thời gian, bảng, cột, giá trị cũ, giá trị mới và người sửa.

### 17. Log cập nhật ghi nhận những gì?
Log hiển thị thời gian, bảng, cột, ID bản ghi, giá trị cũ và mới, số dòng và người sửa.

### 18. Log có ghi lại những lần lưu thất bại không?
Tài liệu quy định Log chỉ ghi nhận các lần cập nhật thành công. Kết quả lưu thất bại được hiển thị riêng trong phần kết quả lưu.

### 19. Cảnh báo đồng bộ màu xanh có ý nghĩa gì?
Thay đổi chỉ cập nhật XML, không tác động đến hồ sơ gốc. Nếu gỡ duyệt rồi duyệt lại, dữ liệu hồ sơ gốc có thể ghi đè giá trị XML đã sửa.

### 20. Cảnh báo đồng bộ màu vàng có ý nghĩa gì?
Một số cột trong bảng có thể đồng bộ dữ liệu về hồ sơ gốc khi lưu. Cần xem danh sách cột được nêu trong cảnh báo và biểu tượng hai mũi tên vòng tròn trên tiêu đề cột.

### 21. Tất cả các cột trong bảng có cảnh báo màu vàng đều đồng bộ về hồ sơ gốc phải không?
Không được mặc định như vậy. Chỉ những cột được nêu trong cảnh báo đồng bộ mới được xác định là có khả năng đồng bộ.

### 22. Nếu gỡ duyệt rồi duyệt lại thì dữ liệu XML đã sửa có bị mất không?
Đối với phần lớn các cột chỉ cập nhật XML, dữ liệu từ hồ sơ gốc có thể ghi đè giá trị XML đã sửa khi gỡ duyệt rồi duyệt lại. Cần kiểm tra cảnh báo đồng bộ của đúng cột trước khi thao tác.

### 23. Có nên dùng Cập nhật XML thay cho chức năng sửa dữ liệu gốc không?
Không nên. Tài liệu khuyến nghị ưu tiên sửa dữ liệu tại chức năng nghiệp vụ gốc. Cập nhật XML chỉ nên dùng để hiệu chỉnh XML trước khi gửi BHXH trong trường hợp gấp hoặc bất khả kháng.

### 24. Vì sao Bảng 2 và Bảng 3 có thêm chức năng chọn theo mã?
Để hỗ trợ chọn hoặc bỏ chọn đồng thời các dòng có cùng mã thuốc hoặc mã dịch vụ/vật tư, kể cả giữa các hồ sơ khác nhau. Dòng không có mã không tự động được chọn theo quy tắc này.

### 25. Có thể sửa dữ liệu đã lưu sai hoặc khôi phục giá trị cũ bằng chức năng nào?
Tài liệu hiện tại chưa mô tả quy trình khôi phục dữ liệu đã lưu sai. Không tự ý sửa hoặc khôi phục theo cách suy đoán. Cần xác nhận với quản trị hệ thống hoặc đơn vị triển khai VNPT-HIS.

### 26. Có thể sửa XML sau khi đã gửi BHXH không?
Tài liệu hiện tại chưa mô tả quy trình xử lý trường hợp này. Cần xác nhận với đơn vị triển khai hoặc bộ phận phụ trách nghiệp vụ bảo hiểm.

### 27. Vì sao một cột không xuất hiện trong danh sách chọn?
Danh sách chỉ hiển thị những cột được phép cập nhật. Nếu cột không xuất hiện, tài liệu không cung cấp cách mở khóa hoặc can thiệp để sửa cột đó.

### 28. Có thể sửa quyền người dùng để sử dụng chức năng này không?
Tài liệu chỉ nêu điều kiện người dùng cần có quyền truy cập Duyệt bảo hiểm trong menu Viện phí và bảo hiểm, không mô tả quy trình cấp hoặc thay đổi quyền.

### 29. Cần kiểm tra gì trước khi gửi dữ liệu BHXH?
Cần kiểm tra kết quả lưu, các bản ghi thất bại, dữ liệu XML sau cập nhật và Log cập nhật trước khi gửi BHXH.

### 30. Nếu gặp lỗi hệ thống hoặc lỗi kết nối thì xử lý thế nào?
Tài liệu hiện tại chưa mô tả quy trình xử lý lỗi hệ thống hoặc lỗi kết nối. Cần ghi nhận thông báo lỗi và liên hệ quản trị hệ thống hoặc đơn vị triển khai VNPT-HIS.
