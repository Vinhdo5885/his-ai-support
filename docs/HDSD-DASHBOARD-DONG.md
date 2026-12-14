# HDSD Dashboard động — bản sạch

Nguồn: tài liệu chủ dự án cung cấp 14/12/2026, "Hướng dẫn sử dụng chức năng Dashboard động trên VNPT-HIS 4.0", phiên bản 1.0, tháng 11/2026. File này chỉ giữ phần chữ đã viết lại ngắn; không chép ảnh, số liệu trong ảnh, dữ liệu cơ sở/bệnh nhân hay secret.

**Tài liệu không nêu tên quyền VNPT.** Phân loại dưới đây dựa trên tác động của thao tác, do dự án HIS AI Support quy ước: xem là người dùng thường; dataset là cấu hình hệ thống; tạo/thiết kế/ngưng là Admin hoặc người được cấp quyền thiết kế. Trong chatbox, hai nhóm sau chỉ mở ở chế độ Admin.

## 1. Người dùng thường — xem bảng điều khiển

- Vào **Dashboard → Báo cáo động**; danh sách bảng điều khiển nằm bên trái.
- **Chọn kỳ:** Hôm nay, 7 ngày, Tháng này, hoặc Tùy chọn để chọn ngày.
- **Làm mới:** tải lại số liệu.
- **Toàn màn hình:** phóng to bảng điều khiển; **Thu nhỏ** để quay lại.

## 2. Cấu hình hệ thống — bộ dataset

Dashboard lấy số liệu từ dataset báo cáo, 3 nhóm: `kcb` Khám chữa bệnh, `dc` Dược, `vp` Viện phí. Mặc định hệ thống lấy **tất cả** dataset; chỉ cấu hình khi cần **bỏ bớt** dataset không dùng.

1. **Danh mục → Quản lý báo cáo V2**, chọn tab **Biểu mẫu dataset**.
2. Chọn loại dataset là **Dashboard**.
3. Chọn nhóm dashboard cần lấy.
4. Chọn bộ dataset cần dùng trong nhóm.

## 3. Thao tác Admin/người được cấp quyền thiết kế

### Tạo bảng điều khiển

1. **Dashboard → Báo cáo động**, nhấn **+**.
2. **Mã** bắt buộc, không được trùng; **Tên** bắt buộc. Thứ tự (vị trí danh sách bên trái), Mô tả (hiện dưới tên), Phạm vi, Màu nhấn, Biểu tượng (gõ từ khóa để tìm rồi chọn) không bắt buộc.
3. Nhấn **Thêm bảng điều khiển**. Bảng mới hiện ở danh sách bên trái, chưa có tiện ích.

### Thêm tiện ích

Chọn bảng, nhấn **Chỉnh sửa**, nhấn **Thêm tiện ích**, chọn một trong ba loại rồi nhấn **Chọn**. Cửa sổ cấu hình có các tab **Dữ liệu** (tên, chỉ số), **Hiển thị** (màu, cách hiển thị), **Bộ lọc** (điều kiện lọc), **Nâng cao** (cấu hình thêm cho Biểu đồ); khung **Xem trước** bên phải. Số liệu lấy theo khoảng thời gian đang chọn trên bảng điều khiển.

- **Chỉ số tổng hợp:** Dữ liệu — Tên tiện ích, Chỉ số, Cách tổng hợp, Trường số. Hiển thị — Màu sắc, Biểu tượng. Bộ lọc nếu cần. Nhấn **Thêm vào bảng điều khiển**; nhãn **Chưa lưu** hiện cho tới khi **Lưu thay đổi**.
- **Biểu đồ:** Dữ liệu — Tên tiện ích, Chỉ số, Trường dữ liệu (Nhãn, Giá trị, Chia nhóm theo). Hiển thị — màu. Bộ lọc — để trống là lấy tất cả. Nâng cao — ví dụ **Số danh mục: Top 10**. Nhấn **Thêm vào bảng điều khiển**.
- **Bảng dữ liệu:** Dữ liệu — Tên tiện ích, Chỉ số. Hiển thị — Cột hiển thị theo thứ tự, Nhóm theo, Sắp xếp theo, Tiêu đề cột. Bộ lọc nếu cần. Nhấn **Thêm vào bảng điều khiển**.

Các tên chỉ số trong tài liệu gốc là ví dụ minh họa, không phải danh mục đầy đủ của mọi cơ sở.

### Sắp xếp, lưu, ngưng

- Ở chế độ chỉnh sửa: giữ biểu tượng kéo để đổi vị trí tiện ích; nhấn **…** để sửa, nhân bản, thu gọn, xóa.
- Có thay đổi chưa lưu thì cạnh tên bảng hiện nhãn **Chưa lưu**; nhấn **Lưu thay đổi**, muốn sửa tiếp nhấn **Chỉnh sửa**.
- Ngưng: chọn bảng, **Chỉnh sửa**, nhấn biểu tượng **Ngưng sử dụng**. Xem lại bảng đã ngưng: bật **Hiện bảng đã ngưng**.

## Giới hạn

Bản đồ menu khảo sát chỉ-đọc chưa ghi route Dashboard/Báo cáo động, nên addon chỉ điều hướng theo nhãn menu trong tài liệu, không tự tạo route/selector và không bấm nút nghiệp vụ. Route Danh mục → Quản lý báo cáo V2 đã có trong bản đồ. Chưa kiểm chứng màn hình, selector hay tên quyền VNPT thật.
