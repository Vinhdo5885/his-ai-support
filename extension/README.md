# His 4.0 Chatbox Support — v1.4.1 (bản kiểm tra)

Chatbox hướng dẫn sử dụng VNPT HIS 4.0 cho người dùng cuối: Side Panel, nút chat nổi, 249 ý định thường, 50 Admin, kho 525 mục, 1.077 mã MSG, bản đồ 101+87 chức năng, Highlight menu từng bước.

> Đây là **bản kiểm tra**, chưa phải bản production đã nghiệm thu. Chưa kiểm chứng trên DOM HIS thật trong đợt tạo bản này.

### Bản 1.4.2 (15/12/2026)

- Nạp HDSD DMS VNPT HIS 4.0 UM 1.0.0 (tài liệu Word 141 MB chuyển Markdown bằng MarkItDown): nguồn sạch `docs/HDSD-DMS-VNPT-HIS4.0-UM-1.0.0.md`, thêm 489 mục chức năng vào kho kiến thức dự phòng (tổng 1.014 mục), bỏ ảnh chụp màn hình và các mục cấu hình nghiệp vụ. Chưa kiểm chứng Chrome/HIS thật.

### Bản 1.4.3 (15/12/2026)

- Phân biệt rõ hướng dẫn người dùng và cấu hình trong HDSD DMS UM 1.0.0: 399 mục gắn `audience=user`, 90 mục Quản trị hệ thống/Danh mục/cấu hình gắn `audience=admin`, chỉ trả lời khi Admin Authenticator đang mở; người thường không thấy các mục cấu hình.

### Bản 1.4.4 (15/12/2026)

- Biểu tượng trạng thái bệnh nhân trong chat: 🔴 Chờ khám, 🟠 Đang khám, 🟢 Kết thúc khám, 🚩 Chưa thực hiện CLS, 🟧 Đang thực hiện CLS, 🟩 Đã thực hiện CLS, 🔵 BN ưu tiên, 🔴 BN cấp cứu. Hỏi "trạng thái bệnh nhân" để chatbot nhận biết và đếm biểu tượng trên màn hình danh sách hiện tại (chỉ đếm, không đọc thông tin bệnh nhân).

### Bản 1.4.5 (15/12/2026)

- Cập nhật logo robot HIS 4.0 (icon16/32/48/128) cho thẻ extension, biểu tượng thanh công cụ, header khung chat và bong bóng nổi.

### Bản 1.4.6 (15/12/2026)

- Sửa lỗi không thấy menu cấp 1 "Ngoại trú" trên thanh ngang: tìm menu cả ngoài vùng nav ở dải trên cùng, trùng tên thì chọn mục trên cùng/trái nhất.

### Bản 1.4.7 (15/12/2026)

- Quét trực tiếp dải menu trên cùng theo chữ hiển thị để nhận diện menu cấp 1 khi bộ lọc vùng nav không khớp.

### Bản 1.4.8 (15/12/2026)

- Nhận diện menu con trong dropdown đang mở theo nhãn bản đồ menu, phân biệt menu cha có mũi tên và mục lá trùng tên.

### Bản 1.4.9 (15/12/2026)

- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y" để phân biệt với các bước hướng dẫn thao tác.

### Bản 1.5.0 (15/12/2026)

- Đọc hiểu từ viết tắt (BN, CLS, BHYT, BHXH, HĐĐT, BADN, KSK, KCB, CDHA, TDCN, HSBA, EMR...) và câu hỏi không dấu.
- Ghi nhận câu trả lời chưa đúng khi bấm "Không phải..."; xuất file góp ý trong Cài đặt để nạp kho `docs/FEEDBACK.md` trên Git.
- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y", tách khỏi bước hướng dẫn thao tác.

### Bản 1.5.1 (15/12/2026)

- Câu hỏi chưa rõ: chatbot hỏi lại, đưa tối đa 3 mục gần nhất để người dùng bấm chọn đúng hướng dẫn cần thiết.

### Bản 1.5.2 (15/12/2026)

- Hiểu câu nối tiếp "rồi thao tác khám bệnh ntn" sau tiếp nhận; câu mơ hồ thì hỏi lại chọn phần cần hướng dẫn.

### Bản 1.5.3 (15/12/2026)

- Tới đúng chức năng thì thông báo điều hướng tự đóng sau 1,5 giây.

### Bản 1.5.4 (15/12/2026)

- Highlight theo bước hướng dẫn chi tiết: menu có dấu !, form nhập highlight xanh ô bắt buộc chưa nhập, nhập xong tự mất, đủ thì nút Lưu sáng.

### Bản 1.5.5 (15/12/2026)

- Nút Lưu bước tiếp theo highlight ngay cùng các ô nhập, không đợi nhập hết.

### Bản 1.5.6 (15/12/2026)

- Admin dạy kiến thức bằng lệnh "Học: [câu hỏi] => [câu trả lời]", dùng ngay trên máy, xuất file đồng bộ Git.

### Bản 1.5.7 (15/12/2026)

- Chế độ Admin hiện nút + cạnh khung chat để thêm file học liệu, xuất kèm file góp ý nạp Git.

### Bản 1.5.8 (15/12/2026)

- Chatbot tự tìm trong học liệu Admin đã thêm và trích dòng liên quan; học liệu phức tạp vẫn cần agent phân tích nạp kho Git.

### Bản 1.6.0 (15/12/2026)

- Vào đúng form menu tự tắt, highlight form nhập, nút Lưu kèm dấu !.

### Bản 1.6.1 (15/12/2026)

- Highlight ô nhập dấu * màu vàng, dấu ! cùng tông vàng.

### Bản 1.7.0 (15/12/2026)

- Nạp toàn bộ ngân hàng FAQ **946 mục** (`extension/chatbot-faq.js`, nguồn sạch `docs/NGAN-HANG-FAQ-CHATBOT.md`): 2.839 cách hỏi có dấu/không dấu/viết tắt khớp chính xác sau chuẩn hóa; 821 FAQ người dùng cuối trả lời theo HDSD kèm ranh giới không suy diễn và nguồn, 125 FAQ cấu hình/danh mục/quản trị chỉ mở trong Admin Authenticator, người thường bị từ chối lịch sự. Các bước dạng “1) …; 2) …” được trình bày gạch đầu dòng “- Bước 1: …”. Kiểm thử offline toàn bộ 2.839 cách hỏi + 22 ca BOT.

### Bản 1.6.9 (15/12/2026)

- Nạp ngân hàng FAQ 21 mục (FAQ-001..021) và kịch bản hội thoại BOT-01..22 vào bot: phân nhánh tiếp nhận BHYT/viện phí, thẻ BHYT sai/hết hạn (không suy diễn chặn lưu), thiếu ngày sinh, trùng CCCD/tên, gọi lại STT, khám lâm sàng/cân nặng/BMI, chỉ định CLS tại tiếp nhận, thanh toán/không tìm thấy bệnh nhân, đổi công khám đã thanh toán, đồng bộ EMR, báo cáo xuất nhập tồn, heading thiếu bước thì nêu giới hạn và đề nghị BA bổ sung. Hiểu cách hỏi có dấu/không dấu/viết tắt (hd, bn, dv, ko, bc, stt...). Nguồn sạch: `docs/NGAN-HANG-FAQ-CHATBOT.md`, `docs/KICH-BAN-HOI-THOAI-BOT22.md`.

### Bản 1.6.8 (15/12/2026)

- Gạch đầu dòng mỗi bước hướng dẫn theo mẫu “- Bước 1: …”, “- Bước 2: …”.

### Bản 1.6.7 (15/12/2026)

- Kiểm thử offline 2.924 câu hỏi (4 dạng gợi ý × 731 chức năng): bổ sung chặn nội dung danh mục, quản lý nhân viên, quản lý kinh doanh, thiết lập đơn vị cho người dùng thường (chỉ mở trong Admin Authenticator); tăng tốc tra cứu kho kiến thức bằng cache bản không dấu.

### Bản 1.6.7 (15/12/2026)

- Chấm đầu dòng mỗi bước hướng dẫn: “• Bước 1: …”, “• Bước 2: …”.
- Tăng tốc trả lời bằng cache bản không dấu của kho kiến thức.

### Bản 1.6.6 (15/12/2026)

- “Chỗ này bị sai, chỉ tôi cách sửa”: bot đọc trực tiếp màn hình HIS đang mở trên máy người dùng — chức năng hiện tại, popup lỗi, trường bị đánh dấu sai, ô đang nhập — rồi chỉ cách sửa tại chỗ, không xin ảnh chụp.

### Bản 1.6.5 (15/12/2026)

- Học 4 dạng câu hỏi gợi ý trong bộ kiểm thử: “Hướng dẫn tôi X”, “Tôi làm X thế nào?”, “Chức năng X ở đâu?” đều hiểu là hỏi hướng dẫn chức năng X; “Chỗ này bị sai, chỉ tôi cách sửa” thì hỏi lại màn hình/ảnh lỗi thay vì đoán.

### Bản 1.6.4 (15/12/2026)

- Hỏi “khám bệnh / khám bệnh ngoại trú thì sao” trả hướng dẫn khám bệnh từng bước (vào menu, chọn bệnh nhân chờ khám, khám lâm sàng, chỉ định CLS/kê đơn, xử trí và Lưu) kèm nút chỉ đường, thay vì mục danh sách chờ khám/màn hình LCD.
- Trình bày câu trả lời từ HDSD DMS sạch hơn: bỏ ký hiệu #### và bảng thành phần, trích đúng Mô tả tóm tắt, Đường dẫn và Các bước thực hiện.

### Bản 1.6.3 (15/12/2026)

- Sửa lỗi cây menu không đóng sau khi điều hướng tới form: dừng vòng hover giữ menu mở, nhả hover/focus khỏi menu cha, gửi Escape và bấm ra vùng trống để đóng dropdown; highlight ô bắt buộc và nút Lưu giữ nguyên.

### Bản 1.6.2 (15/12/2026)

- Highlight đồng bộ màu vàng, viền ôm trọn nút menu, ô nhập và nút Lưu.

## Mới ở v1.4.1

Câu lỗi nêu đúng menu từ đường dẫn trang (không chọn bừa khi route trùng, cấu hình chỉ khi Admin mở) và nhãn ô đang nhập/gần nhất — chỉ nhãn, không giá trị hay vị trí ký tự. Chưa kiểm chứng Chrome/HIS thật.

## Mới ở v1.4.0

Admin Authenticator che 5 giây (mỗi máy QR riêng, không kho mã hóa, chỉ che giao diện), Dashboard động, CV BHXH, H005 Khám bệnh, H006 Điều trị ngoại trú, H013/H014 Cận lâm sàng/PACS, cấu hình HMIS đã làm sạch và 927 tham số/27 nhóm chỉ Admin, Liên thông dược Trạm–Điểm trạm, tra MSG. Form chi tiết theo HDSD; chưa kiểm chứng Chrome/HIS thật.

## Mới ở v1.3.9 — Bỏ dữ liệu trùng

Rà 88 ý định, 534 mục kho dự phòng, 48 mục chọn lọc/chỉ dẫn và 101 chức năng menu: chỉ bỏ 5 mục chỉ dẫn tài liệu đã được nội dung ưu tiên/chi tiết bao phủ; không bỏ mục kho nào vì không có mục trùng nguyên văn và các nhóm gần trùng còn khác chức năng/chi tiết. Chi tiết ở `docs/BAO-CAO-TRUNG-DU-LIEU.md` trong kho GitHub.

## Mới ở v1.3.8 — Cập nhật dữ liệu XML sau duyệt bảo hiểm

- Thêm 23 ý định XML (tổng 88) từ quy trình 8 phần và FAQ 30 câu chủ dự án cung cấp 14/12/2026: mở chức năng, chọn bảng/hồ sơ/cột/dòng, Bảng 2/3 theo mã, cảnh báo đồng bộ xanh/vàng, sửa/hủy ô, lưu và bản ghi thất bại, Log, thao tác tránh khi chưa lưu, kiểm tra trước gửi BHXH và các lỗi thường gặp. Nguyên tắc: ưu tiên sửa ở nghiệp vụ gốc, chỉ sửa XML khi gấp/bất khả kháng.
- Khôi phục dữ liệu đã lưu sai, sửa sau khi gửi BHXH, mở khóa cột không xuất hiện, cấp/sửa quyền và lỗi hệ thống/kết nối: trả lời đúng giới hạn tài liệu, không bịa. Điều hướng chỉ tới Viện phí và bảo hiểm → Duyệt bảo hiểm; addon không chọn hồ sơ, không bấm Cập nhật XML/Sửa/Lưu/gửi BHXH. Nút Cập nhật XML và drawer chưa khảo sát trên HIS thật.

## Mới ở v1.3.7 — Bệnh án dài ngày (BADN)

- Thêm 9 ý định BADN (tổng 65) từ quy trình chủ dự án cung cấp 14/12/2026 (`docs/QUY-TRINH-BENH-AN-DAI-NGAY.md` trong kho GitHub), ưu tiên hơn kho cũ: tạo mới, liên kết lần tái khám, gỡ lần khám gắn nhầm, đóng, bàn giao cuối năm, không thấy nút Mở BADN. Chỉ gõ "bệnh án dài ngày/BADN" thì hỏi rõ 5 trường hợp; thao tác ngoài tài liệu (xóa BADN, sửa ngày đã đóng) nói chưa có trong Knowledge Base.
- Giữ điều kiện checkICDdaingay/moBADNdonthuoc và lưu ý nút Mở BADN có thể không hiện. Điều hướng chỉ tới Ngoại trú → Khám bệnh đã xác minh; addon không chọn bệnh nhân, không bấm Mở BADN/Lưu/Đồng ý/Đóng/Ký. Form BADN thật chưa khảo sát — cần hồ sơ giả để kiểm chứng nhãn nút.

## Mới ở v1.3.4 — bản đồ menu HIS trong addon

- `BAN-DO-MENU-HIS.md` là file bản đồ duy nhất đi kèm source: đường menu cha-con, route sạch, tab, nhãn ô/nút kể cả mờ, cột đã nhìn thấy và Phần J danh sách chưa rõ/không thấy.
- Mở từ Cấu hình > Bản đồ menu HIS > Mở xem bản đồ, hoặc bấm Tải file bản đồ.
- Danh mục chung (22) và Danh mục dược (20) chỉ ghi tên menu theo yêu cầu người dùng. Quản trị hệ thống đã mở 11/11 lá; Hồ Sơ Bệnh Án mở 9/9 nhưng cả 9 trang trắng/xám nên chỉ có tên + route. Form khám chi tiết, form cần hồ sơ/phiếu giả, tham số 73+164 báo cáo và validation vẫn chưa khảo sát — không coi bản đồ là đầy đủ chi tiết form.

## Mới ở v1.3.3 — thông báo bản mới và tải ZIP

- Từ v1.3.6, `UPDATE_MANIFEST_URL` trỏ tới `version.json` của kho GitHub công khai; người dùng vẫn có thể dán link HTTPS khác trong Cấu hình > Cập nhật addon để ghi đè.
- File mẫu `version.example.json` gồm `version`, `zipUrl`, `notes`, `publishedAt`, `sha256` tùy chọn. ZIP và JSON phải là HTTPS.
- Khi đã cấu hình, mở panel chỉ kiểm tra tối đa 1 lần/24 giờ; có nút Kiểm tra ngay. Chỉ GET JSON, không gửi dữ liệu người dùng/bệnh nhân. Quyền đọc được xin riêng cho đúng origin đã cấu hình qua optional host permission.
- Có bản mới thì hiện banner, ghi chú dạng chữ thuần, nút Tải ZIP và Để sau. Người dùng giải nén ghi đè đúng thư mục cũ rồi bấm Reload trong `chrome://extensions`; Chrome ngoài Web Store không tự cài bản mới.
- ZIP kho có thư mục `extension/`; khi cập nhật chỉ ghi đè nội dung thư mục này vào thư mục addon cũ.

## Mới ở v1.3.2 — menu cha và menu con trùng tên

- Video kiểm tra thật 14/12/2026: "Ngoại trú" mở dropdown; "Tiếp nhận khám bệnh" trong đó là menu CHA có mũi tên, di chuột vào mới hiện menu con bên phải gồm mục lá cũng tên "Tiếp nhận khám bệnh" và "Import Bệnh nhân hợp đồng". Người dùng nhấn mạnh: cấp 3 là menu con của menu trước.
- Highlight/Tự mở đi đủ 3 cấp: 1/3 Ngoại trú → 2/3 Tiếp nhận khám bệnh ▸ (menu cha) → 3/3 Tiếp nhận khám bệnh (menu con). Timeline và nhãn trên trang phân biệt rõ cha/con.
- Cấp sau CHỈ tìm bên trong đúng menu con mà cấp trước mở ra (quan hệ DOM cha-con, aria-controls/owns, hoặc overlay mới hiện sau hover đúng cha), không tìm lại toàn trang theo tên, không lấy phần tử đầu tiên trùng chữ, loại tab/nội dung trang. Cấp cha phải có submenu khi tên lặp; mục lá là mục không submenu trong menu con, đối chiếu thêm href/route nếu có.
- Menu mở bằng hover: addon phát pointer/mouse hover + focus, chờ menu con hiện và giữ chuỗi menu cha mở; Highlight sang cấp khi người dùng đưa chuột vào menu cha, không bắt bấm cha. Tự mở chỉ bấm menu cha khi hover chưa mở được menu con.
- Không phân biệt chắc chắn thì dừng tại cấp đó, timeline báo "chưa thấy chắc chắn, đã dừng"; không bấm đoán, không fallback đổi URL, không nút nghiệp vụ. Cơ chế áp dụng chung cho mọi đường menu có tên lặp.
- Mới đạt test DOM giả mô phỏng video; selector trên HIS thật vẫn cần kiểm tra lại bằng bản này.

## v1.3.1 — nhịp Tự mở nhanh hơn

- Người dùng thử v1.3.0 và phản hồi nhịp Vừa cũ (hiện 750 ms + chờ 400 ms/cấp) còn chậm. v1.3.1 chỉ chỉnh nhịp điều hướng Tự mở và số phiên bản; không đổi câu trả lời, kho kiến thức hay khóa popup/AI.
- Bấm Highlight/Tự mở không thêm bong bóng chat trạng thái nữa; ngay dưới nút là timeline gọn theo số cấp menu thật (ví dụ 1/3 → 2/3 → 3/3), có chấm mốc, tên cấp đang làm, cấp xong có dấu ✓ và một dòng trạng thái ngắn. Dừng/chưa thấy menu thì timeline dừng ở cấp hiện tại. Ảnh kiểm tra thật v1.3.0 cho thấy Tự mở Tiếp nhận chưa chắc chắn qua menu và addon đã chuyển Highlight — selector HIS thật chưa được coi là đạt.
- Chatbox tự nhận biết câu Hướng dẫn thao tác hay Xử lý lỗi từ ý định và dấu hiệu câu, không phải chọn tab/chế độ; thẻ có nhãn nhỏ, câu mơ hồ thật sự mới hỏi hai nút một chạm, nhận diện sai thì bấm nút đổi loại trong thẻ.
- **Vừa (mặc định): hiện ô Highlight + tam giác vàng ! 450 ms, bấm, chờ tối thiểu 200 ms** rồi chờ menu tiếp theo xuất hiện (timeout an toàn như cũ). Chậm: 750 + 400 ms/cấp. Nhanh: 250 + 120 ms/cấp.

## Trả lời theo từng bước (từ v1.3.0)

- Đọc HDSD Tiếp nhận bệnh nhân H004001 và thiết lập 56 ý định: tiếp nhận mới/cũ, BHYT, phòng, lưu, gọi số, lịch hẹn, lịch bác sĩ, khung giờ, import, gói KCB, ký số, in phiếu, hậu tiếp nhận, sinh tồn, phiếu chỉ định, hành chính, lỗi thường gặp và kết ca.
- Chatbot mở đầu “Để …, anh/chị làm như sau:” rồi Bước 1, Bước 2… (3–7 bước), tối đa một lưu ý ngắn. Không đổ đoạn tài liệu dài; kho cũ chỉ là dự phòng ngắn.
- Hiểu câu không dấu, viết tắt BN và sai nhẹ. Câu mơ hồ như chỉ gõ “import” sẽ hỏi lại chế độ.
- Câu có menu xác định có nút điều hướng: Highlight từng cấp với tam giác vàng !, hoặc Tự mở theo cài đặt. Chỉ bấm menu, không bấm Lưu/Xóa/nút nghiệp vụ, không tự đổi URL.
- **Nhịp Tự mở:** Chậm hiện 750 ms + chờ 400 ms/cấp; **Vừa (mặc định) hiện 450 ms + chờ 200 ms/cấp**; Nhanh hiện 250 ms + chờ 120 ms/cấp. Mỗi cấp sáng ô và hiện tam giác trước khi bấm, có nút Dừng điều hướng. Highlight thủ công chỉ sang bước khi anh/chị tự bấm.
- Đang ở đúng màn hình thì chatbot nói rõ và chỉ tiếp bước nhập. Không thấy menu thì báo rõ, vẫn giữ hướng dẫn chữ.
- Xung đột đã ghi nhận: HDSD mô tả Đăng ký lịch khám là lịch bác sĩ và khung giờ dạng mẫu sáng/chiều; giao diện khảo sát 14/12/2026 hiện danh sách lịch hẹn bệnh nhân và khung giờ theo phòng/bác sĩ/thứ. Addon ưu tiên nhãn giao diện đã thấy và cảnh báo dừng nếu màn hình lịch bác sĩ không khớp.

Câu hỏi mẫu để kiểm tra: “hướng dẫn cách nhập tiếp nhận”, “nhap tiep nhan”, “thẻ BHYT hết hạn”, “tiếp nhận từ lịch hẹn”, “import”, “import hẹn khám”, “đổi phòng khám”, “nhập chỉ số sinh tồn”, “không in được phiếu”, “thiết lập khung giờ khám”.

## Thay đổi an toàn giữ từ v1.2.0

- **Biểu tượng chú ý khi Highlight:** tam giác vàng bo góc, viền đen dày, dấu **!** đen ở giữa (SVG tự vẽ, nền trong suốt) ở góc ô đang sáng. Biểu tượng không chặn chuột, bám theo khi cuộn/đổi kích thước, tự tránh mép màn hình, biến mất khi sang bước/dừng, và không nhấp nháy nếu máy bật giảm chuyển động.
- **Popup mặc định TẮT.** Chỉ khi bạn bật trong Cấu hình, addon mới theo dõi popup và xử lý cục bộ trên máy. Popup không bao giờ tự gửi AI.
- **AI mặc định tắt, xác nhận từng lần.** Mọi lần hỏi AI đều hiện hộp xem trước đúng nội dung sẽ gửi và nhà cung cấp; bạn sửa/xóa trực tiếp, tick xác nhận rồi mới gửi. Bấm Hủy thì không gửi gì. Không kèm tên đăng nhập, đường dẫn trang hay ngữ cảnh màn hình ngoài nội dung bạn thấy.
- Bộ lọc tự ẩn dấu hiệu nhạy cảm (email, dãy số dài, mã dài, ngày tháng, giá trị sau nhãn như Họ tên/CCCD/Chẩn đoán, token/mật khẩu). **Bộ lọc không bảo đảm bắt hết** — bước đọc lại ở hộp xem trước là bắt buộc.
- Gemini API key gửi bằng header, không nằm trong địa chỉ URL. Endpoint tùy chỉnh phải là HTTPS và phải được bạn cấp quyền mới lưu. API key không hiện lại trong ô cấu hình; chọn “Tắt AI” rồi lưu để xóa key.
- **Giới hạn API key:** key vẫn lưu trong bộ nhớ extension (`chrome.storage.local`) trên máy của bạn. Đây không phải két bí mật an toàn cho production; bản chính thức cần quyết định backend/IAM riêng.
- Sửa lỗi nhớ lựa chọn Tự mở/Highlight; giao diện hiện đúng phiên bản và trạng thái tab HIS thật.
- Tự mở chỉ bấm phần tử trong vùng menu/điều hướng, không bấm nút nghiệp vụ, và **không tự đổi địa chỉ trang** khi không tìm thấy menu — addon báo rồi chuyển sang Highlight.
- Không còn đọc tên đăng nhập. Bỏ nội dung cũ QL Người dùng/reset mật khẩu/thêm nhóm khỏi đường trả lời. Bỏ `logo.png` không dùng; thu hẹp tài nguyên web-accessible còn trang chat và icon nút nổi.
- Không thêm Google Drive, backend, embedding RAG hay Human Review trong đợt này.

## Cài bản kiểm tra (từng bước)

1. Giải nén file ZIP vào một thư mục riêng, hoặc mở thư mục `extension` nếu tải từ GitHub. Mở thư mục và kiểm tra thấy file `manifest.json` nằm ngay trong thư mục đó.
2. Mở Chrome, gõ `chrome://extensions` vào thanh địa chỉ rồi nhấn Enter.
3. Bật **Developer mode** (Chế độ dành cho nhà phát triển) ở góc trên bên phải.
4. Nếu đang có bản His 4.0 cũ, tắt bản cũ trước để tránh hai addon cùng chạy trên HIS.
5. Bấm **Load unpacked** (Tải tiện ích đã giải nén), chọn đúng thư mục ở bước 1.
6. Kiểm tra thẻ addon hiện **His 4.0 Chatbox Support 1.4.1**.
7. Mở lại trang VNPT HIS và tải lại trang một lần (tab cũ có thể còn chạy code cũ).

## Checklist kiểm tra ngắn

- [ ] Header chat hiện v1.4.1 và trạng thái tab HIS đúng thực tế.
- [ ] Hỏi một câu có nút điều hướng, chọn Highlight: ô cam sáng có tam giác vàng dấu ! ở góc, vẫn bấm được menu bên dưới.
- [ ] Cuộn trang: biểu tượng bám theo ô; bấm mục thì sang bước tiếp; bấm “Dừng chỉ đường” thì biểu tượng biến mất.
- [ ] Menu sát mép phải/trên màn hình: biểu tượng không bị cắt mất.
- [ ] Đổi Cách chỉ đường sang Tự mở rồi đóng/mở lại panel: lựa chọn vẫn được nhớ.
- [ ] Popup: mặc định tắt; bật lên mới đọc popup và chỉ hướng dẫn cục bộ.
- [ ] Nếu thử AI bằng câu hỏi giả, không có dữ liệu bệnh nhân: hộp xem trước hiện đúng nội dung; bấm Hủy thì không gửi.
- [ ] Hỏi “hướng dẫn cách nhập tiếp nhận”: đúng 5 bước ngắn, có nút điều hướng.
- [ ] Highlight tiếp nhận: 1/3 Ngoại trú, 2/3 Tiếp nhận khám bệnh ▸ (cha), đưa chuột vào cha thì 3/3 sáng đúng Tiếp nhận khám bệnh trong menu con bên phải.
- [ ] Tự mở tiếp nhận: bấm đúng mục lá trong menu con, không bấm nhầm menu cha/tab.
- [ ] Tự mở ở tốc độ Vừa: mỗi cấp sáng ô + tam giác trước khi bấm, nhịp nhanh hơn v1.3.0; bấm Dừng điều hướng thì dừng.
- [ ] Nút chat nổi và Side Panel đều mở được.

Ghi lại bước nào sai, tên chức năng/menu và ảnh màn hình đã che dữ liệu bệnh nhân để phản hồi tiếp.

## An toàn dữ liệu

Addon không đọc cookie, mật khẩu, session token hay giá trị trường nhập. Phân tích màn hình/form chỉ chạy khi bạn bấm nút hoặc hỏi, và chỉ lấy cấu trúc/nhãn. Không nhập dữ liệu bệnh nhân vào câu hỏi AI.

### Đọc ngữ cảnh lỗi khi người dùng nhắn lỗi (v1.3.1)

- Chỉ khi người dùng tự nhắn câu được phân loại là lỗi (kể cả chỉ "lỗi"), chatbox mới đọc ngay lúc đó theo allowlist hẹp: popup/alert/toast lỗi đang hiện, thông báo validation, NHÃN trường bị đánh dấu lỗi, tên màn hình và route đã bỏ query/hash/định danh. Câu hướng dẫn không kích hoạt; không có watcher nền mới.
- Không đọc toàn bộ trang, dòng/bảng bệnh nhân, giá trị input/form, cookie, storage hay token. Ngữ cảnh xử lý cục bộ, không lưu lịch sử/storage, không gửi AI.
- Thông báo được làm sạch trước khi hiện (dãy số/mã dài, email, ngày tháng, token/mật khẩu, giá trị sau nhãn nhạy cảm); bộ lọc không bảo đảm bắt hết mọi dữ liệu không theo mẫu.
- Không thấy popup hoặc không khớp kho thì nói rõ chưa đủ thông tin, xin giữ nguyên popup rồi nhắn "lỗi" lại hoặc gõ thông báo đã che; không bịa nguyên nhân. Popup đã tắt thì không đọc được.
- Selector popup/validation trên HIS thật vẫn cần kiểm tra thực tế; mới đạt DOM giả.
