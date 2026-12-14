# Cấu hình cơ bản hệ thống HMIS 4.0 — bản tóm tắt đã làm sạch

Nguồn: "Hướng dẫn cấu hình cơ bản hệ thống HMIS 4.0", phiên bản 1.0, tài liệu chủ dự án cung cấp 14/12/2026. Bản này chỉ giữ tên cấu hình/trường, ý nghĩa, cờ 0/1 không nhạy cảm và bước thao tác. Đã bỏ toàn bộ ảnh nhúng và mọi giá trị thật (tài khoản, mật khẩu, mã cơ sở, họ tên, CCCD, URL/mã dịch vụ, định danh tài liệu kèm). Nhãn menu và route đối chiếu BAN-DO-MENU-HIS.md (khảo sát chỉ-đọc 14/12/2026); menu bản đồ chỉ ghi tên thì không ghi route.

Tài liệu chỉ hướng dẫn các cấu hình cơ bản cần lưu ý; cấu hình tùy chọn riêng từng đơn vị xem thêm ở danh sách cấu hình chung DMS đã cung cấp.

## 1. Cấu hình hệ thống

Lưu ý chung: phân quyền/cấu hình hệ thống đã được DMS hỗ trợ cấu hình tự động khi dựng site cho Trạm; không có nhu cầu bổ sung, điều chỉnh hoặc kiểm tra quyền thì có thể bỏ qua. Hạn chế xóa các cấu hình mặc định sẵn có, tránh ảnh hưởng hệ thống.

### A. Kiểm tra quản lý quyền menu
- Mục đích: thêm các quyền được thao tác (Xem, thêm, sửa, xóa, upfile, xuất dữ liệu…) cho các menu. Ví dụ chỉ cấu hình Xem cho một menu thì chức năng đó chỉ có quyền xem.
- Menu: Quản trị hệ thống → Quản lý quyền → Quản lý quyền (lá trùng tên menu cha, bản đồ Phần H). Tài liệu gốc ghi nhầm đường dẫn bước 1 sang màn nhóm người dùng; lấy theo bản đồ đã mở thật.
- Bước: tại lưới Danh sách quyền tìm menu đã được thêm quyền chưa; nếu chưa, nhấn Thêm, nhập thông tin quyền cần thêm, nhấn Lưu. Trường theo bản đồ: Mã quyền* (tự động, khóa), Tên quyền*, Quyền*, Chức năng*, Event*, Mô tả.

### B. Phân quyền chức năng cho nhóm người dùng
- Menu: Quản trị hệ thống → Quản lý quyền → Quản lý nhóm người dùng.
- Bước: tại lưới Danh sách nhóm người dùng, bấm dấu … ở nhóm bất kỳ → Phân quyền chức năng → chọn các menu cần phân quyền cho nhóm. Tài liệu không nêu nút lưu riêng.

### C. Phân quyền thao tác cho nhóm người dùng
- Cùng menu với B; bấm dấu … → Phân quyền thao tác → kiểm tra các quyền thao tác đã phân cho chức năng của nhóm (phần đã phân ở A và B); nhóm chỉ được thực hiện các thao tác này.

### D. Quản lý nhân viên và quản lý người dùng
- Menu: Quản trị hệ thống → Quản lý nhân viên. Tab Thông tin lưu thông tin nhân viên; tab Người dùng lưu thông tin người dùng map với nhân viên đăng nhập hệ thống. Quản lý cả CCHN, cấp quản lý, tài khoản.
- Tài khoản bác sĩ hiển thị ở Khám bệnh (chỉ định CLS, thuốc, xử trí khám bệnh…) bắt buộc đủ ba điều kiện: loại nhân viên là Bác Sỹ; nhân viên có CCHN; tài khoản người dùng đăng nhập của nhân viên đó cũng là Bác Sỹ.
- Lãnh đạo viện (Khám bệnh → Xử trí khám bệnh): Cấp quản lý của nhân viên là Lãnh đạo viện.
- Lãnh đạo khoa: chọn nhân viên → Sửa → Cấp quản lý là Lãnh đạo khoa → Lưu lại; rồi chọn nhân viên → nút Khoa quản lý → tích các khoa quản lý → Lưu lại.
- Chức danh nhân viên dùng để cấu hình chức danh ký số: thêm chức danh đúng với chức danh được phân ở ký số các biểu mẫu mới hiện thông tin khi ký số.

## 2. Cấu hình Dược

### A. Phòng ban sử dụng kho vật tư
- Menu: Danh mục → Phòng ban sử dụng kho vật tư (bản đồ G7).
- Bước: chọn Loại KCB, Loại kê, Kho, Khoa, phòng, Đối tượng… rồi lưu. Phải đúng Loại KCB và loại kê vào đúng kho kê, khoa/phòng kê mới hiển thị đúng chức năng.
- Ví dụ trong tài liệu: Khám bệnh → Chỉ định thuốc vật tư = Ngoại trú / Kê thuốc từ kho; Điều trị ngoại trú → Chỉ định thuốc vật tư = Điều trị ngoại trú / Kê thuốc từ kho; Dược → Nhập kho từ nhà cung cấp = Dược / Nhập kho; Dược → Nhập xuất vật tư từ kho khác = Dược / Nhập xuất giữa các kho; Dược → Duyệt phát thuốc ngoại trú = Dược / Bệnh nhân.

### B. Cấu hình kho chuyển kho, dự trù (kho bù)
- Menu: Danh mục → Danh mục dược → Danh mục kho (bản đồ G4 chỉ ghi tên, không route).
- Bước: lưới Danh sách kho chọn kho → Sửa → lưới Kho bù hiển thị kho bù → tích chọn và lưu. Chuyển kho, dự trù… phải cấu hình ở đây mới hiển thị được Kho xuất.

### C. Map thuốc vật tư vào kho
- Menu: Danh mục → Danh mục dược → Map thuốc vật tư vào kho (bản đồ G4 chỉ ghi tên; tài liệu gọi tắt "Map thuốc vào kho").
- Bước: chọn kho vật tư, chọn nhóm thuốc vật tư, chọn các thuốc vật tư chưa có trong kho rồi nhấn nút mũi tên để thêm vào kho.
- Đơn vị mới/chuyển dữ liệu từ hệ thống cũ đã được DMS cấu hình tự động cho Trạm; thêm vật tư mới phải bổ sung map thì kho mới dùng được.

### D. Liên thông dược HIS 4.0 - HIS 4.0 (Trạm - điểm trạm)
- Tài liệu chỉ có tiêu đề, không có nội dung/bước. Không suy diễn. Bản đồ Phần E có các lá Dược → Liên thông dược: Cấu hình liên thông; Map danh mục liên thông His 4.0 - His 4.0; Dự trù, hoàn trả liên thông His 4.0 - His 4.0; Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0.

## 3. Cấu hình KCB

### 3.1 Dịch vụ / KB ngoại trú
- Menu: Danh mục → Danh mục dịch vụ → Danh mục dịch vụ. Chọn loại dịch vụ, tab thông tin chi tiết hiện thông tin dịch vụ.
- Nút Sửa: sửa thông tin dịch vụ. Nút Sửa giá mới: sửa giá và ngày áp dụng.
- Khoa thực hiện: chọn khoa được thực hiện dịch vụ. Phòng thực hiện: chọn phòng được thực hiện, bắt buộc có mới hiển thị dịch vụ khi tiếp nhận; phải chọn khoa trước mới cấu hình được phòng.
- Lưu ý nguyên văn ý: công khám thông thường không tích chọn các phòng tại tab Phòng thực hiện; tab này chỉ hỗ trợ cho công khám Khám sức khỏe. (Câu lý do trong tài liệu viết chưa rõ chữ nên bản sạch không diễn giải thêm; hai ý "bắt buộc" và "công khám thường không tích" cần đối chiếu màn thật.)

### 3.2 Bệnh án điều trị ngoại trú
- Mục đích: khoa điều trị ngoại trú được quyền sử dụng bệnh án nào.
- Menu: Danh mục → Danh mục hệ thống → Quản lý khoa (bản đồ G2).
- Bước: chọn khoa → nút CH Loại Bệnh Án → tích các bệnh án cần thêm → Cập Nhật.

## 4. Cấu hình Viện phí và BHXH

### 4.1 Tài khoản đẩy cổng BHXH
Nơi cấu hình: Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ. Chỉ tên trường và ý nghĩa; mọi giá trị trong file gốc đã bỏ, trừ cờ 0/1.

Cấu hình cha CONG_BHXH:
- BHXH_PROXY_CHECKIN_130 — service code checkin 130.
- BHXH_PROXY_URL — BHXH url.
- BHXH_DOMAIN — link URL cổng BHXH.
- BHXH_LOGIN_URL — URL login cổng BHXH.
- bhxhHsskGkskUrl — URL dịch vụ hồ sơ sức khỏe/giấy khám sức khỏe của cổng (tài liệu có cả bản môi trường đào tạo và bản chính; không chép URL).
- bhxhTaiKhoan, bhxhMatKhau — tài khoản/mật khẩu đơn vị cung cấp (đã có ở ý định Cấu hình cổng BHXH).
- bhxhDongBoXml — đồng bộ dữ liệu lên cổng BHXH; tài liệu ghi 1.
- bhxhUrlDomain — URL domain cổng BHXH; bhxhUri4750 — API gửi XML 4750 (đã có ở ý định cũ).
- bhxhUriCheckin — API gửi XML check-in.

Cấu hình cha CSYT_AUTHEN (cổng tra cứu lịch sử KCB):
- idCsyt — mã CSYT; username — tài khoản đăng nhập cổng BHXH của đơn vị; password — mật khẩu tài khoản BHXH của đơn vị (đã có ở ý định cũ, không giá trị).
- BHXH_LICHSUKCB_URL — API tra cứu thông tin thẻ.
- BHXH_HOTEN_CB — họ tên mặc định người tra cứu; BHXH_CCCD_CB — CCCD người tra cứu (không giá trị).
- BHXH_DUNG_CHUNG_ACC_CB — cờ kiểm tra dùng chung tài khoản cán bộ check cổng BHXH; tài liệu ghi 1 là dùng chung.

Khác biệt thật so với ý định admin-cau-hinh-bhxh đã có:
- Tài khoản riêng của bác sĩ để tra cứu riêng: nhập thông tin CCCD, họ tên bác sĩ trong Quản lý nhân viên; tài khoản đẩy cổng vẫn theo tài khoản đơn vị ở CSYT_AUTHEN và tắt BHXH_DUNG_CHUNG_ACC_CB = 0.
- Các trường bổ sung chưa nêu ở ý định cũ: BHXH_PROXY_CHECKIN_130, BHXH_PROXY_URL, BHXH_DOMAIN, BHXH_LOGIN_URL, bhxhHsskGkskUrl, bhxhDongBoXml, bhxhUriCheckin.

### 4.2 Mẫu phiếu thu, hóa đơn
- Menu theo bản đồ B1: Viện phí và bảo hiểm → Quản lý số phiếu thu, hoá đơn (tài liệu gọi "Quản lý phiếu thu hóa đơn").
- Bước: truy cập chức năng → thêm phiếu thu → thêm hóa đơn. Cần đủ phiếu thu (phiếu hoàn ứng, phiếu tạm ứng) và hóa đơn mới hiển thị mã số ở Thu tiền viện phí bệnh nhân.
- Chi tiết trường form chỉ ở hình minh họa, không có chữ; chưa khảo sát form thật.

## 5. Cấu hình ký số
Tài liệu không viết bước, chỉ dẫn ba tài liệu kèm (không chép đường dẫn/định danh): ký số SmartCA nâng cao (XML, Check-in, XML130); ký số VNPT CA Token (XML, Check-in, XML130); HDSD triển khai bệnh án điện tử Smart EMR trên VNPT HIS 4.0. Chưa đọc ba tài liệu này.

## Chưa kiểm chứng
Chưa thao tác trên HIS thật; form Danh mục dược (kho, map thuốc), form phiếu thu/hóa đơn, nút lưu của hai màn phân quyền nhóm, liên thông dược trạm và ký số đều chưa có bằng chứng bước chi tiết ngoài phần chữ trên.
