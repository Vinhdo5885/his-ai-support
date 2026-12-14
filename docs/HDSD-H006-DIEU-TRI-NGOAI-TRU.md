# H006 — Quản lý hành chính điều trị ngoại trú (tóm tắt nguồn)

## Nguồn và phạm vi

- Nguồn gốc: `H006_Quan_ly_hanh_chinh_dieu_tri_ngoai_tru_NGUOI_DUNG_CUOI_2.html`, tài liệu người dùng cuối chủ dự án cung cấp, cập nhật ghi trong tài liệu 19/07/2026.
- File này là bản tóm tắt viết lại để lưu nguồn sạch trong repo, không phải bản chép toàn bộ tài liệu. Ảnh màn hình, bảng trường chi tiết, bảng thông báo MSG đầy đủ và bảng tham số đầy đủ không đưa vào đây.
- Dữ liệu runtime của chatbot: bảng MSG và tham số trích từ bảng gốc nằm ở `extension/chatbot-data.js`; các ý định thao tác từng bước nằm ở dữ liệu ý định của addon. Khi cần nguyên văn một mã MSG hoặc một tham số, tra ở đó, không suy từ bản tóm tắt này.
- Phạm vi: 40 chức năng nghiệp vụ trên 39 mã màn hình H006002–H006041 (H006005 gồm hai nghiệp vụ; danh mục đầu vào không có H006001 và H006028), cho nhân viên tiếp đón, điều dưỡng, bác sĩ và người được phân quyền hồ sơ điều trị ngoại trú. Luồng chung: tìm đúng bệnh nhân và đợt điều trị, nhập khoa hoặc mở đợt, chỉ định dịch vụ, theo dõi phiếu đã chỉ định và kết quả, cập nhật phẫu thuật thủ thuật (PTTT), miễn giảm giường, kết thúc hoặc mở lại bệnh án.
- Nhiều chủ đề dùng chung với Khám bệnh H005 (lịch sử khám chữa bệnh, danh sách phiếu đã chỉ định, sao chép phiếu, sinh thiết/giải phẫu và kết quả chuyên biệt, tầm soát MRI, PTTT, miễn giảm giường). Trong chatbot các chủ đề này là ý định dùng chung, menu thay theo ngữ cảnh câu hỏi; mơ hồ thì nêu cả hai đường.

## Phân loại thường / Admin

- Thường: toàn bộ thao tác nghiệp vụ theo mã ở dưới và việc tra mã MSG để hiểu thông báo, cách xử lý. Người dùng chỉ làm trong quyền được cấp; nút hoặc tab không hiện có thể do quyền, trạng thái hồ sơ hoặc cấu hình đơn vị.
- Admin: mục cấu hình tham số liên quan (mục 12 của tài liệu gốc) — tham số mở/khóa/mở lại bệnh án, kiểm tra khi kết thúc bệnh án, hiển thị và kiểm tra của từng nhóm chức năng. Trong chatbot, tham số chỉ mở ở chế độ Admin. Người dùng thường chỉ nêu tên tham số hoặc mã MSG để báo Admin, không tự đổi cấu hình, không tìm cách vượt chặn khóa dữ liệu, hoàn ứng hay giới hạn số lần mở lại.
- Chatbot chỉ hướng dẫn vận hành HIS và chỉ đường tới menu; không chọn bệnh nhân, đợt điều trị hay phiếu thay người dùng, không bấm nút nghiệp vụ, không quyết định chẩn đoán, chỉ định hay điều trị.

## Menu điều hướng

- Tài liệu gốc gọi đường vào là Điều trị ngoại trú → Quản lý hành chính điều trị ngoại trú. Bản đồ giao diện khảo sát thật ghi: Điều trị ngoại trú → Điều trị ngoại trú (danh sách bệnh nhân) và Điều trị ngoại trú → Mở điều trị ngoại trú. Addon điều hướng theo nhãn thật này và dừng ở menu.
- Tab và nút trong hồ sơ (Danh sách phiếu đã chỉ định, tab Công khám/Suất ăn/Dịch vụ khác/Hội chẩn/XN/CĐHA/PTTT, lịch sử khám chữa bệnh) là bước chữ; người dùng tự mở đúng bệnh nhân, đúng đợt, đúng dòng phiếu hay dòng dịch vụ con.
- Cấu hình tham số (Admin): Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ.

## Tóm tắt chức năng theo mã

### Hành chính và đợt điều trị

- H006002 Danh sách bệnh nhân: lọc theo loại ngày, khoảng thời gian, khoa/phòng, bác sĩ, trạng thái; đối chiếu người bệnh, bệnh án và đợt trước khi mở hồ sơ. Gồm kết thúc bệnh án (chỉ sau khi hồ sơ, y lệnh, dịch vụ, thuốc/vật tư, thanh toán và phiếu cần ký đã hoàn tất; xử lý từng cảnh báo) và mở lại bệnh án đã kết thúc để tiếp tục đợt cũ, không dùng thay mở đợt mới.
- H006003 Thông tin hành chính — chờ nhập khoa: chọn bệnh nhân chờ nhập khoa, kiểm tra hành chính/BHYT, nhập loại bệnh án, lý do vào, chẩn đoán, khoa, phòng, bác sĩ rồi lưu; cảnh báo trùng hồ sơ hoặc đang điều trị nơi khác thì dừng kiểm tra.
- H006004 Mở đợt điều trị ngoại trú: tạo đợt mới cho người đã có hồ sơ nhưng không còn đợt phù hợp đang hoạt động; kiểm tra không trùng thời gian/đợt đang mở.
- H006005 (1) Nhập mới bệnh nhân điều trị: tìm hồ sơ có sẵn theo mã bệnh nhân/bệnh án, giấy tờ định danh, điện thoại, thẻ BHYT hoặc quét mã trước; chỉ tạo mới khi chắc chắn chưa có, tránh trùng người bệnh.
- H006005 (2) Quản lý, chỉ định dịch vụ cận lâm sàng: chọn nhóm xét nghiệm, CĐHA–TDCN, PTTT/PHCN hoặc dịch vụ khác; kiểm tra số lượng, thời gian, bác sĩ, phòng thực hiện, đối tượng thanh toán và cảnh báo BHYT/trùng dịch vụ; lưu xong kiểm tra lại danh sách phiếu đã chỉ định, không tạo lại phiếu khi chưa kiểm tra.
- H006006 Chuyển bác sĩ điều trị: chỉ đổi bác sĩ phụ trách; khoa/phòng, y lệnh, lịch thực hiện và bàn giao phải kiểm tra riêng.

### Lịch sử khám chữa bệnh

- H006007 Trong tỉnh: tra theo mã thẻ BHYT, xem từng lần điều trị cùng thuốc và dịch vụ cận lâm sàng; không có dữ liệu thì kiểm tra mã thẻ và điều kiện chia sẻ trong tỉnh.
- H006008 Cổng BHXH: cần mã thẻ, họ tên, năm sinh; đọc danh sách hồ sơ và lịch sử kiểm tra thẻ, xuất Excel từng bảng khi đã có dữ liệu; cổng trả mã lỗi thì theo ghi chú, không tự sửa thông tin người bệnh khi chưa đối chiếu giấy tờ/thẻ.
- H006009 Tại cơ sở y tế: xem theo hồ sơ bệnh án hoặc theo lần khám; không tải được thì tải lại, vẫn lỗi thì ghi mã bệnh nhân, thời điểm và thông báo để chuyển hỗ trợ.

### Danh sách phiếu đã chỉ định

Đường chung: mở hồ sơ → Danh sách phiếu đã chỉ định → chọn tab; phân biệt dòng phiếu và dòng dịch vụ con. Nút sao chép, sửa, xóa, in, ký/hủy ký, đổi dịch vụ phụ thuộc quyền, tab và trạng thái.

- H006010 Công khám: nhập kết quả khám chuyên khoa (bắt buộc) và ghi chú; lưu, lưu và ký số, in, hủy ký theo trạng thái; phiếu đã ký không sửa/xóa đến khi hủy ký đúng quyền.
- H006011 Suất ăn: đối chiếu loại suất, số lượng, ngày dùng; chỉ hủy dòng chưa khóa/chưa hoàn tất và kiểm tra lại sau khi hủy.
- H006012 Dịch vụ khác: xem dịch vụ ngoài XN, CĐHA, PTTT, giường; nút cập nhật/in/xóa chỉ hiện khi có quyền và chưa khóa; không tạo dịch vụ thay thế khi chưa kiểm tra phiếu cũ.
- H006013 Hội chẩn: cập nhật, sao chép, in hoặc xóa biên bản; một số thao tác có thể chỉ dành cho người tạo biên bản.

### Phiếu xét nghiệm và kết quả chuyên biệt (tab XN)

- H006014 Sao chép phiếu xét nghiệm: nhập phiếu điều trị, thời gian chỉ định, số phiếu, khoảng phút, số ngày, số lần dịch vụ, số tờ điều trị theo trường hiển thị; các giá trị số là số nguyên lớn hơn 0; lưu xong đối chiếu phiếu mới để tránh tạo lặp.
- H006015 Nhập thông tin sinh thiết: mẫu bệnh phẩm, vị trí, các mốc thời gian, nhân sự; tải ảnh, in/ký số, hủy ký hoặc xóa theo trạng thái; đã ký thì chỉ sửa/xóa sau hủy ký đúng quyền.
- H006016 Nhập thông tin giải phẫu: số giải phẫu bệnh, mẫu, thời gian, số mảnh, người làm tiêu bản, phương pháp nhuộm, nhận xét đại thể/vi thể, mã ICD-O khi có, kết luận và thời gian trả kết quả.
- H006017 Xem kết quả sinh thiết; H006018 Xem kết quả giải phẫu: đối chiếu người bệnh, bệnh phẩm, kết luận, ảnh và trạng thái ký; không dùng bản chưa hoàn tất/chưa ký khi quy trình đơn vị yêu cầu bản đã ký.
- H006019 Soi đờm; H006020 Kháng RMP Xpert (ngày thực hiện không trước ngày nhận mẫu); H006021 Vi khuẩn lao (xem riêng từng mẫu, in/ký đúng mẫu); H006022 Kháng sinh đồ ngoài lao (bệnh phẩm, vi khuẩn, bảng kháng sinh S/I/R); H006023 Nhuộm phiến đồ Papanicolaou; H006024 PAP SMEAR (ảnh tải lên tối đa 2 MB theo tài liệu). Đây là phía xem kết quả trong hồ sơ; chatbot không kết luận lâm sàng từ các kết quả này.

### Chẩn đoán hình ảnh

- H006025 Sao chép phiếu CĐHA: cùng nguyên tắc sao chép phiếu xét nghiệm; danh sách chưa kịp tải thì làm mới trước, không sao chép lại.
- H006026 Nhập thông tin sinh thiết từ CĐHA: gắn đúng dịch vụ CĐHA và bệnh phẩm; đã ký có thể chuyển chỉ đọc.
- H006027 Bảng tầm soát chụp MRI: hỏi trực tiếp và đánh dấu đủ các nhóm nguy cơ kim loại/thiết bị cấy ghép, tiền sử mổ, thai kỳ, hen, bệnh thận, phản ứng thuốc/thức ăn và xác nhận tháo vật kim loại. Có bất kỳ yếu tố nguy cơ thì báo bác sĩ/kỹ thuật viên MRI, không tự kết luận đủ điều kiện chụp.

### PTTT, vật lý trị liệu và phục hồi chức năng (tab PTTT)

- H006029 Sao chép phiếu PTTT: không mặc định ảnh, thuốc/vật tư đi kèm hay trạng thái hoàn thành luôn được sao chép; phụ thuộc cấu hình đơn vị.
- H006030 Phiếu điều trị vật lý trị liệu: mở/in từ dịch vụ đã chọn, kiểm tra liệu trình, ngày, kỹ thuật, người thực hiện, kết quả.
- H006031 Cập nhật PTTT: thông tin chỉ định, trước PTTT, nhân sự, sau PTTT; thời gian bắt đầu trước kết thúc, nằm trong đợt điều trị, đủ mô tả/nhân sự theo yêu cầu.
- H006032 Cập nhật nhiều PTTT: thiết lập nhanh rồi đánh dấu dòng; không gộp dịch vụ khác thời gian hoặc khác nhân sự; kiểm tra kết quả từng dòng.
- H006033 Đổi dịch vụ: chọn một dịch vụ thay thế, đối chiếu giá, đối tượng và thuốc/vật tư đi kèm; không đổi dịch vụ đã thực hiện/khóa; đơn vị có thể giới hạn quyền cho người tạo/người chỉ định.
- H006034 Phân tỷ lệ bác sĩ thực hiện: chỉ dùng khi biểu mẫu được đơn vị kích hoạt (xem giới hạn dưới).
- H006035 Chuyển loại PTTT: chọn loại theo thực tế, có căn cứ chuyên môn và quyền, vì phân loại ảnh hưởng thanh toán và báo cáo.
- H006036 Tạo phiếu thực hiện PHCN: dùng mẫu hoặc nhập thời gian, mô tả; kiểm tra bảng kỹ thuật, thời gian, người thực hiện; không lưu trùng tên mẫu.
- H006037 Tạo phiếu thuốc/vật tư đi kèm: kho, bác sĩ, thời gian, chẩn đoán, liều/số lượng/đối tượng; không bỏ qua cảnh báo dị ứng, trùng thuốc/hoạt chất, tồn kho, hạn thẻ và giới hạn; chưa rõ MSG thì dừng đối chiếu bác sĩ/dược.
- H006038 Danh sách phiếu thuốc/vật tư đi kèm: xem riêng tab Thuốc hoặc Vật tư, chọn đúng phiếu trước khi xem/in/sửa/hủy.
- H006039 Chuẩn bị trước mổ: checklist hồ sơ, an toàn và chuẩn bị người bệnh; chỉ xác nhận mục đã kiểm tra thực tế, mục chưa đạt phải báo bác sĩ/phụ trách.

### Giường — miễn giảm

- H006040 Miễn giảm: chọn đúng dòng giường, đánh dấu lý do đã cấu hình đúng hồ sơ và thẩm quyền, kiểm tra tổng tiền rồi cập nhật; dịch vụ ở trạng thái không cho sửa sẽ bị chặn.
- H006041 Danh sách miễn giảm: đối chiếu lý do đang chọn và tổng tiền; cần thay đổi thì quay lại H006040, không tự tính hay ghi đè ngoài danh mục.

### Checklist, cấu hình, thông báo (mục 11–13 tài liệu gốc)

- Trước khi lưu: đúng bệnh nhân, bệnh án, đợt, khoa/phòng/bác sĩ, thời gian, dịch vụ, số lượng, đối tượng/BHYT và đã đọc cảnh báo. Khi không thao tác được: đọc đủ MSG, kiểm tra dòng phiếu hay dịch vụ con, trạng thái khóa/hoàn tất/đã ký/đã thanh toán, quyền và cấu hình hiển thị.
- Mục 12 tham số và mục 13 danh mục MSG: không chép vào đây; dữ liệu runtime ở `extension/chatbot-data.js` trích từ bảng gốc, tham số chỉ mở ở chế độ Admin.

## Giới hạn và điểm chưa rõ

- Tên menu trong tài liệu (Quản lý hành chính điều trị ngoại trú) khác nhãn giao diện khảo sát thật (Điều trị ngoại trú / Mở điều trị ngoại trú); lấy nhãn thật trên máy làm chuẩn.
- Tên nút, trường bắt buộc, màu trạng thái và danh sách lựa chọn thay đổi theo cấu hình cơ sở; tài liệu không khẳng định giá trị đang bật tại từng đơn vị.
- H006034: menu có thể hiện nhưng không mở biểu mẫu nếu chức năng chưa kích hoạt ở phiên bản/cấu hình đang dùng; không nhấp lặp hay sửa nhân sự ở màn hình khác để thay thế.
- H006031: nút Thêm dịch vụ có thể báo chức năng đang phát triển; khi đó dùng quy trình chỉ định dịch vụ của đơn vị.
- Sao chép phiếu: phần được mang sang (ảnh, thuốc/vật tư đi kèm, trạng thái) chưa cố định giữa các đơn vị, phải kiểm tra phiếu mới.
- Không có H006001/H006028 trong nguồn; không tự suy chức năng cho các mã này. Form chi tiết và nút trong hồ sơ chưa được kiểm chứng bằng hồ sơ giả trên HIS thật trong phạm vi bản tóm tắt này.

## An toàn dữ liệu

- File này không chứa ảnh, dữ liệu bệnh nhân, số giấy tờ định danh, bí mật hay giá trị xác thực.
- Khi báo lỗi, chỉ ghi mã chức năng, mã MSG, thời điểm và bước thao tác trong kênh hỗ trợ được phép; không chia sẻ ảnh màn hình có thông tin người bệnh ra ngoài kênh đó, không dán dữ liệu bệnh nhân vào chatbot.
- Không thử xóa/hủy/ký lại nhiều lần khi chưa rõ trạng thái; không tạo hồ sơ, đợt hay phiếu trùng để né cảnh báo.
