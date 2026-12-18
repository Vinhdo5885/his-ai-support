# Kịch bản 1.9.5 — trạng thái từng mục

Nguồn: file thiếu 1.9.3 (390 mục A) + HDSD + bản đồ menu. 118 menu Phần B: xem files/KICH-BAN-1.9.5/phan-b-118-menu.md (118/118 đã có chỉ đường, không bịa form).

Tổng 390 mục: insufficient 34, new 207, existing_duplicate 101, conflicting 19, partial_supplement 29. Intent thêm: 236.

| Mục | Phân hệ | Trạng thái | Lý do/nguồn |
|---|---|---|---|
| Quản lý Kinh doanh & Dịch vụ | QUẢN TRỊ HỆ THỐNG | insufficient | HDSD-DMS dòng 166; mục bao nhiều chức năng con SaaS, không có trong bản đồ menu HIS và không phải một thao tác duy nhất; cần tách chức năng con. |
| Quản trị hệ thống | QUẢN TRỊ HỆ THỐNG | insufficient | HDSD-DMS dòng 1018; mục bao đăng nhập, khoa/phòng, mật khẩu, cấu hình, người dùng, nhóm, quyền; không tạo một intent chung, cần tách chức năng con. |
| Quản lý danh mục địa danh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1391; Thêm mới, nhập thông tin địa danh, Lưu; menu bản đồ G3. Tích hợp 1.9.5: bỏ 'hướng dẫn' ở pattern trần để câu tiêu đề FAQ-024 cũ vẫn ra FAQ. |
| Quản lý danh mục bệnh viện | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1403; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Quản lý danh mục bệnh theo ICD10 | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1415; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý danh mục quốc tịch | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1427; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục nghề nghiệp | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1438; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Quản lý danh mục dân tộc | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1450; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục đối tượng khám bệnh chữa bệnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1462; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục loại hình khám chữa bệnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1476; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục đối tượng BHYT | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1490; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục thông báo | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1501; Thêm mới, nhập thông tin theo yêu cầu, Lưu; không có lá đúng tên trong bản đồ. |
| Danh mục quân hàm | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1512; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục trạng thái | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1523; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý khoa | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1534; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Quản lý phòng | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1548; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục đối tượng bệnh nhân | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1559; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý nhân viên | QUẢN LÝ DANH MỤC | existing_duplicate | HDSD-DMS dòng 1581; đã có admin-hmis-nhan-vien-nguoi-dung (tab Thông tin, tab Người dùng). |
| Quản lý danh mục mã nhóm dịch vụ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1595; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ khám bệnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1606; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý danh mục dịch vụ xét nghiệm | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1620; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý danh mục dịch vụ thực hiện xét nghiệm | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1634; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý danh mục dịch vụ chẩn đoán hình ảnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1648; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh | QUẢN LÝ DANH MỤC | existing_duplicate | HDSD-DMS dòng 1659; mẫu kết quả CĐHA đã có admin-h014-cau-hinh-mau-cdha. |
| Quản lý danh mục mẫu kết quả thực hiện | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1670; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ phẫu thuật thủ thuật | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1681; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý danh mục suất ăn | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1695; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ vận chuyển | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1706; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục giá xăng | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1717; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ phụ thu | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1728; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục dịch vụ thu khác | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1739; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục khoa bác sĩ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1750; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục loại nhóm dịch vụ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1761; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục nhóm dịch vụ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1772; HDSD chỉ ghi nhập thông tin và Lưu, bỏ chữ địa danh sai ngữ cảnh. |
| Danh mục loại bệnh án | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1785; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục mã máy dịch vụ | QUẢN LÝ DANH MỤC | conflicting | HDSD-DMS dòng 1796; HDSD ghi Thêm mới/Lưu, bản đồ Danh mục dịch vụ mã máy chỉ thấy Cập nhật/Cập nhật máy mặc định/Đóng; chưa viết bước. |
| Danh mục kho | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1807; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục loại thuốc vật tư | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1818; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục bảng kiểm an toàn phẫu thuật | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1829; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Quản lý danh mục thuốc | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1840; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục gói khám bệnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1851; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý thẻ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1874; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục đối tượng khám bệnh, chữa bệnh (QĐ 824) | QUẢN LÝ DANH MỤC | conflicting | HDSD-DMS dòng 1887; trùng mục Danh mục đối tượng khám bệnh chữa bệnh dòng 1462, cùng menu Danh mục đối tượng KCB; không tạo intent thứ hai. |
| Danh mục loại hình khám chữa bệnh (QĐ 824) | QUẢN LÝ DANH MỤC | conflicting | HDSD-DMS dòng 1898; trùng mục Danh mục loại hình khám chữa bệnh dòng 1476, cùng menu Danh mục mã loại KCB; không tạo intent thứ hai. |
| Danh mục nhà cung cấp | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1909; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục hoạt chất | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1920; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục biệt dược | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1931; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục đường dùng | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1942; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục nước sản xuất | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1953; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục hãng sản xuất | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1964; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục thuốc – vật tư | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 1975; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục mẫu thuốc, vật tư | QUẢN LÝ DANH MỤC | partial_supplement | HDSD-DMS dòng 1987; h005-don-mau là dùng đơn mẫu khi kê, bổ sung intent danh mục riêng; Thêm mới/Lưu, bỏ chữ địa danh sai ngữ cảnh. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý kho - thuốc, vật tư | QUẢN LÝ DANH MỤC | existing_duplicate | HDSD-DMS dòng 1998; cấu hình thuốc, vật tư theo kho đã có admin-hmis-map-thuoc-kho. |
| Hội đồng kiểm nhập | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2012; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục bài thuốc đông y | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2024; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục công ty bảo hiểm bảo lãnh | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2035; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục người giới thiệu | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2046; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục chính sách | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2058; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục phương pháp vô cảm | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2069; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục thuốc kèm dịch vụ | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2081; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục vị trí sinh thiết | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2095; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục đơn vị tính | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2106; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục loại thầu | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2120; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục loại tương tác thuốc | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2131; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục thuốc vật tư có điều kiện | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2142; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục phác đồ điều trị | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2153; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục phương pháp gây mê | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2164; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục phụ cấp PTTT | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2175; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục nguồn chương trình | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2186; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục miễn giảm | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2198; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Danh mục lý do khuyến cáo thuốc | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2212; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý danh mục tài khoản cổng | QUẢN LÝ DANH MỤC | insufficient | HDSD-DMS dòng 2223; chỉ mẫu Thêm mới/Lưu sai tên địa danh, không menu bản đồ, không trường tài khoản cổng; không viết bước tài khoản. |
| Hệ thống tài khoản cổng dược | QUẢN LÝ DANH MỤC | insufficient | HDSD-DMS dòng 2234; chỉ mẫu Thêm mới/Lưu sai tên địa danh, không menu bản đồ, không trường tài khoản cổng; không viết bước tài khoản. |
| Import danh mục (Khoa, phòng, người dùng, nhân viên, dịch vụ) | QUẢN LÝ DANH MỤC | insufficient | HDSD-DMS dòng 2245; HDSD chỉ có mẫu Thêm mới/nhập địa danh/Lưu, không bước file mẫu/import; không bịa. |
| Danh mục công ty KSK theo đoàn | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2256; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý đối tượng bệnh nhân chi tiết | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2267; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Danh mục cách dùng | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2281; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Không có lá chắc trong bản đồ nên menuPath=null. |
| Quản lý nhóm khoa | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2292; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. |
| Lý do xuất kho | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2306; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục giường | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2320; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. Tích hợp 1.9.5: bỏ pattern trần 'thêm giường' vì đó là Quản lý giường nội trú (195-nt-them-sua-giuong), danh mục giường phải có chữ danh mục. |
| Danh mục đơn vị tính quy đổi | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2334; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Danh mục phiếu in, ký số | QUẢN LÝ DANH MỤC | partial_supplement | HDSD-DMS dòng 2350; ky-so là ký phiếu khám, bổ sung intent danh mục riêng; HDSD chỉ ghi Chi tiết. |
| Phân loại khám sức khỏe | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2362; HDSD ghi Thêm mới/Lưu cho chức năng, bỏ chữ địa danh sai ngữ cảnh và thay đúng tên. Menu đối chiếu nhãn bản đồ. |
| Quản lý form động | QUẢN LÝ DANH MỤC | new | HDSD-DMS dòng 2373; bước tìm, Thêm mới, tab Form động/JSON cấu hình/Giá trị mặc định, Lưu; menu bản đồ G1. |
| Tiếp nhận đăng ký khám bệnh cho bệnh nhân | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2442. Đã có ý định tiep-nhan-moi có bước trong chatbot-intents.js (+ bot22-tiep-nhan-bhyt, bot22-tiep-nhan-vien-phi). |
| Tìm kiếm bệnh nhân | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2639. Đã có ý định tim-ho-so có bước trong chatbot-intents.js. |
| Chọn phòng khám sức khỏe | TIẾP NHẬN KHÁM BỆNH | new | HDSD-DMS dòng 2661. Bước form theo HDSD; đường menu theo bản đồ. |
| Xem danh sách phòng khám | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2691. Đã có ý định chon-phong-tai có bước trong chatbot-intents.js. |
| Lịch sử khám bệnh trong ngành | TIẾP NHẬN KHÁM BỆNH | new | HDSD-DMS dòng 2707. Bước form theo HDSD; đường menu theo bản đồ. |
| Danh sách bệnh nhân | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2731. Đã có ý định danh-sach-tiep-nhan có bước trong chatbot-intents.js. |
| Nhập thông tin sinh tồn | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2745. Đã có ý định sinh-ton có bước trong chatbot-intents.js. |
| Chỉ định dịch vụ | TIẾP NHẬN KHÁM BỆNH | insufficient | HDSD-DMS dòng 2765. Chỉ rõ điều kiện Viện phí tích Mua dịch vụ, không khám; nút mở CLS và lựa chọn lưu mất nhãn, FAQ phản biện SCN-0005 ghi chưa phát hành bước form. |
| Cập nhật công khám /phòng khám | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2787. Đã có ý định doi-phong-cong có bước trong chatbot-intents.js. |
| Kiểm tra thẻ BH từ cổng BH trong giao diện tiếp nhận | TIẾP NHẬN KHÁM BỆNH | partial_supplement | HDSD-DMS dòng 2809. Ý định cũ nhap-bhyt chưa có bước kiểm tra cổng riêng; bổ sung. |
| Xem lịch sử khám chữa bệnh cổng BHXH | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2829. Đã có ý định cls-lich-su-bhxh có bước trong chatbot-intents.js. |
| Xem lịch sử khám chữa bệnh tại CSYT | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2851. Đã có ý định cls-lich-su-csyt có bước trong chatbot-intents.js. |
| Quản lý chụp ảnh bệnh nhân | TIẾP NHẬN KHÁM BỆNH | existing_duplicate | HDSD-DMS dòng 2875. Đã có ý định chup-anh có bước trong chatbot-intents.js. |
| Đăng ký lịch khám | TIẾP NHẬN KHÁM BỆNH | conflicting | HDSD-DMS dòng 2944. DMS: lọc Từ/Đến ngày + Bác sĩ rồi nút Xem lịch bác sĩ; bản đồ: danh sách lịch hẹn, nút Thêm lịch hẹn/Tìm kiếm (F3). Đã có them-lich-hen-bn, them/sua/xoa-lich-bac-si; cần xác minh form thật trước khi viết thêm. |
| Danh sách bệnh nhân chờ khám | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 2976. Đã có ý định h005-danh-sach-kham có bước trong chatbot-intents.js. |
| Danh sách bệnh nhân khám bệnh | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 3010. Đã có ý định danh-sach-tiep-nhan có bước trong chatbot-intents.js (DMS trỏ Tiếp nhận/Danh sách bệnh nhân). |
| Khám lâm sàng (khám bệnh, hỏi bệnh) | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 3073. Đã có ý định h005-kham-lam-sang có bước trong chatbot-intents.js. |
| Quản lý, chỉ định dịch vụ cho bệnh nhân | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 3410. Đã có ý định h005-chi-dinh-cls có bước trong chatbot-intents.js. |
| Quản lý, chỉ định thuốc, vật tư cho bệnh nhân | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 3598. Đã có ý định h005-chi-dinh-thuoc-vat-tu có bước trong chatbot-intents.js. |
| Đổi công khám/ phòng khám | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4064. Đã có ý định h005-doi-cong-phong-trong-kham có bước trong chatbot-intents.js. |
| Chuyển phòng khám, chuyển khám chính/khám them | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4086. Đã có ý định h005-chuyen-phong-kham-chinh-them có bước trong chatbot-intents.js. |
| Hồ sơ khám sức khỏe cá nhân | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4126. Đã có ý định h005-ksk-ca-nhan có bước trong chatbot-intents.js. |
| KSK BN dưới 18 tuổi | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4395. Đã có ý định h005-ksk-duoi-18 có bước trong chatbot-intents.js. |
| KSK BN trên 18 tuổi | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4525. Đã có ý định h005-ksk-tren-18 có bước trong chatbot-intents.js (tóm tắt DMS ghi nhầm KSK lái xe). |
| Lịch sử khám chữa bệnh tại CSYT | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4765. Đã có ý định cls-lich-su-csyt có bước trong chatbot-intents.js. |
| Xem thông tin viện phí của BN | KHÁM BỆNH NGOẠI TRÚ | partial_supplement | HDSD-DMS dòng 4802. Ý định cũ xem-hanh-chinh-chi-phi ở Quản lý TTHC; DMS trỏ Thu viện phí bệnh nhân nên bổ sung riêng. |
| Nghỉ hưởng BHXH | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 4940. Đã có ý định h005-nghi-bhxh có bước trong chatbot-intents.js. |
| Phiếu tạm ứng | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 5221. Đã có ý định h005-phieu-tam-ung có bước trong chatbot-intents.js. |
| Nhập thông tin chi tiết bệnh án | KHÁM BỆNH NGOẠI TRÚ | new | HDSD-DMS dòng 5481. Bước form theo HDSD; đường menu theo bản đồ. |
| Quản lý thông tin hành chính bệnh nhân | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 5954. Đã có ý định cap-nhat-hanh-chinh có bước trong chatbot-intents.js. |
| Hẹn khám | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6180. Đã có ý định h005-hen-kham-bac-si có bước trong chatbot-intents.js. |
| In ấn | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6207. Đã có ý định h005-in-an-kham có bước trong chatbot-intents.js. |
| DS phiếu đã chỉ định | KHÁM BỆNH NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6225. Đã có ý định cls-phieu-da-chi-dinh có bước trong chatbot-intents.js (+ phieu-chi-dinh; DMS chỉ tham chiếu mục điều trị ngoại trú). |
| Phiếu đã chỉ định – Tab Xét nghiệm | KHÁM BỆNH NGOẠI TRÚ | new | HDSD-DMS dòng 6241. Mục DMS 6241 chỉ tham chiếu; bước thật ở Danh sách phiếu Xét nghiệm dòng 7601-7613. |
| Danh sách bệnh nhân khám bệnh | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6249. Đã có ý định danh-sach-tiep-nhan có bước trong chatbot-intents.js. |
| Thông tin hành chính | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6285. Đã có ý định cap-nhat-hanh-chinh có bước trong chatbot-intents.js. |
| Quản lý phiếu chăm sóc | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | insufficient | HDSD-DMS dòng 6439. Tóm tắt DMS ghi phiếu truyền máu, bước 1 ghi Nội trú/Điều trị nội trú và dừng ở tạo mới, không có nhập/lưu; bản đầy đủ là mục phiếu chăm sóc cấp 2, 3 dòng 9223 đã viết riêng. |
| Mở đợt điều trị ngoại trú | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6455. Đã có ý định h006-mo-dot có bước trong chatbot-intents.js. |
| Quản lý, chỉ định dịch vụ CLS của bệnh nhân | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6524. Đã có ý định h006-chi-dinh-cls có bước trong chatbot-intents.js (nội dung DMS lặp chỉ định CLS khi khám). |
| Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6712. Đã có ý định h005-chi-dinh-thuoc-vat-tu có bước trong chatbot-intents.js (nội dung DMS lặp Khám bệnh, không có bước riêng điều trị ngoại trú). |
| DS phiếu đã chỉ định | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6906. Đã có ý định cls-phieu-da-chi-dinh có bước trong chatbot-intents.js. |
| Lịch sử khám chữa bệnh tại CSYT | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6954. Đã có ý định cls-lich-su-csyt có bước trong chatbot-intents.js. |
| Xem thông tin viện phí của BN | QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 6991. Trùng mục Xem thông tin viện phí của BN dòng 4802, đã viết 195-xem-vien-phi-benh-nhan trong file này. |
| Quản lý hiển thị danh sách màn hình chờ | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | insufficient | HDSD-DMS dòng 7015. DMS chỉ một dòng tham chiếu Quản lý hành chính nội trú, không có bước cho điều trị ngoại trú. |
| Danh sách bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 7019. Đã có ý định h006-danh-sach có bước trong chatbot-intents.js. |
| Danh sách tờ điều trị | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 7128. Bước form theo HDSD; đường menu theo bản đồ. |
| Quản lý, chỉ định dịch vụ CLS của bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 7209. Đã có ý định h006-chi-dinh-cls có bước trong chatbot-intents.js. |
| Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 7397. Đã có ý định h005-chi-dinh-thuoc-vat-tu có bước trong chatbot-intents.js (nội dung DMS lặp Khám bệnh). |
| DS phiếu đã chỉ định | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 7563. Đã có ý định cls-phieu-da-chi-dinh có bước trong chatbot-intents.js. |
| Bệnh án chi tiết | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 8157. Trùng Nhập thông tin chi tiết bệnh án dòng 5481, đã viết 195-benh-an-chi-tiet trong file này. |
| Tóm tắt bệnh án | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 8630. Bước form theo HDSD; đường menu theo bản đồ. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Bệnh án Ngoại trú Răng Hàm Mặt | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 8710. Bước form theo HDSD; đường menu theo bản đồ. |
| Bệnh án Ngoại trú chung | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 8812. Bước form theo HDSD; đường menu theo bản đồ. |
| Bệnh án Ngoại trú Y học cổ truyền | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 8919. Bước form theo HDSD; đường menu theo bản đồ. |
| Bệnh án Ngoại trú Phục hồi chức năng | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9077. Bước form theo HDSD; đường menu theo bản đồ. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Tạo phiếu trả thuốc, vật tư | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 9179. Đã có ý định duoc-xuat-tra-nha-cung-cap có bước trong chatbot-intents.js (DMS là Nhập kho từ nhà cung cấp/Tạo phiếu xuất trả, không phải phiếu trả của bệnh nhân). |
| Quản lý phiếu chăm sóc cấp 2, 3 | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9223. Bỏ bước 1 DMS ghi Nội trú (sai ngữ cảnh); nhãn form theo DMS 9223-9257. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Quản lý phiếu truyền dịch | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9259. Bước DMS ghi nhầm Tạo phiếu truyền máu/Nội trú; lấy nhãn đúng ở đường dẫn dòng 9262. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Quản lý phiếu truyền máu | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9293. Bỏ bước 1 DMS ghi Nội trú (sai ngữ cảnh). Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Sơ kết điều trị 15 ngày | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9325. Bước form theo HDSD; đường menu theo bản đồ. |
| Theo dõi bệnh nhân lọc máu | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9401. Bước form theo HDSD; đường menu theo bản đồ. |
| Phiếu lọc máu HDF | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | insufficient | HDSD-DMS dòng 9498. Nội dung chép nguyên phiếu theo dõi lọc máu dòng 9401, không có nhãn/bước HDF riêng. |
| Thực hiện phục hồi chức năng | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 9595. Đã có ý định cls-phcn có bước trong chatbot-intents.js (nội dung DMS mục này lặp bệnh án phục hồi chức năng, đã viết 195-benh-an-phuc-hoi-chuc-nang). |
| Tạo tờ điều trị | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9697. Bước form theo HDSD; đường menu theo bản đồ. |
| Tạo phiếu thử phản ứng thuốc | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9801. Bước form theo HDSD; đường menu theo bản đồ. |
| Tạo phiếu hội chẩn | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | partial_supplement | HDSD-DMS dòng 9869. Ý định cũ cls-hoi-chan chỉ tab cập nhật/sao chép/in; bổ sung tạo phiếu. |
| Thông tin phiếu dị ứng thuốc | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 9959. Tóm tắt DMS ghi nhầm phiếu hội chẩn; bước form đúng dị ứng thuốc. |
| Thông tin phiếu khai thác tiền sử dị ứng | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 10021. Bước form theo HDSD; đường menu theo bản đồ. |
| Lịch sử khám chữa bệnh tại CSYT | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 10124. Đã có ý định cls-lich-su-csyt có bước trong chatbot-intents.js. |
| Quản lý phiếu trả thuốc | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 10161. Bước form theo HDSD; đường menu theo bản đồ. HDSD không ghi menu cấp trên nên menuPath=null. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Quản lý phiếu trả vật tư | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 10237. Đường tab Vật tư theo DMS 10244; bước chi tiết DMS chép mẫu thuốc nên chỉ giữ thao tác chung đã ghi. HDSD không ghi menu cấp trên nên menuPath=null. |
| Quản lý tai nạn thương tích | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 10437. Đã có ý định h005-tai-nan-thuong-tich có bước trong chatbot-intents.js. |
| Quản lý thông tin lịch hẹn | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 10514. Đã có ý định h005-hen-kham-bac-si có bước trong chatbot-intents.js. |
| Nghỉ hưởng BHXH | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | existing_duplicate | HDSD-DMS dòng 10562. Đã có ý định h005-nghi-bhxh có bước trong chatbot-intents.js. |
| Xử trí điều trị | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 10766. Bước form theo HDSD; đường menu theo bản đồ. |
| Thông tin tử vong | QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ | new | HDSD-DMS dòng 11051. Tóm tắt DMS ghi nhầm tiền sử dị ứng; bước form đúng tử vong. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Quản lý số phiếu thu, hóa đơn | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 11177-11295; bản đồ B1 nút Thêm mới (F2). |
| Quản lý DS BN thanh toán viện phí | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | conflicting | HDSD-DMS dòng 11380: nội dung trùng DS phiếu thu, hóa đơn (lẻ) dòng 11554, tên menu DMS không có trong bản đồ; dùng intent 195-vp-ds-phieu-thu-le. |
| Thanh toán viện phí cho BN | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | existing_duplicate | HDSD-DMS dòng 11538; đã có bot22-thanh-toan đúng menu Thu viện phí bệnh nhân và các bước. |
| DS phiếu thu, hóa đơn của BN | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 11554-11656; bản đồ B2. |
| Danh sách hóa đơn | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 11712-11786 hóa đơn gộp; bản đồ B3. |
| Phát hành hóa đơn | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 11792-11849; bản đồ B4. Tích hợp 1.9.5: siết pattern, không nuốt câu cũ 'gửi và phát hành hóa đơn điện tử' của kho. |
| Quản lý DS phiếu thu BN | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | conflicting | HDSD-DMS dòng 11855: trùng nguyên chức năng và bước với DS phiếu thu, hóa đơn (lẻ) dòng 11554; dùng 195-vp-ds-phieu-thu-le. |
| Duyệt BHYT | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12013-12030; bản đồ B6 nhãn Duyệt bảo hiểm, nút Duyệt (HDSD ghi Duyệt tất cả). Tích hợp 1.9.5: giữ tên HDSD 'Duyệt BHYT' để hỏi vị trí/gợi ý menu Duyệt bảo hiểm vẫn nói rõ chưa có form chung đã xác minh + nút XML như 1.9.3; kịch bản HDSD mỏng này chưa nghiệm thu form thật. |
| Xuất file bảo hiểm | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12032-12049; bản đồ B7 nút Tìm kiếm, Xuất XML, Xuất Excel. |
| Gửi bảo hiểm theo danh sách | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12051-12068; bản đồ B8 nút Kiểm tra XML, Gửi bảo hiểm (khác nhãn Ký/Gửi XML lẻ của HDSD). |
| Khóa số liệu duyệt bảo hiểm | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12070-12087; bản đồ B9 theo Tháng quyết toán. |
| Chuyển thông tin bảo hiểm | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | conflicting | HDSD-DMS dòng 12089-12111 chỉ nói chung tìm/chọn/chuyển/lưu; bản đồ không có lá này, chỉ có Chuyển đối tượng B12, không chắc cùng chức năng. |
| Sửa thông tin file XML | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | partial_supplement | HDSD-DMS dòng 12113-12134; bản đồ B11. Khác xml-tong (Cập nhật XML trong Duyệt bảo hiểm). |
| Quản lý chứng từ đẩy cổng BHXH | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12136-12159; bản đồ B10 chỉ thấy Tìm kiếm/Thêm mới/Xuất Excel nên bỏ bước ký, gửi chưa xác minh. |
| Quản lý, đẩy giấy KSK lái xe lên cổng BHXH | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12161-12185; bản đồ B13 nút Đẩy cổng. |
| Thu tiền bán thuốc | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12187-12213; bản đồ B14 Thu viện phí nhà thuốc, bỏ Miễn giảm/Duyệt không thấy trên form thật. |
| Ký danh mục BHXH | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12215-12237 mô tả lệch sang hồ sơ XML; chỉ lấy luồng chọn dòng/ký/xuất, nhãn theo bản đồ B15. |
| Thu tiền công nợ | QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT | new | HDSD-DMS dòng 12239-12268; bản đồ B17 nút Thu tiền, form thu chưa khảo sát thật. |
| Quản lý thầu thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12316-12366; bản đồ E14. |
| Nhập xuất thuốc, vật tư từ nhà cung cấp | QUẢN LÝ DƯỢC VẬT TƯ | existing_duplicate | HDSD-DMS dòng 12368; đã có duoc-nhap-nha-cung-cap và duoc-xuat-tra-nha-cung-cap. |
| Nhập xuất thuốc, vật tư từ kho khác | QUẢN LÝ DƯỢC VẬT TƯ | existing_duplicate | HDSD-DMS dòng 12528; đã có duoc-nhap-xuat-kho-khac đúng menu Điều chuyển giữa các kho. |
| Nhập khác thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12715-12798; bản đồ E6 Nhập kho > Nhập khác. |
| Duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12800-12846; bản đồ E10 Duyệt điều chuyển giữa các kho. |
| Duyệt yêu cầu điều chỉnh kho thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12848-12890; bản đồ E10. |
| Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12892-12928 mẫu duyệt phiếu; bản đồ E11 lá đúng tên, Mẫu A. |
| Khóa lô thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12968-12978; bản đồ E15 nút Khóa lô/Mở khóa. |
| Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12980-12986; bản đồ E1. Tích hợp 1.9.5: bỏ pattern rộng tra cứu đơn thuốc ở Dược để giữ đáp án kho cũ cho câu đó. |
| Tra cứu thuốc vật tư tồn kho, kho trực, tủ trực | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 12992-13000; bản đồ E4 Tra cứu tồn kho. |
| Tra cứu thẻ kho | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 13002-13010; bản đồ E2. |
| Tra cứu nhập xuất tồn | QUẢN LÝ DƯỢC VẬT TƯ | new | HDSD-DMS dòng 13012-13020; bản đồ E3. Khác lt-tra-cuu-nxt của liên thông. |
| Nhập bù thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | insufficient | HDSD-DMS dòng 13022-13030 là boilerplate tra cứu nhập xuất tồn/in phiếu, không có bước nhập bù; bản đồ chỉ có menu Kiểm kê > Nhập bù thuốc vật tư. |
| Xuất thừa thuốc, vật tư | QUẢN LÝ DƯỢC VẬT TƯ | insufficient | HDSD-DMS dòng 13032-13040 là boilerplate tra cứu nhập xuất tồn/in phiếu, không có bước xuất thừa; bản đồ chỉ có menu Kiểm kê > Xuất thừa thuốc vật tư. |
| Cài đặt hẹn khám | QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM | insufficient | HDSD-DMS dòng 13056-13064 chỉ có 4 heading, không bước form. |
| Quản lý lịch hẹn khám | QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM | conflicting | HDSD-DMS dòng 13066-13108 nội dung là Khai báo thời gian khám, không có lá này trong bản đồ; lịch hẹn thật đã có them-lich-hen-bn, tra-cuu-lich-hen. |
| Quản lý cập nhật phòng thực hiện | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | existing_duplicate | HDSD-DMS dòng 13112; đã có h014-chuyen-phong-cap-stt. |
| Quản lý bệnh phẩm | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | existing_duplicate | HDSD-DMS dòng 13225; đã có h013-xn-tiep-nhan-benh-pham, h013-xn-tim-phieu, h013-xn-barcode. |
| Nhập kết quả sinh thiết | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | existing_duplicate | HDSD-DMS dòng 13757; đã có h013-sinh-thiet-nhap-ket-qua phía thực hiện. |
| Nhập kết quả soi đờm | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14030-14079; cls-kq-soi-dom chỉ xem kết quả. |
| Nhập kết quả Kháng RMP Xpert | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14082-14130; cls-kq-xpert chỉ xem. |
| Nhập kết quả VK lao | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14132-14201; cls-kq-vi-khuan-lao chỉ xem. |
| Nhập KQ kháng sinh đồ | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | existing_duplicate | HDSD-DMS dòng 14205; đã có h013-khang-sinh-do-nhap. |
| Nhập KQ nhuộm phiến đồ Papanicolaou | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14294-14339; cls-kq-papanicolaou chỉ xem. |
| Nhập KQ XN PAP SMEAR | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14341-14390; cls-kq-pap-smear chỉ xem. |
| Nhập KQ XN Xpert | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | partial_supplement | HDSD-DMS dòng 14392-14440; cls-kq-xpert chỉ xem, tách khỏi Kháng RMP Xpert. |
| Nhập kết quả huyết học miễn dịch truyền máu | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | insufficient | HDSD-DMS dòng 14442-14490 chép nguyên option và trường Xpert, không có bước huyết học/truyền máu thật. |
| Xuất thuốc - vật tư | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | new | HDSD-DMS dòng 14492-14538 kê thuốc vật tư kèm dịch vụ xét nghiệm; bản đồ C4. |
| Kết nối PACS cơ bản | QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG | existing_duplicate | HDSD-DMS dòng 14540 lặp chuyển phòng và thực hiện CĐHA/RIS; đã có h014-ris-pacs-van-hanh, h014-chuyen-phong-cap-stt. |
| Dự trù vật tư tiêu hao | QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO | new | HDSD-DMS dòng 15576-15682 mẫu phiếu dự trù; bản đồ E8 Dự trù, hoàn trả tiêu hao khoa phòng. |
| Duyệt dự trù vật tư tiêu hao | QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO | new | HDSD-DMS dòng 15684-15730 mẫu duyệt phiếu; bản đồ E11 Duyệt phiếu dự trù tiêu hao. |
| Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc | NHÀ THUỐC BỆNH VIỆN | existing_duplicate | HDSD-DMS dòng 15734 cùng màn nhập nhà cung cấp; đã có duoc-nhap-nha-cung-cap, chọn kho nhà thuốc. |
| Nhập xuất thuốc từ nhà thuốc khác | NHÀ THUỐC BỆNH VIỆN | partial_supplement | HDSD-DMS dòng 15894-15996; duoc-nhap-xuat-kho-khac chưa bắt câu nhà thuốc khác. |
| Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác | NHÀ THUỐC BỆNH VIỆN | new | HDSD-DMS dòng 15998-16044; bản đồ E10 Duyệt điều chuyển giữa các kho. |
| Quản lý đơn bán hàng | NHÀ THUỐC BỆNH VIỆN | new | HDSD-DMS dòng 16046-16082; bản đồ E12 tab Bán thuốc. |
| Đồng bộ đơn thuốc về cổng dược | NHÀ THUỐC BỆNH VIỆN | insufficient | HDSD-DMS dòng 16084-16086 chỉ một dòng mô tả, không menu bản đồ, không bước. |
| Tra cứu thuốc bán theo ngày | NHÀ THUỐC BỆNH VIỆN | new | HDSD-DMS dòng 16088-16100; bản đồ E12; SCN-0011 FAQ phản biện. |
| Danh sách bệnh nhân chờ tiếp nhận | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | partial_supplement | HDSD DMS dòng 16104; ý định cũ h006-cho-nhap-khoa là điều trị ngoại trú |
| Danh sách bệnh nhân | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16138 |
| Quản lý, chỉ định dịch vụ CLS của bệnh nhân | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | partial_supplement | HDSD DMS dòng 16155; gộp mục cùng tên HDSD dòng 17554 (đường Điều trị nội trú); cũ h005-chi-dinh-cls là khi khám |
| Tạo phiếu suất ăn | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 16343; nhãn tab/nút theo bản đồ D7 Trùng thật với 195-nt-dat-suat-an (nhóm 5): cùng màn hình Nội trú → Quản lý suất ăn → Đặt suất ăn, tạo phiếu suất ăn chính là đặt suất rồi Lưu đặt suất; gộp một intent khi tích hợp 1.9.5 (giữ bản có bước lọc). |
| Danh sách suất ăn | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 16376; đã có cls-suat-an (tab Suất ăn); HDSD chỉ ghi tương tự danh sách phiếu công khám |
| Danh sách ngày giường | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | insufficient | HDSD DMS dòng 16385; chỉ ghi tương tự danh sách phiếu công khám, mô tả sai là phiếu suất ăn; không bước thật |
| Danh sách phiếu chăm sóc | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16392; bỏ mô tả boilerplate sai 'phiếu truyền máu', lấy đường dẫn/bước chăm sóc Tích hợp 1.9.5: phiếu chăm sóc có ở cả điều trị ngoại trú và nội trú nên danh sách nội trú bắt buộc ngữ cảnh nội trú. |
| Danh sách phiếu truyền dịch | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16408; bước HDSD ghi nhầm 'Tạo phiếu truyền máu', lấy nhãn ở đường dẫn Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Danh sách phiếu truyền máu | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16442 Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Danh sách phiếu vận chuyển | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | insufficient | HDSD DMS dòng 16474; chỉ ghi tương tự danh sách phiếu công khám, mô tả sai là phiếu suất ăn; không bước thật |
| Tạo phiếu vận chuyển | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16481; menu theo bản đồ, HDSD ghi sai cha Ngoại trú |
| Tạo phiếu chăm sóc cấp I | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16506 |
| Tạo phiếu chăm sóc cấp II, III | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16542 Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Tạo phiếu truyền dịch | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16578; bước HDSD ghi nhầm 'Tạo phiếu truyền máu', lấy nhãn ở đường dẫn Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Tạo phiếu truyền máu | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16612 Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Theo dõi chức năng sống | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16644; bước HDSD ghi nhầm phiếu khám thai, lấy nhãn ở đường dẫn |
| Tạo phiếu khám sinh sản/ Sổ khám thai | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16682 |
| Tạo phiếu khám sinh sản/ Sổ CS SKSS | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16708 |
| Tạo phiếu khám sinh sản/ Sổ khám phụ khoa | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16734 |
| Tạo phiếu khám sinh sản/ Sổ đẻ | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16758 |
| Tạo phiếu khám sinh sản/ Sổ đặt vòng | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16784 |
| Tạo phiếu khám sinh sản/ Sổ nạo phá thai | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16807 |
| Sổ sơ sinh (BMTE) | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16833 |
| Sổ trẻ em đến 6 tuổi (BMTE) | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16856 |
| Cấp giấy chứng sinh | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16884; mục chỉ dẫn tương tự 3.16.72; bước đọc ở HDSD dòng 23836, nhóm sau không tạo trùng |
| Quản lý liên thông BMTE | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16888; menu/nhãn nút theo bản đồ B19, HDSD ghi đường cũ |
| Tạo phiếu truyền máu hòa hợp | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16907 |
| Chuyển phòng cho bệnh nhân | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 16939; HDSD đặt ở Điều trị ngoại trú, khớp bản đồ D10 |
| Lịch sử khám chữa bệnh tại CSYT | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17040; đã có cls-lich-su-csyt |
| Lịch sử tiếp nhận vào khoa | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | insufficient | HDSD DMS dòng 17077; chỉ ghi tham chiếu phần điều trị ngoại trú, không có mục bước tương ứng trong HDSD |
| Thông tin viện phí | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17205; cũ bot22-thanh-toan là thu tiền; ô tìm theo bản đồ B5 Trùng thật với 195-xem-vien-phi-benh-nhan (nhóm 2): cùng màn hình Viện phí và bảo hiểm → Thu viện phí bệnh nhân, cùng bước quét/nhập mã BA rồi xem dịch vụ/phiếu thu; gộp một intent khi tích hợp 1.9.5. |
| Lập phiếu tạm ứng | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17227; đã có h005-phieu-tam-ung, đúng form Đề nghị tạm ứng khi khám |
| Kê ngày giường | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 17319; menu theo bản đồ, HDSD ghi sai cha |
| DS phiếu đã chỉ định | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17345; đã có cls-phieu-da-chi-dinh; mục chỉ ghi tương tự mục khác |
| Quản lý trả thuốc/ Tạo phiếu trả thuốc, vật tư | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | new | HDSD DMS dòng 17349; form trong hồ sơ, không có lá menu trong bản đồ Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Xóa bệnh nhân | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | insufficient | HDSD DMS dòng 17465; chỉ có đường dẫn Khác/Xóa bệnh nhân, không bước/xác nhận; thao tác xóa không tự suy |
| Quản lý bệnh nhân chờ vào khoa | QUẢN LÝ HÀNH CHÍNH NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17471; HDSD ghi tương tự mục Danh sách bệnh nhân chờ tiếp nhận, đã tạo 195-nt-ds-cho-tiep-nhan |
| Danh sách bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17477; HDSD ghi tương tự Danh sách bệnh nhân hành chính nội trú, đã tạo 195-nt-danh-sach-benh-nhan |
| Tóm tắt hồ sơ bệnh án | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17481; cũ cv-tom-tat-hsba là XML8 ở Khám bệnh, pattern cũ rộng cần xếp ưu tiên khi tích hợp Trùng thật với 195-nt-tom-tat-benh-an (nhóm 5): cùng Nội trú → Điều trị nội trú → menu Bệnh án → Tóm tắt bệnh án; gộp một intent khi tích hợp 1.9.5, trường nhập chi tiết của mục này đưa vào intent giữ lại. |
| Quản lý, chỉ định dịch vụ CLS của bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17554; cùng chức năng mục Quản lý, chỉ định dịch vụ CLS hành chính, đã tạo 195-nt-chi-dinh-cls |
| Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17688; chỉ tham chiếu điều trị ngoại trú (HDSD dòng 7397, form Chỉ định thuốc vật tư khi khám); đã có h005-chi-dinh-thuoc-vat-tu |
| Quản lý phẫu thuật thủ thuật | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 17696; nút hoàn thành/gỡ/in là biểu tượng trống trong HDSD, Quản lý PTTT không có trong bản đồ |
| Cập nhật thông tin phẫu thuật thủ thuật | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17795; đã có cls-pttt-cap-nhat |
| Cập nhật thông tin phẫu thuật thủ thuật/ Thuốc, vật tư đi kèm | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 17954; đã có cls-tvt-danh-sach |
| Cập nhật thông tin phẫu thuật thủ thuật/ Loại phẫu thuật thủ thuật | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18008; Quản lý PTTT không có trong bản đồ nên menuPath null; khác cls-pttt-chuyen-loai |
| Cập nhật thông tin phẫu thuật thủ thuật/ Tạo phiếu phụ thu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | partial_supplement | HDSD DMS dòng 18028; Quản lý PTTT không có trong bản đồ; cũ chỉ có phụ thu khi khám |
| Cập nhật thông tin phẫu thuật thủ thuật/ Danh sách phiếu phụ thu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 18152; đã có h005-phieu-phu-thu-pttt |
| Quản lý phẫu thuật thủ thuật/Chứng nhận phẫu thuật thủ thuật | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18172; Quản lý PTTT không có trong bản đồ nên menuPath null |
| Quản lý phẫu thuật thủ thuật/Phiếu đếm Gạc, dụng cụ | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18229; Quản lý PTTT không có trong bản đồ nên menuPath null |
| Quản lý phẫu thuật thủ thuật/Bảng kiểm an toàn phẫu thuật thủ thuật | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18284; Quản lý PTTT không có trong bản đồ nên menuPath null |
| Phiếu gây mê hồi sức | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18361; HDSD chỉ có bước mở phiếu, không bước lưu form |
| Danh sách phiếu chăm sóc | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 18543; tương tự hành chính nội trú, đã tạo 195-nt-ds-phieu-cham-soc |
| Danh sách phiếu suất ăn | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 18547; đã có cls-suat-an |
| Danh sách phiếu truyền dịch | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 18551; tương tự hành chính nội trú, đã tạo 195-nt-ds-phieu-truyen-dich |
| Danh sách phiếu hội chẩn | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | partial_supplement | HDSD DMS dòng 18555; cũ cls-hoi-chan là tab Hội chẩn; bước 3 HDSD ghi lệch 'tạo phiếu điều trị', lấy đường dẫn |
| Danh sách phiếu truyền máu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | existing_duplicate | HDSD DMS dòng 18635; tương tự hành chính nội trú, đã tạo 195-nt-ds-phieu-truyen-mau |
| Danh sách phiếu vận chuyển | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 18639; tương tự mục hành chính nội trú vốn chỉ ghi tương tự công khám, không bước thật |
| Danh sách phiếu phản ứng thuốc | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18643; HDSD đặt ở Điều trị ngoại trú |
| Bệnh án chung/ Hỏi bệnh | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18699 |
| Bệnh án chung/ Khám bệnh | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18771 |
| Bệnh án chi tiết/ Hỏi khám bệnh | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18836 |
| Bệnh án Nội khoa | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 18953; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Nhi khoa | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19095; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Truyền nhiễm | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19243; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Phụ khoa | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19393; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Sản khoa | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19573; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Sơ sinh | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19811; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Tâm thần | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 19983; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Da liễu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 20159; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Huyết học-Truyền máu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 20326; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Ngoại khoa | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 20542; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Bỏng | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 20709; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án tai mũi họng, không bước thật cho mục này |
| Bệnh án Ung bướu | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 20876; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án tai mũi họng, không bước thật cho mục này |
| Bệnh án Răng Hàm Mặt | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 21043; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án tai mũi họng, không bước thật cho mục này |
| Bệnh án Tai Mũi Họng | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 21210; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Nội trú Y học cổ truyền | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 21377; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án Nội trú Nhi Y học cổ truyền | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 21627; mẫu họ bệnh án, HDSD mục này ghi đúng tên (một dòng ghi nhầm Sản khoa, các bước còn lại đúng) |
| Bệnh án Mắt (chấn thương) | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 21920; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án Mắt trẻ em, không bước thật cho mục này |
| Bệnh án Mắt Bán phần trước | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 22005; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án Mắt trẻ em, không bước thật cho mục này |
| Bệnh án Mắt (Đáy mắt) | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 22090; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án Mắt trẻ em, không bước thật cho mục này |
| Bệnh án Mắt (Glocom) | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 22175; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án Mắt trẻ em, không bước thật cho mục này |
| Bệnh án Mắt (Lác) | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | insufficient | HDSD DMS dòng 22260; boilerplate sai ngữ cảnh: toàn bộ bước ghi bệnh án Mắt trẻ em, không bước thật cho mục này |
| Bệnh án Mắt trẻ em | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 22345; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án phục hồi chức năng | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 22430 Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Bệnh án phục hồi chức năng nhi | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 22564 |
| Bệnh án Thần kinh | QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ | new | HDSD DMS dòng 22710; mẫu họ bệnh án, HDSD mục này ghi đúng tên |
| Bệnh án chi tiết/ Tổng kết hồ sơ bệnh án | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 22901; menu lá theo bản đồ D1. |
| Bệnh án chi tiết/ Thông tin bệnh nhân | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23003; menu lá theo bản đồ D1. |
| Sơ kết điều trị | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23039; các bước ghi Điều trị nội trú (đường dẫn ghi ngoại trú, đã bỏ). |
| Tóm tắt bệnh án | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 23115; ý định cũ cv-tom-tat-hsba chỉ nói trường XML8. |
| Tạo tờ điều trị | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | conflicting | HDSD DMS dòng 23195 ở mục nội trú nhưng đường dẫn và bước đều ghi Điều trị ngoại trú. |
| Tạo phiếu thử phản ứng thuốc | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | conflicting | HDSD DMS dòng 23297 ở mục nội trú nhưng đường dẫn và bước đều ghi Điều trị ngoại trú. |
| Tạo hội chẩn thuốc duyệt lãnh đạo | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23373. |
| Lịch sử khám chữa bệnh tại CSYT | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 23448 chỉ tham chiếu; đã có cls-lich-su-csyt. |
| Khám chuyên khoa (nội viện) | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23452; chỉ lấy bước xem danh sách, bỏ bước mẫu hội chẩn. |
| Kết thúc khám chuyên khoa | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | insufficient | HDSD DMS dòng 23492 chỉ tới màn hình, không ghi nút/xác nhận kết thúc. |
| Tra cứu khám chuyên khoa nội viện | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23502; bỏ thao tác Xóa BN không liên quan. |
| Khám chuyên khoa phòng khám | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 23533; chỉ lấy bước xem danh sách, bỏ bước mẫu hội chẩn. |
| Lịch sử khám chuyên khoa | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | insufficient | HDSD DMS dòng 23583 chỉ tham chiếu, không có bước riêng. |
| Quản lý thông tin lịch hẹn | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 23788 là hẹn tái khám ở Khám bệnh; đã có h005-hen-kham-bac-si. |
| Cấp giấy chứng sinh | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 23836; các bước ghi Điều trị Nội trú. Trùng thật với 195-nt-cap-giay-chung-sinh (nhóm 4): cùng Nội trú → Điều trị nội trú → Khác/Giấy chứng sinh, bước giống hệt; gộp một intent khi tích hợp 1.9.5. |
| Nghỉ hưởng bảo hiểm xã hội | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 23963 ở form Khám bệnh; đã có h005-nghi-bhxh. |
| Nghỉ dưỡng thai | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 24140, bảng ô/nút của đúng form. |
| Tạo phiếu đình chỉ thai | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 24202; đường menu mơ hồ nên menuPath=null. |
| Xử trí điều trị | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | conflicting | HDSD DMS dòng 24233: mọi nhánh ghi Xử trí điều trị ngoại trú, nút lưu là biểu tượng trống. |
| Thông tin tử vong | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 24518; đường nội trú nhưng bước 1 ghi ngoại trú nên menuPath=null. Tích hợp 1.9.5: chức năng có ở cả điều trị ngoại trú và nội trú (đường vào khác) nên pattern bắt buộc ngữ cảnh phân hệ, không trả nhầm khi câu trần. |
| Chuyển viện | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 24647; ý định cũ h005-xu-tri-chuyen-vien là từ Khám bệnh. |
| Diễn biến bệnh | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 24687. |
| Lịch sử bệnh nhân | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | new | HDSD DMS dòng 24730. |
| DS phiếu đã chỉ định | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 24768 ở Khám bệnh; đã có cls-phieu-da-chi-dinh và phieu-chi-dinh. |
| DS phiếu đã chỉ định - Tab XN - Nhập thông tin sinh thiết | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25359; đã có cls-sinh-thiet-nhap với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Nhập thông tin giải phẫu | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25443; đã có cls-giai-phau-nhap với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ sinh thiết | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25527; đã có cls-kq-sinh-thiet với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ giải phẫu | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25568; đã có cls-kq-giai-phau với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ soi đờm | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25609; đã có cls-kq-soi-dom với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ kháng RMP Xpert | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25647; đã có cls-kq-xpert với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ vi khuẩn lao | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25666; đã có cls-kq-vi-khuan-lao với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ kháng sinh đồ ngoài lao | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25685; đã có cls-kq-khang-sinh-do với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ nhuộm phiến đồ Papanicolaou | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25704; đã có cls-kq-papanicolaou với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab XN - Xem KQ XN PAP SMEAR | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25723; đã có cls-kq-pap-smear với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab CĐHA - Nhập thông tin sinh thiết | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25742; đã có cls-sinh-thiet-cdha với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab CĐHA - Bảng tầm soát chụp MRI | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25783; đã có cls-mri với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab PTTT - Cập nhật PTTT | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25790; đã có cls-pttt-cap-nhat với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab PTTT - Cập nhật nhiều PTTT | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 25794 đúng nội trú; ý định cũ cls-pttt-nhieu dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - Đổi dịch vụ | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25820; đã có cls-pttt-doi-dich-vu với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab PTTT - Phân tỷ lệ BS thực hiện | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 25824; đã có cls-pttt-ty-le với bước đầy đủ hơn. |
| DS phiếu đã chỉ định - Tab PTTT - Chuyển loại PTTT | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 25846 đúng nội trú; ý định cũ cls-pttt-chuyen-loai dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu thực hiện PHCN | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 25868 đúng nội trú; ý định cũ cls-phcn dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu TVT đi kèm | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 25894 đúng nội trú; ý định cũ cls-tvt-tao dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - DS phiếu TVT đi kèm | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 25983 đúng nội trú; ý định cũ cls-tvt-danh-sach dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu phụ thu | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 26040 đúng nội trú; ý định cũ h005-chi-dinh-dv-khac-kham dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - DS phiếu phụ thu | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 26166 đúng nội trú; ý định cũ h005-phieu-phu-thu-pttt dùng chung Khám/ngoại trú. |
| DS phiếu đã chỉ định - Tab PTTT - Chuẩn bị trước mổ | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | partial_supplement | HDSD DMS dòng 26188 đúng nội trú; ý định cũ cls-truoc-mo dùng chung Khám/ngoại trú. |
| Quản lý trả thuốc /Tạo phiếu trả thuốc, vật tư | A. QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ (97 mục) | existing_duplicate | HDSD DMS dòng 26218; thao tác trong hồ sơ nên menuPath=null. Trùng mục cùng tên nhóm 4, giữ 1 intent 195-nt-tao-phieu-tra-thuoc. |
| Bổ sung, hoàn trả thuốc, vật tư tủ trực | A. QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ (5 mục) | new | HDSD DMS dòng 26296; menu bản đồ E8. |
| Quản lý phiếu lĩnh thuốc, vật tư | A. QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ (5 mục) | new | HDSD DMS dòng 26400; menu bản đồ Phần D. |
| Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực | A. QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ (5 mục) | new | HDSD DMS dòng 26481; menu bản đồ Phần D. |
| Tổng hợp phiếu trả thuốc, vật tư | A. QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ (5 mục) | new | HDSD DMS dòng 26562; menu bản đồ Phần D. |
| Tổng hợp phiếu trả thuốc, vật tư tủ trực | A. QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ (5 mục) | new | HDSD DMS dòng 26643; menu bản đồ Phần D (nhãn bản đồ có chữ bù). |
| Quản lý giường | A. QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH (4 mục) | new | HDSD DMS dòng 26726; màn hình bản đồ D9. |
| Thêm mới, sửa giường | A. QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH (4 mục) | new | HDSD DMS dòng 26742; menu bản đồ D9. |
| Xếp giường cho bệnh nhân | A. QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH (4 mục) | insufficient | HDSD DMS dòng 26767: nút xếp giường là biểu tượng trống, bước ghi Điều trị ngoại trú. |
| Kê giường | A. QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH (4 mục) | conflicting | HDSD DMS dòng 26795 tham chiếu Kê ngày giường dòng 17319 ghi Ngoại trú, nút biểu tượng trống. |
| Đặt suất ăn | A. QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN (2 mục) | new | HDSD DMS dòng 26801; màn hình/nút bản đồ D7. |
| Nhà ăn chốt suất ăn | A. QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN (2 mục) | new | HDSD DMS dòng 26834; nhãn nút theo bản đồ D8 là Chốt suất ăn. |
| Ký và trình Ký số/ Ký điện tử | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27101-27116 ghi rõ ký phiếu đã chỉ định; không có lá trùng tên trong bản đồ nên menuPath=null. |
| Quản lý Ký số/ Ký điện tử | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | insufficient | DMS dòng 27118-27122 chỉ là yêu cầu URD quản lý chức danh ký số, không menu/bước form; ý định cũ admin-hmis-chuc-danh-ky-so chỉ bao cấu hình chức danh nhân viên. |
| Quản lý file đính kèm | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27124-27140; bỏ bước scan/ký ghi 'giả định', chỉ giữ upload rõ ràng; menu không trùng bản đồ. |
| Ký số file đính kèm | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27142-27207 ghi rõ; menu không trùng bản đồ. |
| Xem thông tin trình ký | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27209-27283 ghi rõ phiếu chờ phê duyệt; menu không trùng bản đồ. |
| Xuất file PDF HSBA đã ký | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | conflicting | Tiêu đề xuất PDF nhưng DMS dòng 27285-27350 chỉ hướng dẫn xem/lọc/ký bổ sung/hủy ký HSBA, không có nút hay bước xuất PDF. |
| Xem HSBA trên EMR | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27352-27365 ghi rõ, bỏ ví dụ định danh; không lá trùng tên trong bản đồ. |
| Xem lịch sử điều trị | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27367-27381; menu Khám bệnh từ bản đồ Ngoại trú → Khám bệnh. |
| Ký lãnh đạo | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | new | HDSD DMS dòng 27383-27428 ghi rõ ký lãnh đạo mẫu phiếu in; không gán lá EMR - Duyệt lãnh đạo vì chưa chắc cùng chức năng. |
| Theo dõi lưu trữ emr/theo-doi-luu-tru | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | conflicting | DMS dòng 27430-27435 không có bước, mô tả nhập/ký bệnh án ngoại trú lệch tên Theo dõi lưu trữ; bản đồ ghi màn hình trắng/xám lúc khảo sát. |
| Kết xuất emr/ket-xuat | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | conflicting | Tiêu đề Kết xuất nhưng DMS dòng 27437-27472 là Ký lưu trữ lãnh đạo/Từ chối hồ sơ, không phải bước kết xuất. |
| Ký số — họ bệnh án/phiếu/giấy/biên bản (một khung ký, khác loại chứng từ) | QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ | conflicting | 41 H3 DMS dòng 27474-30152 lặp boilerplate Ngoại trú/Khám bệnh/Mở BADN cả cho bệnh án nội trú, có nút ghi chưa phát triển; cần kiểm form TEST từng họ trước khi nhân mẫu. |
| Bàn giao hồ sơ bệnh án ngoại trú | QUẢN LÝ BỆNH ÁN | new | HDSD DMS dòng 30436-30453; menu bản đồ Hồ Sơ Bệnh Án → EMR - Bàn giao, nút Tổng hợp khớp cấu trúc khảo sát; không liệt kê bộ lọc lệch nhau. |
| Danh mục phiếu CA | QUẢN LÝ BỆNH ÁN | insufficient | DMS dòng 30459-30467 không có menu bản đồ và chỉ nêu tên trường cấu hình ký số/EMR kỹ thuật, không quy tắc giá trị; không phát hành bước cấu hình CA. |
| Quản lý mượn trả bệnh án | QUẢN LÝ BỆNH ÁN | conflicting | Tiêu đề mượn trả nhưng DMS dòng 30469-30530 chỉ xem/kết xuất/ký/hủy ký HSBA, không có thao tác mượn hay trả bệnh án. |
| Đồng bộ thông tin bệnh án từ HIS sang EMR tại các thời điểm: | QUẢN LÝ BỆNH ÁN | partial_supplement | Ý định cũ bot22-dong-bo-emr chỉ hỏi làm rõ; bổ sung bước HDSD DMS dòng 30532-30568. Không lá trùng tên trong bản đồ. |
| Đồng bộ bệnh án tại chức năng bàn giao hồ sơ bệnh án | QUẢN LÝ BỆNH ÁN | conflicting | Tiêu đề đồng bộ tại bàn giao nhưng DMS dòng 30570-30635 chỉ xem/lọc/ký bổ sung/hủy ký phiếu HSBA, không có bước đồng bộ. |
| Duyệt nhận | QUẢN LÝ BỆNH ÁN | new | HDSD DMS dòng 30639-30689; menu bản đồ Hồ Sơ Bệnh Án → EMR - Duyệt nhận. |
| Kết xuất hồ sơ bệnh án | QUẢN LÝ BỆNH ÁN | new | HDSD DMS dòng 30693-30727; menu bản đồ Hồ Sơ Bệnh Án → Kết xuất. |
| Dự trù liên thông | LIÊN THÔNG HIS L2 – HMIS | new | HDSD DMS dòng 30757-30825, menu bản đồ khớp; bỏ nhánh Duyệt nhận vì DMS sao chép sai nút Gửi yêu cầu. |
| Hoàn trả liên thông | LIÊN THÔNG HIS L2 – HMIS | new | HDSD DMS dòng 30827-30871, menu bản đồ khớp; bỏ mô tả sao chép phiếu dự trù. |
| Xuất nhập tồn liên thông | LIÊN THÔNG HIS L2 – HMIS | existing_duplicate | Đã có ý định cũ lt-tra-cuu-nxt theo bản đồ Dược → Liên thông dược → Tra cứu nhập xuất tồn liên thông. |
| Liên thông Báo cáo TT22 | LIÊN THÔNG HIS L2 – HMIS | existing_duplicate | Đã có ý định cũ lt-bc-tt22 theo bản đồ Dược → Liên thông dược → Liên thông báo cáo thông tư 22. |
| Cấu hình - Đăng ký liên thông | LIÊN THÔNG HIS L2 – HMIS | conflicting | DMS dòng 30915-30939 mơ hồ và lệch trường tab Cấu hình/Đăng ký trong bản đồ; tài liệu liên thông trạm cũ ghi DMS hỗ trợ cấu hình. Không hướng dẫn nhập thông tin xác thực cổng. |
| Danh mục map thuốc vt liên thông | LIÊN THÔNG HIS L2 – HMIS | new | DMS dòng 30941-30945 chỉ nêu hiển thị thuốc đã map; menu bản đồ Dược → Liên thông dược → Thuốc đã map liên thông, chỉ chỉ đường. |
| Dự trù hoàn trả liên thông His 4.0 - His 4.0 | LIÊN THÔNG HIS L2 – HMIS | existing_duplicate | Đã có ý định cũ lt-tram-du-tru-hoan-tra, lt-tram-du-tru và lt-tram-hoan-tra. |
| Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0 | LIÊN THÔNG HIS L2 – HMIS | partial_supplement | Ý định cũ lt-tram-duyet chưa có lọc, Chấp nhận/Từ chối và Hủy duyệt trong DMS dòng 31001-31041. |
| Đồng bộ danh mục tuyến trên xuống tuyến dưới liên thông His 4.0 - His 4.0 | LIÊN THÔNG HIS L2 – HMIS | existing_duplicate | Đã có ý định cũ admin-lt-tram-dong-bo-danh-muc. |
| Map danh mục liên thông His 4.0 - His 4.0 | LIÊN THÔNG HIS L2 – HMIS | existing_duplicate | Đã có ý định cũ admin-lt-tram-map-import. |
| Báo cáo — từng mẫu báo cáo (một khung lọc/chạy/in/xuất, khác tham số) | BÁO CÁO | insufficient | 48 H3 DMS dòng 31095-31959 lặp cùng 4 bước Chọn loại báo cáo/Xuất báo cáo/Ký số/Xuất Excel, không tham số lọc từng mẫu; không nhân kịch bản từ boilerplate. |
