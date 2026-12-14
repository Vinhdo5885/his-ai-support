# H005 — Khám bệnh (tóm tắt nguồn)

## Nguồn và phạm vi

- Nguồn gốc: `H005_HUONG_DAN_SU_DUNG_NGUOI_DUNG_CUOI_HOP_NHAT_2026_07_19.html`, tài liệu người dùng cuối chủ dự án cung cấp, cập nhật ghi trong tài liệu 19/07/2026.
- File này là bản tóm tắt viết lại để lưu nguồn sạch trong repo, không phải bản chép toàn bộ tài liệu. Ảnh màn hình, bảng trường/nút chi tiết từng chức năng, bảng MSG đầy đủ và bảng tham số đầy đủ không đưa vào đây.
- Dữ liệu runtime của chatbot: bảng MSG và tham số trích từ bảng gốc nằm ở `extension/chatbot-data.js`; ý định thao tác từng bước nằm ở dữ liệu ý định của addon. Cần nguyên văn một mã MSG hay một tham số thì tra ở đó.
- Phạm vi: 76 mã chức năng trong H005001–H005090 (nguồn không có H005015, H005018, H005028, H005031, H005033, H005050, H005061, H005065, H005067, H005072, H005083–H005086). Luồng chuẩn: tiếp nhận vào phòng khám → danh sách chờ/khám → bắt đầu và khám lâm sàng → chỉ định dịch vụ, thuốc, vật tư → theo dõi phiếu đã chỉ định → xử trí, kết thúc khám, in/ký.
- Một phần lớn mã là chủ đề dùng chung với Điều trị ngoại trú H006 (lịch sử khám chữa bệnh, danh sách phiếu đã chỉ định, công khám, hội chẩn dịch vụ, sao chép XN/CĐHA/PTTT, sinh thiết/giải phẫu/kết quả chuyên biệt, MRI, VLTL, cập nhật/đổi/chuyển loại PTTT, PHCN, thuốc/vật tư đi kèm PTTT, chuẩn bị trước mổ, miễn giảm giường). Chatbot dùng ý định dùng chung cho các chủ đề này, menu theo ngữ cảnh; phần riêng của Khám bệnh được soạn thành ý định H005. Bệnh án dài ngày H005022–H005023 không soạn ý định mới vì đã có `docs/QUY-TRINH-BENH-AN-DAI-NGAY.md`.

## Phân loại thường / Admin

- Thường: thao tác nghiệp vụ theo mã ở dưới và tra mã MSG. Nguyên tắc mục 5 của tài liệu gốc: đọc toàn bộ MSG; cảnh báo chặn thì sửa dữ liệu hoặc hoàn thành điều kiện bắt buộc rồi mới lưu lại; hộp thoại xác nhận chỉ tiếp tục sau khi đối chiếu đúng bệnh nhân, lần khám, phiếu và đối tượng thanh toán; MSG khác mô tả thì ghi mã, chức năng, bước thao tác và cấu hình đang áp dụng để chuyển hỗ trợ.
- Admin: mọi bảng cấu hình/tham số của từng chức năng (kiểm tra khi bắt đầu/kết thúc khám, trường bắt buộc, hiển thị nút/tab, barcode, giới hạn kê thuốc, xử trí, khám sức khỏe, hẹn khám...). Trong chatbot, tham số chỉ mở ở chế độ Admin; ý định thường chỉ nêu tên tham số để báo Admin, không đưa giá trị cấu hình và không hướng dẫn người dùng tự đổi. Giá trị mặc định trong tài liệu không phải khẳng định giá trị đang bật tại từng bệnh viện.
- Chẩn đoán, chỉ định, kê đơn, kết luận khám sức khỏe/giám định là quyết định của bác sĩ; chatbot chỉ hướng dẫn vận hành HIS, chỉ đường tới menu, không chọn bệnh nhân/lượt/phiếu và không bấm nút nghiệp vụ.

## Menu điều hướng

- Chính: Ngoại trú → Khám bệnh. H005024: Ngoại trú → Quản lý thông tin hành chính bệnh nhân. Addon dừng ở menu; tab, panel và nút trong lượt khám là bước chữ, người dùng tự chọn đúng bệnh nhân và lượt khám.
- Một số đường trong tài liệu gốc: khám sức khỏe và bệnh án dài ngày mở từ bệnh nhân đang khám trong Khám bệnh; phiếu mẫu/phác đồ/dịch vụ cũ/đơn cũ mở từ màn hình chỉ định tương ứng; danh sách phiếu đã chỉ định theo tab.
- Cấu hình tham số (Admin): Danh mục → Cấu hình hệ thống → Cấu hình nghiệp vụ.

## Tóm tắt chức năng theo mã

### Danh sách, khám lâm sàng, chỉ định, xử trí

- H005001 Danh sách bệnh nhân chờ khám (LCD): màn hình chờ của phòng khám trong ngày, thứ tự cấp cứu → ưu tiên → thường theo thời gian tiếp nhận, tự làm mới; gọi khám từ màn hình Khám bệnh đưa người bệnh lên vùng đang phục vụ. Trạng thái/số lượng hiển thị do cấu hình.
- H005002 Danh sách bệnh nhân khám bệnh: lọc phòng/ngày/trạng thái, gọi khám, bắt đầu khám và các thao tác trên lượt như khám trái ngày (ngày đăng ký khác ngày hiện tại thì nút bị mờ nếu không có quyền), yêu cầu mở lại bệnh án lượt khám, trả bệnh nhân không khám, gọi lại bệnh nhân chuyển phòng/nhập viện, kết thúc khám với nhiều kiểm tra hồ sơ, phiếu đang mở, ICD, kế toán/thanh toán. Mở lại, trả không khám và gọi lại có thể xóa xử trí hoặc bản ghi liên quan tùy cấu hình — chưa chắc hậu quả thì hỏi Admin/đầu mối nghiệp vụ trước khi xác nhận.
- H005003 Danh sách phiếu đã chỉ định — Xét nghiệm: xem phiếu và dịch vụ trong phiếu (dùng chung H006).
- H005004 Khám lâm sàng: hỏi bệnh, sinh tồn, khám bệnh, chẩn đoán, panel chuyên khoa mắt/răng hàm mặt/tai mũi họng và khám thai; trường bắt buộc thay đổi theo cấu hình, đối tượng, tuổi, phòng, chuyên khoa.
- H005005 Chỉ định dịch vụ cận lâm sàng: thời gian chỉ định, bác sĩ, chẩn đoán; chọn dịch vụ hoặc dùng phiếu mẫu/phác đồ/dịch vụ cũ rồi rà lại số lượng, phòng thực hiện, đối tượng; phiếu xét nghiệm có thể sinh barcode tự động tùy cấu hình phòng.
- H005006 Quản lý chỉ định thuốc, vật tư: kê thuốc/vật tư, thuốc mua ngoài, đơn mẫu/phác đồ/đơn cũ, thuốc còn sử dụng, trả thuốc; kiểm tra trùng, liều/cách dùng, đối tượng và các chặn như cận lâm sàng chưa hoàn thành, đã kết thúc khám, đã kê gần đây tùy cấu hình.
- H005007 Xử trí khám bệnh: cho về/hẹn khám, chuyển viện, nhập viện, điều trị ngoại trú, tử vong và thông tin đi kèm từng loại; số giấy, vào sổ, chuyển viện phí, đóng bệnh án dài ngày khi xử trí phụ thuộc cấu hình.
- H005008 Đổi công khám/phòng khám hiện tại của lượt khám (khác đổi ở Tiếp nhận và khác chuyển khám thêm).
- H005009 Chuyển phòng khám, chuyển khám chính, khám thêm/khám chuyên khoa.

### Khám sức khỏe, giám định, giấy tờ, hành chính

- H005010 Khám sức khỏe cá nhân; H005011 cán bộ; H005012 lái xe; H005013 người dưới 18 tuổi; H005014 người từ 18 tuổi trở lên; H005026 xin việc: khai hồ sơ/giấy khám sức khỏe theo đối tượng từ bệnh nhân đang khám. Mục có thể bị ẩn/tắt theo cấu hình; gửi cổng (lái xe) phụ thuộc cấu hình đơn vị; kết luận do bác sĩ quyết định.
- H005016 Lịch sử khám chữa bệnh cổng BHXH; H005017 tại cơ sở y tế: dùng chung với H006008/H006009.
- H005019 Khám giám định y khoa: nhập nội dung giám định theo trưng cầu/yêu cầu; chatbot không kết luận mức tổn thương hay tình trạng sức khỏe.
- H005020 Nghỉ hưởng BHXH: nhập, sửa, cấp lại (có lý do), xóa giấy nghỉ; giấy đã gửi cổng thành công có thể bị chặn sửa/xóa — liên hệ đầu mối BHXH/Admin, không tạo giấy trùng.
- H005021 Phiếu tạm ứng: bác sĩ chỉ định và in phiếu để người bệnh đến thu phí; phiếu đã xác nhận thanh toán không sửa/xóa theo tài liệu; phiếu trước chưa duyệt có thể chặn thêm mới tùy cấu hình.
- H005022 Bệnh án dài ngày; H005023 Nhập bệnh án dài ngày: mở/cập nhật/đóng bệnh án dài ngày và nhập hỏi, khám, tổng kết — xem tài liệu quy trình bệnh án dài ngày riêng trong docs/, không lặp ở đây.
- H005024 Quản lý thông tin hành chính bệnh nhân: tìm và sửa hành chính, khóa/mở khóa điều chỉnh theo quyền, log cập nhật; đã thanh toán, đã duyệt bảo hiểm, đã đẩy cổng hoặc đã có hóa đơn có thể bị cảnh báo/chặn — không sửa ở màn hình khác để lách.
- H005025 Tai nạn thương tích: nhập thông tin tai nạn thương tích của lượt khám.
- H005027 Hẹn khám: hẹn khám lại do bác sĩ sau lượt khám (khác đăng ký lịch khám/tiếp nhận từ lịch hẹn); ngày hẹn có thể gợi ý theo số ngày thuốc, vẫn phải kiểm tra trước khi lưu.
- H005029 In ấn: tìm và in phiếu, giấy của lượt khám; danh sách loại phiếu từ danh mục đơn vị.
- H005030 Kết quả khám tổng hợp: xem tổng hợp và in phiếu dịch vụ đã chỉ định.

### Phiếu đã chỉ định, kết quả chuyên biệt, PTTT, giường (phần lớn dùng chung H006)

- H005032 Công khám; H005034 Dịch vụ khác; H005035 Hội chẩn; H005087 PTTT; H005088 Chẩn đoán hình ảnh; H005089 Dịch vụ khác: các tab danh sách phiếu đã chỉ định, xem theo phiếu hoặc dịch vụ con, thao tác theo quyền và trạng thái. H005034 và H005089 cùng tên Dịch vụ khác trong nguồn (xem giới hạn).
- H005036 Sao chép phiếu xét nghiệm; H005037 Nhập thông tin sinh thiết; H005038 Nhập thông tin giải phẫu; H005039 Xem kết quả sinh thiết; H005040 giải phẫu; H005041 soi đờm; H005042 kháng RMP Xpert; H005043 vi khuẩn lao; H005044 kháng sinh đồ ngoài lao; H005045 nhuộm phiến đồ Papanicolaou; H005046 PAP SMEAR: tương ứng nhóm H006014–H006024, thực hiện trong lượt khám.
- H005047 Sao chép phiếu CĐHA; H005048 Sinh thiết từ phiếu CĐHA; H005049 Bảng tầm soát chụp MRI: tương ứng H006025–H006027; có yếu tố nguy cơ MRI thì báo bác sĩ/kỹ thuật viên, không tự kết luận đủ điều kiện.
- H005051 Sao chép phiếu PTTT; H005052 Phiếu điều trị vật lý trị liệu; H005053 Cập nhật PTTT; H005054 Cập nhật nhiều phiếu PTTT; H005055 Đổi dịch vụ; H005056 Phân tỷ lệ bác sĩ thực hiện; H005057 Chuyển loại PTTT; H005058 Tạo phiếu thực hiện PHCN; H005059 Chỉ định thuốc/vật tư đi kèm PTTT; H005060 Phiếu thuốc đã chỉ định đi kèm; H005063 Chuẩn bị trước mổ: tương ứng nhóm H006029–H006039.
- H005062 Danh sách phiếu phụ thu PTTT: xem danh sách và chi tiết phiếu phụ thu (mục riêng H005).
- H005064 Miễn giảm giường; H005066 Danh sách miễn giảm giường: như H006040/H006041, chỉ theo danh mục và thẩm quyền.

### Mẫu, phác đồ, phiếu/đơn cũ, hội chẩn thuốc, dịch vụ khác

- H005068 Phiếu dịch vụ CLS mẫu; H005069 Phác đồ điều trị mẫu khi chỉ định CLS; H005070 Phiếu dịch vụ CLS cũ.
- H005071 Phiếu mẫu dịch vụ khác; H005073 Phiếu cũ dịch vụ khác.
- H005074 Đơn thuốc/vật tư mẫu; H005075 Phác đồ điều trị mẫu cho thuốc/vật tư; H005076 Đơn cũ. Mẫu, phác đồ và phiếu/đơn cũ chỉ là điểm bắt đầu: phải rà lại dịch vụ, thuốc, liều, số lượng, đối tượng và thời gian của người bệnh này trước khi lưu; quyền sửa/xóa mẫu có thể phụ thuộc người tạo.
- H005077 Thuốc còn sử dụng: xem thuốc người bệnh còn đang dùng trước khi kê tiếp.
- H005078 Phiếu thuốc đã chỉ định; H005079 Phiếu vật tư đã chỉ định: xem lại và thao tác theo quyền/trạng thái.
- H005080 Hội chẩn thuốc kháng sinh; H005081 thuốc một sao; H005082 thuốc hai sao: nhập mới/sửa phiếu hội chẩn thuốc; điều kiện nằm ở danh mục thuốc và duyệt hội chẩn, nguồn không có bảng cấu hình riêng cho ba mã này.
- H005090 Chỉ định dịch vụ khác: thu khác, vận chuyển, phụ thu và các nhóm dịch vụ khác theo đường khám; ngày giường, công khám, áo vàng, suất ăn trong tài liệu thuộc đường điều trị, không lấy vào ý định khám. Giá và loại thanh toán do hệ thống tính; sai tiền báo viện phí/Admin, không tự sửa giá.

## Giới hạn và điểm chưa rõ

- Nhiều mã trong nguồn ghi chưa có workbook thiết kế riêng, phạm vi truy vết từ Jira và source tham chiếu (gồm lịch sử khám chữa bệnh, sao chép/sinh thiết/kết quả chuyên biệt, MRI, một số PTTT, miễn giảm danh sách, phác đồ CLS); độ chi tiết và nhãn nút có thể khác máy thật.
- Trùng và lệch trong nguồn: H005034 và H005089 cùng là danh sách Dịch vụ khác; phần mục đích H005051 ghi sao chép phiếu xét nghiệm dù mã thuộc PTTT; đường dẫn H005079 kết thúc bằng Thuốc nhưng nội dung là tab Vật tư; H005009 có hai cách ghi loại chuyển khám; tên cấu hình hiện mục khám sức khỏe cá nhân chưa thống nhất. Lấy nhãn thật trên màn hình làm chuẩn, khác hẳn mô tả thì báo Admin.
- H005004: tài liệu ghi Lưu và in chuyển sang in phiếu khám thai nhưng phần in/ký số có chỗ ghi chưa làm. H005077: nêu xuất Excel nhưng bảng trường không ghi nút xuất. H005024: mô tả log nhưng không ghi rõ nhãn tab/nút log. Không thấy nút thì không tự suy vị trí.
- Bảng cấu hình trống hoặc không có tham số thật ở một số mã (khám sức khỏe dưới 18, giám định, xin việc, in ấn, kết quả tổng hợp, phụ thu PTTT, hội chẩn thuốc); không bịa tham số cho các mã này.
- Hành vi màn hình phụ thuộc mạnh vào cấu hình đơn vị: kiểm tra có thể là không kiểm tra, cảnh báo hoặc chặn. Form chi tiết chưa được kiểm chứng bằng hồ sơ giả trên HIS thật trong phạm vi bản tóm tắt này.

## An toàn dữ liệu

- File này không chứa ảnh, dữ liệu bệnh nhân, số giấy tờ định danh, bí mật hay giá trị xác thực.
- Không tiếp tục khi chưa hiểu cảnh báo chặn; không sửa thời gian, chẩn đoán hay dữ liệu chỉ để qua chặn; không tạo lượt khám, giấy hay phiếu trùng để né nút mờ hoặc cảnh báo.
- Báo lỗi chỉ bằng mã chức năng, mã MSG, bước thao tác và thời điểm trong kênh hỗ trợ được phép; không dán dữ liệu bệnh nhân hay ảnh màn hình có thông tin người bệnh vào chatbot.
