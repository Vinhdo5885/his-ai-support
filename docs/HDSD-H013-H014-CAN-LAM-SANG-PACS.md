# H013/H014 — Cận lâm sàng và kết nối LIS/RIS/PACS (tóm tắt nguồn)

## Nguồn và phạm vi

- Nguồn gốc: `H013_H014_HUONG_DAN_SU_DUNG_NGUOI_DUNG_CUOI_SIEU_CHI_TIET.html`, tài liệu người dùng cuối chủ dự án cung cấp, cập nhật ghi trong tài liệu 19/07/2026; menu đối chiếu bản đồ menu HIS khảo sát 14/12/2026.
- File này là bản tóm tắt viết lại để lưu nguồn sạch trong repo, không phải bản chép toàn bộ tài liệu. Bảng thao tác siêu chi tiết, bảng MSG đầy đủ và bảng tham số đầy đủ không đưa vào đây.
- Dữ liệu runtime của chatbot: bảng MSG và tham số trích từ bảng gốc nằm ở `extension/chatbot-data.js`; ý định thao tác từng bước nằm ở dữ liệu ý định của addon. Cần nguyên văn một mã MSG hay một tham số thì tra ở đó.
- Phạm vi: phía thực hiện cận lâm sàng — xét nghiệm H013004, giải phẫu bệnh/sinh thiết H013005, kháng sinh đồ H013009, phòng thực hiện H014001, chẩn đoán hình ảnh/TDCN H014002, sàng lọc trước sinh H014003, vận hành LIS/RIS/PACS (mục 9), in/ký số (mục 10), xử lý khi không thao tác được (mục 11). Không gồm bác sĩ chỉ định/xem kết quả trong hồ sơ (H005/H006), không gồm chi tiết lập trình, giao thức, cấu trúc dữ liệu hay nội dung chỉ phục vụ đội kỹ thuật.
- Luồng chung: chỉ định đúng người bệnh/dịch vụ/phòng → tiếp nhận hoặc bắt đầu → thực hiện, nhập kết quả, máy, nhân sự, ảnh → duyệt/trả kết quả → in/ký → đồng bộ LIS/RIS/PACS nếu đơn vị có kết nối. Trạng thái phiếu: chưa thực hiện, đang thực hiện, đã thực hiện, hủy kết quả/đã hủy; nút dùng được phụ thuộc trạng thái, quyền, phòng và cấu hình.

## Phân loại thường / Admin

- Thường: vận hành xét nghiệm, sinh thiết, kháng sinh đồ, chuyển phòng/cấp số thứ tự, CĐHA, sàng lọc trước sinh, in/ký/hủy ký trong quyền được cấp, các bước nghiệp vụ khi có LIS/RIS/PACS và tra mã MSG. Người dùng cuối chỉ làm bước nghiệp vụ; đường dẫn tích hợp, tài khoản tích hợp và ánh xạ phòng/dịch vụ/máy do bộ phận triển khai/quản trị phụ trách.
- Admin: cấu hình vận hành mục 9.4 và toàn bộ bảng tham số (kết nối và phòng LIS/RIS, nguồn trị số bình thường, chặn sửa thời gian sau duyệt BHYT, kiểm tra thanh toán/tạm ứng, thời gian, máy/phim...), thiết lập danh mục phòng thực hiện CLS và mẫu CĐHA dùng chung, màn hình HL7 FHIR Test kết nối và Message log. Trong chatbot, tham số chỉ mở ở chế độ Admin; ý định Admin chỉ nêu nhãn trường và ý nghĩa tham số, không chứa giá trị xác thực, và addon không nhập, không đọc, không bấm trường/nút trên màn hình kết nối.
- Chatbot chỉ chỉ đường tới menu; không chọn phiếu, không bấm nút nghiệp vụ, nhất là không ký/hủy ký thay người dùng; không đánh giá kết quả, không soạn mô tả/kết luận, không tư vấn lâm sàng.

## Menu điều hướng

- Xét nghiệm, sinh thiết, kháng sinh đồ: Cận lâm sàng & Module khác → Xét nghiệm.
- CĐHA/TDCN và sàng lọc trước sinh: Cận lâm sàng & Module khác → CDHA và TDCN → Thực hiện CĐHA và TDCN.
- Phòng thực hiện: Cận lâm sàng & Module khác → CDHA và TDCN → Quản lý phòng thực hiện CLS (xem giới hạn về màn hình này).
- Admin: mẫu CĐHA tại Cận lâm sàng & Module khác → CDHA và TDCN → Mẫu CĐHA; HL7 FHIR Configuration → Test kết nối / Message log; tham số tại Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ.
- Addon dừng ở menu; tìm phiếu, barcode, tab và nút theo trạng thái là bước chữ.

## Tóm tắt chức năng theo mã

### Chuẩn bị và các cổng kiểm tra (mục 2 tài liệu gốc)

- Đầu ca: đúng tài khoản và khoa/phòng, máy in/quét barcode/thiết bị sẵn sàng, danh mục phòng/dịch vụ/máy/nhân sự/mẫu đã cấu hình, kết nối và ánh xạ LIS/RIS/PACS đã hoàn tất nếu dùng, đủ quyền tiếp nhận/hủy/duyệt/sửa thời gian/ký.
- Cổng kiểm tra thường gặp: quyền và phạm vi phòng (phòng LIS/RIS bị khóa cập nhật tại HIS); thanh toán/tạm ứng; đã duyệt BHYT, đóng bệnh án, kết thúc lượt khám hoặc phát hành hóa đơn; thời gian đúng thứ tự và đủ trường bắt buộc.

### H013004 Trả kết quả xét nghiệm

- Tìm phiếu theo ngày/phòng/trạng thái/đối tượng, quét barcode, ưu tiên, lịch sử; cấp và in barcode bệnh phẩm; lấy mẫu/tiếp nhận bệnh phẩm, tiếp nhận theo lô, từ chối hoặc hủy mẫu.
- Nhập và lưu kết quả, máy, loại mẫu, nhân sự; lưu chưa đồng nghĩa đã duyệt. Duyệt/trả kết quả khi đủ dịch vụ và thông tin bắt buộc; hẹn trả kết quả; sửa thời gian lấy mẫu/thực hiện/trả trong quyền và điều kiện BHYT.
- Hủy tiếp nhận, hủy duyệt, hoàn tác hủy; in, ký số, hủy ký và điều chỉnh sau ký theo quy trình. Trị số bình thường lấy từ HIS hoặc ưu tiên LIS tùy cấu hình; màu dưới/vượt ngưỡng chỉ là hiển thị theo cận đã cấu hình.

### H013005 Giải phẫu bệnh / sinh thiết

- Phía thực hiện: nhập kết quả giải phẫu bệnh/sinh thiết gắn đúng phiếu và bệnh phẩm, vị trí sinh thiết, phương pháp nhuộm, ảnh và mẫu kết quả, in/ký. Mẫu không phải kết quả đã duyệt; thiếu danh mục thì báo đầu mối phụ trách danh mục, không tự tạo giá trị ngoài luồng danh mục. Nhập chỉ định sinh thiết và xem kết quả thuần túy thuộc luồng bác sĩ H005/H006.

### H013009 Nhập kết quả kháng sinh đồ

- Mở từ phiếu xét nghiệm hợp lệ, chọn vi khuẩn để nạp kháng sinh đã ánh xạ, nhập kết quả nhạy/kháng hoặc giá trị theo giao diện rồi lưu; mỗi lần lưu cần ít nhất một kết quả kháng sinh. Chỉ xóa vi khuẩn khi không còn kết quả kháng sinh phụ thuộc. Vi khuẩn không có ánh xạ thì không tự gán kháng sinh. Gồm xóa, in, ký, hủy ký theo trạng thái.

### H014001 Quản lý phòng thực hiện

- Theo tài liệu: tìm phiếu cần phân phòng, chọn phòng đích còn hoạt động, chuyển phòng và cấp số thứ tự theo phòng, in phiếu số thứ tự, đánh dấu khẩn/cập nhật mức ưu tiên trước khi thực hiện. Thiếu phiếu/phòng hoặc lỗi đồng bộ thì không coi toàn bộ thao tác đã thành công.

### H014002 Quản lý thực hiện chẩn đoán hình ảnh

- Tìm phiếu, ưu tiên, LCD, lịch sử; bắt đầu thực hiện, hẹn ngày thực hiện, cấp số thứ tự/chuyển phòng khi chưa thực hiện.
- Đang thực hiện: nhập và lưu kết quả, nhân sự, máy, mẫu, số phim/loại phim và định mức máy, chụp/tải ảnh và xem DICOM; lưu chưa đồng nghĩa đã trả. Trả kết quả khi đủ bác sĩ, kỹ thuật viên, máy, phim, thời gian, mô tả, kết luận theo yêu cầu.
- Đã thực hiện: in, xem và ký số, in bản ký, hủy ký, sửa thời gian, hủy tiếp nhận/hủy kết quả/hoàn tác trong quyền; phòng RIS bị khóa nhiều nút cập nhật tại HIS.

### H014003 Thông tin sàng lọc trước sinh

- Mở từ phiếu/dịch vụ đã chọn trong H014002, nhập thông tin thai kỳ và số đo theo nhãn giao diện, lưu rồi mới in được; chưa lưu thành công thì không bật in. Chatbot không tự điền, tính hay kết luận số đo thai.

### Mục 9 — LIS/RIS/PACS

- 9.1 LIS: chỉ định tại HIS, thực hiện và duyệt tại LIS; phòng dùng LIS tại HIS chỉ xem/in. Sau duyệt, HIS nhận trạng thái, kết quả, trị số bình thường, máy, người thực hiện/người duyệt, thời gian và phiếu ký. Cần sửa thì hủy duyệt tại LIS, cập nhật rồi duyệt lại. Bản giao diện trong tài liệu không có nút lấy kết quả VNPT LIS thủ công nếu đơn vị chưa xác nhận triển khai riêng.
- 9.2 RIS/PACS: chỉ định và chuyển phòng tại HIS, thực hiện/duyệt tại RIS; phòng RIS bị khóa cập nhật tại HIS. Đồng bộ có thể nhận kết quả, máy, ảnh DICOM, thời gian, nhân sự, trạng thái và phiếu ký; đã có bản ký từ RIS thì HIS ưu tiên in bản ký và khóa ký/hủy ký tại HIS cho phòng RIS.
- 9.3 Thông báo lấy kết quả tích hợp: chưa duyệt ở LIS/RIS thì duyệt ở hệ thống nguồn trước; đã lấy trước đó chỉ ghi đè sau khi đối chiếu bản mới; kết quả tại HIS đã ký số thì không ghi đè. Nguyên văn từng MSG ở dữ liệu runtime.
- 9.4 Cấu hình vận hành quan trọng: Admin (kiểu kết nối LIS/RIS, danh sách phòng LIS/RIS, nguồn trị số bình thường, chặn sửa thời gian sau duyệt BHYT...). Ánh xạ sai mã phòng có thể khóa nhầm phạm vi thao tác.
- 9.5 Tình huống PACS: máy không hỗ trợ Worklist, không thấy ca trên Worklist, ảnh không đúng người bệnh, mất kết nối HIS–PACS. Nguyên tắc: dừng phát hành khi ảnh sai, không nhập lặp khi mất kết nối, ghi số phiếu và thời điểm để kiểm tra lại hoặc báo hỗ trợ; chatbot không hướng dẫn nhập tay định danh người bệnh lên máy chụp hay hệ thống khác — việc đó theo quy trình và người chịu trách nhiệm của đơn vị.

### Mục 10–11 — In, ký số, khi không thao tác được

- Trước ký kiểm tra đúng người bệnh, số phiếu, dịch vụ, kết quả, người thực hiện/người đọc, thời gian, mẫu in; xem trước rồi mới ký. Không chỉnh trực tiếp phiếu đã ký; hủy ký chỉ khi có quyền và lý do hợp lệ, sau đó mới điều chỉnh. Đã duyệt BHYT, đóng bệnh án hoặc có hóa đơn thì phối hợp đúng bộ phận trước khi hủy ký/hủy kết quả.
- Không thấy nút/phiếu, không tiếp nhận, không lưu/duyệt, không sửa thời gian: kiểm tra trạng thái, phòng, quyền, bộ lọc ngày/phòng/đối tượng, thu tiền/tạm ứng, trường bắt buộc, máy và thời gian, rồi đọc đúng MSG. Không tạo barcode, phiếu hay kết quả mới để né cảnh báo.

## Giới hạn và điểm chưa rõ

- Màn hình Quản lý phòng thực hiện CLS khảo sát thật thấy danh sách phòng (mã, tên, loại phòng, khoa), chưa thấy danh sách chuyển phòng của H014001; hai luồng chưa được xác nhận là cùng một màn hình, cột khẩn và nút chuyển phòng phải đối chiếu nhãn thật trên máy đơn vị.
- Bản đồ khảo sát thấy nút Lấy mẫu và Bắt đầu thực hiện trên màn hình Xét nghiệm, tài liệu H013004 dùng tên Tiếp nhận bệnh phẩm; lấy nhãn thật làm chuẩn.
- Form Thêm của danh mục phòng thực hiện và Mẫu CĐHA chưa khảo sát; menu ba chấm, cột cuộn ngang và chi tiết từng message trong Message log chưa khảo sát; tài liệu không mô tả giá trị hay kết quả test kết nối cụ thể và không ghi mặc định của một số tham số kết nối RIS — đối chiếu hồ sơ triển khai của đơn vị, không tự chọn giá trị.
- Nút, trường bắt buộc và mức chặn thay đổi theo cấu hình, đối tượng và phòng LIS/RIS; tài liệu không khẳng định cấu hình đang bật tại từng đơn vị. Form chi tiết chưa kiểm chứng bằng phiếu giả trên HIS thật trong phạm vi bản tóm tắt này.
- Nguồn chỉ có H013004, H013005, H013009 và H014001–H014003; không tự suy chức năng cho mã H013/H014 khác.

## An toàn dữ liệu

- File này không chứa ảnh, dữ liệu bệnh nhân, số giấy tờ định danh, đường dẫn tích hợp, bí mật hay giá trị xác thực; các giá trị đó không đưa vào chatbot hay repo.
- Trước mọi thao tác đổi trạng thái: đúng người bệnh, số phiếu, dịch vụ và phòng. Không bỏ qua cảnh báo BHYT, thanh toán, bệnh án đóng, hóa đơn hay ký số; không ghi đè kết quả đã ký.
- Báo sự cố chỉ bằng mã chức năng, mã MSG, số phiếu nội bộ theo kênh hỗ trợ được phép và thời điểm; không dán dữ liệu bệnh nhân, ảnh DICOM hay ảnh màn hình có thông tin người bệnh vào chatbot.
