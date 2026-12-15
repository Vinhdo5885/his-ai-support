# Ngân hàng FAQ chatbot hướng dẫn VNPT HIS 4.0

**Nguồn nội dung:** HDSD VNPT HIS 4.0, mã DMS_VNPT_HIS4.0_UM_1.0.0, phiên bản 1.0.0.

## Hướng dẫn cho bot

- Nhận diện cùng một ý định khi người dùng gõ có dấu, không dấu, viết tắt hoặc sai chính tả nhẹ; chuẩn hóa để tìm FAQ, nhưng giữ nguyên ngữ cảnh câu hỏi.
- Từ viết tắt thường gặp: `hd` = hướng dẫn; `bn` = bệnh nhân; `bhyt` = bảo hiểm y tế; `cls` = cận lâm sàng; `hsba` = hồ sơ bệnh án; `stt` = số thứ tự; `xn` = xét nghiệm; `bc` = báo cáo. Chỉ mở rộng khi ngữ cảnh phù hợp.
- Nếu có quyền xem màn hình/ảnh, đọc tiêu đề menu, trường đang chọn và thông báo trước khi trả lời. Không giả vờ đã nhìn thấy màn hình nếu không có ảnh hoặc quyền truy cập.
- Nếu câu hỏi như “Hướng dẫn tôi tiếp nhận” có nhiều nhánh, hỏi một câu ngắn để chọn nhánh. Nếu ảnh mờ/không có ngữ cảnh, hỏi người dùng tên menu/chỗ sai (không xin ảnh chụp).
- Trả lời ngắn, theo các bước HDSD; nêu đường dẫn menu và kết quả mong đợi khi tài liệu có. Không tự quyết định nghiệp vụ y khoa, không bịa quy tắc validation/trạng thái.
- Nếu HDSD thiếu thông tin, nói rõ phần nào chưa được mô tả và đề nghị xác nhận với BA/quản trị HIS.

## Câu hỏi và câu trả lời chuẩn

Số FAQ: **946**. Mỗi FAQ gồm các cách hỏi ngắn có dấu/không dấu/viết tắt, hướng dẫn đáp án, ranh giới không được suy diễn và truy vết nguồn.

### FAQ-001 — Tiếp nhận bệnh nhân — hỏi chung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tôi tiếp nhận
- huong dan toi tiep nhan
- hd tiếp nhận bn

**Bot trả lời/hành động mong đợi:** Nếu bot đọc được màn hình, nhận diện menu trước. Nếu màn hình Tiếp nhận đang mở, hỏi ngắn: “Bạn tiếp nhận BHYT hay viện phí/dịch vụ/miễn phí?” Nếu chưa có ngữ cảnh, hỏi người dùng đang ở menu nào hoặc đọc trực tiếp màn hình HIS đang mở trên máy người dùng (quy tắc chủ dự án chốt, không xin ảnh chụp); không đọc được mới hỏi tên menu.

**Không được suy diễn:** Không trả luôn một quy trình cho mọi đối tượng; HDSD có luồng riêng theo nhóm tiếp nhận.

**Nguồn HDSD:** Tiếp nhận khám bệnh; dòng MD 2684 trở đi, trang module 139.

### FAQ-002 — Tiếp nhận bệnh nhân BHYT

**Câu hỏi người dùng có thể nhập:**
- Tiếp nhận BHYT thế nào?
- tiep nhan bhyt the nao
- hd tiếp nhận bn bhyt

**Bot trả lời/hành động mong đợi:** Chọn đối tượng BHYT; điền thông tin hành chính, bảo hiểm y tế và phiếu khám. Có thể quét QR BHYT/CCCD/VSSID/mã bệnh án để hệ thống tự điền thông tin rồi bổ sung trường còn thiếu. Lưu; HDSD ghi hệ thống báo thành công và tự làm mới màn hình sau 5 giây.

**Không được suy diễn:** Không tự thêm điều kiện bắt buộc ngoài HDSD.

**Nguồn HDSD:** Tiếp nhận bệnh nhân bảo hiểm y tế; dòng MD khoảng 2799–2822, trang module 139.

### FAQ-003 — Tiếp nhận viện phí/dịch vụ/miễn phí

**Câu hỏi người dùng có thể nhập:**
- Tiếp nhận viện phí
- tiep nhan vien phi
- hd tiếp nhận bn dv

**Bot trả lời/hành động mong đợi:** Chọn đối tượng Viện phí, Dịch vụ hoặc Miễn phí; điền thông tin hành chính và phiếu khám. Có thể quét QR CCCD/VSSID/mã bệnh án, sau đó bổ sung trường còn thiếu và lưu. HDSD ghi hệ thống báo thành công, màn hình tự làm mới sau 5 giây.

**Không được suy diễn:** Không trộn dữ liệu BHYT vào nhánh không BHYT.

**Nguồn HDSD:** Tiếp nhận bệnh nhân Viện phí, Dịch vụ, Miễn phí; dòng MD khoảng 2823–2846, trang module 139.

### FAQ-004 — Thẻ BHYT sai/hết hạn

**Câu hỏi người dùng có thể nhập:**
- Thẻ báo sai
- the bao sai
- bhyt hết hạn xử lý sao
- bhyt het han xu ly sao

**Bot trả lời/hành động mong đợi:** Đọc cảnh báo trên màn hình. HDSD nêu thông báo “Mã thẻ BHYT không hợp lệ” và “Thẻ BHYT hết hạn”. Hướng dẫn người dùng đối chiếu mã/thời hạn với thẻ và hỏi đang gặp thông báo nào.

**Không được suy diễn:** Không khẳng định hồ sơ có bị chặn lưu hay không; HDSD chưa quy định rõ.

**Nguồn HDSD:** Tiếp nhận khám bệnh, mô tả trường Mã thẻ; dòng MD khoảng 2740–2780, trang module 139.

### FAQ-005 — Thiếu ngày sinh

**Câu hỏi người dùng có thể nhập:**
- Không có ngày sinh thì sao?
- khong co ngay sinh thi sao
- bn ko có ngày sinh

**Bot trả lời/hành động mong đợi:** Nếu không nhập ngày/tháng/năm sinh thì HDSD yêu cầu nhập hoặc chọn Năm sinh. Nếu có ngày sinh đầy đủ, hệ thống tự điền năm sinh.

**Không được suy diễn:** Không bịa nội dung cảnh báo khi thiếu năm sinh nếu manual không nêu.

**Nguồn HDSD:** Tiếp nhận khám bệnh, mô tả trường Năm sinh; dòng MD khoảng 2684–2798, trang module 139.

### FAQ-006 — Trùng CCCD và họ tên

**Câu hỏi người dùng có thể nhập:**
- BN cũ trùng CCCD thì sao?
- bn cu trung cccd thi sao
- trùng cccd

**Bot trả lời/hành động mong đợi:** HDSD mô tả nếu CCCD và tên trùng dữ liệu đã có thì hệ thống tự điền mã bệnh nhân hiện có; nếu không trùng dữ liệu nào thì tự tạo mã bệnh nhân mới.

**Không được suy diễn:** Không gọi đây là thao tác gộp hồ sơ nếu người dùng không hỏi và HDSD không nói vậy.

**Nguồn HDSD:** Tiếp nhận khám bệnh, mô tả trường Mã bệnh nhân; dòng MD khoảng 2684–2798, trang module 139.

### FAQ-007 — Gọi lại số thứ tự

**Câu hỏi người dùng có thể nhập:**
- Gọi lại số thứ tự
- goi lai so thu tu
- gọi lại stt

**Bot trả lời/hành động mong đợi:** Nhập STT bệnh nhân cần gọi lại rồi nhấn Gọi lại. Nếu bỏ trống, HDSD nêu thông báo đỏ “Vui lòng điền STT bệnh nhân cần gọi lại”.

**Không được suy diễn:** Không nhầm Gọi lại với gọi STT tiếp theo tự động.

**Nguồn HDSD:** Tiếp nhận khám bệnh, mô tả thành phần Gọi lại; dòng MD khoảng 2684–2798, trang module 139.

### FAQ-008 — Khám bệnh — hỏi chung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tôi khám bệnh
- huong dan toi kham benh
- hd khám bn

**Bot trả lời/hành động mong đợi:** Nhận diện màn hình hiện tại. Nếu đang ở danh sách khám bệnh, hướng dẫn mở bệnh nhân rồi chọn Khám bệnh/Khám lâm sàng. Nếu không đọc được màn hình, hỏi người dùng đang ở menu nào.

**Không được suy diễn:** Không tự chẩn đoán bệnh; chỉ hướng dẫn thao tác theo HDSD.

**Nguồn HDSD:** Khám lâm sàng; đường dẫn Ngoại trú / Khám bệnh / Danh sách khám bệnh / Chọn bệnh nhân / Khám bệnh / Khám lâm sàng; dòng MD 3423 trở đi, trang module 191.

### FAQ-009 — Nhập phiếu khám lâm sàng

**Câu hỏi người dùng có thể nhập:**
- Khám lâm sàng nhập gì?
- kham lam sang nhap gi
- phiếu khám cần nhập gì

**Bot trả lời/hành động mong đợi:** HDSD hướng dẫn nhập lý do vào viện, giai đoạn/quá trình bệnh lý, tiền sử, chế độ chăm sóc, thông tin sàng lọc và dấu hiệu sinh tồn; phần Khám bệnh gồm khám toàn thân/bộ phận, chẩn đoán, ghi chú/kết quả liên quan, điều trị và hướng xử lý. Chỉ nhập thông tin phù hợp với hồ sơ thực tế.

**Không được suy diễn:** Không tự điền dữ liệu y khoa hoặc gợi ý chẩn đoán.

**Nguồn HDSD:** Khám lâm sàng; dòng MD 3423 trở đi, trang module 191.

### FAQ-010 — Thiếu cân nặng

**Câu hỏi người dùng có thể nhập:**
- Không lưu được, cân nặng trống
- khong luu duoc can nang trong
- cân nặng bắt buộc hả?

**Bot trả lời/hành động mong đợi:** HDSD đánh dấu Cân nặng là bắt buộc. Nhập cân nặng đã đo vào trường này. HDSD không nêu chính xác thông báo lỗi khi bỏ trống.

**Không được suy diễn:** Không bịa giới hạn cân nặng hoặc popup lỗi.

**Nguồn HDSD:** Khám lâm sàng; dòng MD 3423 trở đi, trang module 191.

### FAQ-011 — BMI

**Câu hỏi người dùng có thể nhập:**
- BMI tự tính không?
- bmi tu tinh ko
- BMI tính sao

**Bot trả lời/hành động mong đợi:** HDSD ghi BMI được hệ thống tự động tính dựa trên cân nặng và chiều cao.

**Không được suy diễn:** Không tự xác nhận công thức/đơn vị tính nếu người dùng hỏi chi tiết ngoài phần HDSD trích dẫn.

**Nguồn HDSD:** Khám lâm sàng; dòng MD 3423 trở đi, trang module 191.

### FAQ-012 — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Chỉ định xét nghiệm ở đâu?
- chi dinh xet nghiem o dau
- hd chỉ định cls

**Bot trả lời/hành động mong đợi:** Với luồng ngoại trú, mở Ngoại trú / Khám bệnh / Chỉ định dịch vụ CLS. Điền thông tin còn thiếu, chọn loại dịch vụ và dịch vụ CLS; kiểm tra thông tin chỉ định như số lượng, loại mẫu bệnh phẩm, phòng thực hiện và ghi chú. HDSD ghi hệ thống thông báo thành công.

**Không được suy diễn:** Bot không quyết định xét nghiệm nào cần chỉ định.

**Nguồn HDSD:** Quản lý, chỉ định dịch vụ cho bệnh nhân > Chỉ định dịch vụ CLS; dòng MD khoảng 3784 trở đi, trang module 191.

### FAQ-013 — Chỉ định CLS tại tiếp nhận

**Câu hỏi người dùng có thể nhập:**
- Chỉ định CLS lúc tiếp nhận được không?
- chi dinh cls luc tiep nhan duoc ko
- tiếp nhận chỉ định xn

**Bot trả lời/hành động mong đợi:** HDSD nêu chỉ định CLS ngay tại tiếp nhận áp dụng cho bệnh nhân Viện phí có tích chọn Mua dịch vụ. Với luồng ngoại trú khám bệnh, HDSD hướng dẫn chức năng Chỉ định dịch vụ CLS trong phân hệ Khám bệnh.

**Không được suy diễn:** Không mở rộng điều kiện áp dụng cho đối tượng khác.

**Nguồn HDSD:** Tiếp nhận > Chỉ định dịch vụ, dòng MD 3063 trở đi; Khám bệnh > Chỉ định dịch vụ CLS, dòng MD 3784 trở đi.

### FAQ-014 — Thanh toán viện phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tôi thanh toán
- huong dan toi thanh toan
- hd thu viện phí

**Bot trả lời/hành động mong đợi:** Mở Viện phí và bảo hiểm / Thu viện phí bệnh nhân. Nhập hoặc quét mã bệnh án để tìm bệnh nhân, nhấn Enter để xem thông tin bệnh nhân, dịch vụ và phiếu thu; chọn Thêm để thu rồi bấm Lưu. HDSD ghi hệ thống hiển thị phiếu thu/chi và hóa đơn tương ứng số tiền thanh toán.

**Không được suy diễn:** Không tự thêm phương thức thu, hoàn tiền hoặc hủy thu nếu người dùng không hỏi và HDSD chưa nêu.

**Nguồn HDSD:** Thanh toán viện phí cho bệnh nhân; dòng MD 11267 trở đi, trang module 987.

### FAQ-015 — Không tìm thấy bệnh nhân khi thu phí

**Câu hỏi người dùng có thể nhập:**
- Tìm không ra bệnh nhân
- tim khong ra benh nhan
- ko thấy BN thu phí

**Bot trả lời/hành động mong đợi:** Kiểm tra lại mã BA/mã BN và các điều kiện lọc như thời gian, trạng thái, loại KCB rồi tìm lại. HDSD nêu trường hợp không khớp sẽ hiển thị “Không có kết quả trùng khớp”.

**Không được suy diễn:** Không đề nghị tạo hồ sơ mới để thay cho tìm kiếm.

**Nguồn HDSD:** Thu viện phí, mô tả thành phần chức năng; dòng MD khoảng 11300 trở đi, trang module 987.

### FAQ-016 — Đổi công khám đã thanh toán

**Câu hỏi người dùng có thể nhập:**
- Đã thanh toán rồi đổi công khám được không?
- da thanh toan doi cong kham duoc ko
- đổi phòng khám

**Bot trả lời/hành động mong đợi:** HDSD nêu nếu công khám đã thanh toán thì không cho đổi công khám; chỉ được đổi phòng khám. Khi đổi công khám/phòng khám, bệnh nhân không còn thấy ở phòng khám cũ.

**Không được suy diễn:** Không hướng dẫn vượt hạn chế hoặc sửa trực tiếp dữ liệu.

**Nguồn HDSD:** Tiếp nhận > Cập nhật công khám/phòng khám; dòng MD khoảng 3063–3090, trang module 139.

### FAQ-017 — Đồng bộ bệnh án lên EMR

**Câu hỏi người dùng có thể nhập:**
- Đồng bộ HSBA lên EMR
- dong bo hsba len emr
- đồng bộ bệnh án

**Bot trả lời/hành động mong đợi:** HDSD có các thao tác đồng bộ bệnh nhân lên EMR, hủy đồng bộ và xem hồ sơ bệnh án chi tiết; đồng thời mô tả đồng bộ tại chức năng bàn giao. Hỏi người dùng đang muốn đồng bộ bệnh nhân, đồng bộ tại bàn giao hay xem hồ sơ.

**Không được suy diễn:** Không đoán thời điểm đồng bộ hoặc kết quả khi tài liệu chưa nêu rõ.

**Nguồn HDSD:** Quản lý bệnh án > Đồng bộ thông tin bệnh án từ HIS sang EMR; dòng MD 33280–33318, trang module 2578.

### FAQ-018 — Phân quyền

**Câu hỏi người dùng có thể nhập:**
- Tôi không thấy nút phân quyền
- toi khong thay nut phan quyen
- phân quyền ở đâu

**Bot trả lời/hành động mong đợi:** HDSD đặt quyền trong Quản trị hệ thống, phần Quản lý nhóm người dùng: phân quyền chức năng, thao tác và báo cáo. Hỏi người dùng có quyền quản trị/được giao quản lý nhóm không; nếu không, đề nghị liên hệ quản trị HIS.

**Không được suy diễn:** Không hướng dẫn dùng tài khoản người khác hoặc vượt quyền.

**Nguồn HDSD:** Quản trị hệ thống > Quản lý nhóm người dùng - Phân quyền; dòng MD 1433–1551, trang module 7.

### FAQ-019 — Báo cáo xuất nhập tồn

**Câu hỏi người dùng có thể nhập:**
- Xem báo cáo xuất nhập tồn
- xem bao cao xuat nhap ton
- bc nhập xuất tồn

**Bot trả lời/hành động mong đợi:** Mở Báo cáo xuất nhập tồn, chọn điều kiện lọc rồi chạy báo cáo. Đối chiếu kết quả với phiếu nhập/xuất nguồn theo kỳ và kho được chọn. HDSD không định nghĩa đầy đủ cách tính tồn đầu/cuối kỳ.

**Không được suy diễn:** Nếu hỏi công thức/chỉ tiêu chưa được mô tả, nêu rõ cần BA xác nhận.

**Nguồn HDSD:** Báo cáo > Báo cáo xuất nhập tồn; dòng MD 33873 trở đi, trang module 2613.

### FAQ-020 — Chức năng thiếu hướng dẫn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tôi làm [tên chức năng]
- huong dan toi lam [ten chuc nang]
- hd [tên chức năng]

**Bot trả lời/hành động mong đợi:** Nếu HDSD chỉ có tên heading mà không có bước thao tác, nói ngắn: “Mình thấy mục này trong HDSD nhưng chưa có đủ bước để hướng dẫn chính xác. Bạn cho mình biết màn hình/tình huống cụ thể nhé; nội dung còn thiếu cần BA bổ sung.”

**Không được suy diễn:** Không tạo quy trình từ thông lệ hoặc đoán dựa vào tên chức năng.

**Nguồn HDSD:** Heading chức năng tương ứng trong HDSD; đối chiếu sheet Ma trận chức năng trong bộ tài liệu.

### FAQ-021 — Màn hình mờ/không nhận diện được

**Câu hỏi người dùng có thể nhập:**
- Chỗ này bị sai
- cho nay bi sai
- sửa giúp tôi

**Bot trả lời/hành động mong đợi:** Nếu ảnh mờ hoặc không có ảnh: bot đọc trực tiếp màn hình đang mở; không đọc được mới hỏi “Anh/chị đang mở chức năng nào, chỗ nào bị sai?” (không xin ảnh chụp) Khi nhận diện được màn hình, nêu lại menu/trường/lỗi rồi hỏi đúng thông tin còn thiếu.

**Không được suy diễn:** Không đoán menu, trường, giá trị hoặc thao tác sửa.

**Nguồn HDSD:** Quy tắc hội thoại; sau khi xác định chức năng, truy nguồn về heading tương ứng trong HDSD.

### FAQ-022 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý kinh doanh & dịch vụ?
- huong dan quan ly kinh doanh & dich vu?
- hd quản lý kinh doanh & dịch vụ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào đường dẫn hệ thống; 2) Nhập thông tin tên đăng nhập, mật khẩu; 3) Nhân “Đăng nhập”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ; dòng MD 166, trang module 7

### FAQ-023 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản trị hệ thống?
- huong dan quan tri he thong?
- hd quản trị hệ thống?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập tên đăng nhập, mật khẩu; 2) Nhấn Đăng nhập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống; dòng MD 1158, trang module 7

### FAQ-024 — QUẢN LÝ DANH MỤC — Quản lý danh mục địa danh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục địa danh?
- huong dan quan ly danh muc dia danh?
- hd quản lý danh mục địa danh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục địa danh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục địa danh; dòng MD 1601, trang module 97

### FAQ-025 — QUẢN LÝ DANH MỤC — Quản lý danh mục bệnh viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục bệnh viện?
- huong dan quan ly danh muc benh vien?
- hd quản lý danh mục bệnh viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục bệnh viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục bệnh viện; dòng MD 1615, trang module 97

### FAQ-026 — QUẢN LÝ DANH MỤC — Quản lý danh mục bệnh theo ICD10

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục bệnh theo icd10?
- huong dan quan ly danh muc benh theo icd10?
- hd quản lý danh mục bệnh theo icd10?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục bệnh theo ICD10” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục bệnh theo ICD10; dòng MD 1629, trang module 97

### FAQ-027 — QUẢN LÝ DANH MỤC — Quản lý danh mục quốc tịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục quốc tịch?
- huong dan quan ly danh muc quoc tich?
- hd quản lý danh mục quốc tịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục quốc tịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục quốc tịch; dòng MD 1643, trang module 97

### FAQ-028 — QUẢN LÝ DANH MỤC — Quản lý danh mục nghề nghiệp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục nghề nghiệp?
- huong dan quan ly danh muc nghe nghiep?
- hd quản lý danh mục nghề nghiệp?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục nghề nghiệp” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục nghề nghiệp; dòng MD 1654, trang module 97

### FAQ-029 — QUẢN LÝ DANH MỤC — Quản lý danh mục dân tộc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dân tộc?
- huong dan quan ly danh muc dan toc?
- hd quản lý danh mục dân tộc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dân tộc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dân tộc; dòng MD 1668, trang module 97

### FAQ-030 — QUẢN LÝ DANH MỤC — Danh mục đối tượng khám bệnh chữa bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đối tượng khám bệnh chữa bệnh?
- huong dan danh muc doi tuong kham benh chua benh?
- hd danh mục đối tượng khám bệnh chữa bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đối tượng khám bệnh chữa bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đối tượng khám bệnh chữa bệnh; dòng MD 1682, trang module 97

### FAQ-031 — QUẢN LÝ DANH MỤC — Danh mục loại hình khám chữa bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại hình khám chữa bệnh?
- huong dan danh muc loai hinh kham chua benh?
- hd danh mục loại hình khám chữa bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại hình khám chữa bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại hình khám chữa bệnh; dòng MD 1696, trang module 97

### FAQ-032 — QUẢN LÝ DANH MỤC — Danh mục đối tượng BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đối tượng bhyt?
- huong dan danh muc doi tuong bhyt?
- hd danh mục đối tượng bhyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đối tượng BHYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đối tượng BHYT; dòng MD 1710, trang module 97

### FAQ-033 — QUẢN LÝ DANH MỤC — Danh mục thông báo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục thông báo?
- huong dan danh muc thong bao?
- hd danh mục thông báo?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục thông báo” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục thông báo; dòng MD 1721, trang module 97

### FAQ-034 — QUẢN LÝ DANH MỤC — Danh mục quân hàm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục quân hàm?
- huong dan danh muc quan ham?
- hd danh mục quân hàm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục quân hàm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục quân hàm; dòng MD 1732, trang module 97

### FAQ-035 — QUẢN LÝ DANH MỤC — Danh mục trạng thái

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục trạng thái?
- huong dan danh muc trang thai?
- hd danh mục trạng thái?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục trạng thái” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục trạng thái; dòng MD 1743, trang module 97

### FAQ-036 — QUẢN LÝ DANH MỤC — Quản lý khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý khoa?
- huong dan quan ly khoa?
- hd quản lý khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý khoa; dòng MD 1754, trang module 97

### FAQ-037 — QUẢN LÝ DANH MỤC — Quản lý phòng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phòng?
- huong dan quan ly phong?
- hd quản lý phòng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phòng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý phòng; dòng MD 1768, trang module 97

### FAQ-038 — QUẢN LÝ DANH MỤC — Danh mục đối tượng bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đối tượng bệnh nhân?
- huong dan danh muc doi tuong benh nhan?
- hd danh mục đối tượng bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đối tượng bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đối tượng bệnh nhân; dòng MD 1779, trang module 97

### FAQ-039 — QUẢN LÝ DANH MỤC — Danh mục thông báo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục thông báo?
- huong dan danh muc thong bao?
- hd danh mục thông báo?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục thông báo” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục thông báo; dòng MD 1790, trang module 97

### FAQ-040 — QUẢN LÝ DANH MỤC — Quản lý nhân viên

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhân viên?
- huong dan quan ly nhan vien?
- hd quản lý nhân viên?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý nhân viên” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý nhân viên; dòng MD 1801, trang module 97

### FAQ-041 — QUẢN LÝ DANH MỤC — Quản lý danh mục mã nhóm dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục mã nhóm dịch vụ?
- huong dan quan ly danh muc ma nhom dich vu?
- hd quản lý danh mục mã nhóm dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục mã nhóm dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục mã nhóm dịch vụ; dòng MD 1815, trang module 97

### FAQ-042 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ khám bệnh?
- huong dan quan ly danh muc dich vu kham benh?
- hd quản lý danh mục dịch vụ khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ khám bệnh; dòng MD 1826, trang module 97

### FAQ-043 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ xét nghiệm?
- huong dan quan ly danh muc dich vu xet nghiem?
- hd quản lý danh mục dịch vụ xn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ xét nghiệm; dòng MD 1840, trang module 97

### FAQ-044 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ thực hiện xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ thực hiện xét nghiệm?
- huong dan quan ly danh muc dich vu thuc hien xet nghiem?
- hd quản lý danh mục dịch vụ thực hiện xn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ thực hiện xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ thực hiện xét nghiệm; dòng MD 1854, trang module 97

### FAQ-045 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ chẩn đoán hình ảnh?
- huong dan quan ly danh muc dich vu chan doan hinh anh?
- hd quản lý danh mục dịch vụ chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ chẩn đoán hình ảnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ chẩn đoán hình ảnh; dòng MD 1868, trang module 97

### FAQ-046 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh?
- huong dan quan ly danh muc dich vu thuc hien chan doan hinh anh?
- hd quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ thực hiện chẩn đoán hình ảnh; dòng MD 1879, trang module 97

### FAQ-047 — QUẢN LÝ DANH MỤC — Quản lý danh mục mẫu kết quả thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục mẫu kết quả thực hiện?
- huong dan quan ly danh muc mau ket qua thuc hien?
- hd quản lý danh mục mẫu kết quả thực hiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục mẫu kết quả thực hiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục mẫu kết quả thực hiện; dòng MD 1890, trang module 97

### FAQ-048 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ phẫu thuật thủ thuật?
- huong dan quan ly danh muc dich vu phau thuat thu thuat?
- hd quản lý danh mục dịch vụ phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ phẫu thuật thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ phẫu thuật thủ thuật; dòng MD 1901, trang module 97

### FAQ-049 — QUẢN LÝ DANH MỤC — Quản lý danh mục suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục suất ăn?
- huong dan quan ly danh muc suat an?
- hd quản lý danh mục suất ăn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục suất ăn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục suất ăn; dòng MD 1915, trang module 97

### FAQ-050 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ vận chuyển

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ vận chuyển?
- huong dan quan ly danh muc dich vu van chuyen?
- hd quản lý danh mục dịch vụ vận chuyển?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ vận chuyển” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ vận chuyển; dòng MD 1926, trang module 97

### FAQ-051 — QUẢN LÝ DANH MỤC — Quản lý danh mục giá xăng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục giá xăng?
- huong dan quan ly danh muc gia xang?
- hd quản lý danh mục giá xăng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục giá xăng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục giá xăng; dòng MD 1937, trang module 97

### FAQ-052 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ phụ thu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ phụ thu?
- huong dan quan ly danh muc dich vu phu thu?
- hd quản lý danh mục dịch vụ phụ thu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ phụ thu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ phụ thu; dòng MD 1948, trang module 97

### FAQ-053 — QUẢN LÝ DANH MỤC — Quản lý danh mục dịch vụ thu khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục dịch vụ thu khác?
- huong dan quan ly danh muc dich vu thu khac?
- hd quản lý danh mục dịch vụ thu khác?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục dịch vụ thu khác” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục dịch vụ thu khác; dòng MD 1959, trang module 97

### FAQ-054 — QUẢN LÝ DANH MỤC — Danh mục khoa bác sĩ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục khoa bác sĩ?
- huong dan danh muc khoa bac si?
- hd danh mục khoa bác sĩ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục khoa bác sĩ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục khoa bác sĩ; dòng MD 1970, trang module 97

### FAQ-055 — QUẢN LÝ DANH MỤC — Quản lý danh mục loại nhóm dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục loại nhóm dịch vụ?
- huong dan quan ly danh muc loai nhom dich vu?
- hd quản lý danh mục loại nhóm dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục loại nhóm dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục loại nhóm dịch vụ; dòng MD 1981, trang module 97

### FAQ-056 — QUẢN LÝ DANH MỤC — Quản lý danh mục nhóm dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục nhóm dịch vụ?
- huong dan quan ly danh muc nhom dich vu?
- hd quản lý danh mục nhóm dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục nhóm dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục nhóm dịch vụ; dòng MD 1992, trang module 97

### FAQ-057 — QUẢN LÝ DANH MỤC — Danh mục loại bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại bệnh án?
- huong dan danh muc loai benh an?
- hd danh mục loại bệnh án?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại bệnh án; dòng MD 2005, trang module 97

### FAQ-058 — QUẢN LÝ DANH MỤC — Danh mục mã máy dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục mã máy dịch vụ?
- huong dan danh muc ma may dich vu?
- hd danh mục mã máy dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục mã máy dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục mã máy dịch vụ; dòng MD 2016, trang module 97

### FAQ-059 — QUẢN LÝ DANH MỤC — Danh mục kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục kho?
- huong dan danh muc kho?
- hd danh mục kho?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục kho” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục kho; dòng MD 2027, trang module 97

### FAQ-060 — QUẢN LÝ DANH MỤC — Danh mục loại thuốc vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại thuốc vật tư?
- huong dan danh muc loai thuoc vat tu?
- hd danh mục loại thuốc vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại thuốc vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại thuốc vật tư; dòng MD 2038, trang module 97

### FAQ-061 — QUẢN LÝ DANH MỤC — Danh mục bảng kiểm an toàn phẫu thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục bảng kiểm an toàn phẫu thuật?
- huong dan danh muc bang kiem an toan phau thuat?
- hd danh mục bảng kiểm an toàn phẫu thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục bảng kiểm an toàn phẫu thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục bảng kiểm an toàn phẫu thuật; dòng MD 2049, trang module 97

### FAQ-062 — QUẢN LÝ DANH MỤC — Quản lý danh mục thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục thuốc?
- huong dan quan ly danh muc thuoc?
- hd quản lý danh mục thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục thuốc; dòng MD 2060, trang module 97

### FAQ-063 — QUẢN LÝ DANH MỤC — Quản lý danh mục gói khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục gói khám bệnh?
- huong dan quan ly danh muc goi kham benh?
- hd quản lý danh mục gói khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục gói khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục gói khám bệnh; dòng MD 2071, trang module 97

### FAQ-064 — QUẢN LÝ DANH MỤC — Xây dựng chức năng map dịch vụ vào gói khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng chức năng map dịch vụ vào gói khám?
- huong dan xay dung chuc nang map dich vu vao goi kham?
- hd xây dựng chức năng map dịch vụ vào gói khám?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng chức năng map dịch vụ vào gói khám” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng chức năng map dịch vụ vào gói khám; dòng MD 2082, trang module 97

### FAQ-065 — QUẢN LÝ DANH MỤC — Xây dựng chức năng danh mục thẻ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng chức năng danh mục thẻ?
- huong dan xay dung chuc nang danh muc the?
- hd xây dựng chức năng danh mục thẻ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng chức năng danh mục thẻ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng chức năng danh mục thẻ; dòng MD 2084, trang module 97

### FAQ-066 — QUẢN LÝ DANH MỤC — Xây dựng danh mục loại thẻ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng danh mục loại thẻ?
- huong dan xay dung danh muc loai the?
- hd xây dựng danh mục loại thẻ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng danh mục loại thẻ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng danh mục loại thẻ; dòng MD 2086, trang module 97

### FAQ-067 — QUẢN LÝ DANH MỤC — Xây dựng danh mục gói tích điểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng danh mục gói tích điểm?
- huong dan xay dung danh muc goi tich diem?
- hd xây dựng danh mục gói tích điểm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng danh mục gói tích điểm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng danh mục gói tích điểm; dòng MD 2088, trang module 97

### FAQ-068 — QUẢN LÝ DANH MỤC — Xây dựng chức năng quản lý khách hàng thẻ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng chức năng quản lý khách hàng thẻ?
- huong dan xay dung chuc nang quan ly khach hang the?
- hd xây dựng chức năng ql khách hàng thẻ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng chức năng quản lý khách hàng thẻ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng chức năng quản lý khách hàng thẻ; dòng MD 2090, trang module 97

### FAQ-069 — QUẢN LÝ DANH MỤC — Xây dựng chức năng tra cứu lịch sử thanh toán thẻ tích điểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xây dựng chức năng tra cứu lịch sử thanh toán thẻ tích điểm?
- huong dan xay dung chuc nang tra cuu lich su thanh toan the tich diem?
- hd xây dựng chức năng tra cứu lịch sử thanh toán thẻ tích điểm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xây dựng chức năng tra cứu lịch sử thanh toán thẻ tích điểm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Xây dựng chức năng tra cứu lịch sử thanh toán thẻ tích điểm; dòng MD 2092, trang module 97

### FAQ-070 — QUẢN LÝ DANH MỤC — Quản lý thẻ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thẻ?
- huong dan quan ly the?
- hd quản lý thẻ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý thẻ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý thẻ; dòng MD 2094, trang module 97

### FAQ-071 — QUẢN LÝ DANH MỤC — Quản lý danh mục bác sĩ liên kết cổng đơn thuốc điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục bác sĩ liên kết cổng đơn thuốc điện tử?
- huong dan quan ly danh muc bac si lien ket cong don thuoc dien tu?
- hd quản lý danh mục bác sĩ liên kết cổng đơn thuốc điện tử?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục bác sĩ liên kết cổng đơn thuốc điện tử” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục bác sĩ liên kết cổng đơn thuốc điện tử; dòng MD 2105, trang module 97

### FAQ-072 — QUẢN LÝ DANH MỤC — Danh mục đối tượng khám bệnh, chữa bệnh (QĐ 824)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đối tượng khám bệnh, chữa bệnh (qđ 824)?
- huong dan danh muc doi tuong kham benh, chua benh (qd 824)?
- hd danh mục đối tượng khám bệnh, chữa bệnh (qđ 824)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đối tượng khám bệnh, chữa bệnh (QĐ 824)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đối tượng khám bệnh, chữa bệnh (QĐ 824); dòng MD 2107, trang module 97

### FAQ-073 — QUẢN LÝ DANH MỤC — Danh mục loại hình khám chữa bệnh (QĐ 824)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại hình khám chữa bệnh (qđ 824)?
- huong dan danh muc loai hinh kham chua benh (qd 824)?
- hd danh mục loại hình khám chữa bệnh (qđ 824)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại hình khám chữa bệnh (QĐ 824)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại hình khám chữa bệnh (QĐ 824); dòng MD 2118, trang module 97

### FAQ-074 — QUẢN LÝ DANH MỤC — Danh mục nhà cung cấp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục nhà cung cấp?
- huong dan danh muc nha cung cap?
- hd danh mục nhà cung cấp?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục nhà cung cấp” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục nhà cung cấp; dòng MD 2129, trang module 97

### FAQ-075 — QUẢN LÝ DANH MỤC — Danh mục hoạt chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục hoạt chất?
- huong dan danh muc hoat chat?
- hd danh mục hoạt chất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục hoạt chất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục hoạt chất; dòng MD 2140, trang module 97

### FAQ-076 — QUẢN LÝ DANH MỤC — Danh mục biệt dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục biệt dược?
- huong dan danh muc biet duoc?
- hd danh mục biệt dược?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục biệt dược” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục biệt dược; dòng MD 2151, trang module 97

### FAQ-077 — QUẢN LÝ DANH MỤC — Danh mục đường dùng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đường dùng?
- huong dan danh muc duong dung?
- hd danh mục đường dùng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đường dùng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đường dùng; dòng MD 2162, trang module 97

### FAQ-078 — QUẢN LÝ DANH MỤC — Danh mục nước sản xuất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục nước sản xuất?
- huong dan danh muc nuoc san xuat?
- hd danh mục nước sản xuất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục nước sản xuất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục nước sản xuất; dòng MD 2173, trang module 97

### FAQ-079 — QUẢN LÝ DANH MỤC — Danh mục hãng sản xuất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục hãng sản xuất?
- huong dan danh muc hang san xuat?
- hd danh mục hãng sản xuất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục hãng sản xuất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục hãng sản xuất; dòng MD 2184, trang module 97

### FAQ-080 — QUẢN LÝ DANH MỤC — Danh mục thuốc – vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục thuốc – vật tư?
- huong dan danh muc thuoc – vat tu?
- hd danh mục thuốc – vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục thuốc – vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục thuốc – vật tư; dòng MD 2195, trang module 97

### FAQ-081 — QUẢN LÝ DANH MỤC — Danh mục mẫu thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục mẫu thuốc, vật tư?
- huong dan danh muc mau thuoc, vat tu?
- hd danh mục mẫu thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục mẫu thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục mẫu thuốc, vật tư; dòng MD 2209, trang module 97

### FAQ-082 — QUẢN LÝ DANH MỤC — Quản lý kho - thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý kho - thuốc, vật tư?
- huong dan quan ly kho - thuoc, vat tu?
- hd quản lý kho - thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý kho - thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý kho - thuốc, vật tư; dòng MD 2220, trang module 97

### FAQ-083 — QUẢN LÝ DANH MỤC — Hội đồng kiểm nhập

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hội đồng kiểm nhập?
- huong dan hoi dong kiem nhap?
- hd hội đồng kiểm nhập?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hội đồng kiểm nhập” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Hội đồng kiểm nhập; dòng MD 2234, trang module 97

### FAQ-084 — QUẢN LÝ DANH MỤC — Danh mục bài thuốc đông y

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục bài thuốc đông y?
- huong dan danh muc bai thuoc dong y?
- hd danh mục bài thuốc đông y?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục bài thuốc đông y” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục bài thuốc đông y; dòng MD 2248, trang module 97

### FAQ-085 — QUẢN LÝ DANH MỤC — Danh mục công ty bảo hiểm bảo lãnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục công ty bảo hiểm bảo lãnh?
- huong dan danh muc cong ty bao hiem bao lanh?
- hd danh mục công ty bảo hiểm bảo lãnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục công ty bảo hiểm bảo lãnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục công ty bảo hiểm bảo lãnh; dòng MD 2259, trang module 97

### FAQ-086 — QUẢN LÝ DANH MỤC — Danh mục người giới thiệu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục người giới thiệu?
- huong dan danh muc nguoi gioi thieu?
- hd danh mục người giới thiệu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục người giới thiệu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục người giới thiệu; dòng MD 2270, trang module 97

### FAQ-087 — QUẢN LÝ DANH MỤC — Danh mục chính sách

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục chính sách?
- huong dan danh muc chinh sach?
- hd danh mục chính sách?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục chính sách” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục chính sách; dòng MD 2284, trang module 97

### FAQ-088 — QUẢN LÝ DANH MỤC — Danh mục phương pháp vô cảm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phương pháp vô cảm?
- huong dan danh muc phuong phap vo cam?
- hd danh mục phương pháp vô cảm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phương pháp vô cảm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục phương pháp vô cảm; dòng MD 2295, trang module 97

### FAQ-089 — QUẢN LÝ DANH MỤC — Danh mục thuốc kèm dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục thuốc kèm dịch vụ?
- huong dan danh muc thuoc kem dich vu?
- hd danh mục thuốc kèm dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục thuốc kèm dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục thuốc kèm dịch vụ; dòng MD 2309, trang module 97

### FAQ-090 — QUẢN LÝ DANH MỤC — Danh mục vị trí sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục vị trí sinh thiết?
- huong dan danh muc vi tri sinh thiet?
- hd danh mục vị trí sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục vị trí sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục vị trí sinh thiết; dòng MD 2323, trang module 97

### FAQ-091 — QUẢN LÝ DANH MỤC — Danh mục đơn vị tính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đơn vị tính?
- huong dan danh muc don vi tinh?
- hd danh mục đơn vị tính?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đơn vị tính” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đơn vị tính; dòng MD 2334, trang module 97

### FAQ-092 — QUẢN LÝ DANH MỤC — Danh mục loại thầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại thầu?
- huong dan danh muc loai thau?
- hd danh mục loại thầu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại thầu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại thầu; dòng MD 2348, trang module 97

### FAQ-093 — QUẢN LÝ DANH MỤC — Danh mục loại tương tác thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục loại tương tác thuốc?
- huong dan danh muc loai tuong tac thuoc?
- hd danh mục loại tương tác thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục loại tương tác thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục loại tương tác thuốc; dòng MD 2359, trang module 97

### FAQ-094 — QUẢN LÝ DANH MỤC — Danh mục thuốc vật tư có điều kiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục thuốc vật tư có điều kiện?
- huong dan danh muc thuoc vat tu co dieu kien?
- hd danh mục thuốc vật tư có điều kiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục thuốc vật tư có điều kiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục thuốc vật tư có điều kiện; dòng MD 2370, trang module 97

### FAQ-095 — QUẢN LÝ DANH MỤC — Danh mục phác đồ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phác đồ điều trị?
- huong dan danh muc phac do dieu tri?
- hd danh mục phác đồ đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phác đồ điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục phác đồ điều trị; dòng MD 2381, trang module 97

### FAQ-096 — QUẢN LÝ DANH MỤC — Danh mục phương pháp gây mê

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phương pháp gây mê?
- huong dan danh muc phuong phap gay me?
- hd danh mục phương pháp gây mê?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phương pháp gây mê” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục phương pháp gây mê; dòng MD 2392, trang module 97

### FAQ-097 — QUẢN LÝ DANH MỤC — Danh mục phụ cấp PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phụ cấp pttt?
- huong dan danh muc phu cap pttt?
- hd danh mục phụ cấp pttt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phụ cấp PTTT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục phụ cấp PTTT; dòng MD 2403, trang module 97

### FAQ-098 — QUẢN LÝ DANH MỤC — Danh mục nguồn chương trình

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục nguồn chương trình?
- huong dan danh muc nguon chuong trinh?
- hd danh mục nguồn chương trình?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục nguồn chương trình” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục nguồn chương trình; dòng MD 2414, trang module 97

### FAQ-099 — QUẢN LÝ DANH MỤC — Danh mục miễn giảm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục miễn giảm?
- huong dan danh muc mien giam?
- hd danh mục miễn giảm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục miễn giảm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục miễn giảm; dòng MD 2428, trang module 97

### FAQ-100 — QUẢN LÝ DANH MỤC — Danh mục lý do khuyến cáo thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục lý do khuyến cáo thuốc?
- huong dan danh muc ly do khuyen cao thuoc?
- hd danh mục lý do khuyến cáo thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục lý do khuyến cáo thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục lý do khuyến cáo thuốc; dòng MD 2442, trang module 97

### FAQ-101 — QUẢN LÝ DANH MỤC — Quản lý danh mục tài khoản cổng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý danh mục tài khoản cổng?
- huong dan quan ly danh muc tai khoan cong?
- hd quản lý danh mục tài khoản cổng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý danh mục tài khoản cổng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý danh mục tài khoản cổng; dòng MD 2453, trang module 97

### FAQ-102 — QUẢN LÝ DANH MỤC — Hệ thống tài khoản cổng dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hệ thống tài khoản cổng dược?
- huong dan he thong tai khoan cong duoc?
- hd hệ thống tài khoản cổng dược?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hệ thống tài khoản cổng dược” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Hệ thống tài khoản cổng dược; dòng MD 2464, trang module 97

### FAQ-103 — QUẢN LÝ DANH MỤC — Import danh mục (Khoa, phòng, người dùng, nhân viên, dịch vụ)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn import danh mục (khoa, phòng, người dùng, nhân viên, dịch vụ)?
- huong dan import danh muc (khoa, phong, nguoi dung, nhan vien, dich vu)?
- hd import danh mục (khoa, phòng, người dùng, nhân viên, dịch vụ)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Import danh mục (Khoa, phòng, người dùng, nhân viên, dịch vụ)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Import danh mục (Khoa, phòng, người dùng, nhân viên, dịch vụ); dòng MD 2475, trang module 97

### FAQ-104 — QUẢN LÝ DANH MỤC — Danh mục công ty KSK theo đoàn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục công ty ksk theo đoàn?
- huong dan danh muc cong ty ksk theo doan?
- hd danh mục công ty ksk theo đoàn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục công ty KSK theo đoàn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục công ty KSK theo đoàn; dòng MD 2486, trang module 97

### FAQ-105 — QUẢN LÝ DANH MỤC — Quản lý đối tượng bệnh nhân chi tiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý đối tượng bệnh nhân chi tiết?
- huong dan quan ly doi tuong benh nhan chi tiet?
- hd quản lý đối tượng bn chi tiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý đối tượng bệnh nhân chi tiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý đối tượng bệnh nhân chi tiết; dòng MD 2497, trang module 97

### FAQ-106 — QUẢN LÝ DANH MỤC — Danh mục cách dùng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục cách dùng?
- huong dan danh muc cach dung?
- hd danh mục cách dùng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục cách dùng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục cách dùng; dòng MD 2511, trang module 97

### FAQ-107 — QUẢN LÝ DANH MỤC — Quản lý nhóm khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhóm khoa?
- huong dan quan ly nhom khoa?
- hd quản lý nhóm khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý nhóm khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý nhóm khoa; dòng MD 2522, trang module 97

### FAQ-108 — QUẢN LÝ DANH MỤC — Lý do xuất kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lý do xuất kho?
- huong dan ly do xuat kho?
- hd lý do xuất kho?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lý do xuất kho” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Lý do xuất kho; dòng MD 2536, trang module 97

### FAQ-109 — QUẢN LÝ DANH MỤC — Danh mục giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục giường?
- huong dan danh muc giuong?
- hd danh mục giường?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục giường” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục giường; dòng MD 2550, trang module 97

### FAQ-110 — QUẢN LÝ DANH MỤC — Danh mục đơn vị tính quy đổi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đơn vị tính quy đổi?
- huong dan danh muc don vi tinh quy doi?
- hd danh mục đơn vị tính quy đổi?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đơn vị tính quy đổi” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục đơn vị tính quy đổi; dòng MD 2564, trang module 97

### FAQ-111 — QUẢN LÝ DANH MỤC — Danh mục miễn giảm dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục miễn giảm dịch vụ?
- huong dan danh muc mien giam dich vu?
- hd danh mục miễn giảm dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục miễn giảm dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục miễn giảm dịch vụ; dòng MD 2578, trang module 97

### FAQ-112 — QUẢN LÝ DANH MỤC — Lịch sử thay đổi danh mục dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử thay đổi danh mục dược?
- huong dan lich su thay doi danh muc duoc?
- hd lịch sử thay đổi danh mục dược?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử thay đổi danh mục dược” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Lịch sử thay đổi danh mục dược; dòng MD 2580, trang module 97

### FAQ-113 — QUẢN LÝ DANH MỤC — Danh mục phiếu in, ký số

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phiếu in, ký số?
- huong dan danh muc phieu in, ky so?
- hd danh mục phiếu in, ký số?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phiếu in, ký số” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Danh mục phiếu in, ký số; dòng MD 2582, trang module 97

### FAQ-114 — QUẢN LÝ DANH MỤC — Phân loại khám sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phân loại khám sức khỏe?
- huong dan phan loai kham suc khoe?
- hd phân loại khám sức khỏe?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phân loại khám sức khỏe” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Phân loại khám sức khỏe; dòng MD 2594, trang module 97

### FAQ-115 — QUẢN LÝ DANH MỤC — Quản lý form động

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý form động?
- huong dan quan ly form dong?
- hd quản lý form động?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý form động” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DANH MỤC > Quản lý form động; dòng MD 2605, trang module 97

### FAQ-116 — TIẾP NHẬN KHÁM BỆNH — Tiếp nhận đăng ký khám bệnh cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tiếp nhận đăng ký khám bệnh cho bệnh nhân?
- huong dan tiep nhan dang ky kham benh cho benh nhan?
- hd tiếp nhận đăng ký khám bệnh cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng là “BHYT”; 2) Điền thông tin hành chính, bảo hiểm y tế, thông tin phiếu khám; 3) Click để lưu thông tin tiếp nhận; 4) Hệ thống thông báo thành công và tự làm mới màn hình sau 5 giây.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tiếp nhận đăng ký khám bệnh cho bệnh nhân; dòng MD 2684, trang module 139

### FAQ-117 — TIẾP NHẬN KHÁM BỆNH — Tìm kiếm bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm bệnh nhân?
- huong dan tim kiem benh nhan?
- hd tìm kiếm bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Click để hiển thị màn hình Tìm kiếm bệnh nhân; 3) Nhập thông tin tìm kiếm trên thanh tìm kiếm trong bảng Danh sách bệnh nhân. Sau đó ấn Enter để tìm kiếm theo thông tin vừa nhập; 4) Click đúp vào bệnh nhân, hệ thống sẽ chuyển thông tin bệnh nhân ra màn hình Tiếp nhận ban đầu. Sau đó người dùng có thể điền thông tin hành chính cho BN đã chọn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tìm kiếm bệnh nhân; dòng MD 2899, trang module 139

### FAQ-118 — TIẾP NHẬN KHÁM BỆNH — Chọn phòng khám sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chọn phòng khám sức khỏe?
- huong dan chon phong kham suc khoe?
- hd chọn phòng khám sức khỏe?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng bệnh nhân; 2) Điền thông tin hành chính, bảo hiểm y tế (nếu có), thông tin phiếu khám; 3) Tại phần Thông tin phiếu khám, người dùng chọn Yêu cầu khám trong combobox Yêu cầu khám; 4) Click để mở drawer Chọn phòng khám sức khỏe cá nhân theo yêu cầu khám; 5) Tick chọn phòng khám nhận kết quả khám (1 trong những phòng Không bắt buộc).

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Chọn phòng khám sức khỏe; dòng MD 2931, trang module 139

### FAQ-119 — TIẾP NHẬN KHÁM BỆNH — Xem danh sách phòng khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem danh sách phòng khám?
- huong dan xem danh sach phong kham?
- hd xem danh sách phòng khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Tại phần Thông tin phiếu khám, chọn Yêu cầu khám trong combobox Yêu cầu khám; 3) Click để mở màn hình Danh sách số lượng bệnh nhân ở phòng khám để chọn Phòng khám cho BN; 4) Click để chọn phòng khám cho BN. Sau khi chọn sẽ lấy dữ liệu phòng vừa chọn vào combobox Phòng khám.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Xem danh sách phòng khám; dòng MD 2961, trang module 139

### FAQ-120 — TIẾP NHẬN KHÁM BỆNH — Lịch sử khám bệnh trong ngành

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám bệnh trong ngành?
- huong dan lich su kham benh trong nganh?
- hd lịch sử khám bệnh trong ngành?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh trong ngành”; 3) Nhập Mã BHYT của bệnh nhân, thông tin Từ ngày-Đến ngày muốn tra cứu. Sau đó click button để tra cứu thông tin lịch sử khám chữa bệnh trong ngành của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Lịch sử khám bệnh trong ngành; dòng MD 2983, trang module 139

### FAQ-121 — TIẾP NHẬN KHÁM BỆNH — Danh sách bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân?
- huong dan danh sach benh nhan?
- hd danh sách bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Người dùng chọn Phòng khám tại combobox Phòng khám để hiển thị danh sách bệnh nhân theo phòng.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Danh sách bệnh nhân; dòng MD 3015, trang module 139

### FAQ-122 — TIẾP NHẬN KHÁM BỆNH — Nhập thông tin sinh tồn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin sinh tồn?
- huong dan nhap thong tin sinh ton?
- hd nhập thông tin sinh tồn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Chọn BN muốn thêm thông tin sinh tồn trong bảng Danh sách tiếp nhận; 4) Người dùng chọn button Khác để hiển thị các lựa chọn; 5) Chọn Thêm thông tin sinh tồn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Nhập thông tin sinh tồn; dòng MD 3035, trang module 139

### FAQ-123 — TIẾP NHẬN KHÁM BỆNH — Chỉ định dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ?
- huong dan chi dinh dich vu?
- hd chỉ định dịch vụ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Chọn BN muốn thêm dịch vụ cận lâm sàng trong bảng Danh sách tiếp nhận; 4) Chọn để chỉ định định vụ cận lâm sàng cho BN; 5) Nhập các thông tin trên màn hình chỉ định dịch vụ CLS.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Chỉ định dịch vụ; dòng MD 3063, trang module 139

### FAQ-124 — TIẾP NHẬN KHÁM BỆNH — Cập nhật công khám /phòng khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật công khám /phòng khám?
- huong dan cap nhat cong kham /phong kham?
- hd cập nhật công khám /phòng khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Chọn BN muốn cập nhật công khám, phòng khám trong bảng Danh sách tiếp nhận; 4) Người dùng chọn button Khác để hiển thị các lựa chọn; 5) Chọn Đổi CK/PK.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Cập nhật công khám /phòng khám; dòng MD 3093, trang module 139

### FAQ-125 — TIẾP NHẬN KHÁM BỆNH — Kiểm tra thẻ BH từ cổng BH trong giao diện tiếp nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kiểm tra thẻ bh từ cổng bh trong giao diện tiếp nhận?
- huong dan kiem tra the bh tu cong bh trong giao dien tiep nhan?
- hd kiểm tra thẻ bh từ cổng bh trong giao diện tiếp nhận?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng bệnh nhân là BHYT; 2) Điền thông tin mã thẻ BHYT của BN vào trường Mã thẻ tại phần Bảo hiểm y tế; 3) Click chữ để kiểm tra thông tin BHYT vừa nhập so với cổng bảo hiểm; 4) Hệ thống hiển thị kết quả kiểm tra tại màn hình Kiểm tra bảo hiểm y tế.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Kiểm tra thẻ BH từ cổng BH trong giao diện tiếp nhận; dòng MD 3123, trang module 139

### FAQ-126 — TIẾP NHẬN KHÁM BỆNH — Xem lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem lịch sử khám chữa bệnh trong tỉnh?
- huong dan xem lich su kham chua benh trong tinh?
- hd xem lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xem lịch sử khám chữa bệnh trong tỉnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Xem lịch sử khám chữa bệnh trong tỉnh; dòng MD 3145, trang module 139

### FAQ-127 — TIẾP NHẬN KHÁM BỆNH — Xem lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem lịch sử khám chữa bệnh cổng bhxh?
- huong dan xem lich su kham chua benh cong bhxh?
- hd xem lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh theo cổng BHXH”; 3) Nhập Mã thẻ, Họ và tên, Ngày sinh của bệnh nhân. Sau đó click để tra cứu thông tin lịch sử khám chữa bệnh theo cổng BHXH của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Xem lịch sử khám chữa bệnh cổng BHXH; dòng MD 3147, trang module 139

### FAQ-128 — TIẾP NHẬN KHÁM BỆNH — Xem lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem lịch sử khám chữa bệnh tại csyt?
- huong dan xem lich su kham chua benh tai csyt?
- hd xem lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh tại CSYT”; 3) Chọn Hồ sơ bệnh án của bệnh nhân để xem các thông tin lịch sử điều trị tại CSYT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Xem lịch sử khám chữa bệnh tại CSYT; dòng MD 3177, trang module 139

### FAQ-129 — TIẾP NHẬN KHÁM BỆNH — Quản lý chụp ảnh bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý chụp ảnh bệnh nhân?
- huong dan quan ly chup anh benh nhan?
- hd quản lý chụp ảnh bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Chọn BN muốn chụp ảnh trong bảng Danh sách tiếp nhận; 4) Người dùng chọn button Khác để hiển thị các lựa chọn; 5) Chọn Chụp ảnh bệnh nhân.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Quản lý chụp ảnh bệnh nhân; dòng MD 3209, trang module 139

### FAQ-130 — TIẾP NHẬN KHÁM BỆNH — Sinh số thứ tự khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sinh số thứ tự khám bệnh?
- huong dan sinh so thu tu kham benh?
- hd sinh số thứ tự khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Sinh số thứ tự khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Sinh số thứ tự khám bệnh; dòng MD 3245, trang module 139

### FAQ-131 — TIẾP NHẬN KHÁM BỆNH — Import BN hợp đồng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn import bn hợp đồng?
- huong dan import bn hop dong?
- hd import bn hợp đồng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Import BN hợp đồng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Import BN hợp đồng; dòng MD 3247, trang module 139

### FAQ-132 — TIẾP NHẬN KHÁM BỆNH — Component Thông tin hành chính bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn component thông tin hành chính bệnh nhân?
- huong dan component thong tin hanh chinh benh nhan?
- hd component thông tin hành chính bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Component Thông tin hành chính bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Component Thông tin hành chính bệnh nhân; dòng MD 3249, trang module 139

### FAQ-133 — TIẾP NHẬN KHÁM BỆNH — Thiết lập khung giờ khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thiết lập khung giờ khám?
- huong dan thiet lap khung gio kham?
- hd thiết lập khung giờ khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khai báo thời gian khám; TG BĐ sáng / TG KT sáng: Chọn giờ bắt đầu và kết thúc làm việc buổi sáng.; TG BĐ chiều / TG KT chiều: Chọn giờ bắt đầu và kết thúc làm việc buổi chiều.; TG khám TB/ 1 BN: Nhập số phút dự kiến khám cho một bệnh nhân (Ví dụ: 5, 10, 15 phút...); 2) Lưu thiết lập; 3) Hiệu chỉnh thông tin (Nếu cần); Xóa: Chọn bản ghi không còn sử dụng và nhấn nút [Xóa] để loại bỏ khỏi hệ thống.; Hủy: Nhấn [Hủy] để dừng thao tác đang thực hiện và xóa trắng các trường nhập liệu; 4) Cập nhật chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Thiết lập khung giờ khám; dòng MD 3251, trang module 139

### FAQ-134 — TIẾP NHẬN KHÁM BỆNH — Đăng ký lịch khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng ký lịch khám?
- huong dan dang ky lich kham?
- hd đăng ký lịch khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Thiết lập bộ lọc tìm kiếm; Từ ngày / Đến ngày: Chọn khoảng thời gian muốn xem lịch khám (mặc định hệ thống sẽ hiển thị ngày hiện tại). Lưu ý các trường này có dấu \ là thông tin bắt buộc.; Bác sĩ: Chọn tên bác sĩ cần xem lịch từ danh sách thả xuống (Hệ thống hỗ trợ tìm kiếm theo Mã bác sĩ hoặc Tên bác sĩ); 2) Truy xuất dữ liệu; 3) Theo dõi thông tin chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Đăng ký lịch khám; dòng MD 3286, trang module 139

### FAQ-135 — TIẾP NHẬN KHÁM BỆNH — Danh sách bệnh nhân hẹn khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân hẹn khám?
- huong dan danh sach benh nhan hen kham?
- hd danh sách bn hẹn khám?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân hẹn khám” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Danh sách bệnh nhân hẹn khám; dòng MD 3314, trang module 139

### FAQ-136 — KHÁM BỆNH NGOẠI TRÚ — Danh sách bệnh nhân chờ khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân chờ khám?
- huong dan danh sach benh nhan cho kham?
- hd danh sách bn chờ khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhấn “Màn hình LCD”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Danh sách bệnh nhân chờ khám; dòng MD 3318, trang module 191

### FAQ-137 — KHÁM BỆNH NGOẠI TRÚ — Danh sách bệnh nhân khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân khám bệnh?
- huong dan danh sach benh nhan kham benh?
- hd danh sách bn khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Danh sách bệnh nhân khám bệnh; dòng MD 3356, trang module 191

### FAQ-138 — KHÁM BỆNH NGOẠI TRÚ — Kết quả khám tổng hợp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết quả khám tổng hợp?
- huong dan ket qua kham tong hop?
- hd kết quả khám tổng hợp?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng truy cập vào chức năng Kết quả khám tổng hợp; Hệ thống; 2) Xem thông tin khám; Hiển thị: toàn bộ đầy đủ thông tin khám ban đầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Kết quả khám tổng hợp; dòng MD 3394, trang module 191

### FAQ-139 — KHÁM BỆNH NGOẠI TRÚ — Khám lâm sàng (khám bệnh, hỏi bệnh)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khám lâm sàng (khám bệnh, hỏi bệnh)?
- huong dan kham lam sang (kham benh, hoi benh)?
- hd khám lâm sàng (khám bệnh, hỏi bệnh)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Điền thông tin Khám lâm sàng; Chọn thời gian bắt đầu khám:; Chọn danh sách mẫu (người dùng có thể chọn hoặc không chọn lấy thông tin từ mẫu): người dùng có thể chọn trực tiếp từ combobox hoặc nhấn nút để mở danh sách chi; Lý do vào viện: nhập lý do bệnh nhân đến khám; 2) Điền Thông tin sinh tồn - Chọn nút hoặc chọn Thông tin sinh tồn để mở Thông tin sinh tồn; Mạch (lần/phút): nhập số lần đập tim mỗi phút.; Nhiệt độ (°C): nhập nhiệt độ cơ thể đo được.; Huyết áp (mmHg): nhập huyết áp tâm thu và tâm trương.; Nhịp thở (lần/phút): nhập số lần thở mỗi phút; 3) Điền thông tin Khám bệnh:; Khám toàn thân/Khám bộ phận: nhập mô tả kết quả khám tổng quát hoặc khám từng bộ phận.; Chẩn đoán tạm đoán (TD): nhập chẩn đoán ban đầu.; Chẩn đoán ban đầu: nhập/chọn mã bệnh (có thể chọn từ danh mục hoặc gõ tìm).; Chẩn đoán chính: nhập/chọn chẩn đoán chính của bệnh nhân, nhập ghi chú nếu có; 4) Điền thông tin Khám bệnh vợ/Khám bệnh chồng:; Lý do vào viện: nhập lý do bệnh nhân đến khám.; Quá trình bệnh lý: nhập diễn biến chính của bệnh.; Tiền sử bệnh: nhập thông tin tiền sử bệnh, gồm bản thân và gia đình; 5) Điền thông tin Khám mắt:; Thị lực có kính (MT/MP): nhập kết quả sau khi đeo kính.; Nhãn áp (mmHg): nhập giá trị nhãn áp mắt trái/phải.; Khô mắt (mm): nhập số đo khô mắt ở mắt trái/phải.; Đo khúc xạ mắt: nhập kết quả đo khúc xạ.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám lâm sàng (khám bệnh, hỏi bệnh); dòng MD 3423, trang module 191

### FAQ-140 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định dịch vụ cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định dịch vụ cho bệnh nhân?
- huong dan quan ly, chi dinh dich vu cho benh nhan?
- hd quản lý, chỉ định dịch vụ cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định dịch vụ cho bệnh nhân; dòng MD 3782, trang module 191

### FAQ-141 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định thuốc, vật tư cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định thuốc, vật tư cho bệnh nhân?
- huong dan quan ly, chi dinh thuoc, vat tu cho benh nhan?
- hd quản lý, chỉ định thuốc, vật tư cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý, chỉ định thuốc, vật tư cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định thuốc, vật tư cho bệnh nhân; dòng MD 3980, trang module 191

### FAQ-142 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí khám bệnh?
- huong dan xu tri kham benh?
- hd xử trí khám bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí nhập viện cho bệnh nhân; 2) Người dùng điền các trường thông tin bắt buộc; 3) Click để lưu xử trí; 4) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh; dòng MD 4168, trang module 191

### FAQ-143 — KHÁM BỆNH NGOẠI TRÚ — Đổi công khám/ phòng khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đổi công khám/ phòng khám?
- huong dan doi cong kham/ phong kham?
- hd đổi công khám/ phòng khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân; 2) Chuyển sang tab Danh sách bệnh nhân tiếp nhận; 3) Chọn BN muốn cập nhật công khám, phòng khám trong bảng Danh sách tiếp nhận; 4) Người dùng chọn button Khác để hiển thị các lựa chọn; 5) Chọn Đổi CK/PK.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Đổi công khám/ phòng khám; dòng MD 4492, trang module 191

### FAQ-144 — KHÁM BỆNH NGOẠI TRÚ — Chuyển phòng khám, chuyển khám chính/khám them

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển phòng khám, chuyển khám chính/khám them?
- huong dan chuyen phong kham, chuyen kham chinh/kham them?
- hd chuyển phòng khám, chuyển khám chính/khám them?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo chức năng; Người dùng chọn bệnh nhân trong danh sách khám bệnh; Chọn chức năng Chuyển phòng khám / Chuyển khám; Hệ thống hiển thị; 2) Nhập thông tin chuyển; Phòng khám mới (\): chọn từ danh sách phòng khám; Loại khám (\): chọn:; Lý do chuyển: nhập nội dung lý do (nếu có); 3) Thực hiện chuyển; Người dùng nhấn Xác nhận; Hệ thống kiểm tra:; Cập nhật phòng khám mới; Cập nhật loại khám; Cập nhật lại danh sách khám.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Chuyển phòng khám, chuyển khám chính/khám them; dòng MD 4522, trang module 191

### FAQ-145 — KHÁM BỆNH NGOẠI TRÚ — Hồ sơ khám sức khỏe cá nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hồ sơ khám sức khỏe cá nhân?
- huong dan ho so kham suc khoe ca nhan?
- hd hồ sơ khám sức khỏe cá nhân?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng chọn bệnh nhân → vào chức năng Hồ sơ khám sức khỏe cá nhân; Hệ thống; 2) Nhập thông tin liên hệ; Điện thoại liên hệ (cố định): nhập số điện thoại bàn; Di động: nhập số điện thoại di động; Email: nhập email; Mã định danh / Số thẻ BHYT: nhập mã BHYT hoặc CCCD; 3) Nhập thông tin địa chỉ; Nơi đăng ký HKTT; Tỉnh (TP): chọn từ combobox; Xã (Phường): chọn từ danh sách phụ thuộc; Địa chỉ chi tiết: nhập thông tin; Nơi ở hiện tại; Tỉnh (TP): chọn từ combobox; Xã (Phường): chọn từ danh sách; Địa chỉ chi tiết: nhập thông tin; 4) Nhập thông tin người thân; Họ tên mẹ: nhập tên mẹ; Họ tên bố: nhập tên bố; SĐT cố định (bố, mẹ, NCSC): nhập số điện thoại; SĐT di động: nhập số điện thoại di động; Họ tên người chăm sóc chính: nhập tên; Mối quan hệ: nhập quan hệ với bệnh nhân; 5) Lưu thông tin; Người dùng nhấn Lưu (F4); Hệ thống kiểm tra:; Nếu hợp lệ.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Hồ sơ khám sức khỏe cá nhân; dòng MD 4562, trang module 191

### FAQ-146 — KHÁM BỆNH NGOẠI TRÚ — KSK cán bộ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ksk cán bộ?
- huong dan ksk can bo?
- hd ksk cán bộ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Khám sức khỏe/ KSK cán bộ; 4) Nhập thông tin các tab Thông tin - tiền sử -> Nhấn “Lưu” để lưu thông tin; 5) Nhập thông tin các tab Khám thể lực- lâm sàng -> Nhấn “Lưu” để lưu thông tin.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > KSK cán bộ; dòng MD 4631, trang module 191

### FAQ-147 — KHÁM BỆNH NGOẠI TRÚ — KSK lái xe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ksk lái xe?
- huong dan ksk lai xe?
- hd ksk lái xe?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Khám sức khỏe/ KSK lái xe; 4) Nhập kết quả khám; 5) Nhấn “Lưu” để lưu thông tin kết quả khám sức khỏe lái xe.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > KSK lái xe; dòng MD 4765, trang module 191

### FAQ-148 — KHÁM BỆNH NGOẠI TRÚ — KSK BN dưới 18 tuổi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ksk bn dưới 18 tuổi?
- huong dan ksk bn duoi 18 tuoi?
- hd ksk bn dưới 18 tuổi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Khám sức khỏe/ KSK dưới 18 tuổi; 4) Nhập thông tin các tab Thông tin - tiền sử -> Nhấn “Lưu” để lưu thông tin; 5) Nhập thông tin các tab Khám thể lực- lâm sàng -> Nhấn “Lưu” để lưu thông tin.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > KSK BN dưới 18 tuổi; dòng MD 4845, trang module 191

### FAQ-149 — KHÁM BỆNH NGOẠI TRÚ — KSK BN trên 18 tuổi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ksk bn trên 18 tuổi?
- huong dan ksk bn tren 18 tuoi?
- hd ksk bn trên 18 tuổi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Khám sức khỏe/ KSK trên 18 tuổi; 4) Nhập thông tin tiền sử -> Nhấn “Lưu” để lưu dữ liệu khai thác tiền sử của BN; 5) Nhập thông tin các tab Khám thể lực- lâm sàng -> Nhấn “Lưu” để lưu thông tin.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > KSK BN trên 18 tuổi; dòng MD 4983, trang module 191

### FAQ-150 — KHÁM BỆNH NGOẠI TRÚ — Lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh trong tỉnh?
- huong dan lich su kham chua benh trong tinh?
- hd lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng vào menu Ngoại trú; Chọn chức năng Tiếp nhận bệnh nhân; Chọn bệnh nhân cần xem thông tin; Chọn chức năng Lịch sử điều trị; Chọn tiếp Lịch sử điều trị trong tỉnh; Hệ thống; 2) Xem thông tin lịch sử khám chữa bệnh; Người dùng xem danh sách lịch sử khám chữa bệnh của bệnh nhân; Hệ thống hiển thị các thông tin như; 3) Xem chi tiết từng lần khám chữa bệnh; Người dùng chọn một bản ghi trong danh sách lịch sử điều trị; Hệ thống hiển thị chi tiết thông tin của lần khám chữa bệnh tương ứng, bao gồm; 4) Tra cứu, đối chiếu thông tin; Người dùng dựa trên lịch sử khám chữa bệnh trong tỉnh để.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Lịch sử khám chữa bệnh trong tỉnh; dòng MD 5133, trang module 191

### FAQ-151 — KHÁM BỆNH NGOẠI TRÚ — Lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh cổng bhxh?
- huong dan lich su kham chua benh cong bhxh?
- hd lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh theo cổng BHXH”; 2) Nhập Mã thẻ, Họ và tên, Ngày sinh của bệnh nhân. Sau đó click để tra cứu thông tin lịch sử khám chữa bệnh theo cổng BHXH của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Lịch sử khám chữa bệnh cổng BHXH; dòng MD 5193, trang module 191

### FAQ-152 — KHÁM BỆNH NGOẠI TRÚ — Lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh tại csyt?
- huong dan lich su kham chua benh tai csyt?
- hd lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh tại CSYT”; 2) Chọn Hồ sơ bệnh án của bệnh nhân để xem các thông tin lịch sử điều trị tại CSYT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Lịch sử khám chữa bệnh tại CSYT; dòng MD 5241, trang module 191

### FAQ-153 — KHÁM BỆNH NGOẠI TRÚ — Xem thông tin viện phí của BN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem thông tin viện phí của bn?
- huong dan xem thong tin vien phi cua bn?
- hd xem thông tin viện phí của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Màn hình; 3) Các bước thực hiện; In các loại chứng từ liên quan hoặc hóa đơn điện tử: Nhấn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xem thông tin viện phí của BN; dòng MD 5286, trang module 191

### FAQ-154 — KHÁM BỆNH NGOẠI TRÚ — Khám giám định y khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khám giám định y khoa?
- huong dan kham giam dinh y khoa?
- hd khám giám định y khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “Khám sức khỏe”/ Chọn “Khám giám định khoa”; 3) Nhập thông tin khám giám định y khoa tại lần lượt các tab Thông tin chung, Tiền sử thương tích, Khám giám định, Tiền sử giám định, Kết quả; 4) Nhấn “Lưu” để lưu thông tin khám giám định khoa.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám giám định y khoa; dòng MD 5310, trang module 191

### FAQ-155 — KHÁM BỆNH NGOẠI TRÚ — Nghỉ hưởng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nghỉ hưởng bhxh?
- huong dan nghi huong bhxh?
- hd nghỉ hưởng bhxh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nghỉ hưởng BHXH” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nghỉ hưởng BHXH; dòng MD 5432, trang module 191

### FAQ-156 — KHÁM BỆNH NGOẠI TRÚ — Tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tai nạn thương tích?
- huong dan tai nan thuong tich?
- hd tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tai nạn thương tích” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Tai nạn thương tích; dòng MD 5636, trang module 191

### FAQ-157 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu tạm ứng?
- huong dan phieu tam ung?
- hd phiếu tạm ứng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trên màn hình Danh sách khám bệnh, chọn bệnh nhân cần mở bệnh án bằng cách nhấp chuột vào dòng tương ứng; 2) Nhấn nút; 3) Cửa sổ Mở bệnh án hiện ra, tại mục Loại bệnh án, chọn loại bệnh án phù hợp; 4) Nhấn nút Lưu (F4) để hoàn tất thao tác mở bệnh án cho bệnh nhân và hệ thống sẽ tự động chuyển tới màn hình nhập bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng; dòng MD 5715, trang module 191

### FAQ-158 — KHÁM BỆNH NGOẠI TRÚ — Nhập thông tin chi tiết bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin chi tiết bệnh án?
- huong dan nhap thong tin chi tiet benh an?
- hd nhập thông tin chi tiết bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nhập thông tin chi tiết bệnh án; dòng MD 6023, trang module 191

### FAQ-159 — KHÁM BỆNH NGOẠI TRÚ — Quản lý thông tin hành chính bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thông tin hành chính bệnh nhân?
- huong dan quan ly thong tin hanh chinh benh nhan?
- hd quản lý thông tin hành chính bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý thông tin hành chính bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý thông tin hành chính bệnh nhân; dòng MD 6528, trang module 191

### FAQ-160 — KHÁM BỆNH NGOẠI TRÚ — Khám sức khỏe xin việc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khám sức khỏe xin việc?
- huong dan kham suc khoe xin viec?
- hd khám sức khỏe xin việc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Khám sức khỏe xin việc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám sức khỏe xin việc; dòng MD 6662, trang module 191

### FAQ-161 — KHÁM BỆNH NGOẠI TRÚ — Hẹn khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hẹn khám?
- huong dan hen kham?
- hd hẹn khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Thiết lập thời gian: \ Nhập Số ngày hẹn (ví dụ: 3 ngày), hệ thống sẽ tự động tính toán Thời gian hẹn.; Kiểm tra hoặc điều chỉnh lại chính xác ngày, giờ hẹn tại ô Thời gian hẹn; 2) Chọn địa điểm & Dịch vụ: \ Chọn Phòng khám sẽ tiếp nhận tái khám.; Chọn Yêu cầu khám (dịch vụ khám cụ thể) từ danh sách thả xuống; 3) Nhập chỉ dẫn chuyên môn:; Nhập Lời dặn của bác sĩ cho bệnh nhân.; Chọn Chỉ định CLS (nếu cần bệnh nhân thực hiện xét nghiệm/siêu âm trước khi vào khám lại); 4) Thông tin bổ sung: Nhập Số lưu trữ bệnh án và SĐT liên hệ để hỗ trợ công tác quản lý và nhắc hẹn; 5) Hoàn tất: \ Nhấn Lưu (F4) để lưu thông tin hẹn.; Nhấn Lưu và ký số (nếu bệnh viện sử dụng chữ ký số) hoặc In để cung cấp phiếu hẹn cho bệnh nhân.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Hẹn khám; dòng MD 6760, trang module 191

### FAQ-162 — KHÁM BỆNH NGOẠI TRÚ — In ấn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn in ấn?
- huong dan in an?
- hd in ấn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Truy cập danh mục in: Tại màn hình khám bệnh của bệnh nhân, nhấn vào nút In ấn (hoặc biểu tượng máy in) trên thanh công cụ; 2) Chọn biểu mẫu: Hệ thống hiển thị danh sách các loại phiếu (Phiếu khám bệnh, Chỉ định CLS, Đơn thuốc, Bảng kê chi phí...). Người dùng tích chọn vào loại biểu mẫu cần in; 3) Xem trước (Preview): Nhấn nút Xem in để kiểm tra lại các thông tin hiển thị trên biểu mẫu (thông tin hành chính, nội dung chuyên môn, chữ ký bác sĩ...); 4) Thiết lập in: Chọn máy in tương ứng, khổ giấy (thường là A4 hoặc A5) và số lượng bản in cần thiết; 5) Thực hiện in: Nhấn nút In để gửi lệnh đến máy in hoặc nhấn Xuất file (PDF/Excel) nếu cần lưu trữ bản điện tử.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > In ấn; dòng MD 6789, trang module 191

### FAQ-163 — KHÁM BỆNH NGOẠI TRÚ — DS phiếu đã chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định?
- huong dan ds phieu da chi dinh?
- hd ds phiếu đã chỉ định?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > DS phiếu đã chỉ định; dòng MD 6809, trang module 191

### FAQ-164 — KHÁM BỆNH NGOẠI TRÚ — Chỉ định CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định cls?
- huong dan chi dinh cls?
- hd chỉ định cls?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chỉ định CLS” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Chỉ định CLS; dòng MD 6813, trang module 191

### FAQ-165 — KHÁM BỆNH NGOẠI TRÚ — Chỉ định DV khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dv khác?
- huong dan chi dinh dv khac?
- hd chỉ định dv khác?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chỉ định DV khác” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Chỉ định DV khác; dòng MD 6817, trang module 191

### FAQ-166 — KHÁM BỆNH NGOẠI TRÚ — Chỉ định thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định thuốc, vật tư?
- huong dan chi dinh thuoc, vat tu?
- hd chỉ định thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chỉ định thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Chỉ định thuốc, vật tư; dòng MD 6821, trang module 191

### FAQ-167 — KHÁM BỆNH NGOẠI TRÚ — Phiếu đã chỉ định – Tab Xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu đã chỉ định – tab xét nghiệm?
- huong dan phieu da chi dinh – tab xet nghiem?
- hd phiếu đã chỉ định – tab xét nghiệm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu đã chỉ định – Tab Xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu đã chỉ định – Tab Xét nghiệm; dòng MD 6825, trang module 191

### FAQ-168 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý màn hình danh sách bệnh nhân chờ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý màn hình danh sách bệnh nhân chờ?
- huong dan quan ly man hinh danh sach benh nhan cho?
- hd quản lý màn hình danh sách bn chờ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý màn hình danh sách bệnh nhân chờ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý màn hình danh sách bệnh nhân chờ; dòng MD 6831, trang module 496

### FAQ-169 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Danh sách bệnh nhân khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân khám bệnh?
- huong dan danh sach benh nhan kham benh?
- hd danh sách bn khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Danh sách bệnh nhân khám bệnh; dòng MD 6835, trang module 496

### FAQ-170 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Thông tin hành chính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin hành chính?
- huong dan thong tin hanh chinh?
- hd thông tin hành chính?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Thông tin hành chính” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Thông tin hành chính; dòng MD 6873, trang module 496

### FAQ-171 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Nhập mới bệnh nhân điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập mới bệnh nhân điều trị?
- huong dan nhap moi benh nhan dieu tri?
- hd nhập mới bn đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khai báo hành chính: Nhập đầy đủ thông tin tại các trường có dấu \ (Họ tên, Ngày sinh, Giới tính, Địa chỉ, Số điện thoại...); 2) Thông tin BHYT (nếu có): Nhập Mã thẻ, kiểm tra thông tin thông tuyến và thời hạn sử dụng thẻ trên cổng giám định; 3) Thông tin nhập khoa:; Chọn Loại bệnh án, Phòng khám và Bác sĩ điều trị.; Nhập Lý do vào viện, Chẩn đoán (ICD) và Cân nặng (đặc biệt là bệnh nhi); 4) Xác nhận & Lưu: \ Tích chọn đồng ý Quy chế bảo vệ dữ liệu cá nhân.; Nhấn Lưu (F4) để hoàn tất và cấp mã điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Nhập mới bệnh nhân điều trị; dòng MD 7007, trang module 496

### FAQ-172 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu chăm sóc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu chăm sóc?
- huong dan quan ly phieu cham soc?
- hd quản lý phiếu chăm sóc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu chăm sóc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu chăm sóc; dòng MD 7033, trang module 496

### FAQ-173 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Mở đợt điều trị ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn mở đợt điều trị ngoại trú?
- huong dan mo dot dieu tri ngoai tru?
- hd mở đợt đt ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đăng nhập vào hệ thống và thiết lập vào khoa phòng điều trị; 2) Truy cập chức năng Mở đợt điều trị ngoại trú; 3) Nhập thông tin tìm kiếm bệnh nhân -> Nhấn tìm kiếm; 4) Chọn BN và Nhấn nút; 5) Sửa thời gian mở điều trị (Cấu hình suaTGmoDTNGT = 1 cho phép sửa).

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Mở đợt điều trị ngoại trú; dòng MD 7055, trang module 496

### FAQ-174 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định dịch vụ cls của bệnh nhân?
- huong dan quan ly, chi dinh dich vu cls cua benh nhan?
- hd quản lý, chỉ định dịch vụ cls của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân; dòng MD 7132, trang module 496

### FAQ-175 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân?
- huong dan quan ly, chi dinh phieu thuoc, vat tu cho benh nhan?
- hd quản lý, chỉ định phiếu thuốc, vật tư cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân; dòng MD 7330, trang module 496

### FAQ-176 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Chuyển bác sĩ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển bác sĩ điều trị?
- huong dan chuyen bac si dieu tri?
- hd chuyển bác sĩ đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chuyển bác sĩ điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Chuyển bác sĩ điều trị; dòng MD 7518, trang module 496

### FAQ-177 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định?
- huong dan ds phieu da chi dinh?
- hd ds phiếu đã chỉ định?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định; dòng MD 7550, trang module 496

### FAQ-178 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh trong tỉnh?
- huong dan lich su kham chua benh trong tinh?
- hd lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh trong tỉnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh trong tỉnh; dòng MD 7554, trang module 496

### FAQ-179 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh cổng bhxh?
- huong dan lich su kham chua benh cong bhxh?
- hd lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh theo cổng BHXH”; 2) Nhập Mã thẻ, Họ và tên, Ngày sinh của bệnh nhân. Sau đó click để tra cứu thông tin lịch sử khám chữa bệnh theo cổng BHXH của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh cổng BHXH; dòng MD 7558, trang module 496

### FAQ-180 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh tại csyt?
- huong dan lich su kham chua benh tai csyt?
- hd lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh tại CSYT”; 2) Chọn Hồ sơ bệnh án của bệnh nhân để xem các thông tin lịch sử điều trị tại CSYT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh tại CSYT; dòng MD 7606, trang module 496

### FAQ-181 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Xem thông tin viện phí của BN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem thông tin viện phí của bn?
- huong dan xem thong tin vien phi cua bn?
- hd xem thông tin viện phí của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Màn hình; 3) Các bước thực hiện; In các loại chứng từ liên quan hoặc hóa đơn điện tử: Nhấn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Xem thông tin viện phí của BN; dòng MD 7651, trang module 496

### FAQ-182 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý hiển thị danh sách màn hình chờ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý hiển thị danh sách màn hình chờ?
- huong dan quan ly hien thi danh sach man hinh cho?
- hd quản lý hiển thị danh sách màn hình chờ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý hiển thị danh sách màn hình chờ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý hiển thị danh sách màn hình chờ; dòng MD 7677, trang module 569

### FAQ-183 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân?
- huong dan danh sach benh nhan?
- hd danh sách bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách bệnh nhân; dòng MD 7681, trang module 569

### FAQ-184 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách tờ điều trị?
- huong dan danh sach to dieu tri?
- hd danh sách tờ đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn 3 chấm tại tờ điều trị cần điều chỉnh > Chọ option Cập nhật phiếu > Hiển thị drawler form cập nhật; 2) Nhập thông tin > nhấn Nút Lưu (hoặc phím F4) > Có thể thao tác các nút khác như Lưu và in hoăc các nút liên quan ký số; 3) Nhấn nút X trên bên trái để đóng form.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách tờ điều trị; dòng MD 7798, trang module 569

### FAQ-185 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định dịch vụ cls của bệnh nhân?
- huong dan quan ly, chi dinh dich vu cls cua benh nhan?
- hd quản lý, chỉ định dịch vụ cls của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân; dòng MD 7893, trang module 569

### FAQ-186 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân?
- huong dan quan ly, chi dinh phieu thuoc, vat tu cho benh nhan?
- hd quản lý, chỉ định phiếu thuốc, vật tư cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân; dòng MD 8091, trang module 569

### FAQ-187 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định?
- huong dan ds phieu da chi dinh?
- hd ds phiếu đã chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Khám bệnh; 2) Chọn BN -> Nhấn “Bắt đầu khám” (đối với BN chờ khám) hoặc nhấn “Khám bệnh” (đối với BN đang khám) hoặc click đúp vào BN; 3) Chọn DS phiếu đã chỉ định -> Chọn tab “Công khám”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định; dòng MD 8279, trang module 569

### FAQ-188 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án chi tiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chi tiết?
- huong dan benh an chi tiet?
- hd bệnh án chi tiết?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án chi tiết; dòng MD 8925, trang module 569

### FAQ-189 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Tóm tắt bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tóm tắt bệnh án?
- huong dan tom tat benh an?
- hd tóm tắt bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Tóm tắt bệnh án; 4) Nhập thông tin tóm tắt bệnh án; Trường tóm tắt kết quả CLS có thể chọn nhanh từ nút “...” lấy lên các CLS của BN đã thực hiện; Trường Phẫu thuật có thể chọn nhanh từ nút “...” lấy lên các phẫu thuật của BN đã thực hiện; 5) Nhấn “Lưu” để lưu thông tin đã nhập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Tóm tắt bệnh án; dòng MD 9430, trang module 569

### FAQ-190 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án Ngoại trú Răng Hàm Mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú răng hàm mặt?
- huong dan benh an ngoai tru rang ham mat?
- hd bệnh án ngoại trú răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án Ngoại trú Răng Hàm Mặt; dòng MD 9516, trang module 569

### FAQ-191 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án Ngoại trú chung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú chung?
- huong dan benh an ngoai tru chung?
- hd bệnh án ngoại trú chung?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án Ngoại trú chung; dòng MD 9626, trang module 569

### FAQ-192 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án Ngoại trú Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú y học cổ truyền?
- huong dan benh an ngoai tru y hoc co truyen?
- hd bệnh án ngoại trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án Ngoại trú Y học cổ truyền; dòng MD 9741, trang module 569

### FAQ-193 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án Ngoại trú Phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú phục hồi chức năng?
- huong dan benh an ngoai tru phuc hoi chuc nang?
- hd bệnh án ngoại trú phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án Ngoại trú Phục hồi chức năng; dòng MD 9907, trang module 569

### FAQ-194 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Tạo phiếu trả thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu trả thuốc, vật tư?
- huong dan tao phieu tra thuoc, vat tu?
- hd tạo phiếu trả thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập kho từ nhà cung cấp 🡪 Chọn Tạo phiếu xuất trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện xuất trả cho phiếu luôn bằng nút Xuất trả.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Tạo phiếu trả thuốc, vật tư; dòng MD 10017, trang module 569

### FAQ-195 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu chăm sóc cấp 2, 3

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu chăm sóc cấp 2, 3?
- huong dan quan ly phieu cham soc cap 2, 3?
- hd quản lý phiếu chăm sóc cấp 2, 3?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu chăm sóc cấp 2, 3” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu chăm sóc cấp 2, 3; dòng MD 10063, trang module 569

### FAQ-196 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu truyền dịch?
- huong dan quan ly phieu truyen dich?
- hd quản lý phiếu truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu truyền dịch; dòng MD 10115, trang module 569

### FAQ-197 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu truyền máu?
- huong dan quan ly phieu truyen mau?
- hd quản lý phiếu truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu truyền máu; dòng MD 10153, trang module 569

### FAQ-198 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Sơ kết điều trị 15 ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sơ kết điều trị 15 ngày?
- huong dan so ket dieu tri 15 ngay?
- hd sơ kết đt 15 ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Sơ kết điều trị; 4) Nhấn; 5) Nhập thông tin sơ kết điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Sơ kết điều trị 15 ngày; dòng MD 10191, trang module 569

### FAQ-199 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Theo dõi bệnh nhân lọc máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn theo dõi bệnh nhân lọc máu?
- huong dan theo doi benh nhan loc mau?
- hd theo dõi bn lọc máu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu theo dõi lọc máu; 4) Nhấn; 5) Nhập thông tin phiếu theo dõi lọc máu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Theo dõi bệnh nhân lọc máu; dòng MD 10273, trang module 569

### FAQ-200 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Phiếu lọc máu HDF

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lọc máu hdf?
- huong dan phieu loc mau hdf?
- hd phiếu lọc máu hdf?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu theo dõi lọc máu; 4) Nhấn; 5) Nhập thông tin phiếu theo dõi lọc máu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Phiếu lọc máu HDF; dòng MD 10378, trang module 569

### FAQ-201 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thực hiện phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thực hiện phục hồi chức năng?
- huong dan thuc hien phuc hoi chuc nang?
- hd thực hiện phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thực hiện phục hồi chức năng; dòng MD 10483, trang module 569

### FAQ-202 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Tạo tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo tờ điều trị?
- huong dan tao to dieu tri?
- hd tạo tờ đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu điều trị; 4) Nhấn để reset form nhập; 5) Nhập thông tin phiếu điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Tạo tờ điều trị; dòng MD 10593, trang module 569

### FAQ-203 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Tạo phiếu thử phản ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu thử phản ứng thuốc?
- huong dan tao phieu thu phan ung thuoc?
- hd tạo phiếu thử phản ứng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu thử phản ứng thuốc; 4) Nhấn để reset form nhập; 5) Nhập thông tin phiếu thử phản ứng thuốc.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Tạo phiếu thử phản ứng thuốc; dòng MD 10705, trang module 569

### FAQ-204 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Tạo phiếu hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hội chẩn?
- huong dan tao phieu hoi chan?
- hd tạo phiếu hội chẩn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu hội chẩn; 4) Nhấn để reset form nhập; 5) Nhập thông tin phiếu hội chẩn; Trường tóm tắt kết quả quá trình diến biến bệnh có thể lấy nhanh dữ liệu CLS bằng cách chọn bệnh án -> nhấn “...” để chọn các CLS theo bệnh án đang chọn; Và lấy nhanh quá trình bệnh lý bằng nút “...” sau ô nhập tóm tắt.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Tạo phiếu hội chẩn; dòng MD 10779, trang module 569

### FAQ-205 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thông tin phiếu dị ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin phiếu dị ứng thuốc?
- huong dan thong tin phieu di ung thuoc?
- hd thông tin phiếu dị ứng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Chọn BN -> Nhấn “Bắt đầu khám” hoặc click đúp vào BN; 3) Nhấn menu Danh sách phiếu/ Phiếu dị ứng thuốc; 4) Nhấn để reset form nhập; 5) Nhập tên thuốc để tìm kiếm -> chọn thuốc; Nhập tình trạng dị ứng, biểu hiện vào ô nội dung.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thông tin phiếu dị ứng thuốc; dòng MD 10877, trang module 569

### FAQ-206 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thông tin phiếu khai thác tiền sử dị ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin phiếu khai thác tiền sử dị ứng?
- huong dan thong tin phieu khai thac tien su di ung?
- hd thông tin phiếu khai thác tiền sử dị ứng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) 3. Nhấn menu Điều trị/ Tạo phiếu khai thác tiền sử dị ứng; 4) Nhấn; 5) Nhập thông tin tiền sử dị ứng.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thông tin phiếu khai thác tiền sử dị ứng; dòng MD 10945, trang module 569

### FAQ-207 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh trong tỉnh?
- huong dan lich su kham chua benh trong tinh?
- hd lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh trong tỉnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh trong tỉnh; dòng MD 11010, trang module 569

### FAQ-208 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh cổng bhxh?
- huong dan lich su kham chua benh cong bhxh?
- hd lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh theo cổng BHXH”; 2) Nhập Mã thẻ, Họ và tên, Ngày sinh của bệnh nhân. Sau đó click để tra cứu thông tin lịch sử khám chữa bệnh theo cổng BHXH của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh cổng BHXH; dòng MD 11014, trang module 569

### FAQ-209 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh tại csyt?
- huong dan lich su kham chua benh tai csyt?
- hd lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh tại CSYT”; 2) Chọn Hồ sơ bệnh án của bệnh nhân để xem các thông tin lịch sử điều trị tại CSYT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Lịch sử khám chữa bệnh tại CSYT; dòng MD 11062, trang module 569

### FAQ-210 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu trả thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu trả thuốc?
- huong dan quan ly phieu tra thuoc?
- hd quản lý phiếu trả thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu trả thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu trả thuốc; dòng MD 11107, trang module 569

### FAQ-211 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý phiếu trả vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu trả vật tư?
- huong dan quan ly phieu tra vat tu?
- hd quản lý phiếu trả vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phiếu trả vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý phiếu trả vật tư; dòng MD 11187, trang module 569

### FAQ-212 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý tai nạn thương tích?
- huong dan quan ly tai nan thuong tich?
- hd quản lý tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý tai nạn thương tích” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý tai nạn thương tích; dòng MD 11401, trang module 569

### FAQ-213 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý thông tin lịch hẹn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thông tin lịch hẹn?
- huong dan quan ly thong tin lich hen?
- hd quản lý thông tin lịch hẹn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “Hẹn tái khám” hoặc Chọn “Xử trí khám bệnh”; 3) Nhập thông tin hẹn tái khám; 4) Nhấn “Lưu” để lưu thông tin hẹn tái khám.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý thông tin lịch hẹn; dòng MD 11480, trang module 569

### FAQ-214 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Nghỉ hưởng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nghỉ hưởng bhxh?
- huong dan nghi huong bhxh?
- hd nghỉ hưởng bhxh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nghỉ hưởng BHXH” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Nghỉ hưởng BHXH; dòng MD 11536, trang module 569

### FAQ-215 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí điều trị?
- huong dan xu tri dieu tri?
- hd xử trí đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí ra viện cho bệnh nhân; 3) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 4) Người dùng điền thông tin hẹn khám cho bệnh nhân; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị; dòng MD 11740, trang module 569

### FAQ-216 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thông tin tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin tử vong?
- huong dan thong tin tu vong?
- hd thông tin tử vong?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Điều trị ngoại trú; 2) Chọn BN -> Nhấn Điều trị; 3) Vào menu Khác/Thông tin tử vong; 4) Nhập thông tin tử vong; 5) Trường hợp người dùng muốn nhập biên bản kiểm điểm tử vong thì check chọn trường Biên bản kiểm điểm tử vong để hiện phần nhập biên bảm kiểm điểm.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thông tin tử vong; dòng MD 12075, trang module 569

### FAQ-217 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý số phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý số phiếu thu, hóa đơn?
- huong dan quan ly so phieu thu, hoa don?
- hd quản lý số phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Quản lý số phiếu thu, hóa đơn; 2) Màn hình.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý số phiếu thu, hóa đơn; dòng MD 12207, trang module 987

### FAQ-218 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý ds bn thanh toán viện phí?
- huong dan quan ly ds bn thanh toan vien phi?
- hd quản lý ds bn thanh toán viện phí?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí; dòng MD 12418, trang module 987

### FAQ-219 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Thanh toán viện phí cho BN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thanh toán viện phí cho bn?
- huong dan thanh toan vien phi cho bn?
- hd thanh toán viện phí cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng thực hiện nhập mã BA của bệnh nhân hoặc quét barcode mã BA để tìm kiếm BN; 5) Ấn Enter => Hệ thống hiển thị thông tin bệnh nhân, thông tin dịch vụ và phiếu thu của bệnh nhân.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Thanh toán viện phí cho BN; dòng MD 12598, trang module 987

### FAQ-220 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu thu, hóa đơn của bn?
- huong dan ds phieu thu, hoa don cua bn?
- hd ds phiếu thu, hóa đơn của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN; dòng MD 12618, trang module 987

### FAQ-221 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách hóa đơn?
- huong dan danh sach hoa don?
- hd danh sách hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập chọn thời gian, trạng thái, mẫu sổ, ký hiệu, mã số thuế; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn; dòng MD 12798, trang module 987

### FAQ-222 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm; Chọn từ – đến ngày HĐ, đối tượng, trạng thái, loại viện phí, người thu… tại khu vực nhập điều kiện tìm kiếm; 2) Thực hiện tìm kiếm; Nhấn nút Tìm kiếm; 3) Xem kết quả tìm kiếm; Danh sách hóa đơn tương ứng sẽ hiển thị ở bảng phía dưới.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Phát hành hóa đơn; dòng MD 12894, trang module 987

### FAQ-223 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý ds phiếu thu bn?
- huong dan quan ly ds phieu thu bn?
- hd quản lý ds phiếu thu bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN; dòng MD 12967, trang module 987

### FAQ-224 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Duyệt BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt bhyt?
- huong dan duyet bhyt?
- hd duyệt bhyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhập điều kiện tìm kiếm → nhấn Tìm kiếm; 2) Hệ thống hiển thị danh sách hồ sơ; 3) Người dùng chọn hồ sơ cần duyệt; 4) Nhấn Duyệt tất cả.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Duyệt BHYT; dòng MD 13147, trang module 987

### FAQ-225 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Xuất file bảo hiểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất file bảo hiểm?
- huong dan xuat file bao hiem?
- hd xuất file bảo hiểm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập điều kiện lọc; 2) Nhấn Tổng hợp dữ liệu; 3) Chọn danh sách cần xuất; 4) Nhấn Xuất XML / Excel.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Xuất file bảo hiểm; dòng MD 13168, trang module 987

### FAQ-226 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Gửi bảo hiểm theo danh sách

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi bảo hiểm theo danh sách?
- huong dan gui bao hiem theo danh sach?
- hd gửi bảo hiểm theo danh sách?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm kiếm danh sách; 2) Chọn hồ sơ cần gửi; 3) Nhấn Ký XML lẻ; 4) Nhấn Gửi XML lẻ.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Gửi bảo hiểm theo danh sách; dòng MD 13189, trang module 987

### FAQ-227 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Khóa số liệu duyệt bảo hiểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khóa số liệu duyệt bảo hiểm?
- huong dan khoa so lieu duyet bao hiem?
- hd khóa số liệu duyệt bảo hiểm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn khoảng ngày; 2) Nhấn Tìm kiếm; 3) Chọn hồ sơ; 4) Nhấn Khóa số liệu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Khóa số liệu duyệt bảo hiểm; dòng MD 13210, trang module 987

### FAQ-228 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Chuyển thông tin bảo hiểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển thông tin bảo hiểm?
- huong dan chuyen thong tin bao hiem?
- hd chuyển thông tin bảo hiểm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm bệnh nhân; 2) Chọn hồ sơ; 3) Thực hiện chuyển thông tin; 4) Lưu lại dữ liệu; Kiểm tra dữ liệu trước khi chuyển; Lưu lịch sử thay đổi.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Chuyển thông tin bảo hiểm; dòng MD 13231, trang module 987

### FAQ-229 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Sửa thông tin file XML

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sửa thông tin file xml?
- huong dan sua thong tin file xml?
- hd sửa thông tin file xml?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại XML cần sửa; 2) Chỉnh sửa thông tin; 3) Nhấn Lưu; Chỉ sửa khi chưa gửi BHXH; Phải đúng cấu trúc XML chuẩn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Sửa thông tin file XML; dòng MD 13257, trang module 987

### FAQ-230 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý chứng từ đẩy cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý chứng từ đẩy cổng bhxh?
- huong dan quan ly chung tu day cong bhxh?
- hd quản lý chứng từ đẩy cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm kiếm chứng từ; 2) Chọn danh sách; 3) Thực hiện:; Ký số; Gửi hồ sơ; Theo dõi trạng thái gửi; Có thể xuất file kiểm tra.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý chứng từ đẩy cổng BHXH; dòng MD 13282, trang module 987

### FAQ-231 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý, đẩy giấy KSK lái xe lên cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, đẩy giấy ksk lái xe lên cổng bhxh?
- huong dan quan ly, day giay ksk lai xe len cong bhxh?
- hd quản lý, đẩy giấy ksk lái xe lên cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập điều kiện tìm kiếm; 2) Nhấn Tìm kiếm; 3) Chọn hồ sơ; 4) Thực hiện:; Ký số; Đẩy BHXH; Phải ký số trước khi gửi; Theo dõi trạng thái gửi thành công/thất bại.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý, đẩy giấy KSK lái xe lên cổng BHXH; dòng MD 13309, trang module 987

### FAQ-232 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Thu tiền bán thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thu tiền bán thuốc?
- huong dan thu tien ban thuoc?
- hd thu tiền bán thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm kiếm đơn thuốc: Nhập Số phiếu hoặc Quét mã vạch trên đơn thuốc vào ô tìm kiếm để hệ thống truy xuất dữ liệu; 2) Kiểm tra danh mục: Đối chiếu thông tin tại bảng Danh sách thuốc (Tên dịch vụ, Số lượng, Đơn giá, Thành tiền) để đảm bảo khớp với đơn thuốc giấy; 3) Thiết lập thanh toán:; Chọn HTTT (Hình thức thanh toán): Tiền mặt, Chuyển khoản, hoặc Thẻ.; Nhập mức % Miễn giảm hoặc số tiền Miễn giảm (nếu có chính sách ưu đãi).; Kiểm tra số tiền tại mục BN trả và Thực thu; 4) Thực hiện thu tiền:; Nhấn Thêm để khởi tạo giao dịch.; Nhấn Lưu để ghi nhận thông tin vào hệ thống.; Nhấn Duyệt để xác nhận hoàn tất phiếu thu (Lúc này trạng thái đơn thuốc sẽ chuyển sang "Đã thanh toán"); 5) In hóa đơn: Nhấn nút In để cung cấp biên lai/hóa đơn cho bệnh nhân.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Thu tiền bán thuốc; dòng MD 13337, trang module 987

### FAQ-233 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Ký danh mục BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký danh mục bhxh?
- huong dan ky danh muc bhxh?
- hd ký danh mục bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Thiết lập điều kiện tổng hợp: \ Chọn Loại hồ sơ và Hình thức (Báo cáo theo tháng/quý/năm).; Chọn mốc thời gian cụ thể tại các ô Tháng/Quý/Năm hoặc xác định chính xác tại mục Khoảng ngày; 2) Tổng hợp dữ liệu: Nhấn nút Tổng hợp số liệu. Hệ thống sẽ quét toàn bộ hồ sơ bệnh nhân thỏa mãn điều kiện và hiển thị tại bảng Danh sách hồ sơ; 3) Kiểm tra hồ sơ: Người dùng kiểm tra trạng thái các hồ sơ (số lượng, sai sót nếu có). Sử dụng nút Làm mới (F5) để cập nhật dữ liệu mới nhất nếu có thay đổi từ phía lâm sàng; 4) Ký số: \ Chọn các dòng hồ sơ cần ký (hoặc chọn tất cả).; Nhấn nút Ký số. Hệ thống sẽ kết nối với thiết bị ký số (Token) để xác thực tính pháp lý của danh mục; 5) Xuất dữ liệu BHXH: \ Sau khi ký thành công, nhấn nút Xuất XML để tải tệp dữ liệu về máy tính.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Ký danh mục BHXH; dòng MD 13367, trang module 987

### FAQ-234 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Thu tiền công nợ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thu tiền công nợ?
- huong dan thu tien cong no?
- hd thu tiền công nợ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm kiếm chỉ định:; Thiết lập Từ ngày - Đến ngày.; Chọn Bác sĩ chỉ định và Loại CLS (nếu cần lọc chi tiết).; Nhấn Tìm kiếm để hiển thị dữ liệu tại bảng Danh sách đã chỉ định; 2) Chọn khoản thu: Tích chọn các dịch vụ cần thu tiền tại bảng bên trái (có thể dùng Chọn tất cả để thao tác nhanh). Hệ thống sẽ tự động tính toán số tiền vào mục Tổng cộng; 3) Lập phiếu thu:; Kiểm tra thông tin tại phần Lập phiếu thu.; Chọn Ngân quỹ (Hình thức thanh toán, ví dụ: Tiền mặt).; Nhập nội dung vào ô Nội dung (mặc định hệ thống đang để là: Thu tiền công nợ); 4) Lưu và In:; Nhấn Lưu để ghi nhận phiếu thu vào hệ thống.; Nhấn Lưu & in để vừa lưu vừa in biên lai cho bệnh nhân ngay lập tức; 5) Quản lý phiếu đã thu: Theo dõi các giao dịch đã hoàn thành tại bảng Danh sách phiếu đã thu (bên phải). Nếu có sai sót, người dùng có thể tích chọn phiếu và nhấn Xóa để thực hiện lại.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Thu tiền công nợ; dòng MD 13393, trang module 987

### FAQ-235 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Lịch sử giao dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử giao dịch?
- huong dan lich su giao dich?
- hd lịch sử giao dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử giao dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Lịch sử giao dịch; dòng MD 13426, trang module 987

### FAQ-236 — QUẢN LÝ KHÁM SỨC KHỎE — Hợp đồng khám sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hợp đồng khám sức khỏe?
- huong dan hop dong kham suc khoe?
- hd hợp đồng khám sức khỏe?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hợp đồng khám sức khỏe” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Hợp đồng khám sức khỏe; dòng MD 13432, trang module 1057

### FAQ-237 — QUẢN LÝ KHÁM SỨC KHỎE — Nhập danh sách bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập danh sách bệnh nhân?
- huong dan nhap danh sach benh nhan?
- hd nhập danh sách bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập danh sách bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Nhập danh sách bệnh nhân; dòng MD 13434, trang module 1057

### FAQ-238 — QUẢN LÝ KHÁM SỨC KHỎE — Hội đồng điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hội đồng điều trị?
- huong dan hoi dong dieu tri?
- hd hội đồng đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hội đồng điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Hội đồng điều trị; dòng MD 13436, trang module 1057

### FAQ-239 — QUẢN LÝ KHÁM SỨC KHỎE — Chọn gói dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chọn gói dịch vụ?
- huong dan chon goi dich vu?
- hd chọn gói dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chọn gói dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Chọn gói dịch vụ; dòng MD 13438, trang module 1057

### FAQ-240 — QUẢN LÝ KHÁM SỨC KHỎE — Chỉnh sửa dịch vụ bổ sung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉnh sửa dịch vụ bổ sung?
- huong dan chinh sua dich vu bo sung?
- hd chỉnh sửa dịch vụ bổ sung?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chỉnh sửa dịch vụ bổ sung” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Chỉnh sửa dịch vụ bổ sung; dòng MD 13440, trang module 1057

### FAQ-241 — QUẢN LÝ KHÁM SỨC KHỎE — Tiếp nhận khám sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tiếp nhận khám sức khỏe?
- huong dan tiep nhan kham suc khoe?
- hd tiếp nhận khám sức khỏe?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tiếp nhận khám sức khỏe” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Tiếp nhận khám sức khỏe; dòng MD 13442, trang module 1057

### FAQ-242 — QUẢN LÝ KHÁM SỨC KHỎE — Nhập thông tin khám sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin khám sức khỏe?
- huong dan nhap thong tin kham suc khoe?
- hd nhập thông tin khám sức khỏe?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập thông tin khám sức khỏe” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Nhập thông tin khám sức khỏe; dòng MD 13444, trang module 1057

### FAQ-243 — QUẢN LÝ KHÁM SỨC KHỎE — Danh sách công ty

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách công ty?
- huong dan danh sach cong ty?
- hd danh sách công ty?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách công ty” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Danh sách công ty; dòng MD 13446, trang module 1057

### FAQ-244 — QUẢN LÝ KHÁM SỨC KHỎE — Danh mục đề nghị tổng quát

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục đề nghị tổng quát?
- huong dan danh muc de nghi tong quat?
- hd danh mục đề nghị tổng quát?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục đề nghị tổng quát” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Danh mục đề nghị tổng quát; dòng MD 13448, trang module 1057

### FAQ-245 — QUẢN LÝ KHÁM SỨC KHỎE — Danh mục phân loại sức khỏe

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phân loại sức khỏe?
- huong dan danh muc phan loai suc khoe?
- hd danh mục phân loại sức khỏe?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phân loại sức khỏe” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Danh mục phân loại sức khỏe; dòng MD 13450, trang module 1057

### FAQ-246 — QUẢN LÝ KHÁM SỨC KHỎE — Cấu hình dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cấu hình dịch vụ?
- huong dan cau hinh dich vu?
- hd cấu hình dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cấu hình dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Cấu hình dịch vụ; dòng MD 13452, trang module 1057

### FAQ-247 — QUẢN LÝ KHÁM SỨC KHỎE — Danh mục gói dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục gói dịch vụ?
- huong dan danh muc goi dich vu?
- hd danh mục gói dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục gói dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Danh mục gói dịch vụ; dòng MD 13454, trang module 1057

### FAQ-248 — QUẢN LÝ KHÁM SỨC KHỎE — Đăng ký dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng ký dịch vụ?
- huong dan dang ky dich vu?
- hd đăng ký dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đăng ký dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KHÁM SỨC KHỎE > Đăng ký dịch vụ; dòng MD 13456, trang module 1057

### FAQ-249 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi tiếp nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi tiếp nhận?
- huong dan hang doi tiep nhan?
- hd hàng đợi tiếp nhận?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi tiếp nhận” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi tiếp nhận; dòng MD 13460, trang module 1057

### FAQ-250 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi khám bệnh?
- huong dan hang doi kham benh?
- hd hàng đợi khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi khám bệnh; dòng MD 13462, trang module 1057

### FAQ-251 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi viện phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi viện phí?
- huong dan hang doi vien phi?
- hd hàng đợi viện phí?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi viện phí” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi viện phí; dòng MD 13464, trang module 1057

### FAQ-252 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi phát thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi phát thuốc?
- huong dan hang doi phat thuoc?
- hd hàng đợi phát thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi phát thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi phát thuốc; dòng MD 13466, trang module 1057

### FAQ-253 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi thực hiện xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi thực hiện xét nghiệm?
- huong dan hang doi thuc hien xet nghiem?
- hd hàng đợi thực hiện xn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi thực hiện xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi thực hiện xét nghiệm; dòng MD 13468, trang module 1057

### FAQ-254 — QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG — Hàng đợi thực hiện chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hàng đợi thực hiện chẩn đoán hình ảnh?
- huong dan hang doi thuc hien chan doan hinh anh?
- hd hàng đợi thực hiện chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hàng đợi thực hiện chẩn đoán hình ảnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNG ĐỢI VÀ XẾP HÀNG TỰ ĐỘNG > Hàng đợi thực hiện chẩn đoán hình ảnh; dòng MD 13470, trang module 1057

### FAQ-255 — QUẢN LÝ DƯỢC VẬT TƯ — Quản lý thầu thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thầu thuốc, vật tư?
- huong dan quan ly thau thuoc, vat tu?
- hd quản lý thầu thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Quản lý thầu thuốc vật tư, các bước được mô tả: 1) Người dùng nhập các thông tin thầu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Mã đấu thầu, Ngày QĐ; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Mã thuốc, số lượng; 3) Lưu thầu bằng nút Lưu đấu thầu. Hoặc nhấn dấy X tại tên Tab để đóng Tab.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Quản lý thầu thuốc, vật tư; dòng MD 13474, trang module 1057

### FAQ-256 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ nhà cung cấp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập xuất thuốc, vật tư từ nhà cung cấp?
- huong dan nhap xuat thuoc, vat tu tu nha cung cap?
- hd nhập xuất thuốc, vật tư từ nhà cung cấp?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập kho từ nhà cung cấp, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện nhập kho cho phiếu luôn bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ nhà cung cấp; dòng MD 13536, trang module 1057

### FAQ-257 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ kho khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập xuất thuốc, vật tư từ kho khác?
- huong dan nhap xuat thuoc, vat tu tu kho khac?
- hd nhập xuất thuốc, vật tư từ kho khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập xuất thuốc, vật tư từ kho khác, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ kho khác; dòng MD 13722, trang module 1057

### FAQ-258 — QUẢN LÝ DƯỢC VẬT TƯ — Xuất khác - xuất hủy thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất khác - xuất hủy thuốc, vật tư?
- huong dan xuat khac - xuat huy thuoc, vat tu?
- hd xuất khác - xuất hủy thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Xuất khác, xuất huỷ khác thuốc, vật tư, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, lý do xuất; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện lưu và gửi yêu cầu duyệt phiếu lên khoa dược bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Xuất khác - xuất hủy thuốc, vật tư; dòng MD 13838, trang module 1057

### FAQ-259 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập khác thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập khác thuốc, vật tư?
- huong dan nhap khac thuoc, vat tu?
- hd nhập khác thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập khác thuốc, vật tư, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện lưu và gửi yêu cầu duyệt phiếu lên khoa dược bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập khác thuốc, vật tư; dòng MD 13935, trang module 1057

### FAQ-260 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác?
- huong dan duyet yeu cau hoan tra thuoc, vat tu cho kho khac?
- hd duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt yêu cầu 🡪 Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác; dòng MD 14036, trang module 1057

### FAQ-261 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu điều chỉnh kho thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt yêu cầu điều chỉnh kho thuốc, vật tư?
- huong dan duyet yeu cau dieu chinh kho thuoc, vat tu?
- hd duyệt yêu cầu điều chỉnh kho thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt yêu cầu 🡪 Duyệt yêu cầu điều chỉnh kho thuốc, vật tư, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu điều chỉnh kho thuốc, vật tư; dòng MD 14096, trang module 1057

### FAQ-262 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân?
- huong dan duyet yeu cau, hoan tra thuoc, vat tu benh nhan?
- hd duyệt yêu cầu, hoàn trả thuốc, vật tư bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt thuốc, vật tư bệnh nhân 🡪 Duyệt phát thuốc ngoại trú, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân; dòng MD 14150, trang module 1057

### FAQ-263 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt phát thuốc ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phát thuốc ngoại trú?
- huong dan duyet phat thuoc ngoai tru?
- hd duyệt phát thuốc ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt thuốc, vật tư bệnh nhân 🡪 Duyệt phát thuốc ngoại trú, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt phát thuốc ngoại trú; dòng MD 14196, trang module 1057

### FAQ-264 — QUẢN LÝ DƯỢC VẬT TƯ — Khóa lô thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khóa lô thuốc, vật tư?
- huong dan khoa lo thuoc, vat tu?
- hd khóa lô thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Kiểm kê 🡪 Khoá lô thuốc vật tư, các bước được mô tả: 1) Nhập các thông tin: kho lập, thuốc vật tư, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống trả về danh sách các lô thuốc vật tư theo thông tin tìm kiếm; 3) Check chọn thuốc cần cập nhật trên danh sách, nhấn nút Khoá/Mở để cập nhật trạng thái cho các lô thuốc được chọn. Nếu lô đang trạng thái Khoá, khi nhấn Khoá/Mở sẽ cập nhật thành trạng thái Mở, và ngược lại.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Khóa lô thuốc, vật tư; dòng MD 14242, trang module 1057

### FAQ-265 — QUẢN LÝ DƯỢC VẬT TƯ — Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh?
- huong dan tra cuu phieu nhap xuat, don thuoc, phieu linh?
- hd tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại phiếu, hình thức, trạng thái, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống trả về danh sách các phiếu thuốc chiếm kho.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh; dòng MD 14256, trang module 1057

### FAQ-266 — QUẢN LÝ DƯỢC VẬT TƯ — Import danh mục thuốc vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn import danh mục thuốc vật tư?
- huong dan import danh muc thuoc vat tu?
- hd import danh mục thuốc vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Import danh mục thuốc vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Import danh mục thuốc vật tư; dòng MD 14266, trang module 1057

### FAQ-267 — QUẢN LÝ DƯỢC VẬT TƯ — Import tồn đầu kỳ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn import tồn đầu kỳ?
- huong dan import ton dau ky?
- hd import tồn đầu kỳ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Import tồn đầu kỳ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Import tồn đầu kỳ; dòng MD 14268, trang module 1057

### FAQ-268 — QUẢN LÝ DƯỢC VẬT TƯ — Tra cứu thuốc vật tư tồn kho, kho trực, tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu thuốc vật tư tồn kho, kho trực, tủ trực?
- huong dan tra cuu thuoc vat tu ton kho, kho truc, tu truc?
- hd tra cứu thuốc vật tư tồn kho, kho trực, tủ trực?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Tra cứu thuốc vật tư tồn kho, kho trực, tủ trực, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại, nhóm, nguồn ct, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống hiển thị danh sách thuốc vật tư trong kho. Và dữ liệu xuất nhập tồn; 3) Nhấn In phiếu để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tra cứu thuốc vật tư tồn kho, kho trực, tủ trực; dòng MD 14270, trang module 1057

### FAQ-269 — QUẢN LÝ DƯỢC VẬT TƯ — Tra cứu thẻ kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu thẻ kho?
- huong dan tra cuu the kho?
- hd tra cứu thẻ kho?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Tra cứu thẻ kho dược, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại, nhóm, nguồn ct, mã thuốc, tên thuốc, trạng thái, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống trả về danh sách các thuốc có trong kho ở lưới danh sách số 1; 3) Người dùng chọn vào 1 thuốc trên danh sách, chi tiết thẻ kho của thuốc vật tư đc chọn sẽ hiển thị ở lưới danh sách số 2.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tra cứu thẻ kho; dòng MD 14282, trang module 1057

### FAQ-270 — QUẢN LÝ DƯỢC VẬT TƯ — Tra cứu nhập xuất tồn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu nhập xuất tồn?
- huong dan tra cuu nhap xuat ton?
- hd tra cứu nhập xuất tồn?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Tra cứu nhập xuất tồn, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại, nhóm, nguồn ct, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống hiển thị danh sách thuốc vật tư trong kho. Và dữ liệu xuất nhập tồn; 3) Nhấn In phiếu để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tra cứu nhập xuất tồn; dòng MD 14294, trang module 1057

### FAQ-271 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập bù thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập bù thuốc, vật tư?
- huong dan nhap bu thuoc, vat tu?
- hd nhập bù thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Nhập bù thuốc, vật tư, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại, nhóm, nguồn ct, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống hiển thị danh sách thuốc vật tư trong kho. Và dữ liệu xuất nhập tồn; 3) Nhấn In phiếu để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập bù thuốc, vật tư; dòng MD 14306, trang module 1057

### FAQ-272 — QUẢN LÝ DƯỢC VẬT TƯ — Xuất thừa thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất thừa thuốc, vật tư?
- huong dan xuat thua thuoc, vat tu?
- hd xuất thừa thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Xuất thừa thuốc, vật tư, các bước được mô tả: 1) Nhập các thông tin: kho lập, loại, nhóm, nguồn ct, khoảng ngày. Nhấn tìm kiếm; 2) Hệ thống hiển thị danh sách thuốc vật tư trong kho. Và dữ liệu xuất nhập tồn; 3) Nhấn In phiếu để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Xuất thừa thuốc, vật tư; dòng MD 14318, trang module 1057

### FAQ-273 — QUẢN LÝ DƯỢC VẬT TƯ — Tool cập nhật giá thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tool cập nhật giá thuốc, vật tư?
- huong dan tool cap nhat gia thuoc, vat tu?
- hd tool cập nhật giá thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tool cập nhật giá thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tool cập nhật giá thuốc, vật tư; dòng MD 14330, trang module 1057

### FAQ-274 — QUẢN LÝ DƯỢC VẬT TƯ — Bổ sung, hoàn trả thuốc vật tư tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bổ sung, hoàn trả thuốc vật tư tủ trực?
- huong dan bo sung, hoan tra thuoc vat tu tu truc?
- hd bổ sung, hoàn trả thuốc vật tư tủ trực?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bổ sung, hoàn trả thuốc vật tư tủ trực” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Bổ sung, hoàn trả thuốc vật tư tủ trực; dòng MD 14332, trang module 1057

### FAQ-275 — QUẢN LÝ DƯỢC VẬT TƯ — Tool cập nhật số lô, hạn dùng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tool cập nhật số lô, hạn dùng?
- huong dan tool cap nhat so lo, han dung?
- hd tool cập nhật số lô, hạn dùng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tool cập nhật số lô, hạn dùng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tool cập nhật số lô, hạn dùng; dòng MD 14334, trang module 1057

### FAQ-276 — QUẢN LÝ DƯỢC VẬT TƯ — Chốt tồn kho dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chốt tồn kho dược?
- huong dan chot ton kho duoc?
- hd chốt tồn kho dược?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chốt tồn kho dược” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Chốt tồn kho dược; dòng MD 14336, trang module 1057

### FAQ-277 — QUẢN LÝ DƯỢC VẬT TƯ — Tool kiểm tra lệch báo cáo dược và báo cáo 20

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tool kiểm tra lệch báo cáo dược và báo cáo 20?
- huong dan tool kiem tra lech bao cao duoc va bao cao 20?
- hd tool kiểm tra lệch báo cáo dược và báo cáo 20?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tool kiểm tra lệch báo cáo dược và báo cáo 20” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Tool kiểm tra lệch báo cáo dược và báo cáo 20; dòng MD 14338, trang module 1057

### FAQ-278 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt bổ sung thuốc tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt bổ sung thuốc tủ trực?
- huong dan duyet bo sung thuoc tu truc?
- hd duyệt bổ sung thuốc tủ trực?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Duyệt bổ sung thuốc tủ trực” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt bổ sung thuốc tủ trực; dòng MD 14340, trang module 1057

### FAQ-279 — QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM — Cài đặt hẹn khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cài đặt hẹn khám?
- huong dan cai dat hen kham?
- hd cài đặt hẹn khám?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cài đặt hẹn khám” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM > Cài đặt hẹn khám; dòng MD 14344, trang module 1113

### FAQ-280 — QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM — Quản lý lịch hẹn khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý lịch hẹn khám?
- huong dan quan ly lich hen kham?
- hd quản lý lịch hẹn khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng truy cập chức năng Khai báo thời gian khám; Hệ thống; 2) Thêm mới cấu hình thời gian khám; Người dùng nhấn Thêm mới; Nhập các thông tin; 3) Lưu dữ liệu; Người dùng nhấn Lưu (F4); Hệ thống kiểm tra:; Nếu hợp lệ.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ LỊCH HẸN ĐIỀU TRỊ, NHẮC LỊCH HẸN KHÁM > Quản lý lịch hẹn khám; dòng MD 14354, trang module 1113

### FAQ-281 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Quản lý cập nhật phòng thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý cập nhật phòng thực hiện?
- huong dan quan ly cap nhat phong thuc hien?
- hd quản lý cập nhật phòng thực hiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý cập nhật phòng thực hiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Quản lý cập nhật phòng thực hiện; dòng MD 14402, trang module 1114

### FAQ-282 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Quản lý bệnh phẩm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý bệnh phẩm?
- huong dan quan ly benh pham?
- hd quản lý bệnh phẩm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý bệnh phẩm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Quản lý bệnh phẩm; dòng MD 14517, trang module 1114

### FAQ-283 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Lấy mẫu bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lấy mẫu bệnh phẩm (mô tả chung trên chức năng 3.12.3 quản lý bệnh phẩm)?
- huong dan lay mau benh pham (mo ta chung tren chuc nang 3.12.3 quan ly benh pham)?
- hd lấy mẫu bệnh phẩm (mô tả chung trên chức năng 3.12.3 quản lý bệnh phẩm)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lấy mẫu bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Lấy mẫu bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm); dòng MD 15103, trang module 1114

### FAQ-284 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Kết quả bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết quả bệnh phẩm (mô tả chung trên chức năng 3.12.3 quản lý bệnh phẩm)?
- huong dan ket qua benh pham (mo ta chung tren chuc nang 3.12.3 quan ly benh pham)?
- hd kết quả bệnh phẩm (mô tả chung trên chức năng 3.12.3 quản lý bệnh phẩm)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kết quả bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Kết quả bệnh phẩm (Mô tả chung trên chức năng 3.12.3 Quản lý bệnh phẩm); dòng MD 15105, trang module 1114

### FAQ-285 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả sinh thiết?
- huong dan nhap ket qua sinh thiet?
- hd nhập kết quả sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả sinh thiết; dòng MD 15107, trang module 1114

### FAQ-286 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả giải phẫu bệnh (Chung với chức năng 3.12.5 Nhập kết quả sinh thiết)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả giải phẫu bệnh (chung với chức năng 3.12.5 nhập kết quả sinh thiết)?
- huong dan nhap ket qua giai phau benh (chung voi chuc nang 3.12.5 nhap ket qua sinh thiet)?
- hd nhập kết quả giải phẫu bệnh (chung với chức năng 3.12.5 nhập kết quả sinh thiết)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả giải phẫu bệnh (Chung với chức năng 3.12.5 Nhập kết quả sinh thiết)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả giải phẫu bệnh (Chung với chức năng 3.12.5 Nhập kết quả sinh thiết); dòng MD 15386, trang module 1114

### FAQ-287 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả soi đờm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả soi đờm?
- huong dan nhap ket qua soi dom?
- hd nhập kết quả soi đờm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả soi đờm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả soi đờm; dòng MD 15388, trang module 1114

### FAQ-288 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả Kháng RMP Xpert

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả kháng rmp xpert?
- huong dan nhap ket qua khang rmp xpert?
- hd nhập kết quả kháng rmp xpert?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả Kháng RMP Xpert” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả Kháng RMP Xpert; dòng MD 15442, trang module 1114

### FAQ-289 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả VK lao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả vk lao?
- huong dan nhap ket qua vk lao?
- hd nhập kết quả vk lao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả VK lao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả VK lao; dòng MD 15494, trang module 1114

### FAQ-290 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả VS SARS-CoV-2 (bỏ chức năng này)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả vs sars-cov-2 (bỏ chức năng này)?
- huong dan nhap ket qua vs sars-cov-2 (bo chuc nang nay)?
- hd nhập kết quả vs sars-cov-2 (bỏ chức năng này)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả VS SARS-CoV-2 (bỏ chức năng này)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả VS SARS-CoV-2 (bỏ chức năng này); dòng MD 15567, trang module 1114

### FAQ-291 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ kháng sinh đồ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kq kháng sinh đồ?
- huong dan nhap kq khang sinh do?
- hd nhập kq kháng sinh đồ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn/nhập thông tin trên bảng > check âm tính; 2) Nhấn nút Lưu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ kháng sinh đồ; dòng MD 15569, trang module 1114

### FAQ-292 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ nhuộm phiến đồ Papanicolaou

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kq nhuộm phiến đồ papanicolaou?
- huong dan nhap kq nhuom phien do papanicolaou?
- hd nhập kq nhuộm phiến đồ papanicolaou?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập KQ nhuộm phiến đồ Papanicolaou” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ nhuộm phiến đồ Papanicolaou; dòng MD 15664, trang module 1114

### FAQ-293 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ XN PAP SMEAR

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kq xn pap smear?
- huong dan nhap kq xn pap smear?
- hd nhập kq xn pap smear?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập KQ XN PAP SMEAR” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ XN PAP SMEAR; dòng MD 15713, trang module 1114

### FAQ-294 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ XN Xpert

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kq xn xpert?
- huong dan nhap kq xn xpert?
- hd nhập kq xn xpert?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập KQ XN Xpert” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ XN Xpert; dòng MD 15766, trang module 1114

### FAQ-295 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập kết quả huyết học miễn dịch truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả huyết học miễn dịch truyền máu?
- huong dan nhap ket qua huyet hoc mien dich truyen mau?
- hd nhập kết quả huyết học miễn dịch truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nhập kết quả huyết học miễn dịch truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập kết quả huyết học miễn dịch truyền máu; dòng MD 15818, trang module 1114

### FAQ-296 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Xuất thuốc - vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất thuốc - vật tư?
- huong dan xuat thuoc - vat tu?
- hd xuất thuốc - vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn các trường thông tin bắt buộc trên giao diện; 2) Kê thuốc; 3) Lưu hoặc F4 hoặc Lưu và in hoặc Lưu và ký số; 4) Sau khi tạo đơn kèm theo xong sẽ qua tab danh sách để in lại, sửa phiếu hoặc ký số.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Xuất thuốc - vật tư; dòng MD 15870, trang module 1114

### FAQ-297 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Kết nối PACS cơ bản

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết nối pacs cơ bản?
- huong dan ket noi pacs co ban?
- hd kết nối pacs cơ bản?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”/ Chọn tab “PTTT”; 3) Chọn phiếu/ Chọn dịch vụ trong phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật PTTT”; 4) Nhập các thông tin kết quả thực hiện PTTT; 5) Nhấn “Lưu” để lưu kết quả thực hiện PTTT hoặc “Lưu và in” để lưu đồng thời in phiếu kết quả PTTT; + - 1. Mô tả các thành phần trên chức năng.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Kết nối PACS cơ bản; dòng MD 15922, trang module 1114

### FAQ-298 — QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO — Dự trù vật tư tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn dự trù vật tư tiêu hao?
- huong dan du tru vat tu tieu hao?
- hd dự trù vật tư tiêu hao?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập xuất từ kho khác, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO > Dự trù vật tư tiêu hao; dòng MD 17032, trang module 1258

### FAQ-299 — QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO — Duyệt dự trù vật tư tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt dự trù vật tư tiêu hao?
- huong dan duyet du tru vat tu tieu hao?
- hd duyệt dự trù vật tư tiêu hao?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt yêu cầu 🡪 Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO > Duyệt dự trù vật tư tiêu hao; dòng MD 17148, trang module 1258

### FAQ-300 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập xuất thuốc từ nhà cung cấp vào nhà thuốc?
- huong dan nhap xuat thuoc tu nha cung cap vao nha thuoc?
- hd nhập xuất thuốc từ nhà cung cấp vào nhà thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập kho từ nhà cung cấp, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện nhập kho cho phiếu luôn bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc; dòng MD 17210, trang module 1267

### FAQ-301 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà thuốc khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập xuất thuốc từ nhà thuốc khác?
- huong dan nhap xuat thuoc tu nha thuoc khac?
- hd nhập xuất thuốc từ nhà thuốc khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Nhập xuất thuốc, vật tư từ kho khác, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu; 4) 5.3.3 Tạo phiếu hoàn trả; 5) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho nhận, Ngày lập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà thuốc khác; dòng MD 17396, trang module 1267

### FAQ-302 — NHÀ THUỐC BỆNH VIỆN — Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác?
- huong dan duyet du tru, hoan tra thuoc tu nha thuoc khac?
- hd duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Duyệt yêu cầu 🡪 Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác; dòng MD 17512, trang module 1267

### FAQ-303 — NHÀ THUỐC BỆNH VIỆN — Quản lý đơn bán hàng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý đơn bán hàng?
- huong dan quan ly don ban hang?
- hd quản lý đơn bán hàng?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Quản lý nhà thuốc 🡪 Quản lý đơn bán hàng, các bước được mô tả: 1) Nhập thông tin cho bệnh nhân và thuốc, nếu phiếu bán lẻ check loại khách là Khách lẻ; 2) Kiểm tra thông tin, nhấn lưu phiếu để lưu phiếu hoặc Bán thuốc để gửi thông tin sang viện phí để thanh toán; 3) Sau khi bệnh nhân đã thanh toán nhấn duyệt phát, đê duyệt xuất thuốc.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Quản lý đơn bán hàng; dòng MD 17572, trang module 1267

### FAQ-304 — NHÀ THUỐC BỆNH VIỆN — Đồng bộ đơn thuốc về cổng dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đồng bộ đơn thuốc về cổng dược?
- huong dan dong bo don thuoc ve cong duoc?
- hd đồng bộ đơn thuốc về cổng dược?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đồng bộ đơn thuốc về cổng dược” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Đồng bộ đơn thuốc về cổng dược; dòng MD 17616, trang module 1267

### FAQ-305 — NHÀ THUỐC BỆNH VIỆN — Tra cứu thuốc bán theo ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu thuốc bán theo ngày?
- huong dan tra cuu thuoc ban theo ngay?
- hd tra cứu thuốc bán theo ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Quản lý nhà thuốc 🡪 Tra cứu thuốc bán theo ngày, các bước được mô tả: 1) Chọn thời gian, chọn kho, nhấn Tìm kiếm; 2) Danh sách thuốc vật tư hiển thị lên danh sách.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Tra cứu thuốc bán theo ngày; dòng MD 17620, trang module 1267

### FAQ-306 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách bệnh nhân chờ tiếp nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân chờ tiếp nhận?
- huong dan danh sach benh nhan cho tiep nhan?
- hd danh sách bn chờ tiếp nhận?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Tìm kiếm bệnh nhân trạng thái chờ nhập khoa; 3) Chọn bệnh nhân -> Nhấn “Nhập khoa”; 4) Nhập thông tin vào khoa: Chọn phòng, loại bệnh án, chẩn đoán vào khoa,; 5) Nhấn “Lưu” để hoàn tất tiếp nhận bệnh nhân vào khoa.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách bệnh nhân chờ tiếp nhận; dòng MD 17640, trang module 1292

### FAQ-307 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân?
- huong dan danh sach benh nhan?
- hd danh sách bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách bệnh nhân; dòng MD 17682, trang module 1292

### FAQ-308 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định dịch vụ cls của bệnh nhân?
- huong dan quan ly, chi dinh dich vu cls cua benh nhan?
- hd quản lý, chỉ định dịch vụ cls của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân; dòng MD 17701, trang module 1292

### FAQ-309 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu suất ăn?
- huong dan tao phieu suat an?
- hd tạo phiếu suất ăn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn BN trong danh sách bệnh nhân; 3) Nhập thông tin phiếu suất ăn; 4) Nhấn để thực hiện tạo phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu suất ăn; dòng MD 17899, trang module 1292

### FAQ-310 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách suất ăn?
- huong dan danh sach suat an?
- hd danh sách suất ăn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách suất ăn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách suất ăn; dòng MD 17940, trang module 1292

### FAQ-311 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách ngày giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách ngày giường?
- huong dan danh sach ngay giuong?
- hd danh sách ngày giường?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách ngày giường” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách ngày giường; dòng MD 17949, trang module 1292

### FAQ-312 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách phiếu chăm sóc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu chăm sóc?
- huong dan danh sach phieu cham soc?
- hd danh sách phiếu chăm sóc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu chăm sóc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách phiếu chăm sóc; dòng MD 17956, trang module 1292

### FAQ-313 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách phiếu truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu truyền dịch?
- huong dan danh sach phieu truyen dich?
- hd danh sách phiếu truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách phiếu truyền dịch; dòng MD 17978, trang module 1292

### FAQ-314 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách phiếu truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu truyền máu?
- huong dan danh sach phieu truyen mau?
- hd danh sách phiếu truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách phiếu truyền máu; dòng MD 18016, trang module 1292

### FAQ-315 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách phiếu vận chuyển

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu vận chuyển?
- huong dan danh sach phieu van chuyen?
- hd danh sách phiếu vận chuyển?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu vận chuyển” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách phiếu vận chuyển; dòng MD 18054, trang module 1292

### FAQ-316 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu vận chuyển

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu vận chuyển?
- huong dan tao phieu van chuyen?
- hd tạo phiếu vận chuyển?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu vận chuyển” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu vận chuyển; dòng MD 18061, trang module 1292

### FAQ-317 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu chăm sóc cấp I

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu chăm sóc cấp i?
- huong dan tao phieu cham soc cap i?
- hd tạo phiếu chăm sóc cấp i?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu chăm sóc cấp I” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu chăm sóc cấp I; dòng MD 18094, trang module 1292

### FAQ-318 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu chăm sóc cấp II, III

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu chăm sóc cấp ii, iii?
- huong dan tao phieu cham soc cap ii, iii?
- hd tạo phiếu chăm sóc cấp ii, iii?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu chăm sóc cấp II, III” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu chăm sóc cấp II, III; dòng MD 18146, trang module 1292

### FAQ-319 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu truyền dịch?
- huong dan tao phieu truyen dich?
- hd tạo phiếu truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu truyền dịch; dòng MD 18198, trang module 1292

### FAQ-320 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu truyền máu?
- huong dan tao phieu truyen mau?
- hd tạo phiếu truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu truyền máu; dòng MD 18236, trang module 1292

### FAQ-321 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Theo dõi chức năng sống

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn theo dõi chức năng sống?
- huong dan theo doi chuc nang song?
- hd theo dõi chức năng sống?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Theo dõi chức năng sống” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Theo dõi chức năng sống; dòng MD 18274, trang module 1292

### FAQ-322 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ khám thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ khám thai?
- huong dan tao phieu kham sinh san/ so kham thai?
- hd tạo phiếu khám sinh sản/ sổ khám thai?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu khám sinh sản/ Sổ khám thai” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ khám thai; dòng MD 18322, trang module 1292

### FAQ-323 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ CS SKSS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ cs skss?
- huong dan tao phieu kham sinh san/ so cs skss?
- hd tạo phiếu khám sinh sản/ sổ cs skss?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu khám sinh sản/ Sổ CS SKSS” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ CS SKSS; dòng MD 18354, trang module 1292

### FAQ-324 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ khám phụ khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ khám phụ khoa?
- huong dan tao phieu kham sinh san/ so kham phu khoa?
- hd tạo phiếu khám sinh sản/ sổ khám phụ khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; + - 1. Nhấn menu Điều trị/ Phiếu thông tin khám phụ khoa; 2) Nhấn; 3) Nhập thông tin khám phụ khoa, sàng lọc ung thu CTC; 4) Nhấn để lưu thông tin khám phụ khoa, sàng lọc ung thư CTC và hiển thị bản ghi vừa thêm lên danh sách lịch sử khám; 5) Các nghiệp vụ khác:; Để sửa phiếu khám: người dùng chọn phiếu từ danh sách lịch sử khám -> Nhấn -> Nhập thông tin -> nhấn để lưu thay đổi.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ khám phụ khoa; dòng MD 18386, trang module 1292

### FAQ-325 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ đẻ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ đẻ?
- huong dan tao phieu kham sinh san/ so de?
- hd tạo phiếu khám sinh sản/ sổ đẻ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu khám sinh sản/ Sổ đẻ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ đẻ; dòng MD 18414, trang module 1292

### FAQ-326 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ đặt vòng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ đặt vòng?
- huong dan tao phieu kham sinh san/ so dat vong?
- hd tạo phiếu khám sinh sản/ sổ đặt vòng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; + - 1. Nhấn menu Điều trị/ Phiếu thông tin BP tránh thái; 2) Nhấn; 3) Nhập thông tin biện pháp tránh thai; + - 1. Nhấn để lưu thông tin phiếu và hiển thị bản ghi vừa thêm lên danh sách lịch sử tránh thai; 4) Các nghiệp vụ khác:; Để sửa phiếu khám: người dùng chọn phiếu từ lịch sử -> Nhấn -> Nhập thông tin -> nhấn để lưu thay đổi.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ đặt vòng; dòng MD 18446, trang module 1292

### FAQ-327 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu khám sinh sản/ Sổ nạo phá thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khám sinh sản/ sổ nạo phá thai?
- huong dan tao phieu kham sinh san/ so nao pha thai?
- hd tạo phiếu khám sinh sản/ sổ nạo phá thai?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu khám sinh sản/ Sổ nạo phá thai” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu khám sinh sản/ Sổ nạo phá thai; dòng MD 18473, trang module 1292

### FAQ-328 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Sổ sơ sinh (BMTE)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ sơ sinh (bmte)?
- huong dan so so sinh (bmte)?
- hd sổ sơ sinh (bmte)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú/ Điều trị nội trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Phiếu thông tin sơ sinh; 4) Nhấn; 5) Nhập thông tin phiếu thông tin trẻ sơ sinh.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Sổ sơ sinh (BMTE); dòng MD 18505, trang module 1292

### FAQ-329 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Sổ trẻ em đến 6 tuổi (BMTE)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ trẻ em đến 6 tuổi (bmte)?
- huong dan so tre em den 6 tuoi (bmte)?
- hd sổ trẻ em đến 6 tuổi (bmte)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Sổ trẻ em đến 6 tuổi (BMTE)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Sổ trẻ em đến 6 tuổi (BMTE); dòng MD 18532, trang module 1292

### FAQ-330 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Cấp giấy chứng sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cấp giấy chứng sinh?
- huong dan cap giay chung sinh?
- hd cấp giấy chứng sinh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cấp giấy chứng sinh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Cấp giấy chứng sinh; dòng MD 18564, trang module 1292

### FAQ-331 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý liên thông BMTE

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý liên thông bmte?
- huong dan quan ly lien thong bmte?
- hd quản lý liên thông bmte?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhấn menu Điều trị/ Quản lý liên thông dữ liệu CSSK bà mẹ và trẻ em; 2) Nhập nội dung tìm kiếm -> Nhấn; 3) Hiển thị thông tin lên danh sách bệnh nhân; 4) Các nghiệp vụ khác:; Gửi hồ sơ: chọn các bản ghi từ danh sách -> Nhấn -> Nhấn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý liên thông BMTE; dòng MD 18568, trang module 1292

### FAQ-332 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu truyền máu hòa hợp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu truyền máu hòa hợp?
- huong dan tao phieu truyen mau hoa hop?
- hd tạo phiếu truyền máu hòa hợp?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu truyền máu hòa hợp” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu truyền máu hòa hợp; dòng MD 18589, trang module 1292

### FAQ-333 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Chuyển phòng cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển phòng cho bệnh nhân?
- huong dan chuyen phong cho benh nhan?
- hd chuyển phòng cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chuyển phòng cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Chuyển phòng cho bệnh nhân; dòng MD 18627, trang module 1292

### FAQ-334 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Chuyển bác sĩ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển bác sĩ điều trị?
- huong dan chuyen bac si dieu tri?
- hd chuyển bác sĩ đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chuyển bác sĩ điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Chuyển bác sĩ điều trị; dòng MD 18658, trang module 1292

### FAQ-335 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh trong tỉnh?
- huong dan lich su kham chua benh trong tinh?
- hd lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh trong tỉnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Lịch sử khám chữa bệnh trong tỉnh; dòng MD 18690, trang module 1292

### FAQ-336 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh cổng bhxh?
- huong dan lich su kham chua benh cong bhxh?
- hd lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh theo cổng BHXH”; 2) Nhập Mã thẻ, Họ và tên, Ngày sinh của bệnh nhân. Sau đó click để tra cứu thông tin lịch sử khám chữa bệnh theo cổng BHXH của BN.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Lịch sử khám chữa bệnh cổng BHXH; dòng MD 18694, trang module 1292

### FAQ-337 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh tại csyt?
- huong dan lich su kham chua benh tai csyt?
- hd lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng tiếp nhận bệnh nhân.; Chuyển sang tab Danh sách bệnh nhân tiếp nhận. Sau đó chọn Bệnh nhân trong bảng Danh sách tiếp nhận.; Click và chọn “Lịch sử khám chữa bệnh tại CSYT”; 2) Chọn Hồ sơ bệnh án của bệnh nhân để xem các thông tin lịch sử điều trị tại CSYT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Lịch sử khám chữa bệnh tại CSYT; dòng MD 18742, trang module 1292

### FAQ-338 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Lịch sử tiếp nhận vào khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử tiếp nhận vào khoa?
- huong dan lich su tiep nhan vao khoa?
- hd lịch sử tiếp nhận vào khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử tiếp nhận vào khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Lịch sử tiếp nhận vào khoa; dòng MD 18787, trang module 1292

### FAQ-339 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Thông tin viện phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin viện phí?
- huong dan thong tin vien phi?
- hd thông tin viện phí?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Màn hình; 3) Các bước thực hiện; In các loại chứng từ liên quan hoặc hóa đơn điện tử: Nhấn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Thông tin viện phí; dòng MD 18925, trang module 1292

### FAQ-340 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Lập phiếu tạm ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lập phiếu tạm ứng?
- huong dan lap phieu tam ung?
- hd lập phiếu tạm ứng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lập phiếu tạm ứng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Lập phiếu tạm ứng; dòng MD 18949, trang module 1292

### FAQ-341 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Kê ngày giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kê ngày giường?
- huong dan ke ngay giuong?
- hd kê ngày giường?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kê ngày giường” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Kê ngày giường; dòng MD 19045, trang module 1292

### FAQ-342 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — DS phiếu đã chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định?
- huong dan ds phieu da chi dinh?
- hd ds phiếu đã chỉ định?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > DS phiếu đã chỉ định; dòng MD 19079, trang module 1292

### FAQ-343 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý trả thuốc/ Tạo phiếu trả thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý trả thuốc/ tạo phiếu trả thuốc, vật tư?
- huong dan quan ly tra thuoc/ tao phieu tra thuoc, vat tu?
- hd quản lý trả thuốc/ tạo phiếu trả thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý trả thuốc/ Tạo phiếu trả thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý trả thuốc/ Tạo phiếu trả thuốc, vật tư; dòng MD 19083, trang module 1292

### FAQ-344 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Xóa bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa bệnh nhân?
- huong dan xoa benh nhan?
- hd xóa bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xóa bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Xóa bệnh nhân; dòng MD 19203, trang module 1292

### FAQ-345 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý bệnh nhân chờ vào khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý bệnh nhân chờ vào khoa?
- huong dan quan ly benh nhan cho vao khoa?
- hd quản lý bn chờ vào khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý bệnh nhân chờ vào khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý bệnh nhân chờ vào khoa; dòng MD 19211, trang module 1292

### FAQ-346 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân?
- huong dan danh sach benh nhan?
- hd danh sách bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách bệnh nhân; dòng MD 19217, trang module 1437

### FAQ-347 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tóm tắt hồ sơ bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tóm tắt hồ sơ bệnh án?
- huong dan tom tat ho so benh an?
- hd tóm tắt hsba?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng chọn bệnh nhân điều trị nội trú; Truy cập chức năng Tóm tắt bệnh án; Hệ thống; 2) Nhập thông tin chẩn đoán; Chọn/nhập:; Hệ thống tự động hiển thị tên bệnh theo mã ICD; 3) Nhập tóm tắt quá trình điều trị; Nhập các thông tin:; Chọn Phiếu điều trị (nếu có); 4) Lưu dữ liệu; Người dùng nhấn Lưu (F4); Hệ thống kiểm tra:; Nếu hợp lệ; 5) In tóm tắt bệnh án; Người dùng nhấn In ấn; Hệ thống.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tóm tắt hồ sơ bệnh án; dòng MD 19221, trang module 1437

### FAQ-348 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định dịch vụ cls của bệnh nhân?
- huong dan quan ly, chi dinh dich vu cls cua benh nhan?
- hd quản lý, chỉ định dịch vụ cls của bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân; dòng MD 19296, trang module 1437

### FAQ-349 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân?
- huong dan quan ly, chi dinh phieu thuoc, vat tu cho benh nhan?
- hd quản lý, chỉ định phiếu thuốc, vật tư cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân; dòng MD 19442, trang module 1437

### FAQ-350 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách tờ điều trị?
- huong dan danh sach to dieu tri?
- hd danh sách tờ đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách tờ điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách tờ điều trị; dòng MD 19446, trang module 1437

### FAQ-351 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phẫu thuật thủ thuật?
- huong dan quan ly phau thuat thu thuat?
- hd quản lý phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phẫu thuật thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý phẫu thuật thủ thuật; dòng MD 19450, trang module 1437

### FAQ-352 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cập nhật thông tin phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật thông tin phẫu thuật thủ thuật?
- huong dan cap nhat thong tin phau thuat thu thuat?
- hd cập nhật thông tin phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Chỉ định PTTT”; 2) Chọn phiếu/ Chọn dịch vụ trong phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật PTTT”; 3) Nhập các thông tin kết quả thực hiện PTTT; 4) Nhấn “Lưu” để lưu kết quả thực hiện PTTT hoặc “Lưu và in” để lưu đồng thời in phiếu kết quả PTTT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cập nhật thông tin phẫu thuật thủ thuật; dòng MD 19565, trang module 1437

### FAQ-353 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cập nhật thông tin phẫu thuật thủ thuật/ Thuốc, vật tư đi kèm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật thông tin phẫu thuật thủ thuật/ thuốc, vật tư đi kèm?
- huong dan cap nhat thong tin phau thuat thu thuat/ thuoc, vat tu di kem?
- hd cập nhật thông tin phẫu thuật thủ thuật/ thuốc, vật tư đi kèm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn phiếu/ Chọn dịch vụ trong phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Danh sách phiếu thuốc, vật tư đi kèm”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cập nhật thông tin phẫu thuật thủ thuật/ Thuốc, vật tư đi kèm; dòng MD 19730, trang module 1437

### FAQ-354 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cập nhật thông tin phẫu thuật thủ thuật/ Loại phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật thông tin phẫu thuật thủ thuật/ loại phẫu thuật thủ thuật?
- huong dan cap nhat thong tin phau thuat thu thuat/ loai phau thuat thu thuat?
- hd cập nhật thông tin phẫu thuật thủ thuật/ loại phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cập nhật thông tin phẫu thuật thủ thuật/ Loại phẫu thuật thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cập nhật thông tin phẫu thuật thủ thuật/ Loại phẫu thuật thủ thuật; dòng MD 19788, trang module 1437

### FAQ-355 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cập nhật thông tin phẫu thuật thủ thuật/ Tạo phiếu phụ thu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật thông tin phẫu thuật thủ thuật/ tạo phiếu phụ thu?
- huong dan cap nhat thong tin phau thuat thu thuat/ tao phieu phu thu?
- hd cập nhật thông tin phẫu thuật thủ thuật/ tạo phiếu phụ thu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cập nhật thông tin phẫu thuật thủ thuật/ Tạo phiếu phụ thu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cập nhật thông tin phẫu thuật thủ thuật/ Tạo phiếu phụ thu; dòng MD 19812, trang module 1437

### FAQ-356 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cập nhật thông tin phẫu thuật thủ thuật/ Danh sách phiếu phụ thu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật thông tin phẫu thuật thủ thuật/ danh sách phiếu phụ thu?
- huong dan cap nhat thong tin phau thuat thu thuat/ danh sach phieu phu thu?
- hd cập nhật thông tin phẫu thuật thủ thuật/ danh sách phiếu phụ thu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Cập nhật thông tin phẫu thuật thủ thuật/ Danh sách phiếu phụ thu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cập nhật thông tin phẫu thuật thủ thuật/ Danh sách phiếu phụ thu; dòng MD 19942, trang module 1437

### FAQ-357 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý phẫu thuật thủ thuật/Chứng nhận phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phẫu thuật thủ thuật/chứng nhận phẫu thuật thủ thuật?
- huong dan quan ly phau thuat thu thuat/chung nhan phau thuat thu thuat?
- hd quản lý phẫu thuật thủ thuật/chứng nhận phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phẫu thuật thủ thuật/Chứng nhận phẫu thuật thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý phẫu thuật thủ thuật/Chứng nhận phẫu thuật thủ thuật; dòng MD 19966, trang module 1437

### FAQ-358 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý phẫu thuật thủ thuật/Phiếu đếm Gạc, dụng cụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phẫu thuật thủ thuật/phiếu đếm gạc, dụng cụ?
- huong dan quan ly phau thuat thu thuat/phieu dem gac, dung cu?
- hd quản lý phẫu thuật thủ thuật/phiếu đếm gạc, dụng cụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phẫu thuật thủ thuật/Phiếu đếm Gạc, dụng cụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý phẫu thuật thủ thuật/Phiếu đếm Gạc, dụng cụ; dòng MD 20029, trang module 1437

### FAQ-359 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý phẫu thuật thủ thuật/Bảng kiểm an toàn phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phẫu thuật thủ thuật/bảng kiểm an toàn phẫu thuật thủ thuật?
- huong dan quan ly phau thuat thu thuat/bang kiem an toan phau thuat thu thuat?
- hd quản lý phẫu thuật thủ thuật/bảng kiểm an toàn phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý phẫu thuật thủ thuật/Bảng kiểm an toàn phẫu thuật thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý phẫu thuật thủ thuật/Bảng kiểm an toàn phẫu thuật thủ thuật; dòng MD 20090, trang module 1437

### FAQ-360 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Phiếu gây mê hồi sức

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu gây mê hồi sức?
- huong dan phieu gay me hoi suc?
- hd phiếu gây mê hồi sức?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Người dùng click đúp chuột vào bệnh nhân cần quản lý trong danh sách; 3) Tại tab chức năng bên trái, người dùng chọn DS phiếu đã chỉ định, chọn tab PTTT; 4) Người dùng chọn thao tác trong danh sách phiếu PTTT; 5) Người dùng chọn phiếu gây mê hồi sức.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Phiếu gây mê hồi sức; dòng MD 20173, trang module 1437

### FAQ-361 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu chăm sóc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu chăm sóc?
- huong dan danh sach phieu cham soc?
- hd danh sách phiếu chăm sóc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu chăm sóc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu chăm sóc; dòng MD 20387, trang module 1437

### FAQ-362 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu suất ăn?
- huong dan danh sach phieu suat an?
- hd danh sách phiếu suất ăn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu suất ăn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu suất ăn; dòng MD 20391, trang module 1437

### FAQ-363 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu truyền dịch?
- huong dan danh sach phieu truyen dich?
- hd danh sách phiếu truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu truyền dịch; dòng MD 20395, trang module 1437

### FAQ-364 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu hội chẩn?
- huong dan danh sach phieu hoi chan?
- hd danh sách phiếu hội chẩn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Người dùng click đúp chuột vào bệnh nhân cần quản lý trong danh sách; 3) Tại tab chức năng bên trái, người dùng chọn Chức năng điều trị, chọn tạo phiếu điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu hội chẩn; dòng MD 20399, trang module 1437

### FAQ-365 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu truyền máu?
- huong dan danh sach phieu truyen mau?
- hd danh sách phiếu truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu truyền máu; dòng MD 20485, trang module 1437

### FAQ-366 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu vận chuyển

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu vận chuyển?
- huong dan danh sach phieu van chuyen?
- hd danh sách phiếu vận chuyển?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh sách phiếu vận chuyển” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu vận chuyển; dòng MD 20489, trang module 1437

### FAQ-367 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Danh sách phiếu phản ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu phản ứng thuốc?
- huong dan danh sach phieu phan ung thuoc?
- hd danh sách phiếu phản ứng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Truy cập màn hình "Danh sách phiếu phản ứng thuốc"; 2) Xem danh sách phiếu; 3) Sửa phiếu phản ứng thuốc.; Nếu không có quyền: Thông báo "Bạn không có quyền cập nhật phiếu này".; Nếu phiếu đã ký số: Thông báo "Phiếu đã được ký số không được cập nhật".; Nếu hợp lệ: Màn hình chỉnh sửa phiếu sẽ xuất hiện. Người dùng thực hiện chỉnh sửa thông tin cần thiết và click "Lưu" để cập nhật. Hệ thống…; 4) Xóa phiếu phản ứng thuốc.; Nếu không có quyền: Thông báo "Bạn không có quyền xóa phiếu".; Nếu phiếu đã ký số: Thông báo "Phiếu đã được ký số không được xóa".; Nếu hợp lệ: Hệ thống hiển thị hộp thoại xác nhận "Bạn chắc chắn muốn xóa phiếu?"; 5) In phiếu phản ứng thuốc.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Danh sách phiếu phản ứng thuốc; dòng MD 20493, trang module 1437

### FAQ-368 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án chung/ Hỏi bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chung/ hỏi bệnh?
- huong dan benh an chung/ hoi benh?
- hd bệnh án chung/ hỏi bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chung; 3) Nhập thông tin hỏi bệnh; Người dùng điền thông tin vào tab Hỏi bệnh, chú ý điền đẩy đủ thông tin Lý do vào viện; 4) Người dùng chọn để lưu lại thông tin bệnh án, chọn In ấn để in bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án chung/ Hỏi bệnh; dòng MD 20553, trang module 1437

### FAQ-369 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án chung/ Khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chung/ khám bệnh?
- huong dan benh an chung/ kham benh?
- hd bệnh án chung/ khám bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chung; 3) Nhập thông tin khám bệnh; Người dùng điền thông tin vào tab khám bệnh; 4) Người dùng chọn để lưu lại thông tin bệnh án, chọn In ấn để in bệnh án.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án chung/ Khám bệnh; dòng MD 20629, trang module 1437

### FAQ-370 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án chi tiết/ Hỏi khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chi tiết/ hỏi khám bệnh?
- huong dan benh an chi tiet/ hoi kham benh?
- hd bệnh án chi tiết/ hỏi khám bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án chi tiết/ Hỏi khám bệnh; dòng MD 20694, trang module 1437

### FAQ-371 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Nội khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội khoa?
- huong dan benh an noi khoa?
- hd bệnh án nội khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Nội khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Nội khoa; dòng MD 20817, trang module 1437

### FAQ-372 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Nhi khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nhi khoa?
- huong dan benh an nhi khoa?
- hd bệnh án nhi khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Nhi khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Nhi khoa; dòng MD 20967, trang module 1437

### FAQ-373 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Truyền nhiễm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án truyền nhiễm?
- huong dan benh an truyen nhiem?
- hd bệnh án truyền nhiễm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Truyền nhiễm, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Truyền nhiễm; dòng MD 21121, trang module 1437

### FAQ-374 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Phụ khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phụ khoa?
- huong dan benh an phu khoa?
- hd bệnh án phụ khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Phụ khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Phụ khoa; dòng MD 21279, trang module 1437

### FAQ-375 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Sản khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án sản khoa?
- huong dan benh an san khoa?
- hd bệnh án sản khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Sản khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Sản khoa; dòng MD 21467, trang module 1437

### FAQ-376 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Sơ sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án sơ sinh?
- huong dan benh an so sinh?
- hd bệnh án sơ sinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Sơ sinh, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Sơ sinh; dòng MD 21713, trang module 1437

### FAQ-377 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Tâm thần

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án tâm thần?
- huong dan benh an tam than?
- hd bệnh án tâm thần?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án tâm thần, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Tâm thần; dòng MD 21893, trang module 1437

### FAQ-378 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Da liễu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án da liễu?
- huong dan benh an da lieu?
- hd bệnh án da liễu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án da liễu, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Da liễu; dòng MD 22079, trang module 1437

### FAQ-379 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Huyết học-Truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án huyết học-truyền máu?
- huong dan benh an huyet hoc-truyen mau?
- hd bệnh án huyết học-truyền máu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án huyết học – truyền máu, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Huyết học-Truyền máu; dòng MD 22256, trang module 1437

### FAQ-380 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Ngoại khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại khoa?
- huong dan benh an ngoai khoa?
- hd bệnh án ngoại khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án ngoại khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Ngoại khoa; dòng MD 22482, trang module 1437

### FAQ-381 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Bỏng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án bỏng?
- huong dan benh an bong?
- hd bệnh án bỏng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án tai mũi họng, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Bỏng; dòng MD 22659, trang module 1437

### FAQ-382 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Ung bướu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ung bướu?
- huong dan benh an ung buou?
- hd bệnh án ung bướu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án tai mũi họng, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Ung bướu; dòng MD 22836, trang module 1437

### FAQ-383 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Răng Hàm Mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án răng hàm mặt?
- huong dan benh an rang ham mat?
- hd bệnh án răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án tai mũi họng, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Răng Hàm Mặt; dòng MD 23013, trang module 1437

### FAQ-384 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Tai Mũi Họng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án tai mũi họng?
- huong dan benh an tai mui hong?
- hd bệnh án tai mũi họng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án tai mũi họng, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Tai Mũi Họng; dòng MD 23190, trang module 1437

### FAQ-385 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Nội trú Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội trú y học cổ truyền?
- huong dan benh an noi tru y hoc co truyen?
- hd bệnh án nội trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Nội trú Y học cổ truyền, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Nội trú Y học cổ truyền; dòng MD 23367, trang module 1437

### FAQ-386 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Nội trú Nhi Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội trú nhi y học cổ truyền?
- huong dan benh an noi tru nhi y hoc co truyen?
- hd bệnh án nội trú nhi y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Sản khoa, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Nội trú Nhi Y học cổ truyền; dòng MD 23625, trang module 1437

### FAQ-387 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt (chấn thương)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt (chấn thương)?
- huong dan benh an mat (chan thuong)?
- hd bệnh án mắt (chấn thương)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt (chấn thương); dòng MD 23924, trang module 1437

### FAQ-388 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt Bán phần trước

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt bán phần trước?
- huong dan benh an mat ban phan truoc?
- hd bệnh án mắt bán phần trước?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt Bán phần trước; dòng MD 24017, trang module 1437

### FAQ-389 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt (Đáy mắt)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt (đáy mắt)?
- huong dan benh an mat (day mat)?
- hd bệnh án mắt (đáy mắt)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt (Đáy mắt); dòng MD 24110, trang module 1437

### FAQ-390 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt (Glocom)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt (glocom)?
- huong dan benh an mat (glocom)?
- hd bệnh án mắt (glocom)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt (Glocom); dòng MD 24203, trang module 1437

### FAQ-391 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt (Lác)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt (lác)?
- huong dan benh an mat (lac)?
- hd bệnh án mắt (lác)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt (Lác); dòng MD 24296, trang module 1437

### FAQ-392 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Mắt trẻ em

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt trẻ em?
- huong dan benh an mat tre em?
- hd bệnh án mắt trẻ em?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án Mắt trẻ em, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Mắt trẻ em; dòng MD 24389, trang module 1437

### FAQ-393 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phục hồi chức năng?
- huong dan benh an phuc hoi chuc nang?
- hd bệnh án phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bệnh án phục hồi chức năng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án phục hồi chức năng; dòng MD 24482, trang module 1437

### FAQ-394 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án phục hồi chức năng nhi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phục hồi chức năng nhi?
- huong dan benh an phuc hoi chuc nang nhi?
- hd bệnh án phục hồi chức năng nhi?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bệnh án phục hồi chức năng nhi” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án phục hồi chức năng nhi; dòng MD 24622, trang module 1437

### FAQ-395 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án Thần kinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án thần kinh?
- huong dan benh an than kinh?
- hd bệnh án thần kinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân là bệnh án thần kinh, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án Thần kinh; dòng MD 24774, trang module 1437

### FAQ-396 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án chi tiết/ Tổng kết hồ sơ bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chi tiết/ tổng kết hồ sơ bệnh án?
- huong dan benh an chi tiet/ tong ket ho so benh an?
- hd bệnh án chi tiết/ tổng kết hsba?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án chi tiết/ Tổng kết hồ sơ bệnh án; dòng MD 24975, trang module 1437

### FAQ-397 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Bệnh án chi tiết/ Thông tin bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chi tiết/ thông tin bệnh nhân?
- huong dan benh an chi tiet/ thong tin benh nhan?
- hd bệnh án chi tiết/ thông tin bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Nội trú, chọn điều trị nội trú; 2) Chọn Bệnh án chi tiết; 3) Người dùng click vào bệnh nhân trong danh sách, chọn Nhập khoa; 4) Tại form nhập khoa, người dùng chọn loại bệnh án cho bệnh nhân, bấm để lưu thông tin; 5) Người dùng chọn Bệnh án tại tab bên trái, chọn bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Bệnh án chi tiết/ Thông tin bệnh nhân; dòng MD 25083, trang module 1437

### FAQ-398 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Sơ kết điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sơ kết điều trị?
- huong dan so ket dieu tri?
- hd sơ kết đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Sơ kết điều trị; 4) Nhấn; 5) Nhập thông tin sơ kết điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Sơ kết điều trị; dòng MD 25125, trang module 1437

### FAQ-399 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tóm tắt bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tóm tắt bệnh án?
- huong dan tom tat benh an?
- hd tóm tắt bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Tóm tắt bệnh án; 4) Nhập thông tin tóm tắt bệnh án; Trường tóm tắt kết quả CLS có thể chọn nhanh từ nút “...” lấy lên các CLS của BN đã thực hiện; Trường Phẫu thuật có thể chọn nhanh từ nút “...” lấy lên các phẫu thuật của BN đã thực hiện; 5) Nhấn “Lưu” để lưu thông tin đã nhập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tóm tắt bệnh án; dòng MD 25207, trang module 1437

### FAQ-400 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo tờ điều trị?
- huong dan tao to dieu tri?
- hd tạo tờ đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu điều trị; 4) Nhấn để reset form nhập; 5) Nhập thông tin phiếu điều trị.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo tờ điều trị; dòng MD 25293, trang module 1437

### FAQ-401 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo phiếu thử phản ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu thử phản ứng thuốc?
- huong dan tao phieu thu phan ung thuoc?
- hd tạo phiếu thử phản ứng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu thử phản ứng thuốc; 4) Nhấn để reset form nhập; 5) Nhập thông tin phiếu thử phản ứng thuốc.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo phiếu thử phản ứng thuốc; dòng MD 25403, trang module 1437

### FAQ-402 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo phiếu hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hội chẩn?
- huong dan tao phieu hoi chan?
- hd tạo phiếu hội chẩn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu hội chẩn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo phiếu hội chẩn; dòng MD 25477, trang module 1437

### FAQ-403 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo phiếu dị ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dị ứng thuốc?
- huong dan tao phieu di ung thuoc?
- hd tạo phiếu dị ứng thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu dị ứng thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo phiếu dị ứng thuốc; dòng MD 25481, trang module 1437

### FAQ-404 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo hội chẩn thuốc duyệt lãnh đạo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo hội chẩn thuốc duyệt lãnh đạo?
- huong dan tao hoi chan thuoc duyet lanh dao?
- hd tạo hội chẩn thuốc duyệt lãnh đạo?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Điều trị/Tạo phiếu biên bản hội chẩn thuốc duyệt lãnh đạo; 4) Nhập thông tin phiếu biên bản hội chẩn thuốc duyệt lãnh đạo; 5) Nhấn “Lưu” để lưu thông tin đã nhập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo hội chẩn thuốc duyệt lãnh đạo; dòng MD 25485, trang module 1437

### FAQ-405 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo phiếu khai thác tiền sử dị ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu khai thác tiền sử dị ứng?
- huong dan tao phieu khai thac tien su di ung?
- hd tạo phiếu khai thác tiền sử dị ứng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tạo phiếu khai thác tiền sử dị ứng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo phiếu khai thác tiền sử dị ứng; dòng MD 25554, trang module 1437

### FAQ-406 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Lịch sử khám chữa bệnh trong tỉnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh trong tỉnh?
- huong dan lich su kham chua benh trong tinh?
- hd lịch sử khám chữa bệnh trong tỉnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh trong tỉnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Lịch sử khám chữa bệnh trong tỉnh; dòng MD 25558, trang module 1437

### FAQ-407 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Lịch sử khám chữa bệnh cổng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh cổng bhxh?
- huong dan lich su kham chua benh cong bhxh?
- hd lịch sử khám chữa bệnh cổng bhxh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh cổng BHXH” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Lịch sử khám chữa bệnh cổng BHXH; dòng MD 25562, trang module 1437

### FAQ-408 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Lịch sử khám chữa bệnh tại CSYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chữa bệnh tại csyt?
- huong dan lich su kham chua benh tai csyt?
- hd lịch sử khám chữa bệnh tại csyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chữa bệnh tại CSYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Lịch sử khám chữa bệnh tại CSYT; dòng MD 25566, trang module 1437

### FAQ-409 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Khám chuyên khoa (nội viện)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khám chuyên khoa (nội viện)?
- huong dan kham chuyen khoa (noi vien)?
- hd khám chuyên khoa (nội viện)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú ->; 2) Chọn BN đang điều trị -> Nhấn “Chuyên khoa” rồi nhấn “Khám chuyên khoa (nội viện); 3) Nhấn “Lưu” để lưu thông tin đã nhập; 4) Các nghiệp vụ khác:; Nhấn “Lưu và In” sẽ lưu thông tin và hiển thị bản in của biên bản hội chẩn.; Nhấn "Lưu và ký số” sẽ lưu thông tin và chuyển sang màn hình hoặc cửa sổ ký số điện tử.; Nhấn “Xem và ký số”: chọn một phiếu từ danh sách, sau đó nhấn nút "Xem và ký số" để xem chi tiết và thực hiện ký số.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Khám chuyên khoa (nội viện); dòng MD 25570, trang module 1437

### FAQ-410 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Kết thúc khám chuyên khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết thúc khám chuyên khoa?
- huong dan ket thuc kham chuyen khoa?
- hd kết thúc khám chuyên khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú ->; 2) Chọn BN đang điều trị -> Nhấn “Chuyên khoa” rồi nhấn “Kết thúc khám chuyên khoa (nội viện).

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Kết thúc khám chuyên khoa; dòng MD 25612, trang module 1437

### FAQ-411 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tra cứu khám chuyên khoa nội viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu khám chuyên khoa nội viện?
- huong dan tra cuu kham chuyen khoa noi vien?
- hd tra cứu khám chuyên khoa nội viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú ->; 2) Chọn BN đang điều trị -> Nhấn "Chuyên khoa" -> "Tra cứu khám chuyên khoa nội viện"; 3) Chọn thông tin Khoa để thực hiện việc tra cứu. Hệ thống sẽ tự động cập nhật danh sách dịch vụ theo khoa đã chọn; 4) Các nghiệp vụ khác:; Nhấn “Xóa BN”: Để xóa bệnh nhân khỏi hệ thống (nếu được phép và đáp ứng các điều kiện nghiệp vụ). Hệ thống sẽ yêu cầu xác nhận và kiểm tra các ràng buộc trước k.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tra cứu khám chuyên khoa nội viện; dòng MD 25622, trang module 1437

### FAQ-412 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Khám chuyên khoa phòng khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn khám chuyên khoa phòng khám?
- huong dan kham chuyen khoa phong kham?
- hd khám chuyên khoa phòng khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị nội trú ->; 2) Chọn BN đang điều trị -> Nhấn “Chuyên khoa” rồi nhấn “Khám chuyên khoa phòng khám”; 3) Nhấn “Lưu” để lưu thông tin đã nhập; 4) Các nghiệp vụ khác:; Nhấn “Lưu và In” sẽ lưu thông tin và hiển thị bản in của biên bản hội chẩn.; Nhấn "Lưu và ký số” sẽ lưu thông tin và chuyển sang màn hình hoặc cửa sổ ký số điện tử.; Nhấn “Xem và ký số”: chọn một phiếu từ danh sách, sau đó nhấn nút "Xem và ký số" để xem chi tiết và thực hiện ký số.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Khám chuyên khoa phòng khám; dòng MD 25655, trang module 1437

### FAQ-413 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Lịch sử khám chuyên khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử khám chuyên khoa?
- huong dan lich su kham chuyen khoa?
- hd lịch sử khám chuyên khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử khám chuyên khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Lịch sử khám chuyên khoa; dòng MD 25707, trang module 1437

### FAQ-414 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tai nạn thương tích?
- huong dan tai nan thuong tich?
- hd tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tai nạn thương tích” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tai nạn thương tích; dòng MD 25845, trang module 1437

### FAQ-415 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý thông tin lịch hẹn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thông tin lịch hẹn?
- huong dan quan ly thong tin lich hen?
- hd quản lý thông tin lịch hẹn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “Hẹn tái khám” hoặc Chọn “Xử trí khám bệnh”; 3) Nhập thông tin hẹn tái khám; 4) Nhấn “Lưu” để lưu thông tin hẹn tái khám.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý thông tin lịch hẹn; dòng MD 25924, trang module 1437

### FAQ-416 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Cấp giấy chứng sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cấp giấy chứng sinh?
- huong dan cap giay chung sinh?
- hd cấp giấy chứng sinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) 16.72.2. Mô tả các thành phần trên chức năng; + - 1. Cấu hình nghiệp vụ thiết lập trong chức năng.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Cấp giấy chứng sinh; dòng MD 25980, trang module 1437

### FAQ-417 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Nghỉ hưởng bảo hiểm xã hội

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nghỉ hưởng bảo hiểm xã hội?
- huong dan nghi huong bao hiem xa hoi?
- hd nghỉ hưởng bảo hiểm xã hội?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nghỉ hưởng bảo hiểm xã hội” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Nghỉ hưởng bảo hiểm xã hội; dòng MD 26109, trang module 1437

### FAQ-418 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Nghỉ dưỡng thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nghỉ dưỡng thai?
- huong dan nghi duong thai?
- hd nghỉ dưỡng thai?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Nghỉ dưỡng thai” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Nghỉ dưỡng thai; dòng MD 26286, trang module 1437

### FAQ-419 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tạo phiếu đình chỉ thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu đình chỉ thai?
- huong dan tao phieu dinh chi thai?
- hd tạo phiếu đình chỉ thai?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khi mới chọn option Đình chỉ thai để vào giao diện sẽ hiển thị xác nhận Lưu ý: Bệnh nhân có chẩn đoán thuộc nhóm thai kỳ/sản khoa (O00–O99). Bạn có muốn tiếp tục không?. Xác nhận có sẽ vào form để thao tác, trái lại thì không vào form; 2) Nhập/chọn thông tin; 3) Lưu hoặc dùng phim F4; 4) Xóa nếu muốn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tạo phiếu đình chỉ thai; dòng MD 26348, trang module 1437

### FAQ-420 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Chỉ định phác đồ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định phác đồ điều trị?
- huong dan chi dinh phac do dieu tri?
- hd chỉ định phác đồ đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chỉ định phác đồ điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Chỉ định phác đồ điều trị; dòng MD 26379, trang module 1437

### FAQ-421 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí điều trị?
- huong dan xu tri dieu tri?
- hd xử trí đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí ra viện cho bệnh nhân; 3) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 4) Người dùng điền thông tin hẹn khám cho bệnh nhân; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị; dòng MD 26381, trang module 1437

### FAQ-422 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Thông tin tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin tử vong?
- huong dan thong tin tu vong?
- hd thông tin tử vong?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Điều trị ngoại trú; 2) Chọn BN -> Nhấn Điều trị; 3) Vào menu Khác/Thông tin tử vong; 4) Nhập thông tin tử vong; 5) Trường hợp người dùng muốn nhập biên bản kiểm điểm tử vong thì check chọn trường Biên bản kiểm điểm tử vong để hiện phần nhập biên bảm kiểm điểm.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Thông tin tử vong; dòng MD 26716, trang module 1437

### FAQ-423 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Chuyển viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển viện?
- huong dan chuyen vien?
- hd chuyển viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chuyển viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Chuyển viện; dòng MD 26851, trang module 1437

### FAQ-424 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Diễn biến bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn diễn biến bệnh?
- huong dan dien bien benh?
- hd diễn biến bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Hiển thị danh sách diễn biến đã ghi; 2) Thêm mới diễn biến; Nhấn Thêm mới; Nhập; 3) Lưu dữ liệu; Nhấn Lưu (F4); Hệ thống; 4) Sửa / Xóa; Chọn bản ghi; Nhấn Sửa hoặc Xóa; Nội dung phải phản ánh đúng diễn biến lâm sàng; Có thể ghi nhiều lần trong ngày.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Diễn biến bệnh; dòng MD 26891, trang module 1437

### FAQ-425 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Lịch sử bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử bệnh nhân?
- huong dan lich su benh nhan?
- hd lịch sử bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Khởi tạo màn hình; Người dùng chọn bệnh nhân; Hệ thống tải toàn bộ lịch sử khám chữa bệnh; 2) Xem danh sách lịch sử; Hiển thị danh sách các lần khám; Cho phép cuộn, tìm kiếm; 3) Xem chi tiết; Người dùng chọn 1 bản ghi; Hệ thống hiển thị:; Màn hình chỉ dùng để tra cứu, không nhập liệu; Dữ liệu được tổng hợp từ nhiều module; Phân quyền người dùng khi truy cập.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Lịch sử bệnh nhân; dòng MD 26934, trang module 1437

### FAQ-426 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định?
- huong dan ds phieu da chi dinh?
- hd ds phiếu đã chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN -> Nhấn “Bắt đầu khám” (đối với BN chờ khám) hoặc nhấn “Khám bệnh” (đối với BN đang khám) hoặc click đúp vào BN; 2) Chọn DS phiếu đã chỉ định -> Chọn tab “Công khám”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định; dòng MD 26972, trang module 1437

### FAQ-427 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Nhập thông tin sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - nhập thông tin sinh thiết?
- huong dan ds phieu da chi dinh - tab xn - nhap thong tin sinh thiet?
- hd ds phiếu đã chỉ định - tab xn - nhập thông tin sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Nhập thông tin sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Nhập thông tin sinh thiết; dòng MD 27615, trang module 1437

### FAQ-428 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Nhập thông tin giải phẫu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - nhập thông tin giải phẫu?
- huong dan ds phieu da chi dinh - tab xn - nhap thong tin giai phau?
- hd ds phiếu đã chỉ định - tab xn - nhập thông tin giải phẫu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Nhập thông tin giải phẫu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Nhập thông tin giải phẫu; dòng MD 27705, trang module 1437

### FAQ-429 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq sinh thiết?
- huong dan ds phieu da chi dinh - tab xn - xem kq sinh thiet?
- hd ds phiếu đã chỉ định - tab xn - xem kq sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ sinh thiết; dòng MD 27795, trang module 1437

### FAQ-430 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ giải phẫu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq giải phẫu?
- huong dan ds phieu da chi dinh - tab xn - xem kq giai phau?
- hd ds phiếu đã chỉ định - tab xn - xem kq giải phẫu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ giải phẫu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ giải phẫu; dòng MD 27838, trang module 1437

### FAQ-431 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ soi đờm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq soi đờm?
- huong dan ds phieu da chi dinh - tab xn - xem kq soi dom?
- hd ds phiếu đã chỉ định - tab xn - xem kq soi đờm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ soi đờm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ soi đờm; dòng MD 27881, trang module 1437

### FAQ-432 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ kháng RMP Xpert

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq kháng rmp xpert?
- huong dan ds phieu da chi dinh - tab xn - xem kq khang rmp xpert?
- hd ds phiếu đã chỉ định - tab xn - xem kq kháng rmp xpert?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ kháng RMP Xpert” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ kháng RMP Xpert; dòng MD 27921, trang module 1437

### FAQ-433 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ vi khuẩn lao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq vi khuẩn lao?
- huong dan ds phieu da chi dinh - tab xn - xem kq vi khuan lao?
- hd ds phiếu đã chỉ định - tab xn - xem kq vi khuẩn lao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ vi khuẩn lao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ vi khuẩn lao; dòng MD 27942, trang module 1437

### FAQ-434 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ kháng sinh đồ ngoài lao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq kháng sinh đồ ngoài lao?
- huong dan ds phieu da chi dinh - tab xn - xem kq khang sinh do ngoai lao?
- hd ds phiếu đã chỉ định - tab xn - xem kq kháng sinh đồ ngoài lao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ kháng sinh đồ ngoài lao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ kháng sinh đồ ngoài lao; dòng MD 27963, trang module 1437

### FAQ-435 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ nhuộm phiến đồ Papanicolaou

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq nhuộm phiến đồ papanicolaou?
- huong dan ds phieu da chi dinh - tab xn - xem kq nhuom phien do papanicolaou?
- hd ds phiếu đã chỉ định - tab xn - xem kq nhuộm phiến đồ papanicolaou?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ nhuộm phiến đồ Papanicolaou” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ nhuộm phiến đồ Papanicolaou; dòng MD 27986, trang module 1437

### FAQ-436 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab XN - Xem KQ XN PAP SMEAR

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab xn - xem kq xn pap smear?
- huong dan ds phieu da chi dinh - tab xn - xem kq xn pap smear?
- hd ds phiếu đã chỉ định - tab xn - xem kq xn pap smear?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab XN - Xem KQ XN PAP SMEAR” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab XN - Xem KQ XN PAP SMEAR; dòng MD 28007, trang module 1437

### FAQ-437 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab CĐHA - Nhập thông tin sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab cđha - nhập thông tin sinh thiết?
- huong dan ds phieu da chi dinh - tab cdha - nhap thong tin sinh thiet?
- hd ds phiếu đã chỉ định - tab cđha - nhập thông tin sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab CĐHA - Nhập thông tin sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab CĐHA - Nhập thông tin sinh thiết; dòng MD 28028, trang module 1437

### FAQ-438 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab CĐHA - Bảng tầm soát chụp MRI

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab cđha - bảng tầm soát chụp mri?
- huong dan ds phieu da chi dinh - tab cdha - bang tam soat chup mri?
- hd ds phiếu đã chỉ định - tab cđha - bảng tầm soát chụp mri?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab CĐHA - Bảng tầm soát chụp MRI” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab CĐHA - Bảng tầm soát chụp MRI; dòng MD 28071, trang module 1437

### FAQ-439 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Phiếu điều trị VLTL

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - phiếu điều trị vltl?
- huong dan ds phieu da chi dinh - tab pttt - phieu dieu tri vltl?
- hd ds phiếu đã chỉ định - tab pttt - phiếu đt vltl?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Phiếu điều trị VLTL” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Phiếu điều trị VLTL; dòng MD 28078, trang module 1437

### FAQ-440 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Cập nhật PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - cập nhật pttt?
- huong dan ds phieu da chi dinh - tab pttt - cap nhat pttt?
- hd ds phiếu đã chỉ định - tab pttt - cập nhật pttt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Cập nhật PTTT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Cập nhật PTTT; dòng MD 28080, trang module 1437

### FAQ-441 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Cập nhật nhiều PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - cập nhật nhiều pttt?
- huong dan ds phieu da chi dinh - tab pttt - cap nhat nhieu pttt?
- hd ds phiếu đã chỉ định - tab pttt - cập nhật nhiều pttt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Điều trị nội trú”; 2) Chọn BN/ Chọn menu “DS phiếu đã chỉ định”/ Chọn tab PTTT; 3) Chọn phiếu/ Chọn dịch vụ/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật nhiều phiếu PTTT”; 4) Nhập các thông tin còn thiếu; 5) Nhấn “Cập nhật” để lưu kết quả thực hiện PTTT.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Cập nhật nhiều PTTT; dòng MD 28084, trang module 1437

### FAQ-442 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Đổi dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - đổi dịch vụ?
- huong dan ds phieu da chi dinh - tab pttt - doi dich vu?
- hd ds phiếu đã chỉ định - tab pttt - đổi dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Đổi dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Đổi dịch vụ; dòng MD 28116, trang module 1437

### FAQ-443 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Phân tỷ lệ BS thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - phân tỷ lệ bs thực hiện?
- huong dan ds phieu da chi dinh - tab pttt - phan ty le bs thuc hien?
- hd ds phiếu đã chỉ định - tab pttt - phân tỷ lệ bs thực hiện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Điều trị nội trú”; 2) Chọn BN/ Chọn menu “DS phiếu đã chỉ định”/ Chọn tab PTTT; 3) Chọn phiếu/ Chọn dịch vụ/ Chọn thao tác trên dịch vụ/ Nhấn “Phân tỷ lệ BS thực hiện”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Phân tỷ lệ BS thực hiện; dòng MD 28120, trang module 1437

### FAQ-444 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Chuyển loại PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - chuyển loại pttt?
- huong dan ds phieu da chi dinh - tab pttt - chuyen loai pttt?
- hd ds phiếu đã chỉ định - tab pttt - chuyển loại pttt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Chuyển loại PTTT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Chuyển loại PTTT; dòng MD 28142, trang module 1437

### FAQ-445 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu thực hiện PHCN

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - tạo phiếu thực hiện phcn?
- huong dan ds phieu da chi dinh - tab pttt - tao phieu thuc hien phcn?
- hd ds phiếu đã chỉ định - tab pttt - tạo phiếu thực hiện phcn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu thực hiện PHCN” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu thực hiện PHCN; dòng MD 28166, trang module 1437

### FAQ-446 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu TVT đi kèm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - tạo phiếu tvt đi kèm?
- huong dan ds phieu da chi dinh - tab pttt - tao phieu tvt di kem?
- hd ds phiếu đã chỉ định - tab pttt - tạo phiếu tvt đi kèm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu TVT đi kèm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu TVT đi kèm; dòng MD 28198, trang module 1437

### FAQ-447 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - DS phiếu TVT đi kèm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - ds phiếu tvt đi kèm?
- huong dan ds phieu da chi dinh - tab pttt - ds phieu tvt di kem?
- hd ds phiếu đã chỉ định - tab pttt - ds phiếu tvt đi kèm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - DS phiếu TVT đi kèm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - DS phiếu TVT đi kèm; dòng MD 28293, trang module 1437

### FAQ-448 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu phụ thu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - tạo phiếu phụ thu?
- huong dan ds phieu da chi dinh - tab pttt - tao phieu phu thu?
- hd ds phiếu đã chỉ định - tab pttt - tạo phiếu phụ thu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu phụ thu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Tạo phiếu phụ thu; dòng MD 28354, trang module 1437

### FAQ-449 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - DS phiếu phụ thu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - ds phiếu phụ thu?
- huong dan ds phieu da chi dinh - tab pttt - ds phieu phu thu?
- hd ds phiếu đã chỉ định - tab pttt - ds phiếu phụ thu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - DS phiếu phụ thu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - DS phiếu phụ thu; dòng MD 28486, trang module 1437

### FAQ-450 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab PTTT - Chuẩn bị trước mổ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab pttt - chuẩn bị trước mổ?
- huong dan ds phieu da chi dinh - tab pttt - chuan bi truoc mo?
- hd ds phiếu đã chỉ định - tab pttt - chuẩn bị trước mổ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab PTTT - Chuẩn bị trước mổ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab PTTT - Chuẩn bị trước mổ; dòng MD 28512, trang module 1437

### FAQ-451 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab Giường - Miễn giảm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab giường - miễn giảm?
- huong dan ds phieu da chi dinh - tab giuong - mien giam?
- hd ds phiếu đã chỉ định - tab giường - miễn giảm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab Giường - Miễn giảm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab Giường - Miễn giảm; dòng MD 28544, trang module 1437

### FAQ-452 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định - Tab Giường - DS Miễn giảm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds phiếu đã chỉ định - tab giường - ds miễn giảm?
- huong dan ds phieu da chi dinh - tab giuong - ds mien giam?
- hd ds phiếu đã chỉ định - tab giường - ds miễn giảm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “DS phiếu đã chỉ định - Tab Giường - DS Miễn giảm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định - Tab Giường - DS Miễn giảm; dòng MD 28546, trang module 1437

### FAQ-453 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý trả thuốc /Tạo phiếu trả thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý trả thuốc /tạo phiếu trả thuốc, vật tư?
- huong dan quan ly tra thuoc /tao phieu tra thuoc, vat tu?
- hd quản lý trả thuốc /tạo phiếu trả thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý trả thuốc /Tạo phiếu trả thuốc, vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý trả thuốc /Tạo phiếu trả thuốc, vật tư; dòng MD 28548, trang module 1437

### FAQ-454 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Bổ sung, hoàn trả thuốc, vật tư tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bổ sung, hoàn trả thuốc, vật tư tủ trực?
- huong dan bo sung, hoan tra thuoc, vat tu tu truc?
- hd bổ sung, hoàn trả thuốc, vật tư tủ trực?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Bổ sung, hoàn trả thuốc, vật tư tủ trực, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Bổ sung, hoàn trả thuốc, vật tư tủ trực; dòng MD 28630, trang module 2348

### FAQ-455 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Quản lý phiếu lĩnh thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu lĩnh thuốc, vật tư?
- huong dan quan ly phieu linh thuoc, vat tu?
- hd quản lý phiếu lĩnh thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu lĩnh thuốc, vật tư, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Quản lý phiếu lĩnh thuốc, vật tư; dòng MD 28746, trang module 2348

### FAQ-456 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phiếu lĩnh thuốc, vật tư bù tủ trực?
- huong dan quan ly phieu linh thuoc, vat tu bu tu truc?
- hd quản lý phiếu lĩnh thuốc, vật tư bù tủ trực?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực; dòng MD 28831, trang module 2348

### FAQ-457 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Tổng hợp phiếu trả thuốc, vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tổng hợp phiếu trả thuốc, vật tư?
- huong dan tong hop phieu tra thuoc, vat tu?
- hd tổng hợp phiếu trả thuốc, vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu trả thuốc, vật tư tủ trực, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Tổng hợp phiếu trả thuốc, vật tư; dòng MD 28916, trang module 2348

### FAQ-458 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Tổng hợp phiếu trả thuốc, vật tư tủ trực

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tổng hợp phiếu trả thuốc, vật tư tủ trực?
- huong dan tong hop phieu tra thuoc, vat tu tu truc?
- hd tổng hợp phiếu trả thuốc, vật tư tủ trực?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu trả thuốc, vật tư tủ trực, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Tổng hợp phiếu trả thuốc, vật tư tủ trực; dòng MD 29001, trang module 2348

### FAQ-459 — QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH — Quản lý giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý giường?
- huong dan quan ly giuong?
- hd quản lý giường?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý giường” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH > Quản lý giường; dòng MD 29088, trang module 2367

### FAQ-460 — QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH — Thêm mới, sửa giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm mới, sửa giường?
- huong dan them moi, sua giuong?
- hd thêm mới, sửa giường?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Thêm giường; 2) Nhấn “Thêm giường” để mở form thêm giường; 3) Nhập thông tin giường; 4) Nhấn “Lưu” để lưu giường vào hệ thống; 5) Sửa giường.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH > Thêm mới, sửa giường; dòng MD 29106, trang module 2367

### FAQ-461 — QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH — Xếp giường cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xếp giường cho bệnh nhân?
- huong dan xep giuong cho benh nhan?
- hd xếp giường cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xếp giường cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH > Xếp giường cho bệnh nhân; dòng MD 29143, trang module 2367

### FAQ-462 — QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH — Chuyển phòng cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chuyển phòng cho bệnh nhân?
- huong dan chuyen phong cho benh nhan?
- hd chuyển phòng cho bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chuyển phòng cho bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH > Chuyển phòng cho bệnh nhân; dòng MD 29179, trang module 2367

### FAQ-463 — QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH — Kê giường

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kê giường?
- huong dan ke giuong?
- hd kê giường?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kê giường” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ PHÒNG BỆNH, GIƯỜNG BỆNH > Kê giường; dòng MD 29183, trang module 2367

### FAQ-464 — QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN — Đặt suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đặt suất ăn?
- huong dan dat suat an?
- hd đặt suất ăn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn BN trong danh sách bệnh nhân; 3) Nhập thông tin phiếu suất ăn; 4) Nhấn để thực hiện tạo phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN > Đặt suất ăn; dòng MD 29189, trang module 2376

### FAQ-465 — QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN — Nhà ăn chốt suất ăn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhà ăn chốt suất ăn?
- huong dan nha an chot suat an?
- hd nhà ăn chốt suất ăn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn danh sách suất ăn bệnh nhân; 3) Nhấn “Chốt SA” để chốt suất ăn, hoặc nhấn “Hủy chốt” để hủy chốt suất ăn.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN > Nhà ăn chốt suất ăn; dòng MD 29230, trang module 2376

### FAQ-466 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Tra cứu thông tin Ký số/ Ký điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tra cứu thông tin ký số/ ký điện tử?
- huong dan tra cuu thong tin ky so/ ky dien tu?
- hd tra cứu thông tin ký số/ ký điện tử?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Tra cứu thông tin Ký số/ Ký điện tử” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Tra cứu thông tin Ký số/ Ký điện tử; dòng MD 29563, trang module 2406

### FAQ-467 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký và trình Ký số/ Ký điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký và trình ký số/ ký điện tử?
- huong dan ky va trinh ky so/ ky dien tu?
- hd ký và trình ký số/ ký điện tử?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký và trình Ký số/ Ký điện tử” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký và trình Ký số/ Ký điện tử; dòng MD 29567, trang module 2406

### FAQ-468 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Quản lý Ký số/ Ký điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý ký số/ ký điện tử?
- huong dan quan ly ky so/ ky dien tu?
- hd quản lý ký số/ ký điện tử?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý Ký số/ Ký điện tử” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Quản lý Ký số/ Ký điện tử; dòng MD 29584, trang module 2406

### FAQ-469 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Quản lý file đính kèm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý file đính kèm?
- huong dan quan ly file dinh kem?
- hd quản lý file đính kèm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý file đính kèm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Quản lý file đính kèm; dòng MD 29590, trang module 2406

### FAQ-470 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký số file đính kèm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký số file đính kèm?
- huong dan ky so file dinh kem?
- hd ký số file đính kèm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký số file đính kèm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký số file đính kèm; dòng MD 29608, trang module 2406

### FAQ-471 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Xem thông tin trình ký

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem thông tin trình ký?
- huong dan xem thong tin trinh ky?
- hd xem thông tin trình ký?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xem thông tin trình ký” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Xem thông tin trình ký; dòng MD 29675, trang module 2406

### FAQ-472 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Xuất file PDF HSBA đã ký

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất file pdf hsba đã ký?
- huong dan xuat file pdf hsba da ky?
- hd xuất file pdf hsba đã ký?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xuất file PDF HSBA đã ký” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Xuất file PDF HSBA đã ký; dòng MD 29751, trang module 2406

### FAQ-473 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Xem HSBA trên EMR

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem hsba trên emr?
- huong dan xem hsba tren emr?
- hd xem hsba trên emr?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xem HSBA trên EMR” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Xem HSBA trên EMR; dòng MD 29818, trang module 2406

### FAQ-474 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Xem lịch sử điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem lịch sử điều trị?
- huong dan xem lich su dieu tri?
- hd xem lịch sử đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Xem lịch sử điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Xem lịch sử điều trị; dòng MD 29833, trang module 2406

### FAQ-475 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký lãnh đạo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký lãnh đạo?
- huong dan ky lanh dao?
- hd ký lãnh đạo?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký lãnh đạo” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký lãnh đạo; dòng MD 29849, trang module 2406

### FAQ-476 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Theo dõi lưu trữ emr/theo-doi-luu-tru

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn theo dõi lưu trữ emr/theo-doi-luu-tru?
- huong dan theo doi luu tru emr/theo-doi-luu-tru?
- hd theo dõi lưu trữ emr/theo-doi-luu-tru?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Theo dõi lưu trữ emr/theo-doi-luu-tru” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Theo dõi lưu trữ emr/theo-doi-luu-tru; dòng MD 29896, trang module 2406

### FAQ-477 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Kết xuất emr/ket-xuat

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết xuất emr/ket-xuat?
- huong dan ket xuat emr/ket-xuat?
- hd kết xuất emr/ket-xuat?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kết xuất emr/ket-xuat” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Kết xuất emr/ket-xuat; dòng MD 29903, trang module 2406

### FAQ-478 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Ngoại trú Tai mũi họng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú tai mũi họng?
- huong dan benh an ngoai tru tai mui hong?
- hd bệnh án ngoại trú tai mũi họng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Ngoại trú Tai mũi họng; dòng MD 29940, trang module 2406

### FAQ-479 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Ngoại trú Răng hàm mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú răng hàm mặt?
- huong dan benh an ngoai tru rang ham mat?
- hd bệnh án ngoại trú răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Ngoại trú Răng hàm mặt; dòng MD 30022, trang module 2406

### FAQ-480 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Ngoại trú Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú y học cổ truyền?
- huong dan benh an ngoai tru y hoc co truyen?
- hd bệnh án ngoại trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Ngoại trú Y học cổ truyền; dòng MD 30104, trang module 2406

### FAQ-481 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án ngoại trú phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú phục hồi chức năng?
- huong dan benh an ngoai tru phuc hoi chuc nang?
- hd bệnh án ngoại trú phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án ngoại trú phục hồi chức năng; dòng MD 30186, trang module 2406

### FAQ-482 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú?
- huong dan benh an ngoai tru?
- hd bệnh án ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Ngoại trú; dòng MD 30268, trang module 2406

### FAQ-483 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án nội khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội khoa?
- huong dan benh an noi khoa?
- hd bệnh án nội khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án nội khoa; dòng MD 30350, trang module 2406

### FAQ-484 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án nhi khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nhi khoa?
- huong dan benh an nhi khoa?
- hd bệnh án nhi khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án nhi khoa; dòng MD 30432, trang module 2406

### FAQ-485 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án ngoại khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại khoa?
- huong dan benh an ngoai khoa?
- hd bệnh án ngoại khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án ngoại khoa; dòng MD 30514, trang module 2406

### FAQ-486 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án sản khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án sản khoa?
- huong dan benh an san khoa?
- hd bệnh án sản khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án sản khoa; dòng MD 30596, trang module 2406

### FAQ-487 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án phụ khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phụ khoa?
- huong dan benh an phu khoa?
- hd bệnh án phụ khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án phụ khoa; dòng MD 30678, trang module 2406

### FAQ-488 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án truyền nhiễm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án truyền nhiễm?
- huong dan benh an truyen nhiem?
- hd bệnh án truyền nhiễm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án truyền nhiễm; dòng MD 30760, trang module 2406

### FAQ-489 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án tâm thần

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án tâm thần?
- huong dan benh an tam than?
- hd bệnh án tâm thần?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án tâm thần; dòng MD 30842, trang module 2406

### FAQ-490 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án thần kinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án thần kinh?
- huong dan benh an than kinh?
- hd bệnh án thần kinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án thần kinh; dòng MD 30924, trang module 2406

### FAQ-491 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án tai mũi họng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án tai mũi họng?
- huong dan benh an tai mui hong?
- hd bệnh án tai mũi họng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án tai mũi họng; dòng MD 31006, trang module 2406

### FAQ-492 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án răng hàm mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án răng hàm mặt?
- huong dan benh an rang ham mat?
- hd bệnh án răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án răng hàm mặt; dòng MD 31088, trang module 2406

### FAQ-493 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án mắt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt?
- huong dan benh an mat?
- hd bệnh án mắt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án mắt; dòng MD 31170, trang module 2406

### FAQ-494 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Chấn thương mắt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chấn thương mắt?
- huong dan benh an chan thuong mat?
- hd bệnh án chấn thương mắt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Chấn thương mắt; dòng MD 31252, trang module 2406

### FAQ-495 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án đáy mắt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án đáy mắt?
- huong dan benh an day mat?
- hd bệnh án đáy mắt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án đáy mắt; dòng MD 31334, trang module 2406

### FAQ-496 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án mắt bán phần trước

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt bán phần trước?
- huong dan benh an mat ban phan truoc?
- hd bệnh án mắt bán phần trước?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án mắt bán phần trước; dòng MD 31416, trang module 2406

### FAQ-497 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Glocom

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án glocom?
- huong dan benh an glocom?
- hd bệnh án glocom?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Glocom; dòng MD 31498, trang module 2406

### FAQ-498 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án mắt lác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt lác?
- huong dan benh an mat lac?
- hd bệnh án mắt lác?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án mắt lác; dòng MD 31580, trang module 2406

### FAQ-499 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án mắt trẻ em

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án mắt trẻ em?
- huong dan benh an mat tre em?
- hd bệnh án mắt trẻ em?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án mắt trẻ em; dòng MD 31662, trang module 2406

### FAQ-500 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Nội trú Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội trú y học cổ truyền?
- huong dan benh an noi tru y hoc co truyen?
- hd bệnh án nội trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Nội trú Y học cổ truyền; dòng MD 31744, trang module 2406

### FAQ-501 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Nội trú Nhi Y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án nội trú nhi y học cổ truyền?
- huong dan benh an noi tru nhi y hoc co truyen?
- hd bệnh án nội trú nhi y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Nội trú Nhi Y học cổ truyền; dòng MD 31826, trang module 2406

### FAQ-502 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Ung Bướu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ung bướu?
- huong dan benh an ung buou?
- hd bệnh án ung bướu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Ung Bướu; dòng MD 31908, trang module 2406

### FAQ-503 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án chân tay miệng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án chân tay miệng?
- huong dan benh an chan tay mieng?
- hd bệnh án chân tay miệng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án chân tay miệng; dòng MD 31990, trang module 2406

### FAQ-504 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Sơ Sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án sơ sinh?
- huong dan benh an so sinh?
- hd bệnh án sơ sinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Sơ Sinh; dòng MD 32072, trang module 2406

### FAQ-505 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án phục hồi chức năng nhi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phục hồi chức năng nhi?
- huong dan benh an phuc hoi chuc nang nhi?
- hd bệnh án phục hồi chức năng nhi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án phục hồi chức năng nhi; dòng MD 32154, trang module 2406

### FAQ-506 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án phục hồi chức năng?
- huong dan benh an phuc hoi chuc nang?
- hd bệnh án phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án phục hồi chức năng; dòng MD 32236, trang module 2406

### FAQ-507 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án da liễu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án da liễu?
- huong dan benh an da lieu?
- hd bệnh án da liễu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án da liễu; dòng MD 32318, trang module 2406

### FAQ-508 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Huyết học - Truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án huyết học - truyền máu?
- huong dan benh an huyet hoc - truyen mau?
- hd bệnh án huyết học - truyền máu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Huyết học - Truyền máu; dòng MD 32400, trang module 2406

### FAQ-509 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bệnh án Bỏng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án bỏng?
- huong dan benh an bong?
- hd bệnh án bỏng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bệnh án Bỏng; dòng MD 32482, trang module 2406

### FAQ-510 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu đăng ký khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu đăng ký khám bệnh?
- huong dan phieu dang ky kham benh?
- hd phiếu đăng ký khám bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu đăng ký khám bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu đăng ký khám bệnh; dòng MD 32564, trang module 2406

### FAQ-511 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản hội chẩn trước phẫu thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản hội chẩn trước phẫu thuật?
- huong dan bien ban hoi chan truoc phau thuat?
- hd biên bản hội chẩn trước phẫu thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản hội chẩn trước phẫu thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản hội chẩn trước phẫu thuật; dòng MD 32566, trang module 2406

### FAQ-512 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu cam kết điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu cam kết điều trị?
- huong dan phieu cam ket dieu tri?
- hd phiếu cam kết đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu cam kết điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu cam kết điều trị; dòng MD 32568, trang module 2406

### FAQ-513 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu lọc máu - HDF

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lọc máu - hdf?
- huong dan phieu loc mau - hdf?
- hd phiếu lọc máu - hdf?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu lọc máu - HDF” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu lọc máu - HDF; dòng MD 32570, trang module 2406

### FAQ-514 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khám và chỉ định phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khám và chỉ định phục hồi chức năng?
- huong dan phieu kham va chi dinh phuc hoi chuc nang?
- hd phiếu khám và chỉ định phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu khám và chỉ định phục hồi chức năng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khám và chỉ định phục hồi chức năng; dòng MD 32572, trang module 2406

### FAQ-515 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu lượng giá hoạt động chức năng và sự tham gia

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lượng giá hoạt động chức năng và sự tham gia?
- huong dan phieu luong gia hoat dong chuc nang va su tham gia?
- hd phiếu lượng giá hoạt động chức năng và sự tham gia?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu lượng giá hoạt động chức năng và sự tham gia” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu lượng giá hoạt động chức năng và sự tham gia; dòng MD 32574, trang module 2406

### FAQ-516 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kiểm tiêm chủng đối với trẻ sơ sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kiểm tiêm chủng đối với trẻ sơ sinh?
- huong dan bang kiem tiem chung doi voi tre so sinh?
- hd bảng kiểm tiêm chủng đối với trẻ sơ sinh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kiểm tiêm chủng đối với trẻ sơ sinh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kiểm tiêm chủng đối với trẻ sơ sinh; dòng MD 32576, trang module 2406

### FAQ-517 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi thủ thuật?
- huong dan phieu theo doi thu thuat?
- hd phiếu theo dõi thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi thủ thuật; dòng MD 32578, trang module 2406

### FAQ-518 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi bệnh nhân lọc máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi bệnh nhân lọc máu?
- huong dan phieu theo doi benh nhan loc mau?
- hd phiếu theo dõi bn lọc máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi bệnh nhân lọc máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi bệnh nhân lọc máu; dòng MD 32580, trang module 2406

### FAQ-519 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tờ điều trị?
- huong dan to dieu tri?
- hd tờ đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Danh sách phiếu/ Phiếu điều trị; 4) Nhấn “Thêm”; 5) Nhập thông tin và nhấn “Lưu và ký số” để ký.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Tờ điều trị; dòng MD 32582, trang module 2406

### FAQ-520 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu vật tư?
- huong dan phieu vat tu?
- hd phiếu vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu vật tư; dòng MD 32622, trang module 2406

### FAQ-521 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi dị ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi dị ứng thuốc?
- huong dan phieu theo doi di ung thuoc?
- hd phiếu theo dõi dị ứng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Danh sách phiếu/ Phiếu dị ứng thuốc; 4) Chọn phiếu thuốc; 5) Nhấn “Xem và ký số” để ký.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi dị ứng thuốc; dòng MD 32626, trang module 2406

### FAQ-522 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khai thác tiền sử dị ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khai thác tiền sử dị ứng?
- huong dan phieu khai thac tien su di ung?
- hd phiếu khai thác tiền sử dị ứng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Nhấn đúp vào BN; 3) Nhấn menu Điều trị/ Tạo phiếu khai thác tiền sử dị ứng; 4) Chọn phiếu thuốc hoặc nhấn “Thêm” và điền thông tin; 5) Nhấn “Lưu và ký số” hoặc “Xem và ký số” để ký.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khai thác tiền sử dị ứng; dòng MD 32672, trang module 2406

### FAQ-523 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu sơ kết điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu sơ kết điều trị?
- huong dan phieu so ket dieu tri?
- hd phiếu sơ kết đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án/ Sơ kết điều trị; 4) Chọn phiếu sơ kết hoặc nhấn “Nhập mới” và điền thông tin; 5) Nhấn “Ký số và in” để ký.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu sơ kết điều trị; dòng MD 32716, trang module 2406

### FAQ-524 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bản tóm tắt bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bản tóm tắt bệnh án?
- huong dan ban tom tat benh an?
- hd bản tóm tắt bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhấn nút “Mở BADN”; 5) Chọn loại BA và nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bản tóm tắt bệnh án; dòng MD 32758, trang module 2406

### FAQ-525 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu hẹn khám ra viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu hẹn khám ra viện?
- huong dan phieu hen kham ra vien?
- hd phiếu hẹn khám ra viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Khác/ Hẹn tái khám; 4) Nhập thông tin và nhấn “Lưu và ký số”; 5) Các nghiệp vụ khác:; Lưu: Lưu thông tin phiếu hẹn; In: In phiếu hẹn tái khám cho bệnh nhân; Xem và ký số: Xem lại nội dung và thực hiện ký số đối với phiếu chưa ký; Xóa: Xóa phiếu hẹn khi chưa thực hiện ký số; + - 1. Điều trị ngoại trú; + - 1. Điều trị nội trú.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu hẹn khám ra viện; dòng MD 32800, trang module 2406

### FAQ-526 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy nghỉ hưởng BHXH

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy nghỉ hưởng bhxh?
- huong dan giay nghi huong bhxh?
- hd giấy nghỉ hưởng bhxh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Danh sách phiếu/ Nghỉ hưởng BHYT; 4) Nhập thông tin và nhấn “Lưu và ký số” để ký; 5) Các nghiệp vụ khác:; In ấn: Thực hiện in giấy nghỉ BHXH theo mẫu quy định (chức năng chưa phát triển); Lưu: Lưu thông tin giấy nghỉ BHXH; Lưu và in: Lưu và đồng thời in giấy (chức năng chưa phát triển); Xem và ký số: Xem lại nội dung và thực hiện ký số đối với giấy chưa ký.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy nghỉ hưởng BHXH; dòng MD 32840, trang module 2406

### FAQ-527 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu chăm sóc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu chăm sóc?
- huong dan phieu cham soc?
- hd phiếu chăm sóc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu chăm sóc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu chăm sóc; dòng MD 32880, trang module 2406

### FAQ-528 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu truyền dịch?
- huong dan phieu truyen dich?
- hd phiếu truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu truyền dịch; dòng MD 32886, trang module 2406

### FAQ-529 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu truyền máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu truyền máu?
- huong dan phieu truyen mau?
- hd phiếu truyền máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu truyền máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu truyền máu; dòng MD 32888, trang module 2406

### FAQ-530 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy xác nhận bệnh nhân đang nằm viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy xác nhận bệnh nhân đang nằm viện?
- huong dan giay xac nhan benh nhan dang nam vien?
- hd giấy xác nhận bn đang nằm viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy xác nhận bệnh nhân đang nằm viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy xác nhận bệnh nhân đang nằm viện; dòng MD 32894, trang module 2406

### FAQ-531 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy chứng nhận phẫu thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy chứng nhận phẫu thuật?
- huong dan giay chung nhan phau thuat?
- hd giấy chứng nhận phẫu thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy chứng nhận phẫu thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy chứng nhận phẫu thuật; dòng MD 32896, trang module 2406

### FAQ-532 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khám chuyên khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khám chuyên khoa?
- huong dan phieu kham chuyen khoa?
- hd phiếu khám chuyên khoa?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu khám chuyên khoa” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khám chuyên khoa; dòng MD 32898, trang module 2406

### FAQ-533 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khám bệnh vào viện (chung)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khám bệnh vào viện (chung)?
- huong dan phieu kham benh vao vien (chung)?
- hd phiếu khám bệnh vào viện (chung)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám bệnh; 2) Nhấn đúp vào BN; 3) Điền thông tin và nhấn “Lưu và ký số” để ký; 4) Các nghiệp vụ khác:; In khám thai: Thực hiện in phiếu khám thai; Lưu: Lưu thông tin bệnh án; Xem và ký số: Xem lại nội dung và thực hiện ký số phiếu khám; Làm mới: Làm mới dữ liệu trên màn hình hoặc tải lại thông tin gần nhất của bệnh nhân.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khám bệnh vào viện (chung); dòng MD 32900, trang module 2406

### FAQ-534 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khám và theo dõi bệnh nhân lưu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khám và theo dõi bệnh nhân lưu?
- huong dan phieu kham va theo doi benh nhan luu?
- hd phiếu khám và theo dõi bn lưu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu khám và theo dõi bệnh nhân lưu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khám và theo dõi bệnh nhân lưu; dòng MD 32926, trang module 2406

### FAQ-535 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy chuyển viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy chuyển viện?
- huong dan giay chuyen vien?
- hd giấy chuyển viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy chuyển viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy chuyển viện; dòng MD 32928, trang module 2406

### FAQ-536 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu tạm ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu tạm ứng?
- huong dan phieu tam ung?
- hd phiếu tạm ứng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu tạm ứng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu tạm ứng; dòng MD 32930, trang module 2406

### FAQ-537 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy ra viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy ra viện?
- huong dan giay ra vien?
- hd giấy ra viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy ra viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy ra viện; dòng MD 32932, trang module 2406

### FAQ-538 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả siêu âm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả siêu âm?
- huong dan phieu ket qua sieu am?
- hd phiếu kết quả siêu âm?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả siêu âm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả siêu âm; dòng MD 32934, trang module 2406

### FAQ-539 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả xét nghiệm?
- huong dan phieu ket qua xet nghiem?
- hd phiếu kết quả xn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả xét nghiệm; dòng MD 32936, trang module 2406

### FAQ-540 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả Xquang

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả xquang?
- huong dan phieu ket qua xquang?
- hd phiếu kết quả xquang?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả Xquang” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả Xquang; dòng MD 32938, trang module 2406

### FAQ-541 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả chụp cắt lớp vi tính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả chụp cắt lớp vi tính?
- huong dan phieu ket qua chup cat lop vi tinh?
- hd phiếu kết quả chụp cắt lớp vi tính?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả chụp cắt lớp vi tính” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả chụp cắt lớp vi tính; dòng MD 32940, trang module 2406

### FAQ-542 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả chụp cộng hưởng từ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả chụp cộng hưởng từ?
- huong dan phieu ket qua chup cong huong tu?
- hd phiếu kết quả chụp cộng hưởng từ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả chụp cộng hưởng từ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả chụp cộng hưởng từ; dòng MD 32942, trang module 2406

### FAQ-543 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả nội soi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả nội soi?
- huong dan phieu ket qua noi soi?
- hd phiếu kết quả nội soi?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả nội soi” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả nội soi; dòng MD 32944, trang module 2406

### FAQ-544 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả giải phẫu bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả giải phẫu bệnh?
- huong dan phieu ket qua giai phau benh?
- hd phiếu kết quả giải phẫu bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả giải phẫu bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả giải phẫu bệnh; dòng MD 32946, trang module 2406

### FAQ-545 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu kết quả xét nghiệm pep smear

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu kết quả xét nghiệm pep smear?
- huong dan phieu ket qua xet nghiem pep smear?
- hd phiếu kết quả xn pep smear?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu kết quả xét nghiệm pep smear” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu kết quả xét nghiệm pep smear; dòng MD 32948, trang module 2406

### FAQ-546 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy khám chữa bệnh theo yêu cầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy khám chữa bệnh theo yêu cầu?
- huong dan giay kham chua benh theo yeu cau?
- hd giấy khám chữa bệnh theo yêu cầu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy khám chữa bệnh theo yêu cầu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy khám chữa bệnh theo yêu cầu; dòng MD 32950, trang module 2406

### FAQ-547 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy thử phản ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy thử phản ứng thuốc?
- huong dan giay thu phan ung thuoc?
- hd giấy thử phản ứng thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy thử phản ứng thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy thử phản ứng thuốc; dòng MD 32952, trang module 2406

### FAQ-548 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy hội chẩn thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy hội chẩn thuốc?
- huong dan giay hoi chan thuoc?
- hd giấy hội chẩn thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy hội chẩn thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy hội chẩn thuốc; dòng MD 32954, trang module 2406

### FAQ-549 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê thuốc?
- huong dan bien ban kiem ke thuoc?
- hd biên bản kiểm kê thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê thuốc; dòng MD 32956, trang module 2406

### FAQ-550 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê hóa chất?
- huong dan bien ban kiem ke hoa chat?
- hd biên bản kiểm kê hóa chất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê hóa chất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê hóa chất; dòng MD 32958, trang module 2406

### FAQ-551 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê vật tư y tế tiêu hao?
- huong dan bien ban kiem ke vat tu y te tieu hao?
- hd biên bản kiểm kê vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê vật tư y tế tiêu hao; dòng MD 32960, trang module 2406

### FAQ-552 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ?
- huong dan bien ban xac nhan thuoc/hoa chat/vat tu y te mat/hong/vo?
- hd biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ; dòng MD 32962, trang module 2406

### FAQ-553 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao?
- huong dan bien ban thanh ly thuoc, hoat chat, vat tu y te tieu hao?
- hd biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao; dòng MD 32964, trang module 2406

### FAQ-554 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy chứng nhận nghỉ dưỡng thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy chứng nhận nghỉ dưỡng thai?
- huong dan giay chung nhan nghi duong thai?
- hd giấy chứng nhận nghỉ dưỡng thai?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy chứng nhận nghỉ dưỡng thai” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy chứng nhận nghỉ dưỡng thai; dòng MD 32966, trang module 2406

### FAQ-555 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Thẻ kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thẻ kho?
- huong dan the kho?
- hd thẻ kho?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Thẻ kho” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Thẻ kho; dòng MD 32968, trang module 2406

### FAQ-556 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu nhập kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu nhập kho?
- huong dan phieu nhap kho?
- hd phiếu nhập kho?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu nhập kho” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu nhập kho; dòng MD 32970, trang module 2406

### FAQ-557 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xuất kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xuất kho?
- huong dan phieu xuat kho?
- hd phiếu xuất kho?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xuất kho” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xuất kho; dòng MD 32972, trang module 2406

### FAQ-558 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu lĩnh thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lĩnh thuốc?
- huong dan phieu linh thuoc?
- hd phiếu lĩnh thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu lĩnh thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu lĩnh thuốc; dòng MD 32974, trang module 2406

### FAQ-559 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu lĩnh hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lĩnh hóa chất?
- huong dan phieu linh hoa chat?
- hd phiếu lĩnh hóa chất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu lĩnh hóa chất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu lĩnh hóa chất; dòng MD 32976, trang module 2406

### FAQ-560 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu lĩnh vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu lĩnh vật tư y tế tiêu hao?
- huong dan phieu linh vat tu y te tieu hao?
- hd phiếu lĩnh vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu lĩnh vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu lĩnh vật tư y tế tiêu hao; dòng MD 32978, trang module 2406

### FAQ-561 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu trả lại thuốc, hóa chất, vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu trả lại thuốc, hóa chất, vật tư y tế tiêu hao?
- huong dan phieu tra lai thuoc, hoa chat, vat tu y te tieu hao?
- hd phiếu trả lại thuốc, hóa chất, vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu trả lại thuốc, hóa chất, vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu trả lại thuốc, hóa chất, vật tư y tế tiêu hao; dòng MD 32980, trang module 2406

### FAQ-562 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu công khai thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu công khai thuốc?
- huong dan phieu cong khai thuoc?
- hd phiếu công khai thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu công khai thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu công khai thuốc; dòng MD 32982, trang module 2406

### FAQ-563 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu tai nạn thương tích?
- huong dan phieu tai nan thuong tich?
- hd phiếu tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu tai nạn thương tích” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu tai nạn thương tích; dòng MD 32984, trang module 2406

### FAQ-564 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy hẹn khám lại

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy hẹn khám lại?
- huong dan giay hen kham lai?
- hd giấy hẹn khám lại?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy hẹn khám lại” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy hẹn khám lại; dòng MD 32986, trang module 2406

### FAQ-565 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh ngoại trú?
- huong dan bang ke chi phi kham chua benh ngoai tru?
- hd bảng kê chi phí khám chữa bệnh ngoại trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh ngoại trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh ngoại trú; dòng MD 32988, trang module 2406

### FAQ-566 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Đơn thuốc gây nghiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đơn thuốc gây nghiện?
- huong dan don thuoc gay nghien?
- hd đơn thuốc gây nghiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đơn thuốc gây nghiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Đơn thuốc gây nghiện; dòng MD 32990, trang module 2406

### FAQ-567 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Đơn thuốc hướng thần

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đơn thuốc hướng thần?
- huong dan don thuoc huong than?
- hd đơn thuốc hướng thần?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đơn thuốc hướng thần” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Đơn thuốc hướng thần; dòng MD 32992, trang module 2406

### FAQ-568 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Đơn thuốc BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đơn thuốc bhyt?
- huong dan don thuoc bhyt?
- hd đơn thuốc bhyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đơn thuốc BHYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Đơn thuốc BHYT; dòng MD 32994, trang module 2406

### FAQ-569 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Đơn thuốc đông Y

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đơn thuốc đông y?
- huong dan don thuoc dong y?
- hd đơn thuốc đông y?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đơn thuốc đông Y” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Đơn thuốc đông Y; dòng MD 32996, trang module 2406

### FAQ-570 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy chứng nhận tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy chứng nhận tai nạn thương tích?
- huong dan giay chung nhan tai nan thuong tich?
- hd giấy chứng nhận tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy chứng nhận tai nạn thương tích” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy chứng nhận tai nạn thương tích; dòng MD 32998, trang module 2406

### FAQ-571 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật/ thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật/ thủ thuật?
- huong dan phieu phau thuat/ thu thuat?
- hd phiếu phẫu thuật/ thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật/ thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật/ thủ thuật; dòng MD 33000, trang module 2406

### FAQ-572 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Trích biên bản hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn trích biên bản hội chẩn?
- huong dan trich bien ban hoi chan?
- hd trích biên bản hội chẩn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Trích biên bản hội chẩn” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Trích biên bản hội chẩn; dòng MD 33002, trang module 2406

### FAQ-573 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi truyền dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi truyền dịch?
- huong dan phieu theo doi truyen dich?
- hd phiếu theo dõi truyền dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi truyền dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi truyền dịch; dòng MD 33004, trang module 2406

### FAQ-574 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu sơ kết 15 ngày điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu sơ kết 15 ngày điều trị?
- huong dan phieu so ket 15 ngay dieu tri?
- hd phiếu sơ kết 15 ngày đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu sơ kết 15 ngày điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu sơ kết 15 ngày điều trị; dòng MD 33006, trang module 2406

### FAQ-575 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu chiếu/ chụp X-quang

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu chiếu/ chụp x-quang?
- huong dan phieu chieu/ chup x-quang?
- hd phiếu chiếu/ chụp x-quang?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu chiếu/ chụp X-quang” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu chiếu/ chụp X-quang; dòng MD 33008, trang module 2406

### FAQ-576 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu chụp cắt lớp vi tính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu chụp cắt lớp vi tính?
- huong dan phieu chup cat lop vi tinh?
- hd phiếu chụp cắt lớp vi tính?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu chụp cắt lớp vi tính” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu chụp cắt lớp vi tính; dòng MD 33010, trang module 2406

### FAQ-577 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu chụp cộng hưởng từ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu chụp cộng hưởng từ?
- huong dan phieu chup cong huong tu?
- hd phiếu chụp cộng hưởng từ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu chụp cộng hưởng từ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu chụp cộng hưởng từ; dòng MD 33012, trang module 2406

### FAQ-578 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu đo chức năng hô hấp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu đo chức năng hô hấp?
- huong dan phieu do chuc nang ho hap?
- hd phiếu đo chức năng hô hấp?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu đo chức năng hô hấp” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu đo chức năng hô hấp; dòng MD 33014, trang module 2406

### FAQ-579 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm?
- huong dan phieu xet nghiem?
- hd phiếu xn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm; dòng MD 33016, trang module 2406

### FAQ-580 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm Huyết học

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm huyết học?
- huong dan phieu xet nghiem huyet hoc?
- hd phiếu xn huyết học?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm Huyết học” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm Huyết học; dòng MD 33018, trang module 2406

### FAQ-581 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm huyết - tuỷ đồ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm huyết - tuỷ đồ?
- huong dan phieu xet nghiem huyet - tuy do?
- hd phiếu xn huyết - tuỷ đồ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm huyết - tuỷ đồ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm huyết - tuỷ đồ; dòng MD 33020, trang module 2406

### FAQ-582 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm chẩn đoán rối loạn đông cầm máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm chẩn đoán rối loạn đông cầm máu?
- huong dan phieu xet nghiem chan doan roi loan dong cam mau?
- hd phiếu xn chẩn đoán rối loạn đông cầm máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm chẩn đoán rối loạn đông cầm máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm chẩn đoán rối loạn đông cầm máu; dòng MD 33022, trang module 2406

### FAQ-583 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm sinh thiết tuỷ xương

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm sinh thiết tuỷ xương?
- huong dan phieu xet nghiem sinh thiet tuy xuong?
- hd phiếu xn sinh thiết tuỷ xương?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm sinh thiết tuỷ xương” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm sinh thiết tuỷ xương; dòng MD 33024, trang module 2406

### FAQ-584 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm nước dịch

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm nước dịch?
- huong dan phieu xet nghiem nuoc dich?
- hd phiếu xn nước dịch?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm nước dịch” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm nước dịch; dòng MD 33026, trang module 2406

### FAQ-585 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm hoá sinh máu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm hoá sinh máu?
- huong dan phieu xet nghiem hoa sinh mau?
- hd phiếu xn hoá sinh máu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm hoá sinh máu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm hoá sinh máu; dòng MD 33028, trang module 2406

### FAQ-586 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm hoá sinh nước tiểu, phân, dịch chọc dò

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm hoá sinh nước tiểu, phân, dịch chọc dò?
- huong dan phieu xet nghiem hoa sinh nuoc tieu, phan, dich choc do?
- hd phiếu xn hoá sinh nước tiểu, phân, dịch chọc dò?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm hoá sinh nước tiểu, phân, dịch chọc dò” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm hoá sinh nước tiểu, phân, dịch chọc dò; dòng MD 33030, trang module 2406

### FAQ-587 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm vi sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm vi sinh?
- huong dan phieu xet nghiem vi sinh?
- hd phiếu xn vi sinh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm vi sinh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm vi sinh; dòng MD 33032, trang module 2406

### FAQ-588 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Sụp mi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật sụp mi?
- huong dan phieu phau thuat sup mi?
- hd phiếu phẫu thuật sụp mi?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Sụp mi” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Sụp mi; dòng MD 33034, trang module 2406

### FAQ-589 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Lác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật lác?
- huong dan phieu phau thuat lac?
- hd phiếu phẫu thuật lác?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Lác” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Lác; dòng MD 33036, trang module 2406

### FAQ-590 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Glocom

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật glocom?
- huong dan phieu phau thuat glocom?
- hd phiếu phẫu thuật glocom?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Glocom” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Glocom; dòng MD 33038, trang module 2406

### FAQ-591 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Mộng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật mộng?
- huong dan phieu phau thuat mong?
- hd phiếu phẫu thuật mộng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Mộng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Mộng; dòng MD 33040, trang module 2406

### FAQ-592 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Túi lệ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật túi lệ?
- huong dan phieu phau thuat tui le?
- hd phiếu phẫu thuật túi lệ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Túi lệ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Túi lệ; dòng MD 33042, trang module 2406

### FAQ-593 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Sapejko

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật sapejko?
- huong dan phieu phau thuat sapejko?
- hd phiếu phẫu thuật sapejko?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Sapejko” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Sapejko; dòng MD 33044, trang module 2406

### FAQ-594 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu phẫu thuật Thủy tinh thể

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu phẫu thuật thủy tinh thể?
- huong dan phieu phau thuat thuy tinh the?
- hd phiếu phẫu thuật thủy tinh thể?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu phẫu thuật Thủy tinh thể” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu phẫu thuật Thủy tinh thể; dòng MD 33046, trang module 2406

### FAQ-595 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu xét nghiệm giải phẫu bệnh sinh thiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu xét nghiệm giải phẫu bệnh sinh thiết?
- huong dan phieu xet nghiem giai phau benh sinh thiet?
- hd phiếu xn giải phẫu bệnh sinh thiết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu xét nghiệm giải phẫu bệnh sinh thiết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu xét nghiệm giải phẫu bệnh sinh thiết; dòng MD 33048, trang module 2406

### FAQ-596 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Trích biên bản kiểm thảo tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn trích biên bản kiểm thảo tử vong?
- huong dan trich bien ban kiem thao tu vong?
- hd trích biên bản kiểm thảo tử vong?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Trích biên bản kiểm thảo tử vong” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Trích biên bản kiểm thảo tử vong; dòng MD 33050, trang module 2406

### FAQ-597 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy cam kết từ chối sử dụng dịch vụ khám bệnh, chữa bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy cam kết từ chối sử dụng dịch vụ khám bệnh, chữa bệnh?
- huong dan giay cam ket tu choi su dung dich vu kham benh, chua benh?
- hd giấy cam kết từ chối sử dụng dịch vụ khám bệnh, chữa bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy cam kết từ chối sử dụng dịch vụ khám bệnh, chữa bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy cam kết từ chối sử dụng dịch vụ khám bệnh, chữa bệnh; dòng MD 33052, trang module 2406

### FAQ-598 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy cam kết chuyển cơ sở khám bệnh, chữa bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy cam kết chuyển cơ sở khám bệnh, chữa bệnh?
- huong dan giay cam ket chuyen co so kham benh, chua benh?
- hd giấy cam kết chuyển cơ sở khám bệnh, chữa bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy cam kết chuyển cơ sở khám bệnh, chữa bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy cam kết chuyển cơ sở khám bệnh, chữa bệnh; dòng MD 33054, trang module 2406

### FAQ-599 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm thảo tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm thảo tử vong?
- huong dan bien ban kiem thao tu vong?
- hd biên bản kiểm thảo tử vong?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm thảo tử vong” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm thảo tử vong; dòng MD 33056, trang module 2406

### FAQ-600 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu đề nghị tạm ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu đề nghị tạm ứng?
- huong dan phieu de nghi tam ung?
- hd phiếu đề nghị tạm ứng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu đề nghị tạm ứng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu đề nghị tạm ứng; dòng MD 33058, trang module 2406

### FAQ-601 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi dị ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi dị ứng thuốc?
- huong dan phieu theo doi di ung thuoc?
- hd phiếu theo dõi dị ứng thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi dị ứng thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi dị ứng thuốc; dòng MD 33060, trang module 2406

### FAQ-602 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bản tóm tắt bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bản tóm tắt bệnh án?
- huong dan ban tom tat benh an?
- hd bản tóm tắt bệnh án?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bản tóm tắt bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bản tóm tắt bệnh án; dòng MD 33062, trang module 2406

### FAQ-603 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khám bệnh vào viện (chung)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khám bệnh vào viện (chung)?
- huong dan phieu kham benh vao vien (chung)?
- hd phiếu khám bệnh vào viện (chung)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu khám bệnh vào viện (chung)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khám bệnh vào viện (chung); dòng MD 33064, trang module 2406

### FAQ-604 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy khám chữa bệnh theo yêu cầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy khám chữa bệnh theo yêu cầu?
- huong dan giay kham chua benh theo yeu cau?
- hd giấy khám chữa bệnh theo yêu cầu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy khám chữa bệnh theo yêu cầu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy khám chữa bệnh theo yêu cầu; dòng MD 33066, trang module 2406

### FAQ-605 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy thử phản ứng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy thử phản ứng thuốc?
- huong dan giay thu phan ung thuoc?
- hd giấy thử phản ứng thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy thử phản ứng thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy thử phản ứng thuốc; dòng MD 33068, trang module 2406

### FAQ-606 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy hội chẩn thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy hội chẩn thuốc?
- huong dan giay hoi chan thuoc?
- hd giấy hội chẩn thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy hội chẩn thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy hội chẩn thuốc; dòng MD 33070, trang module 2406

### FAQ-607 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê thuốc?
- huong dan bien ban kiem ke thuoc?
- hd biên bản kiểm kê thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê thuốc; dòng MD 33072, trang module 2406

### FAQ-608 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê hóa chất?
- huong dan bien ban kiem ke hoa chat?
- hd biên bản kiểm kê hóa chất?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê hóa chất” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê hóa chất; dòng MD 33074, trang module 2406

### FAQ-609 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản kiểm kê vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản kiểm kê vật tư y tế tiêu hao?
- huong dan bien ban kiem ke vat tu y te tieu hao?
- hd biên bản kiểm kê vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản kiểm kê vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản kiểm kê vật tư y tế tiêu hao; dòng MD 33076, trang module 2406

### FAQ-610 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ?
- huong dan bien ban xac nhan thuoc/hoa chat/vat tu y te mat/hong/vo?
- hd biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản xác nhận thuốc/hóa chất/vật tư y tế mất/hỏng/vỡ; dòng MD 33078, trang module 2406

### FAQ-611 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao?
- huong dan bien ban thanh ly thuoc, hoat chat, vat tu y te tieu hao?
- hd biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Biên bản thanh lý thuốc, hoạt chất, vật tư y tế tiêu hao; dòng MD 33080, trang module 2406

### FAQ-612 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy chứng nhận nghỉ dưỡng thai

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy chứng nhận nghỉ dưỡng thai?
- huong dan giay chung nhan nghi duong thai?
- hd giấy chứng nhận nghỉ dưỡng thai?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy chứng nhận nghỉ dưỡng thai” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy chứng nhận nghỉ dưỡng thai; dòng MD 33082, trang module 2406

### FAQ-613 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh nội trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh nội trú?
- huong dan bang ke chi phi kham chua benh noi tru?
- hd bảng kê chi phí khám chữa bệnh nội trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh nội trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh nội trú; dòng MD 33084, trang module 2406

### FAQ-614 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh điều trị ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh điều trị ngoại trú?
- huong dan bang ke chi phi kham chua benh dieu tri ngoai tru?
- hd bảng kê chi phí khám chữa bệnh đt ngoại trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh điều trị ngoại trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh điều trị ngoại trú; dòng MD 33086, trang module 2406

### FAQ-615 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh viện phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh viện phí?
- huong dan bang ke chi phi kham chua benh vien phi?
- hd bảng kê chi phí khám chữa bệnh viện phí?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh viện phí” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh viện phí; dòng MD 33088, trang module 2406

### FAQ-616 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?
- huong dan bang ke chi phi kham chua benh bhyt (bvbd)?
- hd bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ); dòng MD 33090, trang module 2406

### FAQ-617 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?
- huong dan bang ke chi phi kham chua benh bhyt (bvbd)?
- hd bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ); dòng MD 33092, trang module 2406

### FAQ-618 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai thuốc?
- huong dan ky dien tu phieu cong khai thuoc?
- hd ký điện tử phiếu công khai thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai thuốc; dòng MD 33094, trang module 2406

### FAQ-619 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai dịch vụ?
- huong dan ky dien tu phieu cong khai dich vu?
- hd ký điện tử phiếu công khai dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai dịch vụ; dòng MD 33096, trang module 2406

### FAQ-620 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai vật tư?
- huong dan ky dien tu phieu cong khai vat tu?
- hd ký điện tử phiếu công khai vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai vật tư; dòng MD 33098, trang module 2406

### FAQ-621 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện?
- huong dan ky dien tu phieu danh gia nguoi benh chuyen vien/xuat vien?
- hd ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện; dòng MD 33100, trang module 2406

### FAQ-622 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú bhyt?
- huong dan ky dien tu toa thuoc ngoai tru bhyt?
- hd ký điện tử toa thuốc ngoại trú bhyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú BHYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú BHYT; dòng MD 33102, trang module 2406

### FAQ-623 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú gây nghiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú gây nghiện?
- huong dan ky dien tu toa thuoc ngoai tru gay nghien?
- hd ký điện tử toa thuốc ngoại trú gây nghiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú gây nghiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú gây nghiện; dòng MD 33104, trang module 2406

### FAQ-624 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú hướng thần

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú hướng thần?
- huong dan ky dien tu toa thuoc ngoai tru huong than?
- hd ký điện tử toa thuốc ngoại trú hướng thần?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú hướng thần” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú hướng thần; dòng MD 33106, trang module 2406

### FAQ-625 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức?
- huong dan ky dien tu giay cam ket chap thuan phau thuat thu thuat, gay me hoi suc?
- hd ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức; dòng MD 33108, trang module 2406

### FAQ-626 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết điều trị?
- huong dan ky dien tu giay cam ket dieu tri?
- hd ký điện tử giấy cam kết đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết điều trị; dòng MD 33110, trang module 2406

### FAQ-627 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết xét nghiệm beta HCG

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết xét nghiệm beta hcg?
- huong dan ky dien tu giay cam ket xet nghiem beta hcg?
- hd ký điện tử giấy cam kết xn beta hcg?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết xét nghiệm beta HCG” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết xét nghiệm beta HCG; dòng MD 33112, trang module 2406

### FAQ-628 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy khám chữa bệnh theo yêu cầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy khám chữa bệnh theo yêu cầu?
- huong dan giay kham chua benh theo yeu cau?
- hd giấy khám chữa bệnh theo yêu cầu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy khám chữa bệnh theo yêu cầu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy khám chữa bệnh theo yêu cầu; dòng MD 33114, trang module 2406

### FAQ-629 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy cam kết làm thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy cam kết làm thủ thuật?
- huong dan giay cam ket lam thu thuat?
- hd giấy cam kết làm thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy cam kết làm thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy cam kết làm thủ thuật; dòng MD 33116, trang module 2406

### FAQ-630 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi thủ thuật?
- huong dan phieu theo doi thu thuat?
- hd phiếu theo dõi thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi thủ thuật; dòng MD 33118, trang module 2406

### FAQ-631 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng khai thác tiền sử người chụp cộng hưởng từ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng khai thác tiền sử người chụp cộng hưởng từ?
- huong dan bang khai thac tien su nguoi chup cong huong tu?
- hd bảng khai thác tiền sử người chụp cộng hưởng từ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng khai thác tiền sử người chụp cộng hưởng từ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng khai thác tiền sử người chụp cộng hưởng từ; dòng MD 33120, trang module 2406

### FAQ-632 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu cam kết điều trị - BN trong ngành

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu cam kết điều trị - bn trong ngành?
- huong dan phieu cam ket dieu tri - bn trong nganh?
- hd phiếu cam kết đt - bn trong ngành?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu cam kết điều trị - BN trong ngành” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu cam kết điều trị - BN trong ngành; dòng MD 33122, trang module 2406

### FAQ-633 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Quản lý chia sẻ chứng thư số (User Profile)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý chia sẻ chứng thư số (user profile)?
- huong dan quan ly chia se chung thu so (user profile)?
- hd quản lý chia sẻ chứng thư số (user profile)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý chia sẻ chứng thư số (User Profile)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Quản lý chia sẻ chứng thư số (User Profile); dòng MD 33124, trang module 2406

### FAQ-634 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Danh mục chức vụ CTS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục chức vụ cts?
- huong dan danh muc chuc vu cts?
- hd danh mục chức vụ cts?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục chức vụ CTS” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Danh mục chức vụ CTS; dòng MD 33126, trang module 2406

### FAQ-635 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phân quyền chức vụ ký cho nhân viên theo cấp ký

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phân quyền chức vụ ký cho nhân viên theo cấp ký?
- huong dan phan quyen chuc vu ky cho nhan vien theo cap ky?
- hd phân quyền chức vụ ký cho nhân viên theo cấp ký?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phân quyền chức vụ ký cho nhân viên theo cấp ký” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phân quyền chức vụ ký cho nhân viên theo cấp ký; dòng MD 33128, trang module 2406

### FAQ-636 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Quản lý CTS mặc định cho chức vụ ký (User Profile)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý cts mặc định cho chức vụ ký (user profile)?
- huong dan quan ly cts mac dinh cho chuc vu ky (user profile)?
- hd quản lý cts mặc định cho chức vụ ký (user profile)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý CTS mặc định cho chức vụ ký (User Profile)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Quản lý CTS mặc định cho chức vụ ký (User Profile); dòng MD 33130, trang module 2406

### FAQ-637 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Form ký cấp mới (Lịch sử ký + CTS mặc định cho từng chức vụ cấp ký)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn form ký cấp mới (lịch sử ký + cts mặc định cho từng chức vụ cấp ký)?
- huong dan form ky cap moi (lich su ky + cts mac dinh cho tung chuc vu cap ky)?
- hd form ký cấp mới (lịch sử ký + cts mặc định cho từng chức vụ cấp ký)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Form ký cấp mới (Lịch sử ký + CTS mặc định cho từng chức vụ cấp ký)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Form ký cấp mới (Lịch sử ký + CTS mặc định cho từng chức vụ cấp ký); dòng MD 33132, trang module 2406

### FAQ-638 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký số báo cáo tập trung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký số báo cáo tập trung?
- huong dan ky so bao cao tap trung?
- hd ký số báo cáo tập trung?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký số báo cáo tập trung” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký số báo cáo tập trung; dòng MD 33134, trang module 2406

### FAQ-639 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử bảng kê chi phí khám chữa bệnh 6556 ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử bảng kê chi phí khám chữa bệnh 6556 ngoại trú?
- huong dan ky dien tu bang ke chi phi kham chua benh 6556 ngoai tru?
- hd ký điện tử bảng kê chi phí khám chữa bệnh 6556 ngoại trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử bảng kê chi phí khám chữa bệnh 6556 ngoại trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử bảng kê chi phí khám chữa bệnh 6556 ngoại trú; dòng MD 33136, trang module 2406

### FAQ-640 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh nội trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh nội trú?
- huong dan bang ke chi phi kham chua benh noi tru?
- hd bảng kê chi phí khám chữa bệnh nội trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh nội trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh nội trú; dòng MD 33138, trang module 2406

### FAQ-641 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh điều trị ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh điều trị ngoại trú?
- huong dan bang ke chi phi kham chua benh dieu tri ngoai tru?
- hd bảng kê chi phí khám chữa bệnh đt ngoại trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh điều trị ngoại trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh điều trị ngoại trú; dòng MD 33140, trang module 2406

### FAQ-642 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh viện phí (BVBĐ)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh viện phí (bvbđ)?
- huong dan bang ke chi phi kham chua benh vien phi (bvbd)?
- hd bảng kê chi phí khám chữa bệnh viện phí (bvbđ)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh viện phí (BVBĐ)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh viện phí (BVBĐ); dòng MD 33142, trang module 2406

### FAQ-643 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?
- huong dan bang ke chi phi kham chua benh bhyt (bvbd)?
- hd bảng kê chi phí khám chữa bệnh bhyt (bvbđ)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng kê chi phí khám chữa bệnh BHYT (BVBĐ); dòng MD 33144, trang module 2406

### FAQ-644 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai thuốc?
- huong dan ky dien tu phieu cong khai thuoc?
- hd ký điện tử phiếu công khai thuốc?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai thuốc” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai thuốc; dòng MD 33146, trang module 2406

### FAQ-645 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai dịch vụ?
- huong dan ky dien tu phieu cong khai dich vu?
- hd ký điện tử phiếu công khai dịch vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai dịch vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai dịch vụ; dòng MD 33148, trang module 2406

### FAQ-646 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu công khai vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu công khai vật tư?
- huong dan ky dien tu phieu cong khai vat tu?
- hd ký điện tử phiếu công khai vật tư?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu công khai vật tư” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu công khai vật tư; dòng MD 33150, trang module 2406

### FAQ-647 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện?
- huong dan ky dien tu phieu danh gia nguoi benh chuyen vien/xuat vien?
- hd ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử phiếu đánh giá người bệnh chuyển viện/xuất viện; dòng MD 33152, trang module 2406

### FAQ-648 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú bhyt?
- huong dan ky dien tu toa thuoc ngoai tru bhyt?
- hd ký điện tử toa thuốc ngoại trú bhyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú BHYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú BHYT; dòng MD 33154, trang module 2406

### FAQ-649 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú gây nghiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú gây nghiện?
- huong dan ky dien tu toa thuoc ngoai tru gay nghien?
- hd ký điện tử toa thuốc ngoại trú gây nghiện?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú gây nghiện” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú gây nghiện; dòng MD 33156, trang module 2406

### FAQ-650 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử toa thuốc ngoại trú hướng thần

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử toa thuốc ngoại trú hướng thần?
- huong dan ky dien tu toa thuoc ngoai tru huong than?
- hd ký điện tử toa thuốc ngoại trú hướng thần?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử toa thuốc ngoại trú hướng thần” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử toa thuốc ngoại trú hướng thần; dòng MD 33158, trang module 2406

### FAQ-651 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức?
- huong dan ky dien tu giay cam ket chap thuan phau thuat thu thuat, gay me hoi suc?
- hd ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết chấp thuận phẫu thuật thủ thuật, gây mê hồi sức; dòng MD 33160, trang module 2406

### FAQ-652 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết điều trị?
- huong dan ky dien tu giay cam ket dieu tri?
- hd ký điện tử giấy cam kết đt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết điều trị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết điều trị; dòng MD 33162, trang module 2406

### FAQ-653 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký điện tử giấy cam kết xét nghiệm beta HCG

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký điện tử giấy cam kết xét nghiệm beta hcg?
- huong dan ky dien tu giay cam ket xet nghiem beta hcg?
- hd ký điện tử giấy cam kết xn beta hcg?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký điện tử giấy cam kết xét nghiệm beta HCG” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký điện tử giấy cam kết xét nghiệm beta HCG; dòng MD 33164, trang module 2406

### FAQ-654 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy khám chữa bệnh theo yêu cầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy khám chữa bệnh theo yêu cầu?
- huong dan giay kham chua benh theo yeu cau?
- hd giấy khám chữa bệnh theo yêu cầu?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy khám chữa bệnh theo yêu cầu” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy khám chữa bệnh theo yêu cầu; dòng MD 33166, trang module 2406

### FAQ-655 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Giấy cam kết làm thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn giấy cam kết làm thủ thuật?
- huong dan giay cam ket lam thu thuat?
- hd giấy cam kết làm thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Giấy cam kết làm thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Giấy cam kết làm thủ thuật; dòng MD 33168, trang module 2406

### FAQ-656 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu theo dõi thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu theo dõi thủ thuật?
- huong dan phieu theo doi thu thuat?
- hd phiếu theo dõi thủ thuật?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu theo dõi thủ thuật” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu theo dõi thủ thuật; dòng MD 33170, trang module 2406

### FAQ-657 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Bảng khai thác tiền sử người chụp cộng hưởng từ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bảng khai thác tiền sử người chụp cộng hưởng từ?
- huong dan bang khai thac tien su nguoi chup cong huong tu?
- hd bảng khai thác tiền sử người chụp cộng hưởng từ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bảng khai thác tiền sử người chụp cộng hưởng từ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Bảng khai thác tiền sử người chụp cộng hưởng từ; dòng MD 33172, trang module 2406

### FAQ-658 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu khai thác tiền sử dị ứng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu khai thác tiền sử dị ứng?
- huong dan phieu khai thac tien su di ung?
- hd phiếu khai thác tiền sử dị ứng?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu khai thác tiền sử dị ứng” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu khai thác tiền sử dị ứng; dòng MD 33174, trang module 2406

### FAQ-659 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký bệnh nhân?
- huong dan ky benh nhan?
- hd ký bn?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký bệnh nhân” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký bệnh nhân; dòng MD 33176, trang module 2406

### FAQ-660 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Ký phiếu hồ sơ bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký phiếu hồ sơ bệnh án?
- huong dan ky phieu ho so benh an?
- hd ký phiếu hsba?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký phiếu hồ sơ bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Ký phiếu hồ sơ bệnh án; dòng MD 33178, trang module 2406

### FAQ-661 — QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ — Phiếu cam kết điều trị - BN trong ngành

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phiếu cam kết điều trị - bn trong ngành?
- huong dan phieu cam ket dieu tri - bn trong nganh?
- hd phiếu cam kết đt - bn trong ngành?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Phiếu cam kết điều trị - BN trong ngành” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ KÝ SỐ / KÝ ĐIỆN TỬ > Phiếu cam kết điều trị - BN trong ngành; dòng MD 33180, trang module 2406

### FAQ-662 — QUẢN LÝ BỆNH ÁN — Bàn giao hồ sơ bệnh án ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bàn giao hồ sơ bệnh án ngoại trú?
- huong dan ban giao ho so benh an ngoai tru?
- hd bàn giao hsba ngoại trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bàn giao hồ sơ bệnh án ngoại trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Bàn giao hồ sơ bệnh án ngoại trú; dòng MD 33184, trang module 2578

### FAQ-663 — QUẢN LÝ BỆNH ÁN — Bàn giao hồ sơ bệnh án nội trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bàn giao hồ sơ bệnh án nội trú?
- huong dan ban giao ho so benh an noi tru?
- hd bàn giao hsba nội trú?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Bàn giao hồ sơ bệnh án nội trú” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Bàn giao hồ sơ bệnh án nội trú; dòng MD 33203, trang module 2578

### FAQ-664 — QUẢN LÝ BỆNH ÁN — Danh mục phiếu CA

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phiếu ca?
- huong dan danh muc phieu ca?
- hd danh mục phiếu ca?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục phiếu CA” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Danh mục phiếu CA; dòng MD 33207, trang module 2578

### FAQ-665 — QUẢN LÝ BỆNH ÁN — Quản lý mượn trả bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý mượn trả bệnh án?
- huong dan quan ly muon tra benh an?
- hd quản lý mượn trả bệnh án?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Quản lý mượn trả bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Quản lý mượn trả bệnh án; dòng MD 33217, trang module 2578

### FAQ-666 — QUẢN LÝ BỆNH ÁN — Đồng bộ thông tin bệnh án từ HIS sang EMR tại các thời điểm:

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đồng bộ thông tin bệnh án từ his sang emr tại các thời điểm:?
- huong dan dong bo thong tin benh an tu his sang emr tai cac thoi diem:?
- hd đồng bộ thông tin bệnh án từ his sang emr tại các thời điểm:?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đồng bộ thông tin bệnh án từ HIS sang EMR tại các thời điểm:” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Đồng bộ thông tin bệnh án từ HIS sang EMR tại các thời điểm:; dòng MD 33280, trang module 2578

### FAQ-667 — QUẢN LÝ BỆNH ÁN — Đồng bộ bệnh án tại chức năng bàn giao hồ sơ bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đồng bộ bệnh án tại chức năng bàn giao hồ sơ bệnh án?
- huong dan dong bo benh an tai chuc nang ban giao ho so benh an?
- hd đồng bộ bệnh án tại chức năng bàn giao hsba?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đồng bộ bệnh án tại chức năng bàn giao hồ sơ bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Đồng bộ bệnh án tại chức năng bàn giao hồ sơ bệnh án; dòng MD 33318, trang module 2578

### FAQ-668 — QUẢN LÝ BỆNH ÁN — Đồng bộ phiếu khi thực hiện ký hoặc hủy ký số

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đồng bộ phiếu khi thực hiện ký hoặc hủy ký số?
- huong dan dong bo phieu khi thuc hien ky hoac huy ky so?
- hd đồng bộ phiếu khi thực hiện ký hoặc hủy ký số?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Đồng bộ phiếu khi thực hiện ký hoặc hủy ký số” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Đồng bộ phiếu khi thực hiện ký hoặc hủy ký số; dòng MD 33385, trang module 2578

### FAQ-669 — QUẢN LÝ BỆNH ÁN — Duyệt nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt nhận?
- huong dan duyet nhan?
- hd duyệt nhận?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Duyệt nhận” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Duyệt nhận; dòng MD 33387, trang module 2578

### FAQ-670 — QUẢN LÝ BỆNH ÁN — Lưu trữ và ký nhận lưu trữ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lưu trữ và ký nhận lưu trữ?
- huong dan luu tru va ky nhan luu tru?
- hd lưu trữ và ký nhận lưu trữ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lưu trữ và ký nhận lưu trữ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Lưu trữ và ký nhận lưu trữ; dòng MD 33439, trang module 2578

### FAQ-671 — QUẢN LÝ BỆNH ÁN — Kết xuất hồ sơ bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kết xuất hồ sơ bệnh án?
- huong dan ket xuat ho so benh an?
- hd kết xuất hsba?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kết xuất hồ sơ bệnh án” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Kết xuất hồ sơ bệnh án; dòng MD 33441, trang module 2578

### FAQ-672 — QUẢN LÝ BỆNH ÁN — Theo dõi lưu trữ emr/theo-doi-luu-tru

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn theo dõi lưu trữ emr/theo-doi-luu-tru?
- huong dan theo doi luu tru emr/theo-doi-luu-tru?
- hd theo dõi lưu trữ emr/theo-doi-luu-tru?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Theo dõi lưu trữ emr/theo-doi-luu-tru” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Theo dõi lưu trữ emr/theo-doi-luu-tru; dòng MD 33477, trang module 2578

### FAQ-673 — QUẢN LÝ BỆNH ÁN — Ký lãnh đạo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ký lãnh đạo?
- huong dan ky lanh dao?
- hd ký lãnh đạo?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ký lãnh đạo” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > Ký lãnh đạo; dòng MD 33479, trang module 2578

### FAQ-674 — QUẢN LÝ BỆNH ÁN — EMR tập trung - Phân quyền tài khoản thiết lập đơn vị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn emr tập trung - phân quyền tài khoản thiết lập đơn vị?
- huong dan emr tap trung - phan quyen tai khoan thiet lap don vi?
- hd emr tập trung - phân quyền tài khoản thiết lập đơn vị?

**Bot trả lời/hành động mong đợi:** HDSD có mục “EMR tập trung - Phân quyền tài khoản thiết lập đơn vị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > EMR tập trung - Phân quyền tài khoản thiết lập đơn vị; dòng MD 33481, trang module 2578

### FAQ-675 — QUẢN LÝ BỆNH ÁN — EMR tập trung - Thiết lập đơn vị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn emr tập trung - thiết lập đơn vị?
- huong dan emr tap trung - thiet lap don vi?
- hd emr tập trung - thiết lập đơn vị?

**Bot trả lời/hành động mong đợi:** HDSD có mục “EMR tập trung - Thiết lập đơn vị” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** QUẢN LÝ BỆNH ÁN > EMR tập trung - Thiết lập đơn vị; dòng MD 33483, trang module 2578

### FAQ-676 — LIÊN THÔNG HIS L2 – HMIS — Kiểm tra lạm dụng thẻ bảo hiểm y tế khám chữa bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kiểm tra lạm dụng thẻ bảo hiểm y tế khám chữa bệnh?
- huong dan kiem tra lam dung the bao hiem y te kham chua benh?
- hd kiểm tra lạm dụng thẻ bhyt khám chữa bệnh?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kiểm tra lạm dụng thẻ bảo hiểm y tế khám chữa bệnh” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Kiểm tra lạm dụng thẻ bảo hiểm y tế khám chữa bệnh; dòng MD 33487, trang module 2597

### FAQ-677 — LIÊN THÔNG HIS L2 – HMIS — Kiểm tra lịch sử khám chữa bệnh của thẻ BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kiểm tra lịch sử khám chữa bệnh của thẻ bhyt?
- huong dan kiem tra lich su kham chua benh cua the bhyt?
- hd kiểm tra lịch sử khám chữa bệnh của thẻ bhyt?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Kiểm tra lịch sử khám chữa bệnh của thẻ BHYT” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Kiểm tra lịch sử khám chữa bệnh của thẻ BHYT; dòng MD 33489, trang module 2597

### FAQ-678 — LIÊN THÔNG HIS L2 – HMIS — Liên thông HIS L2 và HMIS cho phép kiểm tra còn thuốc khi bệnh nhận khám ở một CSYT khác có sử dụng HIS L2 hoặc HMIS mà vẫn còn thuốc chưa sử dụng hết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn liên thông his l2 và hmis cho phép kiểm tra còn thuốc khi bệnh nhận khám ở một csyt khác có sử dụng his l2 hoặc hmis mà vẫn còn thuốc chưa sử dụng hết?
- huong dan lien thong his l2 va hmis cho phep kiem tra con thuoc khi benh nhan kham o mot csyt khac co su dung his l2 hoac hmis ma van con thuoc chua su dung het?
- hd liên thông his l2 và hmis cho phép kiểm tra còn thuốc khi bệnh nhận khám ở một csyt khác có sử dụng his l2 hoặc hmis mà vẫn còn thuốc chưa sử dụng hết?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Liên thông HIS L2 và HMIS cho phép kiểm tra còn thuốc khi bệnh nhận khám ở một CSYT khác có sử dụng HIS L2 hoặc HMIS mà vẫn còn thuốc chưa sử dụng hết” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Liên thông HIS L2 và HMIS cho phép kiểm tra còn thuốc khi bệnh nhận khám ở một CSYT khác có sử dụng HIS L2 hoặc HMIS mà vẫn còn thuốc chưa sử dụng hết; dòng MD 33491, trang module 2597

### FAQ-679 — LIÊN THÔNG HIS L2 – HMIS — Lịch sử KCB của Bệnh nhân trong tỉnh Long An phải được hiển thị thông suốt từ tuyến xã lên tuyến tỉnh trong hệ sinh thái y tế VNPT (không phân biệt HIS, HMIS)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn lịch sử kcb của bệnh nhân trong tỉnh long an phải được hiển thị thông suốt từ tuyến xã lên tuyến tỉnh trong hệ sinh thái y tế vnpt (không phân biệt his, hmis)?
- huong dan lich su kcb cua benh nhan trong tinh long an phai duoc hien thi thong suot tu tuyen xa len tuyen tinh trong he sinh thai y te vnpt (khong phan biet his, hmis)?
- hd lịch sử kcb của bn trong tỉnh long an phải được hiển thị thông suốt từ tuyến xã lên tuyến tỉnh trong hệ sinh thái y tế vnpt (không phân biệt his, hmis)?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Lịch sử KCB của Bệnh nhân trong tỉnh Long An phải được hiển thị thông suốt từ tuyến xã lên tuyến tỉnh trong hệ sinh thái y tế VNPT (không phân biệt HIS, HMIS)” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Lịch sử KCB của Bệnh nhân trong tỉnh Long An phải được hiển thị thông suốt từ tuyến xã lên tuyến tỉnh trong hệ sinh thái y tế VNPT (không phân biệt HIS, HMIS); dòng MD 33493, trang module 2597

### FAQ-680 — LIÊN THÔNG HIS L2 – HMIS — Chức năng theo dõi, kiểm tra ghép thông tin KCB (BHYT, Không BHYT) vào HSSK điện tử cá nhân của bệnh nhân (Bảng B, Bảng C, Bảng D – theo QĐ 831 ngày 11 tháng 3 năm 2017) trên tất các phiên bản L2, Java, HMIS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chức năng theo dõi, kiểm tra ghép thông tin kcb (bhyt, không bhyt) vào hssk điện tử cá nhân của bệnh nhân (bảng b, bảng c, bảng d – theo qđ 831 ngày 11 tháng 3 năm 2017) trên tất các phiên bản l2, java, hmis?
- huong dan chuc nang theo doi, kiem tra ghep thong tin kcb (bhyt, khong bhyt) vao hssk dien tu ca nhan cua benh nhan (bang b, bang c, bang d – theo qd 831 ngay 11 thang 3 nam 2017) tren tat cac phien ban l2, java, hmis?
- hd chức năng theo dõi, kiểm tra ghép thông tin kcb (bhyt, không bhyt) vào hssk điện tử cá nhân của bn (bảng b, bảng c, bảng d – theo qđ 831 ngày 11 tháng 3 năm 2017) trên tất các phiên bản l2, java, hmis?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Chức năng theo dõi, kiểm tra ghép thông tin KCB (BHYT, Không BHYT) vào HSSK điện tử cá nhân của bệnh nhân (Bảng B, Bảng C, Bảng D – theo QĐ 831 ngày 11 tháng 3 năm 2017) trên tất các phiên bản L2, Java, HMIS” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Chức năng theo dõi, kiểm tra ghép thông tin KCB (BHYT, Không BHYT) vào HSSK điện tử cá nhân của bệnh nhân (Bảng B, Bảng C, Bảng D – theo QĐ 831 ngày 11 tháng 3 năm 2017) trên tất các phiên bản L2, Java, HMIS; dòng MD 33495, trang module 2597

### FAQ-681 — LIÊN THÔNG HIS L2 – HMIS — Liên thông dữ liệu dự trù Dược giữa đơn vị tuyến trên và đơn vị tuyến dưới

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn liên thông dữ liệu dự trù dược giữa đơn vị tuyến trên và đơn vị tuyến dưới?
- huong dan lien thong du lieu du tru duoc giua don vi tuyen tren va don vi tuyen duoi?
- hd liên thông dữ liệu dự trù dược giữa đơn vị tuyến trên và đơn vị tuyến dưới?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Liên thông dữ liệu dự trù Dược giữa đơn vị tuyến trên và đơn vị tuyến dưới” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Liên thông dữ liệu dự trù Dược giữa đơn vị tuyến trên và đơn vị tuyến dưới; dòng MD 33497, trang module 2597

### FAQ-682 — LIÊN THÔNG HIS L2 – HMIS — Liên thông danh mục dược từ đơn vị tuyến trên xuống đơn vị tuyến dưới

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn liên thông danh mục dược từ đơn vị tuyến trên xuống đơn vị tuyến dưới?
- huong dan lien thong danh muc duoc tu don vi tuyen tren xuong don vi tuyen duoi?
- hd liên thông danh mục dược từ đơn vị tuyến trên xuống đơn vị tuyến dưới?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Liên thông danh mục dược từ đơn vị tuyến trên xuống đơn vị tuyến dưới” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Liên thông danh mục dược từ đơn vị tuyến trên xuống đơn vị tuyến dưới; dòng MD 33499, trang module 2597

### FAQ-683 — LIÊN THÔNG HIS L2 – HMIS — Ánh xạ danh mục dược giữa đơn vị tuyến trên và đơn vị tuyến dưới

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ánh xạ danh mục dược giữa đơn vị tuyến trên và đơn vị tuyến dưới?
- huong dan anh xa danh muc duoc giua don vi tuyen tren va don vi tuyen duoi?
- hd ánh xạ danh mục dược giữa đơn vị tuyến trên và đơn vị tuyến dưới?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Ánh xạ danh mục dược giữa đơn vị tuyến trên và đơn vị tuyến dưới” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Ánh xạ danh mục dược giữa đơn vị tuyến trên và đơn vị tuyến dưới; dòng MD 33501, trang module 2597

### FAQ-684 — LIÊN THÔNG HIS L2 – HMIS — Hoàn trả Dược liên thông giữa đơn vị tuyến trên và đơn vị tuyến dưới

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hoàn trả dược liên thông giữa đơn vị tuyến trên và đơn vị tuyến dưới?
- huong dan hoan tra duoc lien thong giua don vi tuyen tren va don vi tuyen duoi?
- hd hoàn trả dược liên thông giữa đơn vị tuyến trên và đơn vị tuyến dưới?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hoàn trả Dược liên thông giữa đơn vị tuyến trên và đơn vị tuyến dưới” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Hoàn trả Dược liên thông giữa đơn vị tuyến trên và đơn vị tuyến dưới; dòng MD 33503, trang module 2597

### FAQ-685 — LIÊN THÔNG HIS L2 – HMIS — Dự trù liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn dự trù liên thông?
- huong dan du tru lien thong?
- hd dự trù liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Liên thông dược 🡪 Dự trù liên thông, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù liên thông; dòng MD 33505, trang module 2597

### FAQ-686 — LIÊN THÔNG HIS L2 – HMIS — Hoàn trả liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hoàn trả liên thông?
- huong dan hoan tra lien thong?
- hd hoàn trả liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Liên thông dược 🡪 Hoàn trả liên thông, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc gửi yêu cầu để gửi lên tuyến trên.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Hoàn trả liên thông; dòng MD 33585, trang module 2597

### FAQ-687 — LIÊN THÔNG HIS L2 – HMIS — Xuất nhập tồn liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất nhập tồn liên thông?
- huong dan xuat nhap ton lien thong?
- hd xuất nhập tồn liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Xuất nhập tồn liên thông, các bước được mô tả: 1) Chọn các thông tin cần xem báo cáo; 2) Nhấn Tìm kiếm để hiển thị dữ liệu lên lưới; 3) Nhấn In phiếu để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Xuất nhập tồn liên thông; dòng MD 33637, trang module 2597

### FAQ-688 — LIÊN THÔNG HIS L2 – HMIS — Xem số lượng tồn kho liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem số lượng tồn kho liên thông?
- huong dan xem so luong ton kho lien thong?
- hd xem số lượng tồn kho liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Xem số lượng tồn kho liên thông, các bước được mô tả: 1) Chọn các thông tin cần xem báo cáo; 2) Nhấn Tìm kiếm để hiển thị dữ liệu lên lưới; 3) Nhấn Xuất excel để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Xem số lượng tồn kho liên thông; dòng MD 33653, trang module 2597

### FAQ-689 — LIÊN THÔNG HIS L2 – HMIS — Liên thông Báo cáo TT22

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn liên thông báo cáo tt22?
- huong dan lien thong bao cao tt22?
- hd liên thông báo cáo tt22?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Tra cứu 🡪 Liên thông báo cáo TT22, các bước được mô tả: 1) Chọn các thông tin cần xem báo cáo; 2) Nhấn Tìm kiếm để hiển thị dữ liệu lên lưới; 3) Nhấn In báo cáo để in báo cáo.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Liên thông Báo cáo TT22; dòng MD 33669, trang module 2597

### FAQ-690 — LIÊN THÔNG HIS L2 – HMIS — Cấu hình - Đăng ký liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cấu hình - đăng ký liên thông?
- huong dan cau hinh - dang ky lien thong?
- hd cấu hình - đăng ký liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Liên thông dược 🡪 Cấu hình liên thông, các bước được mô tả: 1) Nhập các thông tin, chọn enale nếu sử dụng liên thông; 2) Nhấn Lưu cài đặt; 3) Nhấn Kiểm tra kết nối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Cấu hình - Đăng ký liên thông; dòng MD 33685, trang module 2597

### FAQ-691 — LIÊN THÔNG HIS L2 – HMIS — Danh mục map thuốc vt liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục map thuốc vt liên thông?
- huong dan danh muc map thuoc vt lien thong?
- hd danh mục map thuốc vt liên thông?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Danh mục map thuốc vt liên thông” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Danh mục map thuốc vt liên thông; dòng MD 33715, trang module 2597

### FAQ-692 — LIÊN THÔNG HIS L2 – HMIS — Dự trù - duyệt nhân thuốc vật tư liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn dự trù - duyệt nhân thuốc vật tư liên thông?
- huong dan du tru - duyet nhan thuoc vat tu lien thong?
- hd dự trù - duyệt nhân thuốc vật tư liên thông?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Dự trù - duyệt nhân thuốc vật tư liên thông” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù - duyệt nhân thuốc vật tư liên thông; dòng MD 33723, trang module 2597

### FAQ-693 — LIÊN THÔNG HIS L2 – HMIS — Hoàn trả- duyệt nhân thuốc vật tư liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hoàn trả- duyệt nhân thuốc vật tư liên thông?
- huong dan hoan tra- duyet nhan thuoc vat tu lien thong?
- hd hoàn trả- duyệt nhân thuốc vật tư liên thông?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Hoàn trả- duyệt nhân thuốc vật tư liên thông” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Hoàn trả- duyệt nhân thuốc vật tư liên thông; dòng MD 33725, trang module 2597

### FAQ-694 — LIÊN THÔNG HIS L2 – HMIS — Dự trù hoàn trả liên thông His 4.0 - His 4.0

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn dự trù hoàn trả liên thông his 4.0 - his 4.0?
- huong dan du tru hoan tra lien thong his 4.0 - his 4.0?
- hd dự trù hoàn trả liên thông his 4.0 - his 4.0?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Dược liên thông 🡪 Dự trù, hoàn trả liên thông his 4.0 – his 4.0, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu và gửi phiếu bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù hoàn trả liên thông His 4.0 - His 4.0; dòng MD 33727, trang module 2597

### FAQ-695 — LIÊN THÔNG HIS L2 – HMIS — Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu dự trù hoàn trả liên thông his 4.0 - his 4.0?
- huong dan duyet phieu du tru hoan tra lien thong his 4.0 - his 4.0?
- hd duyệt phiếu dự trù hoàn trả liên thông his 4.0 - his 4.0?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Dược liên thông 🡪 Duyệt phiếu dự trù hoàn trả liên thông his 4.0 – His 4.0, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0; dòng MD 33783, trang module 2597

### FAQ-696 — LIÊN THÔNG HIS L2 – HMIS — Đồng bộ danh mục tuyến trên xuống tuyến dưới liên thông His 4.0 - His 4.0

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đồng bộ danh mục tuyến trên xuống tuyến dưới liên thông his 4.0 - his 4.0?
- huong dan dong bo danh muc tuyen tren xuong tuyen duoi lien thong his 4.0 - his 4.0?
- hd đồng bộ danh mục tuyến trên xuống tuyến dưới liên thông his 4.0 - his 4.0?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn đơn vị để xem danh sách thuốc vật tư chưa liên thông; 2) Check chọn các thuốc vật tư cần liên thông; 3) Nhấn Liên thông để đẩy các thuốc vật tư được chọn xuống tuyến dưới.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Đồng bộ danh mục tuyến trên xuống tuyến dưới liên thông His 4.0 - His 4.0; dòng MD 33835, trang module 2597

### FAQ-697 — LIÊN THÔNG HIS L2 – HMIS — Map danh mục liên thông His 4.0 - His 4.0

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn map danh mục liên thông his 4.0 - his 4.0?
- huong dan map danh muc lien thong his 4.0 - his 4.0?
- hd map danh mục liên thông his 4.0 - his 4.0?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Dược 🡪 Liên thông dược 🡪 Map danh mục thuốc liên thông His 4.0 - His 4.0, các bước được mô tả: 1) Nhấn Download file mẫu để tải file mẫu, thêm danh mục và chuẩn file theo mẫu; 2) Nhấn Import để import file thuốc map liên thông.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Map danh mục liên thông His 4.0 - His 4.0; dòng MD 33853, trang module 2597

### FAQ-698 — LIÊN THÔNG HIS L2 – HMIS — Liên thông báo cáo bảo hiểm xã hội

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn liên thông báo cáo bảo hiểm xã hội?
- huong dan lien thong bao cao bao hiem xa hoi?
- hd liên thông báo cáo bảo hiểm xã hội?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Liên thông báo cáo bảo hiểm xã hội” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Liên thông báo cáo bảo hiểm xã hội; dòng MD 33867, trang module 2597

### FAQ-699 — LIÊN THÔNG HIS L2 – HMIS — Báo cáo BHYT, KCB, nghiệp vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo bhyt, kcb, nghiệp vụ?
- huong dan bao cao bhyt, kcb, nghiep vu?
- hd báo cáo bhyt, kcb, nghiệp vụ?

**Bot trả lời/hành động mong đợi:** HDSD có mục “Báo cáo BHYT, KCB, nghiệp vụ” nhưng phần này chưa có đủ các bước thao tác để hướng dẫn chính xác. Hỏi người dùng đang ở màn hình nào; phần quy trình còn thiếu cần BA xác nhận.

**Không được suy diễn:** Không suy ra quy trình từ tên chức năng.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Báo cáo BHYT, KCB, nghiệp vụ; dòng MD 33869, trang module 2597

### FAQ-700 — BÁO CÁO — Báo cáo nhập kho theo hoá đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo nhập kho theo hoá đơn?
- huong dan bao cao nhap kho theo hoa don?
- hd báo cáo nhập kho theo hoá đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo nhập kho theo hoá đơn; dòng MD 33893, trang module 2613

### FAQ-701 — BÁO CÁO — Báo cáo nhập kho theo thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo nhập kho theo thuốc?
- huong dan bao cao nhap kho theo thuoc?
- hd báo cáo nhập kho theo thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo nhập kho theo thuốc; dòng MD 33913, trang module 2613

### FAQ-702 — BÁO CÁO — Báo cáo Xuất kho theo thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo xuất kho theo thuốc?
- huong dan bao cao xuat kho theo thuoc?
- hd báo cáo xuất kho theo thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo Xuất kho theo thuốc; dòng MD 33933, trang module 2613

### FAQ-703 — BÁO CÁO — Báo cáo lãi lỗ thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo lãi lỗ thuốc?
- huong dan bao cao lai lo thuoc?
- hd báo cáo lãi lỗ thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo lãi lỗ thuốc; dòng MD 33953, trang module 2613

### FAQ-704 — BÁO CÁO — Hoạt động khám bệnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hoạt động khám bệnh?
- huong dan hoat dong kham benh?
- hd hoạt động khám bệnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Hoạt động khám bệnh; dòng MD 33973, trang module 2613

### FAQ-705 — BÁO CÁO — Hoạt động điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hoạt động điều trị?
- huong dan hoat dong dieu tri?
- hd hoạt động đt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Hoạt động điều trị; dòng MD 33993, trang module 2613

### FAQ-706 — BÁO CÁO — Tình hình bệnh tật và tử vong tại bệnh viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tình hình bệnh tật và tử vong tại bệnh viện?
- huong dan tinh hinh benh tat va tu vong tai benh vien?
- hd tình hình bệnh tật và tử vong tại bệnh viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Tình hình bệnh tật và tử vong tại bệnh viện; dòng MD 34013, trang module 2613

### FAQ-707 — BÁO CÁO — Sổ vào viện, ra viện, chuyển viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ vào viện, ra viện, chuyển viện?
- huong dan so vao vien, ra vien, chuyen vien?
- hd sổ vào viện, ra viện, chuyển viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ vào viện, ra viện, chuyển viện; dòng MD 34033, trang module 2613

### FAQ-708 — BÁO CÁO — Sổ thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ thủ thuật?
- huong dan so thu thuat?
- hd sổ thủ thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ thủ thuật; dòng MD 34053, trang module 2613

### FAQ-709 — BÁO CÁO — Sổ xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ xét nghiệm?
- huong dan so xet nghiem?
- hd sổ xn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ xét nghiệm; dòng MD 34073, trang module 2613

### FAQ-710 — BÁO CÁO — Sổ xét nghiệm vi sinh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ xét nghiệm vi sinh?
- huong dan so xet nghiem vi sinh?
- hd sổ xn vi sinh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ xét nghiệm vi sinh; dòng MD 34093, trang module 2613

### FAQ-711 — BÁO CÁO — Sổ nội soi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ nội soi?
- huong dan so noi soi?
- hd sổ nội soi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ nội soi; dòng MD 34113, trang module 2613

### FAQ-712 — BÁO CÁO — Sổ xét nghiệm tế bào máu ngoại vi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ xét nghiệm tế bào máu ngoại vi?
- huong dan so xet nghiem te bao mau ngoai vi?
- hd sổ xn tế bào máu ngoại vi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ xét nghiệm tế bào máu ngoại vi; dòng MD 34133, trang module 2613

### FAQ-713 — BÁO CÁO — Sổ X-Quang

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sổ x-quang?
- huong dan so x-quang?
- hd sổ x-quang?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Sổ X-Quang; dòng MD 34153, trang module 2613

### FAQ-714 — BÁO CÁO — Báo cáo sử dụng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng thuốc?
- huong dan bao cao su dung thuoc?
- hd báo cáo sử dụng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng thuốc; dòng MD 34173, trang module 2613

### FAQ-715 — BÁO CÁO — Báo cáo sử dụng vật tư, hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng vật tư, hóa chất?
- huong dan bao cao su dung vat tu, hoa chat?
- hd báo cáo sử dụng vật tư, hóa chất?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng vật tư, hóa chất; dòng MD 34191, trang module 2613

### FAQ-716 — BÁO CÁO — Báo cáo công tác khoa Dược bệnh viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo công tác khoa dược bệnh viện?
- huong dan bao cao cong tac khoa duoc benh vien?
- hd báo cáo công tác khoa dược bệnh viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo công tác khoa Dược bệnh viện; dòng MD 34209, trang module 2613

### FAQ-717 — BÁO CÁO — Báo cáo sử dụng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng thuốc?
- huong dan bao cao su dung thuoc?
- hd báo cáo sử dụng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng thuốc; dòng MD 34227, trang module 2613

### FAQ-718 — BÁO CÁO — Báo cáo sử dụng hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng hóa chất?
- huong dan bao cao su dung hoa chat?
- hd báo cáo sử dụng hóa chất?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng hóa chất; dòng MD 34245, trang module 2613

### FAQ-719 — BÁO CÁO — Báo cáo sử dụng vật tư y tế tiêu hao

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng vật tư y tế tiêu hao?
- huong dan bao cao su dung vat tu y te tieu hao?
- hd báo cáo sử dụng vật tư y tế tiêu hao?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng vật tư y tế tiêu hao; dòng MD 34263, trang module 2613

### FAQ-720 — BÁO CÁO — Báo cáo khám sức khỏe định kỳ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo khám sức khỏe định kỳ?
- huong dan bao cao kham suc khoe dinh ky?
- hd báo cáo khám sức khỏe định kỳ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo khám sức khỏe định kỳ; dòng MD 34281, trang module 2613

### FAQ-721 — BÁO CÁO — Báo cáo nhập xuất tồn thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo nhập xuất tồn thuốc?
- huong dan bao cao nhap xuat ton thuoc?
- hd báo cáo nhập xuất tồn thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo nhập xuất tồn thuốc; dòng MD 34299, trang module 2613

### FAQ-722 — BÁO CÁO — Báo cáo nhập xuất tồn vật tư, công cụ dụng cụ, hóa chất

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo nhập xuất tồn vật tư, công cụ dụng cụ, hóa chất?
- huong dan bao cao nhap xuat ton vat tu, cong cu dung cu, hoa chat?
- hd báo cáo nhập xuất tồn vật tư, công cụ dụng cụ, hóa chất?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo nhập xuất tồn vật tư, công cụ dụng cụ, hóa chất; dòng MD 34317, trang module 2613

### FAQ-723 — BÁO CÁO — Báo cáo thống kê phụ cấp PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo thống kê phụ cấp pttt?
- huong dan bao cao thong ke phu cap pttt?
- hd báo cáo thống kê phụ cấp pttt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo thống kê phụ cấp PTTT; dòng MD 34335, trang module 2613

### FAQ-724 — BÁO CÁO — Báo cáo danh sách bệnh nhân điều trị ngoại trú tổng hợp

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo danh sách bệnh nhân điều trị ngoại trú tổng hợp?
- huong dan bao cao danh sach benh nhan dieu tri ngoai tru tong hop?
- hd báo cáo danh sách bn đt ngoại trú tổng hợp?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo danh sách bệnh nhân điều trị ngoại trú tổng hợp; dòng MD 34353, trang module 2613

### FAQ-725 — BÁO CÁO — Báo cáo danh sách bệnh nhân điều trị ngoại trú chi tiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo danh sách bệnh nhân điều trị ngoại trú chi tiết?
- huong dan bao cao danh sach benh nhan dieu tri ngoai tru chi tiet?
- hd báo cáo danh sách bn đt ngoại trú chi tiết?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo danh sách bệnh nhân điều trị ngoại trú chi tiết; dòng MD 34371, trang module 2613

### FAQ-726 — BÁO CÁO — Báo cáo chuyển kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo chuyển kho?
- huong dan bao cao chuyen kho?
- hd báo cáo chuyển kho?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo chuyển kho; dòng MD 34389, trang module 2613

### FAQ-727 — BÁO CÁO — Báo cáo sử dụng thuốc chi tiết theo đối tượng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo sử dụng thuốc chi tiết theo đối tượng?
- huong dan bao cao su dung thuoc chi tiet theo doi tuong?
- hd báo cáo sử dụng thuốc chi tiết theo đối tượng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo sử dụng thuốc chi tiết theo đối tượng; dòng MD 34407, trang module 2613

### FAQ-728 — BÁO CÁO — Danh sách bệnh nhân sử dụng thuốc YHCT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách bệnh nhân sử dụng thuốc yhct?
- huong dan danh sach benh nhan su dung thuoc yhct?
- hd danh sách bn sử dụng thuốc yhct?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Danh sách bệnh nhân sử dụng thuốc YHCT; dòng MD 34425, trang module 2613

### FAQ-729 — BÁO CÁO — Báo cáo tình trạng đơn thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo tình trạng đơn thuốc?
- huong dan bao cao tinh trang don thuoc?
- hd báo cáo tình trạng đơn thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo tình trạng đơn thuốc; dòng MD 34443, trang module 2613

### FAQ-730 — BÁO CÁO — Thẻ kho dược

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thẻ kho dược?
- huong dan the kho duoc?
- hd thẻ kho dược?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Thẻ kho dược; dòng MD 34461, trang module 2613

### FAQ-731 — BÁO CÁO — Thẻ kho vật tư, hóa chất, công cụ dụng cụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thẻ kho vật tư, hóa chất, công cụ dụng cụ?
- huong dan the kho vat tu, hoa chat, cong cu dung cu?
- hd thẻ kho vật tư, hóa chất, công cụ dụng cụ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Thẻ kho vật tư, hóa chất, công cụ dụng cụ; dòng MD 34479, trang module 2613

### FAQ-732 — BÁO CÁO — Thống kê vật tư y tế thanh toán BHYT\19

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thống kê vật tư y tế thanh toán bhyt\19?
- huong dan thong ke vat tu y te thanh toan bhyt\19?
- hd thống kê vật tư y tế thanh toán bhyt\19?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Thống kê vật tư y tế thanh toán BHYT\19; dòng MD 34497, trang module 2613

### FAQ-733 — BÁO CÁO — Thống kê thuốc thanh toán BHYT\20

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thống kê thuốc thanh toán bhyt\20?
- huong dan thong ke thuoc thanh toan bhyt\20?
- hd thống kê thuốc thanh toán bhyt\20?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Thống kê thuốc thanh toán BHYT\20; dòng MD 34517, trang module 2613

### FAQ-734 — BÁO CÁO — Thống kê dịch vụ kỹ thuật thanh toán BHYT\21

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thống kê dịch vụ kỹ thuật thanh toán bhyt\21?
- huong dan thong ke dich vu ky thuat thanh toan bhyt\21?
- hd thống kê dịch vụ kỹ thuật thanh toán bhyt\21?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Thống kê dịch vụ kỹ thuật thanh toán BHYT\21; dòng MD 34537, trang module 2613

### FAQ-735 — BÁO CÁO — DS người bệnh BHYT khám chữa bệnh ngoại trú đề nghị thanh toán\79

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn ds người bệnh bhyt khám chữa bệnh ngoại trú đề nghị thanh toán\79?
- huong dan ds nguoi benh bhyt kham chua benh ngoai tru de nghi thanh toan\79?
- hd ds người bệnh bhyt khám chữa bệnh ngoại trú đề nghị thanh toán\79?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > DS người bệnh BHYT khám chữa bệnh ngoại trú đề nghị thanh toán\79; dòng MD 34555, trang module 2613

### FAQ-736 — BÁO CÁO — Báo cáo 80a BHYT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo 80a bhyt?
- huong dan bao cao 80a bhyt?
- hd báo cáo 80a bhyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo 80a BHYT; dòng MD 34573, trang module 2613

### FAQ-737 — BÁO CÁO — Báo cáo tình hình phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo tình hình phẫu thuật thủ thuật?
- huong dan bao cao tinh hinh phau thuat thu thuat?
- hd báo cáo tình hình phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo tình hình phẫu thuật thủ thuật; dòng MD 34593, trang module 2613

### FAQ-738 — BÁO CÁO — Báo cáo chấm công phẫu thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo chấm công phẫu thuật?
- huong dan bao cao cham cong phau thuat?
- hd báo cáo chấm công phẫu thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo chấm công phẫu thuật; dòng MD 34611, trang module 2613

### FAQ-739 — BÁO CÁO — Báo cáo chi phí PT và doanh thu PT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo chi phí pt và doanh thu pt?
- huong dan bao cao chi phi pt va doanh thu pt?
- hd báo cáo chi phí pt và doanh thu pt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo chi phí PT và doanh thu PT; dòng MD 34629, trang module 2613

### FAQ-740 — BÁO CÁO — Báo cáo tổng hợp PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo tổng hợp pttt?
- huong dan bao cao tong hop pttt?
- hd báo cáo tổng hợp pttt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo tổng hợp PTTT; dòng MD 34649, trang module 2613

### FAQ-741 — BÁO CÁO — Báo cáo chi tiết PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo chi tiết pttt?
- huong dan bao cao chi tiet pttt?
- hd báo cáo chi tiết pttt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo chi tiết PTTT; dòng MD 34669, trang module 2613

### FAQ-742 — BÁO CÁO — Báo cáo thuốc có tương tác thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo thuốc có tương tác thuốc?
- huong dan bao cao thuoc co tuong tac thuoc?
- hd báo cáo thuốc có tương tác thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo thuốc có tương tác thuốc; dòng MD 34689, trang module 2613

### FAQ-743 — BÁO CÁO — Báo cáo nhập xuất tồn toàn viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo nhập xuất tồn toàn viện?
- huong dan bao cao nhap xuat ton toan vien?
- hd báo cáo nhập xuất tồn toàn viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo nhập xuất tồn toàn viện; dòng MD 34707, trang module 2613

### FAQ-744 — BÁO CÁO — Báo cáo thuốc đã dùng chưa thanh toán

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo thuốc đã dùng chưa thanh toán?
- huong dan bao cao thuoc da dung chua thanh toan?
- hd báo cáo thuốc đã dùng chưa thanh toán?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo thuốc đã dùng chưa thanh toán; dòng MD 34725, trang module 2613

### FAQ-745 — BÁO CÁO — Báo cáo bệnh nhân ngoại trú chưa nhận thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo bệnh nhân ngoại trú chưa nhận thuốc?
- huong dan bao cao benh nhan ngoai tru chua nhan thuoc?
- hd báo cáo bn ngoại trú chưa nhận thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo bệnh nhân ngoại trú chưa nhận thuốc; dòng MD 34743, trang module 2613

### FAQ-746 — BÁO CÁO — Báo cáo bán hàng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo bán hàng thuốc?
- huong dan bao cao ban hang thuoc?
- hd báo cáo bán hàng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo bán hàng thuốc; dòng MD 34761, trang module 2613

### FAQ-747 — BÁO CÁO — Báo cáo thống kê dịch vụ cận lâm sàng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo thống kê dịch vụ cận lâm sàng?
- huong dan bao cao thong ke dich vu can lam sang?
- hd báo cáo thống kê dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo thống kê dịch vụ cận lâm sàng; dòng MD 34779, trang module 2613

### FAQ-748 — BÁO CÁO — Báo cáo chi tiết dịch vụ cận lâm sàng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn báo cáo chi tiết dịch vụ cận lâm sàng?
- huong dan bao cao chi tiet dich vu can lam sang?
- hd báo cáo chi tiết dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn loại báo cáo; 2) Xuất báo cáo: Nhấn nút [Xuất báo cáo] để hệ thống tổng hợp dữ liệu và hiển thị bản xem trước (Preview) ngay trên màn hình; 3) Ký số xác nhận: Đối với các báo cáo cần tính pháp lý điện tử, nhấn nút [Ký số] để thực hiện xác thực bằng chữ ký số cá nhân/tổ chức; 4) Kết xuất dữ liệu: Nhấn nút [Xuất Excel] để tải tệp báo cáo về máy tính dưới định dạng bảng tính, phục vụ cho việc chỉnh sửa hoặc lưu trữ báo cáo giấy.

**Không được suy diễn:** Chỉ nêu những bước trích được từ heading này; không thêm điều kiện, trạng thái hoặc nghiệp vụ khác.

**Nguồn HDSD:** BÁO CÁO > Báo cáo chi tiết dịch vụ cận lâm sàng; dòng MD 34799, trang module 2613

### FAQ-749 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Đăng nhập SAAS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng nhập saas?
- huong dan dang nhap saas?
- hd đăng nhập saas?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào đường dẫn hệ thống; 2) Nhập thông tin tên đăng nhập, mật khẩu; 3) Nhân “Đăng nhập”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Đăng nhập SAAS; dòng MD 168, trang module 7

### FAQ-750 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Danh mục chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục chức năng?
- huong dan danh muc chuc nang?
- hd danh mục chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Danh mục > Danh mục chức năng; 2) Nhấn “Thêm” hoặc “Sửa” > Nhập thông tin; 3) Nhấn “Lưu”; 4) Chọn một bản ghi cần xóa > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Danh mục chức năng; dòng MD 198, trang module 7

### FAQ-751 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Danh mục phân hệ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục phân hệ?
- huong dan danh muc phan he?
- hd danh mục phân hệ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Danh mục > Danh mục phân hệ; 2) Nhấn “Thêm” hoặc “Sửa” > Nhập thông tin; 3) Nhấn “Lưu”; 4) Chọn một bản ghi cần xóa > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Danh mục phân hệ; dòng MD 243, trang module 7

### FAQ-752 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Danh mục gói dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục gói dịch vụ?
- huong dan danh muc goi dich vu?
- hd danh mục gói dịch vụ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Danh mục > Danh mục gói dịch vụ; 2) Nhấn “Thêm” hoặc “Sửa” > Nhập thông tin; 3) Nhấn “Lưu”; 4) Chọn một bản ghi cần xóa > Nhấn “Xóa”; 5) Nhấn “Cấu hình gói dịch vụ”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Danh mục gói dịch vụ; dòng MD 290, trang module 7

### FAQ-753 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Danh mục gói mở rộng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh mục gói mở rộng?
- huong dan danh muc goi mo rong?
- hd danh mục gói mở rộng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Danh mục > Danh mục gói mở rộng; 2) Nhấn “Thêm” hoặc “Sửa” > Nhập thông tin; 3) Nhấn “Lưu”; 4) Chọn một bản ghi cần xóa > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Danh mục gói mở rộng; dòng MD 356, trang module 7

### FAQ-754 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Quản lý đơn hang

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý đơn hang?
- huong dan quan ly don hang?
- hd quản lý đơn hang?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản lý đơn hàng; 2) Nhập điều kiện tìm kiếm; 3) Nhấn “Tìm kiếm”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Quản lý đơn hang; dòng MD 407, trang module 7

### FAQ-755 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Chi tiết đơn hang

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chi tiết đơn hang?
- huong dan chi tiet don hang?
- hd chi tiết đơn hang?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản lý đơn hàng; 2) Chọn 1 bản ghi > Nhấn “Chi tiết”; 3) Nhập thông tin đơn hàng > Nhấn “Duyệt đơn hàng” để phê duyệt đơn hàng hoặc “Từ chối” để từ chối phê duyệt đơn hàng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Chi tiết đơn hang; dòng MD 442, trang module 7

### FAQ-756 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Quản lý hợp đồng - Tab Danh sách hợp đồng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý hợp đồng - tab danh sách hợp đồng?
- huong dan quan ly hop dong - tab danh sach hop dong?
- hd quản lý hợp đồng - tab danh sách hợp đồng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản lý hợp đồng; 2) Nhập điều kiện tìm kiếm > Nhấn “Tìm kiếm”; 3) Chọn hợp đồng trạng thái Chờ duyệt > Nhấn “Xóa” để xóa hợp đồng; 4) Chọn hợp đồng trạng thái Đang hiệu lực hoặc Hết hạn > Nhấn “Gia hạn hợp đồng” để thực hiện gia hạn thời gian cho hợp đồng; 5) Chọn hợp đồng trạng thái Đang hiệu lực hoặc Hết hạn > Nhấn “Hủy hợp đồng” để thực hiện hủy hợp đồng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Quản lý hợp đồng - Tab Danh sách hợp đồng; dòng MD 489, trang module 7

### FAQ-757 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Chi tiết hợp đồng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chi tiết hợp đồng?
- huong dan chi tiet hop dong?
- hd chi tiết hợp đồng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản lý hợp đồng; 2) Chọn hợp đồng > Nhấn “Chi tiết”; 3) Nhấn “Phê duyệt” để phê duyệt hợp đồng hoặc “Từ chối” để từ chối phê duyệt hợp đồng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Chi tiết hợp đồng; dòng MD 542, trang module 7

### FAQ-758 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Đăng ký

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng ký?
- huong dan dang ky?
- hd đăng ký?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin Cơ sở y tế > Nhấn “Tiếp tục”; Nếu chọn “Hình thức khởi tạo dữ liệu” là “Khai báo mới” => Chuyển sang bước 6; Nếu chọn “Hình thức khởi tạo dữ liệu” là “Chuyển đổi từ HIS cũ (thuộc VNPT)” => Chuyển sang bước 5; 2) Nhập thông tin Khai báo chuyển đổi dữ liệu > Nhấn “Tiếp tục”; 3) Chọn gói dịch vụ chính để khởi tạo HIS 4.0 > Nhấn “Tiếp tục”; 4) Nhập mã xác nhận được gửi về email > Nhấn “Xác nhận”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Đăng ký; dòng MD 604, trang module 7

### FAQ-759 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Thông tin khách hàng - Tab Thông tin chung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thông tin khách hàng - tab thông tin chung?
- huong dan thong tin khach hang - tab thong tin chung?
- hd thông tin khách hàng - tab thông tin chung?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng click vào tên khách hàng > Thông tin khách hàng; 2) Chọn tab Thông tin chung; 3) Click “Sửa”; 4) Nhập thông tin cần chỉnh sửa > Nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Thông tin khách hàng - Tab Thông tin chung; dòng MD 750, trang module 7

### FAQ-760 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Mua thêm gói dịch vụ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn mua thêm gói dịch vụ?
- huong dan mua them goi dich vu?
- hd mua thêm gói dịch vụ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Click Đăng ký.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Mua thêm gói dịch vụ; dòng MD 896, trang module 7

### FAQ-761 — QUẢN TRỊ HỆ THỐNG — Quản lý Kinh doanh & Dịch vụ — Xác nhận thông tin chuyển đổi dữ liệu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xác nhận thông tin chuyển đổi dữ liệu?
- huong dan xac nhan thong tin chuyen doi du lieu?
- hd xác nhận thông tin chuyển đổi dữ liệu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng click vào tên người dùng > Chọn Thông tin chuyển đổi; 2) Kiểm tra các dữ liệu chuyển đổi trên HIS 4.0 đã đáp ứng yêu cầu hay chưa; Nếu đáp ứng, click Xác nhận thông tin chuyển đổi; Nếu không đáp ứng, click Dữ liệu không đạt > Nhập mô tả dữ liệu không đạt yêu cầu > Click Lưu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản lý Kinh doanh & Dịch vụ > Xác nhận thông tin chuyển đổi dữ liệu; dòng MD 1107, trang module 7

### FAQ-762 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Đăng nhập

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng nhập?
- huong dan dang nhap?
- hd đăng nhập?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập tên đăng nhập, mật khẩu; 2) Nhấn Đăng nhập.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Đăng nhập; dòng MD 1160, trang module 7

### FAQ-763 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Thiết lập khoa/ phòng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thiết lập khoa/ phòng?
- huong dan thiet lap khoa/ phong?
- hd thiết lập khoa/ phòng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng click vào phần thông tin người dùng; 2) Nhấn “Thiết lập khoa phòng”; 3) Chọn khoa, phòng thiết lập; 4) Nhấn “Thiết lập”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Thiết lập khoa/ phòng; dòng MD 1207, trang module 7

### FAQ-764 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Đổi mật khẩu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đổi mật khẩu?
- huong dan doi mat khau?
- hd đổi mật khẩu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng click vào phần thông tin người dùng; 2) Nhấn “Đổi mật khẩu”; 3) Nhập thông tin mật khẩu cũ, mật khẩu mới; 4) Nhấn “Lưu”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Đổi mật khẩu; dòng MD 1235, trang module 7

### FAQ-765 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Hồ sơ cá nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hồ sơ cá nhân?
- huong dan ho so ca nhan?
- hd hồ sơ cá nhân?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng click vào phần thông tin người dùng; 2) Nhấn Hồ sơ cá nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Hồ sơ cá nhân; dòng MD 1273, trang module 7

### FAQ-766 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý cấu hình

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý cấu hình?
- huong dan quan ly cau hinh?
- hd quản lý cấu hình?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Danh mục > Cấu hình hệ thống > Cấu hình nghiệp vụ; 2) Chọn mã cấu hình; 3) Tìm cấu hình cần thay đổi > Nhập giá trị mới; 4) Nhấn Cập nhật > Nhấn Lưu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý cấu hình; dòng MD 1295, trang module 7

### FAQ-767 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý người dùng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý người dùng?
- huong dan quan ly nguoi dung?
- hd quản lý người dùng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý người dùng; 2) Nhấn “Thêm” hoặc “Sửa” > Nhập thông tin người dùng; 3) Nhấn “Lưu”; 4) Chọn bản ghi cần thực hiện xóa > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý người dùng; dòng MD 1321, trang module 7

### FAQ-768 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý nhóm người dùng - Thông tin chi tiết

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhóm người dùng - thông tin chi tiết?
- huong dan quan ly nhom nguoi dung - thong tin chi tiet?
- hd quản lý nhóm người dùng - thông tin chi tiết?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý nhóm người dùng; 2) Nhấn “Thêm” > Nhập thông tin nhóm người dùng; 3) Nhấn “Lưu”; 4) Chọn bản ghi cần sửa > Nhấn > Nhấn “Chỉnh Sửa” > Nhập thông tin nhóm người dùng; 5) Chọn bản ghi cần xóa > Nhấn > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý nhóm người dùng - Thông tin chi tiết; dòng MD 1379, trang module 7

### FAQ-769 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý nhóm người dùng - Phân quyền chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhóm người dùng - phân quyền chức năng?
- huong dan quan ly nhom nguoi dung - phan quyen chuc nang?
- hd quản lý nhóm người dùng - phân quyền chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý nhóm người dùng; 2) Chọn một bản ghi nhóm người dùng > Nhấn > Nhấn “Phân quyền chức năng”; 3) Chọn chức năng cần phân quyền, bỏ phân quyền; 4) Nhấn để thêm quyền hoặc để bỏ quyền.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý nhóm người dùng - Phân quyền chức năng; dòng MD 1433, trang module 7

### FAQ-770 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý nhóm người dùng - Phân quyền thao tác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhóm người dùng - phân quyền thao tác?
- huong dan quan ly nhom nguoi dung - phan quyen thao tac?
- hd quản lý nhóm người dùng - phân quyền thao tác?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý nhóm người dùng; 2) Chọn một bản ghi nhóm người dùng > Nhấn > Nhấn “Phân quyền thao tác”; 3) Click chọn hoặc bỏ chọn các thao tác cần phân quyền; 4) Nhấn “Cập nhật”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý nhóm người dùng - Phân quyền thao tác; dòng MD 1477, trang module 7

### FAQ-771 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý nhóm người dùng - Phân quyền báo cáo

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý nhóm người dùng - phân quyền báo cáo?
- huong dan quan ly nhom nguoi dung - phan quyen bao cao?
- hd quản lý nhóm người dùng - phân quyền báo cáo?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý nhóm người dùng; 2) Chọn một bản ghi nhóm người dùng > Nhấn > Nhấn “Phân quyền báo cáo”; 3) Chọn báo cáo cần phân quyền, bỏ phân quyền; 4) Nhấn để thêm quyền hoặc để bỏ quyền.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý nhóm người dùng - Phân quyền báo cáo; dòng MD 1517, trang module 7

### FAQ-772 — QUẢN TRỊ HỆ THỐNG — Quản trị hệ thống — Quản lý quyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý quyền?
- huong dan quan ly quyen?
- hd quản lý quyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Quản trị hệ thống > Quản lý quyền > Quản lý quyền; 2) Nhấn “Thêm” hoặc chọn một bản ghi cần sửa và nhấn “Sửa” > Nhập thông tin; 3) Nhấn “Lưu”; 4) Chọn một bản ghi cần xóa > Nhấn “Xóa”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN TRỊ HỆ THỐNG > Quản trị hệ thống > Quản lý quyền; dòng MD 1553, trang module 7

### FAQ-773 — TIẾP NHẬN KHÁM BỆNH — Tiếp nhận đăng ký khám bệnh cho bệnh nhân — Tiếp nhận bệnh nhân bảo hiểm y tế

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tiếp nhận bệnh nhân bảo hiểm y tế?
- huong dan tiep nhan benh nhan bao hiem y te?
- hd tiếp nhận bn bhyt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng là “BHYT”; 2) Điền thông tin hành chính, bảo hiểm y tế, thông tin phiếu khám; 3) Click để lưu thông tin tiếp nhận; 4) Hệ thống thông báo thành công và tự làm mới màn hình sau 5 giây.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tiếp nhận đăng ký khám bệnh cho bệnh nhân > Tiếp nhận bệnh nhân bảo hiểm y tế; dòng MD 2799, trang module 139

### FAQ-774 — TIẾP NHẬN KHÁM BỆNH — Tiếp nhận đăng ký khám bệnh cho bệnh nhân — Tiếp nhận bệnh nhân Viện phí, Dịch vụ, Miễn phí

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tiếp nhận bệnh nhân viện phí, dịch vụ, miễn phí?
- huong dan tiep nhan benh nhan vien phi, dich vu, mien phi?
- hd tiếp nhận bn viện phí, dịch vụ, miễn phí?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng là “Viện phí”, “Dịch vụ” hoặc “Miễn phí”; 2) Điền các thông tin hành chính, thông tin phiếu khám; 3) Click để lưu thông tin tiếp nhận cho BN; 4) Hệ thống thông báo thành công và tự làm mới màn hình sau 5 giây.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tiếp nhận đăng ký khám bệnh cho bệnh nhân > Tiếp nhận bệnh nhân Viện phí, Dịch vụ, Miễn phí; dòng MD 2823, trang module 139

### FAQ-775 — TIẾP NHẬN KHÁM BỆNH — Tiếp nhận đăng ký khám bệnh cho bệnh nhân — Tiếp nhận bệnh nhân khám sức khỏe cá nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tiếp nhận bệnh nhân khám sức khỏe cá nhân?
- huong dan tiep nhan benh nhan kham suc khoe ca nhan?
- hd tiếp nhận bn khám sức khỏe cá nhân?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng bệnh nhân; 2) Điền thông tin hành chính, bảo hiểm y tế (nếu có), thông tin phiếu khám; 3) Tại phần Thông tin phiếu khám, người dùng chọn Yêu cầu khám trong combobox Yêu cầu khám; 4) Click để mở drawer Chọn phòng khám sức khỏe cá nhân theo yêu cầu khám; 5) Tick chọn phòng khám nhận kết quả khám (1 trong những phòng Không bắt buộc).

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tiếp nhận đăng ký khám bệnh cho bệnh nhân > Tiếp nhận bệnh nhân khám sức khỏe cá nhân; dòng MD 2847, trang module 139

### FAQ-776 — TIẾP NHẬN KHÁM BỆNH — Tiếp nhận đăng ký khám bệnh cho bệnh nhân — Kiểm tra thẻ Bảo hiểm từ cổng Bảo hiểm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn kiểm tra thẻ bảo hiểm từ cổng bảo hiểm?
- huong dan kiem tra the bao hiem tu cong bao hiem?
- hd kiểm tra thẻ bảo hiểm từ cổng bảo hiểm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn Đối tượng bệnh nhân là BHYT; 2) Điền thông tin mã thẻ BHYT của BN vào trường Mã thẻ tại phần Bảo hiểm y tế; 3) Click chữ để kiểm tra thông tin BHYT vừa nhập so với cổng bảo hiểm; 4) Hệ thống hiển thị kết quả kiểm tra tại màn hình Kiểm tra bảo hiểm y tế.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** TIẾP NHẬN KHÁM BỆNH > Tiếp nhận đăng ký khám bệnh cho bệnh nhân > Kiểm tra thẻ Bảo hiểm từ cổng Bảo hiểm; dòng MD 2877, trang module 139

### FAQ-777 — KHÁM BỆNH NGOẠI TRÚ — Khám lâm sàng (khám bệnh, hỏi bệnh) — Hướng dẫn nhập thông tin Khám lâm sàng:

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hướng dẫn nhập thông tin khám lâm sàng:?
- huong dan huong dan nhap thong tin kham lam sang:?
- hd hướng dẫn nhập thông tin khám lâm sàng:?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Điền thông tin Khám lâm sàng; Chọn thời gian bắt đầu khám:; Chọn danh sách mẫu (người dùng có thể chọn hoặc không chọn lấy thông tin từ mẫu): người dùng có thể chọn trực tiếp từ combobox hoặc nhấn nút để mở danh sách chi; Lý do vào viện: nhập lý do bệnh nhân đến khám; 2) Điền Thông tin sinh tồn - Chọn nút hoặc chọn Thông tin sinh tồn để mở Thông tin sinh tồn; Mạch (lần/phút): nhập số lần đập tim mỗi phút.; Nhiệt độ (°C): nhập nhiệt độ cơ thể đo được.; Huyết áp (mmHg): nhập huyết áp tâm thu và tâm trương.; Nhịp thở (lần/phút): nhập số lần thở mỗi phút; 3) Điền thông tin Khám bệnh:; Khám toàn thân/Khám bộ phận: nhập mô tả kết quả khám tổng quát hoặc khám từng bộ phận.; Chẩn đoán tạm đoán (TD): nhập chẩn đoán ban đầu.; Chẩn đoán ban đầu: nhập/chọn mã bệnh (có thể chọn từ danh mục hoặc gõ tìm).; Chẩn đoán chính: nhập/chọn chẩn đoán chính của bệnh nhân, nhập ghi chú nếu có; 4) Điền thông tin Khám bệnh vợ/Khám bệnh chồng:; Lý do vào viện: nhập lý do bệnh nhân đến khám.; Quá trình bệnh lý: nhập diễn biến chính của bệnh.; Tiền sử bệnh: nhập thông tin tiền sử bệnh, gồm bản thân và gia đình; 5) Điền thông tin Khám mắt:; Thị lực có kính (MT/MP): nhập kết quả sau khi đeo kính.; Nhãn áp (mmHg): nhập giá trị nhãn áp mắt trái/phải.; Khô mắt (mm): nhập số đo khô mắt ở mắt trái/phải.; Đo khúc xạ mắt: nhập kết quả đo khúc xạ.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám lâm sàng (khám bệnh, hỏi bệnh) > Hướng dẫn nhập thông tin Khám lâm sàng:; dòng MD 3425, trang module 191

### FAQ-778 — KHÁM BỆNH NGOẠI TRÚ — Khám lâm sàng (khám bệnh, hỏi bệnh) — Xem danh sách triệu chứng mẫu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem danh sách triệu chứng mẫu?
- huong dan xem danh sach trieu chung mau?
- hd xem danh sách triệu chứng mẫu?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám lâm sàng; 2) Tại phần Khám bệnh, click nút bên cạnh ô nhập Chẩn đoán ban đầu; 3) Người dùng tick chọn một hoặc nhiều triệu chứng trong Danh sách triệu chứng mẫu; 4) Click hệ thống sẽ đưa dữ liệu vào ô nhập.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám lâm sàng (khám bệnh, hỏi bệnh) > Xem danh sách triệu chứng mẫu; dòng MD 3571, trang module 191

### FAQ-779 — KHÁM BỆNH NGOẠI TRÚ — Khám lâm sàng (khám bệnh, hỏi bệnh) — Chọn kết quả cận lâm sàng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chọn kết quả cận lâm sàng?
- huong dan chon ket qua can lam sang?
- hd chọn kết quả cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám lâm sàng; 2) Tại phần Khám bệnh, click nút; 3) Người dùng tick chọn một hoặc nhiều kết quả trong danh sách Kết quả cận lâm sàng; 4) Click hệ thống sẽ đưa dữ liệu vào ô nhập.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám lâm sàng (khám bệnh, hỏi bệnh) > Chọn kết quả cận lâm sàng; dòng MD 3591, trang module 191

### FAQ-780 — KHÁM BỆNH NGOẠI TRÚ — Khám lâm sàng (khám bệnh, hỏi bệnh) — Chọn dữ liệu sử dụng thuốc

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chọn dữ liệu sử dụng thuốc?
- huong dan chon du lieu su dung thuoc?
- hd chọn dữ liệu sử dụng thuốc?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Khám lâm sàng; 2) Tại phần Khám bệnh, click nút; 3) Hệ thống mở popup ĐƠN THUỐC VẬT TƯ CŨ, hiển thị danh sách thuốc/vật tư đã được kê trước đó cho bệnh nhân; 4) Người dùng tick chọn 1 hoặc nhiều thuốc/vật tư trong danh sách; 5) Click nút → Hệ thống tự động đưa dữ liệu đã chọn vào phần khám bệnh hiện tại.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Khám lâm sàng (khám bệnh, hỏi bệnh) > Chọn dữ liệu sử dụng thuốc; dòng MD 3611, trang module 191

### FAQ-781 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định dịch vụ cho bệnh nhân — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ cls?
- huong dan chi dinh dich vu cls?
- hd chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định dịch vụ cho bệnh nhân > Chỉ định dịch vụ CLS; dòng MD 3784, trang module 191

### FAQ-782 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định dịch vụ cho bệnh nhân — 3.4.5.2. Xóa dịch vụ chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.4.5.2. xóa dịch vụ chỉ định?
- huong dan 3.4.5.2. xoa dich vu chi dinh?
- hd 3.4.5.2. xóa dịch vụ chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhấn vào nút ở mỗi mục dịch vụ chỉ định trong danh sách; 2) Click xóa dịch vụ; 3) Hệ thống xóa dịch vụ chỉ định khỏi danh sách.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định dịch vụ cho bệnh nhân > 3.4.5.2. Xóa dịch vụ chỉ định; dòng MD 3834, trang module 191

### FAQ-783 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định thuốc, vật tư cho bệnh nhân — Các bước thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn các bước thực hiện?
- huong dan cac buoc thuc hien?
- hd các bước thực hiện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định thuốc, vật tư cho bệnh nhân > Các bước thực hiện; dòng MD 4023, trang module 191

### FAQ-784 — KHÁM BỆNH NGOẠI TRÚ — Quản lý, chỉ định thuốc, vật tư cho bệnh nhân > Các bước thực hiện — Thêm phiếu thuốc vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm phiếu thuốc vật tư?
- huong dan them phieu thuoc vat tu?
- hd thêm phiếu thuốc vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Quản lý, chỉ định thuốc, vật tư cho bệnh nhân > Các bước thực hiện > Thêm phiếu thuốc vật tư; dòng MD 4031, trang module 191

### FAQ-785 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh — Xử trí nhập viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí nhập viện?
- huong dan xu tri nhap vien?
- hd xử trí nhập viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí nhập viện cho bệnh nhân; 2) Người dùng điền các trường thông tin bắt buộc; 3) Click để lưu xử trí; 4) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh > Xử trí nhập viện; dòng MD 4170, trang module 191

### FAQ-786 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh — Xử trí điều trị ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí điều trị ngoại trú?
- huong dan xu tri dieu tri ngoai tru?
- hd xử trí điều trị ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí điều trị ngoại trú cho bệnh nhân; 2) Người dùng điền/ chỉnh sửa các trường thông tin bắt buộc còn lại; 3) Người dùng click để lưu xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh > Xử trí điều trị ngoại trú; dòng MD 4211, trang module 191

### FAQ-787 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh — Xử trí hẹn khám cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí hẹn khám cho bệnh nhân?
- huong dan xu tri hen kham cho benh nhan?
- hd xử trí hẹn khám cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí hẹn khám mới cho bệnh nhân; 2) Điền/ chỉnh sửa các trường thông tin trong mục thông tin hẹn khám; 3) Người dùng click để lưu xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh > Xử trí hẹn khám cho bệnh nhân; dòng MD 4233, trang module 191

### FAQ-788 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh — 3.4.7.4. Xử trí cấp toa cho về cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.4.7.4. xử trí cấp toa cho về cho bệnh nhân?
- huong dan 3.4.7.4. xu tri cap toa cho ve cho benh nhan?
- hd 3.4.7.4. xử trí cấp toa cho về cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí cấp toa cho về cho bệnh nhân; 2) Điền/ chỉnh sửa các trường thông tin trong mục thông tin ra viện; 3) Người dùng click để lưu xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh > 3.4.7.4. Xử trí cấp toa cho về cho bệnh nhân; dòng MD 4257, trang module 191

### FAQ-789 — KHÁM BỆNH NGOẠI TRÚ — Xử trí khám bệnh — 3.4.7.5. Xử trí chuyển viện cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.4.7.5. xử trí chuyển viện cho bệnh nhân?
- huong dan 3.4.7.5. xu tri chuyen vien cho benh nhan?
- hd 3.4.7.5. xử trí chuyển viện cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí chuyển viện cho bệnh nhân; 2) Điền/ chỉnh sửa các trường thông tin trong mục thông tin chuyển viện; 3) Người dùng click để lưu xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Xử trí khám bệnh > 3.4.7.5. Xử trí chuyển viện cho bệnh nhân; dòng MD 4285, trang module 191

### FAQ-790 — KHÁM BỆNH NGOẠI TRÚ — Tai nạn thương tích — Thêm thông tin tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm thông tin tai nạn thương tích?
- huong dan them thong tin tai nan thuong tich?
- hd thêm thông tin tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích; 2) Nhập các thông tin bắt buộc:; + Nếu chọn Tai nạn giao thông: hiện trường Loại tai nạn GT và Mũ; 3) Nhấn Lưu để lưu thông tin.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Tai nạn thương tích > Thêm thông tin tai nạn thương tích; dòng MD 5670, trang module 191

### FAQ-791 — KHÁM BỆNH NGOẠI TRÚ — Tai nạn thương tích — Chỉnh sửa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉnh sửa thông tin?
- huong dan chinh sua thong tin?
- hd chỉnh sửa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Chỉnh sửa các thông tin cần thay đổi; 3) Nhấn Lưu để cập nhật thông tin thay đổi cho Tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Tai nạn thương tích > Chỉnh sửa thông tin; dòng MD 5691, trang module 191

### FAQ-792 — KHÁM BỆNH NGOẠI TRÚ — Tai nạn thương tích — Xóa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa thông tin?
- huong dan xoa thong tin?
- hd xóa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Nhấn nút Xóa; 3) 1.22.6 In phiếu tai nạn thương tích; 4) Sau khi lưu thông tin, nhấn In, chọn loại phiếu; 5) Hệ thống sẽ xuất phiếu thông tin tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Tai nạn thương tích > Xóa thông tin; dòng MD 5697, trang module 191

### FAQ-793 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Mở bệnh án dài ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn mở bệnh án dài ngày?
- huong dan mo benh an dai ngay?
- hd mở bệnh án dài ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trên màn hình Danh sách khám bệnh, chọn bệnh nhân cần mở bệnh án bằng cách nhấp chuột vào dòng tương ứng; 2) Nhấn nút; 3) Cửa sổ Mở bệnh án hiện ra, tại mục Loại bệnh án, chọn loại bệnh án phù hợp; 4) Nhấn nút Lưu (F4) để hoàn tất thao tác mở bệnh án cho bệnh nhân và hệ thống sẽ tự động chuyển tới màn hình nhập bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Mở bệnh án dài ngày; dòng MD 5813, trang module 191

### FAQ-794 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Thêm lần khám vào bệnh án dài ngày cũ

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm lần khám vào bệnh án dài ngày cũ?
- huong dan them lan kham vao benh an dai ngay cu?
- hd thêm lần khám vào bệnh án dài ngày cũ?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trên màn hình Danh sách khám bệnh, chọn bệnh nhân cần mở bệnh án bằng cách nhấp chuột vào dòng tương ứng; 2) Nhấn nút (nút màu xanh nằm phía trên, góc phải danh sách); 3) Cửa sổ Thêm lần khám vào bệnh án hiện ra, tại mục Chọn bệnh án, chọn bệnh án cũ; 4) Nhấn nút Đồng ý để hoàn tất thao tác thêm lần khám hiện tại vào bệnh án đã tồn tại và hệ thống tự động chuyển sang màn hình nhập bệnh án chi tiết.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Thêm lần khám vào bệnh án dài ngày cũ; dòng MD 5847, trang module 191

### FAQ-795 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Nhập thông tin bệnh án dài ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin bệnh án dài ngày?
- huong dan nhap thong tin benh an dai ngay?
- hd nhập thông tin bệnh án dài ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng khám bệnh; 2) Nhấn đúp vào BN; 3) Nhấn menu Bệnh án chi tiết; 4) Nhập thông tin khám bệnh, hỏi bệnh, tổng kết bệnh án; Người dùng có thể nhấn nút để lấy nhanh các CLS đã chỉ định cho bệnh nhân vào trường “tóm tắt KQ cận lâm sàng”; Người dùng có thể nhấn nút để lấy nhanh các CLS đã chỉ định cho bệnh nhân vào trường “tóm tắt KQ cận lâm sàng có giá trị chẩn đoán”; 5) Nhấn để lưu thông tin bệnh án; Hoặc nhấn để lưu dữ liệu đồng thời in bệnh án.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Nhập thông tin bệnh án dài ngày; dòng MD 5871, trang module 191

### FAQ-796 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Đổi loại bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đổi loại bệnh án?
- huong dan doi loai benh an?
- hd đổi loại bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng khám bệnh; 2) Nhấn đúp vào bệnh nhân đã mở bệnh án dài ngày; 3) Chọn loại bệnh án; 4) Nhấn “Cập nhật” để hoàn tất thao tác đổi loại bệnh án. Sau đó hệ thống tự động xóa bệnh án cũ và load lên màn hình nhập theo loại bệnh án mới.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Đổi loại bệnh án; dòng MD 5910, trang module 191

### FAQ-797 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Đưa lần khám ra khỏi bệnh án

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đưa lần khám ra khỏi bệnh án?
- huong dan dua lan kham ra khoi benh an?
- hd đưa lần khám ra khỏi bệnh án?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng khám bệnh; 2) Chọn bệnh nhân đã mở BADN-> Nhấn “Mở BADN” để mở màn hình cập nhật bệnh án; 3) Nhấn “Đưa ra khỏi BA” để thực hiện đưa lần khám ra khỏi BADN -> Nhấn “Đồng ý” để hoàn tất đưa lần khám ra khỏi BADN.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Đưa lần khám ra khỏi bệnh án; dòng MD 5927, trang module 191

### FAQ-798 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Đóng bệnh án dài ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đóng bệnh án dài ngày?
- huong dan dong benh an dai ngay?
- hd đóng bệnh án dài ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng khám bệnh; 2) Chọn bệnh nhân đã mở BADN-> Nhấn “Mở BADN” để mở màn hình cập nhật bệnh án; 3) Nhập ngày kết thúc và nhấn “Đóng BA” để hoàn tất đóng bệnh án dài ngày.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Đóng bệnh án dài ngày; dòng MD 5952, trang module 191

### FAQ-799 — KHÁM BỆNH NGOẠI TRÚ — Phiếu tạm ứng — Mở lại bệnh án dài ngày

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn mở lại bệnh án dài ngày?
- huong dan mo lai benh an dai ngay?
- hd mở lại bệnh án dài ngày?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng khám bệnh; 2) Chọn bệnh nhân đã đóng BADN-> Nhấn “Mở BADN” để mở màn hình cập nhật bệnh án; 3) Nhấn “Mở lại BA” -> chọn “Đồng ý” để mở lại bệnh án dài ngày.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Phiếu tạm ứng > Mở lại bệnh án dài ngày; dòng MD 5973, trang module 191

### FAQ-800 — KHÁM BỆNH NGOẠI TRÚ — Nhập thông tin chi tiết bệnh án — Bệnh án ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú?
- huong dan benh an ngoai tru?
- hd bệnh án ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nhập thông tin chi tiết bệnh án > Bệnh án ngoại trú; dòng MD 6027, trang module 191

### FAQ-801 — KHÁM BỆNH NGOẠI TRÚ — Nhập thông tin chi tiết bệnh án — Bệnh án ngoại trú răng hàm mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú răng hàm mặt?
- huong dan benh an ngoai tru rang ham mat?
- hd bệnh án ngoại trú răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nhập thông tin chi tiết bệnh án > Bệnh án ngoại trú răng hàm mặt; dòng MD 6142, trang module 191

### FAQ-802 — KHÁM BỆNH NGOẠI TRÚ — Nhập thông tin chi tiết bệnh án — Bệnh án ngoại trú y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú y học cổ truyền?
- huong dan benh an ngoai tru y hoc co truyen?
- hd bệnh án ngoại trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nhập thông tin chi tiết bệnh án > Bệnh án ngoại trú y học cổ truyền; dòng MD 6252, trang module 191

### FAQ-803 — KHÁM BỆNH NGOẠI TRÚ — Nhập thông tin chi tiết bệnh án — Bệnh án ngoại trú phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú phục hồi chức năng?
- huong dan benh an ngoai tru phuc hoi chuc nang?
- hd bệnh án ngoại trú phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** KHÁM BỆNH NGOẠI TRÚ > Nhập thông tin chi tiết bệnh án > Bệnh án ngoại trú phục hồi chức năng; dòng MD 6418, trang module 191

### FAQ-804 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ cls?
- huong dan chi dinh dich vu cls?
- hd chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Chỉ định dịch vụ CLS; dòng MD 7134, trang module 496

### FAQ-805 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — 3.4.5.2. Xóa dịch vụ chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.4.5.2. xóa dịch vụ chỉ định?
- huong dan 3.4.5.2. xoa dich vu chi dinh?
- hd 3.4.5.2. xóa dịch vụ chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhấn vào nút ở mỗi mục dịch vụ chỉ định trong danh sách; 2) Click xóa dịch vụ; 3) Hệ thống xóa dịch vụ chỉ định khỏi danh sách.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > 3.4.5.2. Xóa dịch vụ chỉ định; dòng MD 7184, trang module 496

### FAQ-806 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân — Các bước thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn các bước thực hiện?
- huong dan cac buoc thuc hien?
- hd các bước thực hiện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện; dòng MD 7373, trang module 496

### FAQ-807 — QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện — Thêm phiếu thuốc vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm phiếu thuốc vật tư?
- huong dan them phieu thuoc vat tu?
- hd thêm phiếu thuốc vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện > Thêm phiếu thuốc vật tư; dòng MD 7381, trang module 496

### FAQ-808 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách tờ điều trị — Cập nhật tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cập nhật tờ điều trị?
- huong dan cap nhat to dieu tri?
- hd cập nhật tờ điều trị?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn 3 chấm tại tờ điều trị cần điều chỉnh > Chọ option Cập nhật phiếu > Hiển thị drawler form cập nhật; 2) Nhập thông tin > nhấn Nút Lưu (hoặc phím F4) > Có thể thao tác các nút khác như Lưu và in hoăc các nút liên quan ký số; 3) Nhấn nút X trên bên trái để đóng form.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách tờ điều trị > Cập nhật tờ điều trị; dòng MD 7808, trang module 569

### FAQ-809 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách tờ điều trị — Sao chép tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn sao chép tờ điều trị?
- huong dan sao chep to dieu tri?
- hd sao chép tờ điều trị?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn 3 chấm tại tờ điều trị cần điều chỉnh > Chọn option Sao chép phiếu > Hiển thị drawler form thao tác; 2) Nhập/chọn thông tin; 3) Nhấn nút Lưu hoặc phím F4; 4) Nhấn nút Đóng hoặc X để tắt form.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách tờ điều trị > Sao chép tờ điều trị; dòng MD 7818, trang module 569

### FAQ-810 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách tờ điều trị — Xóa tờ điều trị

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa tờ điều trị?
- huong dan xoa to dieu tri?
- hd xóa tờ điều trị?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn 3 chấm tại tờ điều trị cần điều chỉnh > Chọn option Xóa phiếu > Hiển thị xác nhận; 2) Nhấn nút Có sẽ xóa, còn Không hoặc X sẽ tắt xác nhận không xóa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách tờ điều trị > Xóa tờ điều trị; dòng MD 7830, trang module 569

### FAQ-811 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Danh sách tờ điều trị — In tờ điều trị theo khoảng thời gian

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn in tờ điều trị theo khoảng thời gian?
- huong dan in to dieu tri theo khoang thoi gian?
- hd in tờ điều trị theo khoảng thời gian?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn 3 chấm tại tờ điều trị cần điều chỉnh > Chọn option In tờ điều trị theo khoảng thời gian > Hiển thị drawler thao tác; 2) Chọn Thời gian muốn in => Theo thời gian chỉ định phiếu; 3) Nhấn nút In hoặc phím tắt F10; 4) Nhấn nút đóng hoặc X để tắt form.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Danh sách tờ điều trị > In tờ điều trị theo khoảng thời gian; dòng MD 7844, trang module 569

### FAQ-812 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ cls?
- huong dan chi dinh dich vu cls?
- hd chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Chỉ định dịch vụ CLS; dòng MD 7895, trang module 569

### FAQ-813 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — 3.4.5.2. Xóa dịch vụ chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.4.5.2. xóa dịch vụ chỉ định?
- huong dan 3.4.5.2. xoa dich vu chi dinh?
- hd 3.4.5.2. xóa dịch vụ chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhấn vào nút ở mỗi mục dịch vụ chỉ định trong danh sách; 2) Click xóa dịch vụ; 3) Hệ thống xóa dịch vụ chỉ định khỏi danh sách.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > 3.4.5.2. Xóa dịch vụ chỉ định; dòng MD 7945, trang module 569

### FAQ-814 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân — Các bước thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn các bước thực hiện?
- huong dan cac buoc thuc hien?
- hd các bước thực hiện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện; dòng MD 8134, trang module 569

### FAQ-815 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện — Thêm phiếu thuốc vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm phiếu thuốc vật tư?
- huong dan them phieu thuoc vat tu?
- hd thêm phiếu thuốc vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Chỉ định thuốc vật tư. Hệ thống hiển thị form chỉ định thuốc mặc định; 2) Nhập thông tin; Người dùng cần nhập đầy đủ các thông tin bắt buộc có dấu \ sau để lưu đơn thuốc:; Người dùng nhập tiếp các thông tin còn lại (nếu có); 3) Nhập thông tin thuốc; 4) Chọn loại đối tượng kê:; Chọn Thuốc (Radio button) nếu chỉ kê thuốc.; Hoặc chọn Thuốc và vật tư nếu kê chung; 5) Nhập thông tin thuốc:; Tên thuốc/vật tư: Gõ mã hoặc tên thuốc → hệ thống gợi ý danh sách thuốc tồn kho và còn hạn sử dụng theo thuốc được gõ.; ĐVT: Đơn vị tính tự động hiện theo thuốc được chọn, có thể sửa.; Đường dùng: hệ thống tự hiện thị lên theo thuốc được chọn, có thể sửa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý, chỉ định phiếu thuốc, vật tư cho bệnh nhân > Các bước thực hiện > Thêm phiếu thuốc vật tư; dòng MD 8142, trang module 569

### FAQ-816 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Công khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu công khám?
- huong dan danh sach phieu cong kham?
- hd danh sách phiếu công khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng Khám bệnh; 2) Chọn BN -> Nhấn “Bắt đầu khám” (đối với BN chờ khám) hoặc nhấn “Khám bệnh” (đối với BN đang khám) hoặc click đúp vào BN; 3) Chọn DS phiếu đã chỉ định -> Chọn tab “Công khám”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Công khám; dòng MD 8281, trang module 569

### FAQ-817 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu xét nghiệm?
- huong dan danh sach phieu xet nghiem?
- hd danh sách phiếu xét nghiệm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 3) Chọn tab “Xét nghiệm”; 4) Sao chép phiếu; 5) Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Xét nghiệm; dòng MD 8323, trang module 569

### FAQ-818 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu chẩn đoán hình ảnh?
- huong dan danh sach phieu chan doan hinh anh?
- hd danh sách phiếu chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 3) Chọn tab “CĐHA”; 4) Sao chép phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Chẩn đoán hình ảnh; dòng MD 8457, trang module 569

### FAQ-819 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu phẫu thuật thủ thuật?
- huong dan danh sach phieu phau thuat thu thuat?
- hd danh sách phiếu phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 3) Chọn tab “PTTT”; 4) Sao chép phiếu; 5) Cập nhật PTTT; Mô tả tóm tắt: Hướng dẫn nhập kết quả thực hiện PTTT; Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; Màn hình:; Các bước thực hiện.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Phẫu thuật thủ thuật; dòng MD 8536, trang module 569

### FAQ-820 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu hội chẩn?
- huong dan danh sach phieu hoi chan?
- hd danh sách phiếu hội chẩn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 3) Chọn tab “Phiếu hội chẩn”; Mô tả tóm tắt: Hướng dẫn cập nhật/ chỉnh sửa biên bản hội chẩn; Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; Màn hình:; Các bước thực hiện; 4) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”/ Chọn tab “phiếu hội chẩn”; 5) Chọn phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật Biên bản hội chẩn”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Hội chẩn; dòng MD 8863, trang module 569

### FAQ-821 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án chi tiết — Bệnh án ngoại trú

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú?
- huong dan benh an ngoai tru?
- hd bệnh án ngoại trú?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án chi tiết > Bệnh án ngoại trú; dòng MD 8929, trang module 569

### FAQ-822 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án chi tiết — Bệnh án ngoại trú răng hàm mặt

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú răng hàm mặt?
- huong dan benh an ngoai tru rang ham mat?
- hd bệnh án ngoại trú răng hàm mặt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án chi tiết > Bệnh án ngoại trú răng hàm mặt; dòng MD 9044, trang module 569

### FAQ-823 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án chi tiết — Bệnh án ngoại trú y học cổ truyền

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú y học cổ truyền?
- huong dan benh an ngoai tru y hoc co truyen?
- hd bệnh án ngoại trú y học cổ truyền?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; 5) Nhập thông tin tổng kết bệnh án; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án chi tiết > Bệnh án ngoại trú y học cổ truyền; dòng MD 9154, trang module 569

### FAQ-824 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Bệnh án chi tiết — Bệnh án ngoại trú phục hồi chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bệnh án ngoại trú phục hồi chức năng?
- huong dan benh an ngoai tru phuc hoi chuc nang?
- hd bệnh án ngoại trú phục hồi chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Chọn BN đang điều trị -> Nhấn “Điều trị” hoặc click đúp vào BN; 3) Nhấn menu Bệnh án/Bệnh án chi tiết; 4) Nhập thông tin các tab Hỏi khám bệnh; Người dùng có thể nhấn nút “...” để chọn kết quả CLS đã thực hiện của BN fil vào ô nhập tóm tắt kết quả CLS; 5) Nhập thông tin tổng kết bệnh án.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Bệnh án chi tiết > Bệnh án ngoại trú phục hồi chức năng; dòng MD 9320, trang module 569

### FAQ-825 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thanh toán viện phí — Thanh toán viện phí cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thanh toán viện phí cho bệnh nhân?
- huong dan thanh toan vien phi cho benh nhan?
- hd thanh toán viện phí cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng thực hiện nhập mã BA của bệnh nhân hoặc quét barcode mã BA để tìm kiếm BN; 5) Ấn Enter => Hệ thống hiển thị thông tin bệnh nhân, thông tin dịch vụ và phiếu thu của bệnh nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thanh toán viện phí > Thanh toán viện phí cho bệnh nhân; dòng MD 11269, trang module 569

### FAQ-826 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Thanh toán viện phí — 3.6.31.2. Tìm kiếm bệnh nhân cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.31.2. tìm kiếm bệnh nhân cho bệnh nhân?
- huong dan 3.6.31.2. tim kiem benh nhan cho benh nhan?
- hd 3.6.31.2. tìm kiếm bn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng click để mở màn hình tìm kiếm bệnh nhân nâng cao; 5) Người dùng chọn các điều kiện lọc để thực hiện tìm kiếm như: thời gian, trạng thái, loại KCB,….

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Thanh toán viện phí > 3.6.31.2. Tìm kiếm bệnh nhân cho bệnh nhân; dòng MD 11289, trang module 569

### FAQ-827 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý tai nạn thương tích — Thêm thông tin tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm thông tin tai nạn thương tích?
- huong dan them thong tin tai nan thuong tich?
- hd thêm thông tin tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích; 2) Nhập các thông tin bắt buộc:; + Nếu chọn Tai nạn giao thông: hiện trường Loại tai nạn GT và Mũ; 3) Nhấn Lưu để lưu thông tin.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý tai nạn thương tích > Thêm thông tin tai nạn thương tích; dòng MD 11435, trang module 569

### FAQ-828 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý tai nạn thương tích — Chỉnh sửa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉnh sửa thông tin?
- huong dan chinh sua thong tin?
- hd chỉnh sửa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Chỉnh sửa các thông tin cần thay đổi; 3) Nhấn Lưu để cập nhật thông tin thay đổi cho Tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý tai nạn thương tích > Chỉnh sửa thông tin; dòng MD 11456, trang module 569

### FAQ-829 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Quản lý tai nạn thương tích — Xóa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa thông tin?
- huong dan xoa thong tin?
- hd xóa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Nhấn nút Xóa; 3) 1.22.6 In phiếu tai nạn thương tích; 4) Sau khi lưu thông tin, nhấn In, chọn loại phiếu; 5) Hệ thống sẽ xuất phiếu thông tin tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Quản lý tai nạn thương tích > Xóa thông tin; dòng MD 11462, trang module 569

### FAQ-830 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.1 Xử trí ra viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.1 xử trí ra viện?
- huong dan 3.6.35.1 xu tri ra vien?
- hd 3.6.35.1 xử trí ra viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí ra viện cho bệnh nhân; 3) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 4) Người dùng điền thông tin hẹn khám cho bệnh nhân; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.1 Xử trí ra viện; dòng MD 11742, trang module 569

### FAQ-831 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.2. Xử trí chuyển khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.2. xử trí chuyển khoa?
- huong dan 3.6.35.2. xu tri chuyen khoa?
- hd 3.6.35.2. xử trí chuyển khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí chuyển khoa cho bệnh nhân; 3) Người dùng điền các trường thông tin con lại khi chọn xử trí chuyển khoa, bao gồm; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.2. Xử trí chuyển khoa; dòng MD 11778, trang module 569

### FAQ-832 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.3. Xử trí chuyển viện cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.3. xử trí chuyển viện cho bệnh nhân?
- huong dan 3.6.35.3. xu tri chuyen vien cho benh nhan?
- hd 3.6.35.3. xử trí chuyển viện cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí chuyển viện cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn chuyển viện, bao gồm; 4) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.3. Xử trí chuyển viện cho bệnh nhân; dòng MD 11810, trang module 569

### FAQ-833 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.4. Xử trí hẹn khám cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.4. xử trí hẹn khám cho bệnh nhân?
- huong dan 3.6.35.4. xu tri hen kham cho benh nhan?
- hd 3.6.35.4. xử trí hẹn khám cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí hẹn khám cho bệnh nhân; 2) Điền/ chỉnh sửa các trường thông tin trong mục thông tin hẹn khám; 3) Người dùng Click để lưu xử trí, để lưu và ký số, để in form xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.4. Xử trí hẹn khám cho bệnh nhân; dòng MD 11846, trang module 569

### FAQ-834 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.5. Xử trí cho bệnh nhân Xin về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.5. xử trí cho bệnh nhân xin về?
- huong dan 3.6.35.5. xu tri cho benh nhan xin ve?
- hd 3.6.35.5. xử trí cho bn xin về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí Xin về cho bệnh nhân; 3) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 4) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.5. Xử trí cho bệnh nhân Xin về; dòng MD 11870, trang module 569

### FAQ-835 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.6. Xử trí cho bệnh nhân bỏ về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.6. xử trí cho bệnh nhân bỏ về?
- huong dan 3.6.35.6. xu tri cho benh nhan bo ve?
- hd 3.6.35.6. xử trí cho bn bỏ về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí bỏ về cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn Xử trí bỏ về, bao gồm; 4) Người dùng điền các trường thông tin tại mục Xử trí: thông tin bỏ về; 5) Người dùng điền thông tin hẹn khám cho bệnh nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.6. Xử trí cho bệnh nhân bỏ về; dòng MD 11890, trang module 569

### FAQ-836 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.7. Xử trí cho bệnh nhân đưa về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.7. xử trí cho bệnh nhân đưa về?
- huong dan 3.6.35.7. xu tri cho benh nhan dua ve?
- hd 3.6.35.7. xử trí cho bn đưa về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí đưa về cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn Xử trí đưa về, bao gồm; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.7. Xử trí cho bệnh nhân đưa về; dòng MD 11932, trang module 569

### FAQ-837 — QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ — Xử trí điều trị — 3.6.35.8. Xử trí cho bệnh nhân tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.6.35.8. xử trí cho bệnh nhân tử vong?
- huong dan 3.6.35.8. xu tri cho benh nhan tu vong?
- hd 3.6.35.8. xử trí cho bn tử vong?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí tử vong cho bệnh nhân; 3) Nhập thông tin tử vong; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NGOẠI TRÚ > Xử trí điều trị > 3.6.35.8. Xử trí cho bệnh nhân tử vong; dòng MD 11962, trang module 569

### FAQ-838 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý số phiếu thu, hóa đơn — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Quản lý số phiếu thu, hóa đơn; 2) Màn hình.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý số phiếu thu, hóa đơn > Hưỡng dẫn sử dụng chức năng; dòng MD 12209, trang module 987

### FAQ-839 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng; dòng MD 12420, trang module 987

### FAQ-840 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Tìm kiếm phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm phiếu thu, hóa đơn?
- huong dan tim kiem phieu thu, hoa don?
- hd tìm kiếm phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập mã phiếu, chọn thời gian, loại phiếu, trạng thái, người thu, đối tượng…; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn/phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Tìm kiếm phiếu thu, hóa đơn; dòng MD 12430, trang module 987

### FAQ-841 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu thu, hóa đơn?
- huong dan duyet phieu thu, hoa don?
- hd duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Duyệt phiếu thu, hóa đơn; dòng MD 12442, trang module 987

### FAQ-842 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Gỡ duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gỡ duyệt phiếu thu, hóa đơn?
- huong dan go duyet phieu thu, hoa don?
- hd gỡ duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gỡ duyệt (2) để xác nhận gỡ duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Mở khóa thành công!” (3) → hóa đơn đã được gỡ duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Gỡ duyệt phiếu thu, hóa đơn; dòng MD 12456, trang module 987

### FAQ-843 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Gửi hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi hóa đơn?
- huong dan gui hoa don?
- hd gửi hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gửi hóa đơn (2); 3) Hệ thống hiển thị thông báo “Thành công – Gửi hóa đơn điện tử thành công!” (3) → hóa đơn đã được gửi đi. Trạng thái hóa đơn chuyển thành “Đã gửi” Button “Gửi hóa đơn” sẽ ẩn đi.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Gửi hóa đơn; dòng MD 12472, trang module 987

### FAQ-844 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn có trạng thái Đã gửi trong danh sách (1); 2) Nhấn nút Phát hành (2) để thực hiện phát hành hóa đơn điện tử; 3) Hệ thống hiển thị thông báo “Thành công – Phát hành hóa đơn thành công” → hóa đơn đã được phát hành chính thức.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Phát hành hóa đơn; dòng MD 12488, trang module 987

### FAQ-845 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Xem hóa đơn điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem hóa đơn điện tử?
- huong dan xem hoa don dien tu?
- hd xem hóa đơn điện tử?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trong danh sách hóa đơn, chọn hóa đơn có trạng thái Đã phát hành (1); 2) Nhấn nút Xem HĐĐT (2) → hệ thống sẽ hiển thị thông tin chi tiết hóa đơn điện tử.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Xem hóa đơn điện tử; dòng MD 12502, trang module 987

### FAQ-846 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng — Nhập thông tin bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin bệnh nhân?
- huong dan nhap thong tin benh nhan?
- hd nhập thông tin bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần điều chỉnh thông tin khách hàng; 2) Chọn chức năng “Nhập thông tin BN”; 3) Hệ thống hiển thị drawer “Nhập thông tin bệnh nhân”; Cửa sổ nhập liệu mở ra bên phải màn hình.; Điều chỉnh/cập nhật các thông tin cần thiết; 4) Lưu thông tin; Sau khi nhập/chỉnh sửa, bấm nút Lưu để hoàn tất.; Nếu không muốn thay đổi, bấm Đóng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS BN thanh toán viện phí > Hưỡng dẫn sử dụng chức năng > Nhập thông tin bệnh nhân; dòng MD 12516, trang module 987

### FAQ-847 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng; dòng MD 12620, trang module 987

### FAQ-848 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Tìm kiếm phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm phiếu thu, hóa đơn?
- huong dan tim kiem phieu thu, hoa don?
- hd tìm kiếm phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập mã phiếu, chọn thời gian, loại phiếu, trạng thái, người thu, đối tượng…; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn/phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Tìm kiếm phiếu thu, hóa đơn; dòng MD 12630, trang module 987

### FAQ-849 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu thu, hóa đơn?
- huong dan duyet phieu thu, hoa don?
- hd duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Duyệt phiếu thu, hóa đơn; dòng MD 12642, trang module 987

### FAQ-850 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Gỡ duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gỡ duyệt phiếu thu, hóa đơn?
- huong dan go duyet phieu thu, hoa don?
- hd gỡ duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gỡ duyệt (2) để xác nhận gỡ duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Mở khóa thành công!” (3) → hóa đơn đã được gỡ duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Gỡ duyệt phiếu thu, hóa đơn; dòng MD 12656, trang module 987

### FAQ-851 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Gửi hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi hóa đơn?
- huong dan gui hoa don?
- hd gửi hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gửi hóa đơn (2); 3) Hệ thống hiển thị thông báo “Thành công – Gửi hóa đơn điện tử thành công!” (3) → hóa đơn đã được gửi đi. Trạng thái hóa đơn chuyển thành “Đã gửi” Button “Gửi hóa đơn” sẽ ẩn đi.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Gửi hóa đơn; dòng MD 12672, trang module 987

### FAQ-852 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn có trạng thái Đã gửi trong danh sách (1); 2) Nhấn nút Phát hành (2) để thực hiện phát hành hóa đơn điện tử; 3) Hệ thống hiển thị thông báo “Thành công – Phát hành hóa đơn thành công” → hóa đơn đã được phát hành chính thức.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Phát hành hóa đơn; dòng MD 12688, trang module 987

### FAQ-853 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Xem hóa đơn điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem hóa đơn điện tử?
- huong dan xem hoa don dien tu?
- hd xem hóa đơn điện tử?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trong danh sách hóa đơn, chọn hóa đơn có trạng thái Đã phát hành (1); 2) Nhấn nút Xem HĐĐT (2) → hệ thống sẽ hiển thị thông tin chi tiết hóa đơn điện tử.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Xem hóa đơn điện tử; dòng MD 12702, trang module 987

### FAQ-854 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng — Nhập thông tin bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin bệnh nhân?
- huong dan nhap thong tin benh nhan?
- hd nhập thông tin bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần điều chỉnh thông tin khách hàng; 2) Chọn chức năng “Nhập thông tin BN”; 3) Hệ thống hiển thị drawer “Nhập thông tin bệnh nhân”; Cửa sổ nhập liệu mở ra bên phải màn hình.; Điều chỉnh/cập nhật các thông tin cần thiết; 4) Lưu thông tin; Sau khi nhập/chỉnh sửa, bấm nút Lưu để hoàn tất.; Nếu không muốn thay đổi, bấm Đóng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > DS phiếu thu, hóa đơn của BN > Hưỡng dẫn sử dụng chức năng > Nhập thông tin bệnh nhân; dòng MD 12716, trang module 987

### FAQ-855 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập chọn thời gian, trạng thái, mẫu sổ, ký hiệu, mã số thuế; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng; dòng MD 12800, trang module 987

### FAQ-856 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng — Tìm kiếm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm?
- huong dan tim kiem?
- hd tìm kiếm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập chọn thời gian, trạng thái, mẫu sổ, ký hiệu, mã số thuế; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng > Tìm kiếm; dòng MD 12808, trang module 987

### FAQ-857 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng — Gửi hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi hóa đơn?
- huong dan gui hoa don?
- hd gửi hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách click vào dòng hóa đơn cần thao; 2) Nhấn nút Gửi hóa đơn (2); 3) Hệ thống hiển thị thông báo “Thành công – Gửi hóa đơn điện tử thành công!” (3) → hóa đơn đã được gửi đi. Trạng thái hóa đơn chuyển thành “Đã gửi” Button “Gửi hóa đơn” sẽ ẩn đi.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng > Gửi hóa đơn; dòng MD 12824, trang module 987

### FAQ-858 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách click vào dòng hóa đơn cần thao; 2) Nhấn nút Phát hành hóa đơn (2). Hệ thống hiển thị drawer “Phát hành hóa đơn”; 3) Người dùng nhập kiểm tra và nhập thông tin bổ sung vào vùng (3); 4) Chọn chức năng cần thao tác , click button; Lưu : Lưu thông tin hóa đơn; Lưu và phát hành: Lưu thông tin và thực hiện phát hành hóa đơn; Phát hành: thực hiện phát hành hóa đơn (trường hợp người dùng click Lưu); Xem hóa đơn: Click button “Xem hóa đơn” để view hóa đơn điện tử theo NĐ 70.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng > Phát hành hóa đơn; dòng MD 12838, trang module 987

### FAQ-859 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng — Hủy hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hủy hóa đơn?
- huong dan huy hoa don?
- hd hủy hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách click vào dòng hóa đơn cần thao; 2) Nhấn nút Hủy hóa đơn (2); 3) Hệ thống hiển thị thông báo “Thành công – Hủy hóa đơn điện tử thành công!” (3) → hóa đơn đã được hủy. Trạng thái hóa đơn chuyển thành “Chưa gửi” người dùng có thể chỉnh sửa hóa đơn.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng > Hủy hóa đơn; dòng MD 12862, trang module 987

### FAQ-860 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng — Xem hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem hóa đơn?
- huong dan xem hoa don?
- hd xem hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trong danh sách hóa đơn, chọn hóa đơn có trạng thái Đã phát hành (1); 2) Nhấn nút Xem HĐĐT (2) → hệ thống sẽ hiển thị thông tin chi tiết hóa đơn điện tử.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Danh sách hóa đơn > Hưỡng dẫn sử dụng chức năng > Xem hóa đơn; dòng MD 12876, trang module 987

### FAQ-861 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Phát hành hóa đơn — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm; Chọn từ – đến ngày HĐ, đối tượng, trạng thái, loại viện phí, người thu… tại khu vực nhập điều kiện tìm kiếm; 2) Thực hiện tìm kiếm; Nhấn nút Tìm kiếm; 3) Xem kết quả tìm kiếm; Danh sách hóa đơn tương ứng sẽ hiển thị ở bảng phía dưới.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng; dòng MD 12896, trang module 987

### FAQ-862 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng — Tìm kiếm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm?
- huong dan tim kiem?
- hd tìm kiếm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm; Chọn từ – đến ngày HĐ, đối tượng, trạng thái, loại viện phí, người thu… tại khu vực nhập điều kiện tìm kiếm; 2) Thực hiện tìm kiếm; Nhấn nút Tìm kiếm; 3) Xem kết quả tìm kiếm; Danh sách hóa đơn tương ứng sẽ hiển thị ở bảng phía dưới.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng > Tìm kiếm; dòng MD 12904, trang module 987

### FAQ-863 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng — Xem chi tiết hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem chi tiết hóa đơn?
- huong dan xem chi tiet hoa don?
- hd xem chi tiết hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần xem trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Thông tin chi tiết hóa đơn hiển thị vùng (2) “Danh sách dịch vụ”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng > Xem chi tiết hóa đơn; dòng MD 12927, trang module 987

### FAQ-864 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần phát hành trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Phát hành (2) để thực hiện phát hành hóa đơn điện tử. Hệ thống hiển thị drawer “Phát hành hóa đơn”; 3) Người dùng nhập kiểm tra và nhập thông tin bổ sung vào vùng (3); 4) Chọn chức năng cần thao tác , click button; Lưu : Lưu thông tin hóa đơn; Lưu và phát hành: Lưu thông tin và thực hiện phát hành hóa đơn; Phát hành: thực hiện phát hành hóa đơn (trường hợp người dùng click Lưu); Xem hóa đơn: Click button “Xem hóa đơn” để view hóa đơn điện tử theo NĐ 70.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Phát hành hóa đơn > Hưỡng dẫn sử dụng chức năng > Phát hành hóa đơn; dòng MD 12939, trang module 987

### FAQ-865 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN — Hưỡng dẫn sử dụng chức năng

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hưỡng dẫn sử dụng chức năng?
- huong dan huong dan su dung chuc nang?
- hd hưỡng dẫn sử dụng chức năng?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng; dòng MD 12969, trang module 987

### FAQ-866 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Tìm kiếm phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tìm kiếm phiếu thu, hóa đơn?
- huong dan tim kiem phieu thu, hoa don?
- hd tìm kiếm phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin tìm kiếm vào vùng (1); Có thể nhập mã phiếu, chọn thời gian, loại phiếu, trạng thái, người thu, đối tượng…; 2) Nhấn nút Tìm kiếm (2) để hệ thống thực hiện lọc dữ liệu; 3) Kết quả tìm kiếm sẽ hiển thị tại vùng (3) dưới dạng danh sách hóa đơn/phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Tìm kiếm phiếu thu, hóa đơn; dòng MD 12979, trang module 987

### FAQ-867 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu thu, hóa đơn?
- huong dan duyet phieu thu, hoa don?
- hd duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần duyệt trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Duyệt (2) để xác nhận duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Thành công – Khóa thành công!” (3) → hóa đơn đã được duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Duyệt phiếu thu, hóa đơn; dòng MD 12991, trang module 987

### FAQ-868 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Gỡ duyệt phiếu thu, hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gỡ duyệt phiếu thu, hóa đơn?
- huong dan go duyet phieu thu, hoa don?
- hd gỡ duyệt phiếu thu, hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gỡ duyệt (2) để xác nhận gỡ duyệt hóa đơn đã chọn; 3) Hệ thống hiển thị thông báo “Mở khóa thành công!” (3) → hóa đơn đã được gỡ duyệt.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Gỡ duyệt phiếu thu, hóa đơn; dòng MD 13005, trang module 987

### FAQ-869 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Gửi hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi hóa đơn?
- huong dan gui hoa don?
- hd gửi hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần gửi trong danh sách hóa đơn (1) bằng cách tick vào ô vuông; 2) Nhấn nút Gửi hóa đơn (2); 3) Hệ thống hiển thị thông báo “Thành công – Gửi hóa đơn điện tử thành công!” (3) → hóa đơn đã được gửi đi. Trạng thái hóa đơn chuyển thành “Đã gửi” Button “Gửi hóa đơn” sẽ ẩn đi.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Gửi hóa đơn; dòng MD 13021, trang module 987

### FAQ-870 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Phát hành hóa đơn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn phát hành hóa đơn?
- huong dan phat hanh hoa don?
- hd phát hành hóa đơn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn có trạng thái Đã gửi trong danh sách (1); 2) Nhấn nút Phát hành (2) để thực hiện phát hành hóa đơn điện tử; 3) Hệ thống hiển thị thông báo “Thành công – Phát hành hóa đơn thành công” → hóa đơn đã được phát hành chính thức.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Phát hành hóa đơn; dòng MD 13037, trang module 987

### FAQ-871 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Xem hóa đơn điện tử

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xem hóa đơn điện tử?
- huong dan xem hoa don dien tu?
- hd xem hóa đơn điện tử?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Trong danh sách hóa đơn, chọn hóa đơn có trạng thái Đã phát hành (1); 2) Nhấn nút Xem HĐĐT (2) → hệ thống sẽ hiển thị thông tin chi tiết hóa đơn điện tử.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Xem hóa đơn điện tử; dòng MD 13051, trang module 987

### FAQ-872 — QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT — Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng — Nhập thông tin bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập thông tin bệnh nhân?
- huong dan nhap thong tin benh nhan?
- hd nhập thông tin bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn hóa đơn cần điều chỉnh thông tin khách hàng; 2) Chọn chức năng “Nhập thông tin BN”; 3) Hệ thống hiển thị drawer “Nhập thông tin bệnh nhân”; Cửa sổ nhập liệu mở ra bên phải màn hình.; Điều chỉnh/cập nhật các thông tin cần thiết; 4) Lưu thông tin; Sau khi nhập/chỉnh sửa, bấm nút Lưu để hoàn tất.; Nếu không muốn thay đổi, bấm Đóng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ VIỆN PHÍ VÀ THANH TOÁN BHYT > Quản lý DS phiếu thu BN > Hưỡng dẫn sử dụng chức năng > Nhập thông tin bệnh nhân; dòng MD 13065, trang module 987

### FAQ-873 — QUẢN LÝ DƯỢC VẬT TƯ — Quản lý thầu thuốc, vật tư — Thêm mới thầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm mới thầu?
- huong dan them moi thau?
- hd thêm mới thầu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Quản lý thầu thuốc, vật tư🡪 Chọn Thêm mới thầu, các bước được mô tả: 1) Người dùng nhập các thông tin thầu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Mã đấu thầu, Ngày QĐ; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Mã thuốc, số lượng; 3) Lưu thầu bằng nút Lưu đấu thầu. Hoặc nhấn dấy X tại tên Tab để đóng Tab.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Quản lý thầu thuốc, vật tư > Thêm mới thầu; dòng MD 13500, trang module 1057

### FAQ-874 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ nhà cung cấp — Tạo phiếu nhập kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu nhập kho?
- huong dan tao phieu nhap kho?
- hd tạo phiếu nhập kho?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập kho từ nhà cung cấp 🡪 Chọn Tạo phiếu nhập kho, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện nhập kho cho phiếu luôn bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ nhà cung cấp > Tạo phiếu nhập kho; dòng MD 13558, trang module 1057

### FAQ-875 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ nhà cung cấp — Tạo phiếu xuất trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu xuất trả?
- huong dan tao phieu xuat tra?
- hd tạo phiếu xuất trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập kho từ nhà cung cấp 🡪 Chọn Tạo phiếu xuất trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện xuất trả cho phiếu luôn bằng nút Xuất trả.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ nhà cung cấp > Tạo phiếu xuất trả; dòng MD 13606, trang module 1057

### FAQ-876 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ nhà cung cấp — Bổ sung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bổ sung?
- huong dan bo sung?
- hd bổ sung?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình danh sách phiếu 🡪 Chọn 1 phiếu cần bổ sung 🡪 Chọn vào mục thao tác 🡪 Chọn Bổ sung, các bước được mô tả: 1) Người dùng kiểm tra thông tin phiếu; 2) Nhập thông tin thuốc vật tư cần bổ sung vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Thực hiện nhập kho bổ sung cho các thuốc trên danh sách bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ nhà cung cấp > Bổ sung; dòng MD 13666, trang module 1057

### FAQ-877 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ nhà cung cấp — Xuất trả lô

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất trả lô?
- huong dan xuat tra lo?
- hd xuất trả lô?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình danh sách phiếu 🡪 Chọn 1 phiếu nhập kho đã nhập muốn xuất trả 🡪 Chọn vào mục thao tác 🡪 Chọn Xuất trả lô, các bước được mô tả: 1) Hệ thống tự load các thuốc vật tư trong phiếu nhập được chọn lên danh sách thuốc của phiếu xuất trả lô; 2) Người dùng kiểm tra lại dánh sách thuốc xuất trả của phiếu, có thể xoá bớt thuốc vật tư trên danh sách thuốc vật tư xuất trả; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện xuất trả cho phiếu luôn bằng nút Xuất trả.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ nhà cung cấp > Xuất trả lô; dòng MD 13686, trang module 1057

### FAQ-878 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ kho khác — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập xuất thuốc, vật tư từ kho khác🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ kho khác > Tạo phiếu dự trù; dòng MD 13742, trang module 1057

### FAQ-879 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập xuất thuốc, vật tư từ kho khác — Tạo phiếu hoàn trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hoàn trả?
- huong dan tao phieu hoan tra?
- hd tạo phiếu hoàn trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập xuất thuốc, vật tư từ kho khác🡪 Chọn Tạo phiếu hoàn trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho nhận, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập xuất thuốc, vật tư từ kho khác > Tạo phiếu hoàn trả; dòng MD 13774, trang module 1057

### FAQ-880 — QUẢN LÝ DƯỢC VẬT TƯ — Xuất khác - xuất hủy thuốc, vật tư — Tạo phiếu xuất khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu xuất khác?
- huong dan tao phieu xuat khac?
- hd tạo phiếu xuất khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Xuất khác - xuất huỷ thuốc vật tư🡪 Chọn Yêu cầu xuất, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, lý do xuất; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện lưu và gửi yêu cầu duyệt phiếu lên khoa dược bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Xuất khác - xuất hủy thuốc, vật tư > Tạo phiếu xuất khác; dòng MD 13860, trang module 1057

### FAQ-881 — QUẢN LÝ DƯỢC VẬT TƯ — Nhập khác thuốc, vật tư — Tạo phiếu nhập khác

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu nhập khác?
- huong dan tao phieu nhap khac?
- hd tạo phiếu nhập khác?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập khác thuốc vật tư🡪 Chọn Tạo phiếu nhập khác, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện lưu và gửi yêu cầu duyệt phiếu lên khoa dược bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Nhập khác thuốc, vật tư > Tạo phiếu nhập khác; dòng MD 13957, trang module 1057

### FAQ-882 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu hoàn trả thuốc, vật tư cho kho khác > Duyệt phiếu; dòng MD 14058, trang module 1057

### FAQ-883 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu điều chỉnh kho thuốc, vật tư — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu điều chỉnh kho thuốc, vật tư > Duyệt phiếu; dòng MD 14118, trang module 1057

### FAQ-884 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân > Duyệt phiếu; dòng MD 14172, trang module 1057

### FAQ-885 — QUẢN LÝ DƯỢC VẬT TƯ — Duyệt phát thuốc ngoại trú — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ DƯỢC VẬT TƯ > Duyệt phát thuốc ngoại trú > Duyệt phiếu; dòng MD 14218, trang module 1057

### FAQ-886 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ kháng sinh đồ — Nhập kết quả khi âm tính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả khi âm tính?
- huong dan nhap ket qua khi am tinh?
- hd nhập kết quả khi âm tính?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn/nhập thông tin trên bảng > check âm tính; 2) Nhấn nút Lưu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ kháng sinh đồ > Nhập kết quả khi âm tính; dòng MD 15588, trang module 1114

### FAQ-887 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ kháng sinh đồ — Nhập kết quả khi dương tính

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả khi dương tính?
- huong dan nhap ket qua khi duong tinh?
- hd nhập kết quả khi dương tính?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn/nhập thông tin trên bảng > check dương tính > Hiển thị các thông tin thêm để làm xét nghiệm khám sinh với vi khuẩn; 2) Chọn vi khuẩn; 3) Chọn kháng sinh tương ứng cho vi khuẩn; 4) Nhấn nút Lưu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ kháng sinh đồ > Nhập kết quả khi dương tính; dòng MD 15594, trang module 1114

### FAQ-888 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Nhập KQ kháng sinh đồ — Nhập kết quả vi khuẩn nhuộm soi

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập kết quả vi khuẩn nhuộm soi?
- huong dan nhap ket qua vi khuan nhuom soi?
- hd nhập kết quả vi khuẩn nhuộm soi?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Check trường Nhập kết quả Vi khuẩn nhuộm soi(Cầu khuẩn...) => Hiển thị thêm các trường thông tin; 2) Chọn/nhập thông tin; 3) Nhấn Lưu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Nhập KQ kháng sinh đồ > Nhập kết quả vi khuẩn nhuộm soi; dòng MD 15604, trang module 1114

### FAQ-889 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Kết nối PACS cơ bản — Quản lý phòng thực hiện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý phòng thực hiện?
- huong dan quan ly phong thuc hien?
- hd quản lý phòng thực hiện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Tìm kiếm và load danh sách chuyển phòng thực hiện; Load danh sách mặc định khi mới vào form:; Chọn/nhập các điều kiện tìm kiếm > Click nút Tìm kiếm (F3) hoặc dùng phím tắt F3:; Chọn trạng thái: Chưa chuyển, Đã chuyển: Tự động Load danh sách theo các điều kiện trên form Tìm kiếm mà không cần click nút Tìm kiếm (F3)…; 2) Chuyển phòng và cấp số thứ tự; Check chọn phiếu muốn chuyển phòng, có thể chọn nhiều phiếu > Chọn phòng thực hiện > nhấn nút Chuyển phòng và cấp số thứ tự; Các thao tác xử lý:; Cập nhật số lần chuyển phòng + 1; Ràng buộc.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Kết nối PACS cơ bản > Quản lý phòng thực hiện; dòng MD 15924, trang module 1114

### FAQ-890 — QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG — Kết nối PACS cơ bản — Quản lý thực hiện chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn quản lý thực hiện chẩn đoán hình ảnh?
- huong dan quan ly thuc hien chan doan hinh anh?
- hd quản lý thực hiện chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”/ Chọn tab “PTTT”; 3) Chọn phiếu/ Chọn dịch vụ trong phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật PTTT”; 4) Nhập các thông tin kết quả thực hiện PTTT; 5) Nhấn “Lưu” để lưu kết quả thực hiện PTTT hoặc “Lưu và in” để lưu đồng thời in phiếu kết quả PTTT; + - 1. Mô tả các thành phần trên chức năng.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ KẾT QUẢ CẬN LÂM SÀNG > Kết nối PACS cơ bản > Quản lý thực hiện chẩn đoán hình ảnh; dòng MD 16028, trang module 1114

### FAQ-891 — QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO — Dự trù vật tư tiêu hao — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập xuất thuốc, vật tư từ kho khác🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO > Dự trù vật tư tiêu hao > Tạo phiếu dự trù; dòng MD 17052, trang module 1258

### FAQ-892 — QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO — Dự trù vật tư tiêu hao — Tạo phiếu hoàn trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hoàn trả?
- huong dan tao phieu hoan tra?
- hd tạo phiếu hoàn trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập xuất thuốc, vật tư từ kho khác🡪 Chọn Tạo phiếu hoàn trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho nhận, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO > Dự trù vật tư tiêu hao > Tạo phiếu hoàn trả; dòng MD 17084, trang module 1258

### FAQ-893 — QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO — Duyệt dự trù vật tư tiêu hao — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÓA CHẤT, VẬT TƯ TIÊU HAO > Duyệt dự trù vật tư tiêu hao > Duyệt phiếu; dòng MD 17170, trang module 1258

### FAQ-894 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc — Tạo phiếu nhập kho

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu nhập kho?
- huong dan tao phieu nhap kho?
- hd tạo phiếu nhập kho?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập kho từ nhà cung cấp 🡪 Chọn Tạo phiếu nhập kho, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện nhập kho cho phiếu luôn bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc > Tạo phiếu nhập kho; dòng MD 17232, trang module 1267

### FAQ-895 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc — Tạo phiếu xuất trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu xuất trả?
- huong dan tao phieu xuat tra?
- hd tạo phiếu xuất trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập kho từ nhà cung cấp 🡪 Chọn Tạo phiếu xuất trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, ngày lập, Số chứng từ, Nhà cung cấp; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện xuất trả cho phiếu luôn bằng nút Xuất trả.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc > Tạo phiếu xuất trả; dòng MD 17280, trang module 1267

### FAQ-896 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc — Bổ sung

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn bổ sung?
- huong dan bo sung?
- hd bổ sung?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình danh sách phiếu 🡪 Chọn 1 phiếu cần bổ sung 🡪 Chọn vào mục thao tác 🡪 Chọn Bổ sung, các bước được mô tả: 1) Người dùng kiểm tra thông tin phiếu; 2) Nhập thông tin thuốc vật tư cần bổ sung vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lô, Hạn dùng, Số lượng, Đơn giá; 3) Thực hiện nhập kho bổ sung cho các thuốc trên danh sách bằng nút Nhập kho.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc > Bổ sung; dòng MD 17340, trang module 1267

### FAQ-897 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc — Xuất trả lô

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xuất trả lô?
- huong dan xuat tra lo?
- hd xuất trả lô?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình danh sách phiếu 🡪 Chọn 1 phiếu nhập kho đã nhập muốn xuất trả 🡪 Chọn vào mục thao tác 🡪 Chọn Xuất trả lô, các bước được mô tả: 1) Hệ thống tự load các thuốc vật tư trong phiếu nhập được chọn lên danh sách thuốc của phiếu xuất trả lô; 2) Người dùng kiểm tra lại dánh sách thuốc xuất trả của phiếu, có thể xoá bớt thuốc vật tư trên danh sách thuốc vật tư xuất trả; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện xuất trả cho phiếu luôn bằng nút Xuất trả.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà cung cấp vào nhà thuốc > Xuất trả lô; dòng MD 17360, trang module 1267

### FAQ-898 — NHÀ THUỐC BỆNH VIỆN — Nhập xuất thuốc từ nhà thuốc khác — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Nhập xuất thuốc, vật tư từ kho khác🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu; 4) 5.3.3 Tạo phiếu hoàn trả; 5) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho nhận, Ngày lập.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Nhập xuất thuốc từ nhà thuốc khác > Tạo phiếu dự trù; dòng MD 17416, trang module 1267

### FAQ-899 — NHÀ THUỐC BỆNH VIỆN — Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Duyệt yêu cầu, hoàn trả thuốc, vật tư cho kho khác 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác > Duyệt phiếu; dòng MD 17534, trang module 1267

### FAQ-900 — NHÀ THUỐC BỆNH VIỆN — Quản lý đơn bán hàng — Màn hình Bán thuốc ( màn hình chính)

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn màn hình bán thuốc ( màn hình chính)?
- huong dan man hinh ban thuoc ( man hinh chinh)?
- hd màn hình bán thuốc ( màn hình chính)?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập thông tin cho bệnh nhân và thuốc, nếu phiếu bán lẻ check loại khách là Khách lẻ; 2) Kiểm tra thông tin, nhấn lưu phiếu để lưu phiếu hoặc Bán thuốc để gửi thông tin sang viện phí để thanh toán; 3) Sau khi bệnh nhân đã thanh toán nhấn duyệt phát, đê duyệt xuất thuốc.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** NHÀ THUỐC BỆNH VIỆN > Quản lý đơn bán hàng > Màn hình Bán thuốc ( màn hình chính); dòng MD 17578, trang module 1267

### FAQ-901 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Danh sách bệnh nhân chờ tiếp nhận — Nhập khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn nhập khoa?
- huong dan nhap khoa?
- hd nhập khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng vào chức năng Điều trị ngoại trú; 2) Tìm kiếm bệnh nhân trạng thái chờ nhập khoa; 3) Chọn bệnh nhân -> Nhấn “Nhập khoa”; 4) Nhập thông tin vào khoa: Chọn phòng, loại bệnh án, chẩn đoán vào khoa,; 5) Nhấn “Lưu” để hoàn tất tiếp nhận bệnh nhân vào khoa.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Danh sách bệnh nhân chờ tiếp nhận > Nhập khoa; dòng MD 17659, trang module 1292

### FAQ-902 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ cls?
- huong dan chi dinh dich vu cls?
- hd chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Chỉ định dịch vụ CLS; dòng MD 17703, trang module 1292

### FAQ-903 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Xóa Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa chỉ định dịch vụ cls?
- huong dan xoa chi dinh dich vu cls?
- hd xóa chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhấn vào nút ở mỗi mục dịch vụ chỉ định trong danh sách; 2) Click xóa dịch vụ; 3) Hệ thống xóa dịch vụ chỉ định khỏi danh sách.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Xóa Chỉ định dịch vụ CLS; dòng MD 17753, trang module 1292

### FAQ-904 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Tạo phiếu suất ăn — Tạo phiếu suất ăn cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu suất ăn cho bệnh nhân?
- huong dan tao phieu suat an cho benh nhan?
- hd tạo phiếu suất ăn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn BN trong danh sách bệnh nhân; 3) Nhập thông tin phiếu suất ăn; 4) Nhấn để thực hiện tạo phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Tạo phiếu suất ăn > Tạo phiếu suất ăn cho bệnh nhân; dòng MD 17901, trang module 1292

### FAQ-905 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Thanh toán viện phí — Thanh toán viện phí cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thanh toán viện phí cho bệnh nhân?
- huong dan thanh toan vien phi cho benh nhan?
- hd thanh toán viện phí cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng thực hiện nhập mã BA của bệnh nhân hoặc quét barcode mã BA để tìm kiếm BN; 5) Ấn Enter => Hệ thống hiển thị thông tin bệnh nhân, thông tin dịch vụ và phiếu thu của bệnh nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Thanh toán viện phí > Thanh toán viện phí cho bệnh nhân; dòng MD 18793, trang module 1292

### FAQ-906 — QUẢN LÝ HÀNH CHÍNH NỘI TRÚ — Thanh toán viện phí — 3.11.34.2. Tìm kiếm bệnh nhân cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.11.34.2. tìm kiếm bệnh nhân cho bệnh nhân?
- huong dan 3.11.34.2. tim kiem benh nhan cho benh nhan?
- hd 3.11.34.2. tìm kiếm bn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng click để mở màn hình tìm kiếm bệnh nhân nâng cao; 5) Người dùng chọn các điều kiện lọc để thực hiện tìm kiếm như: thời gian, trạng thái, loại KCB,….

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ HÀNH CHÍNH NỘI TRÚ > Thanh toán viện phí > 3.11.34.2. Tìm kiếm bệnh nhân cho bệnh nhân; dòng MD 18813, trang module 1292

### FAQ-907 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Chỉ định dịch vụ CLS

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉ định dịch vụ cls?
- huong dan chi dinh dich vu cls?
- hd chỉ định dịch vụ cls?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các thông tin còn thiếu vào trong phiếu; 2) Người dùng chọn loại dịch vụ cần chỉ định và chọn dịch vụ từ danh sách dịch vụ CLS; 3) Người dùng chỉnh sửa các thông tin của dịch vụ chỉ định tại danh sách dịch vụ chỉ định; 4) Click để lưu phiếu chỉ định dịch vụ; 5) Hệ thống thông báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Chỉ định dịch vụ CLS; dòng MD 19306, trang module 1437

### FAQ-908 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý, chỉ định dịch vụ CLS của bệnh nhân — Xóa dịch vụ chỉ định

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa dịch vụ chỉ định?
- huong dan xoa dich vu chi dinh?
- hd xóa dịch vụ chỉ định?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng nhấn vào nút ở mỗi mục dịch vụ chỉ định trong danh sách; 2) Click xóa dịch vụ; 3) Hệ thống xóa dịch vụ chỉ định khỏi danh sách.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý, chỉ định dịch vụ CLS của bệnh nhân > Xóa dịch vụ chỉ định; dòng MD 19358, trang module 1437

### FAQ-909 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Quản lý phẫu thuật thủ thuật — Gỡ hoàn thành phiếu PTTT

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gỡ hoàn thành phiếu pttt?
- huong dan go hoan thanh phieu pttt?
- hd gỡ hoàn thành phiếu pttt?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Click nút.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Quản lý phẫu thuật thủ thuật > Gỡ hoàn thành phiếu PTTT; dòng MD 19483, trang module 1437

### FAQ-910 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Thanh toán viện phí — Thanh toán viện phí cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thanh toán viện phí cho bệnh nhân?
- huong dan thanh toan vien phi cho benh nhan?
- hd thanh toán viện phí cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng thực hiện nhập mã BA của bệnh nhân hoặc quét barcode mã BA để tìm kiếm BN; 5) Ấn Enter => Hệ thống hiển thị thông tin bệnh nhân, thông tin dịch vụ và phiếu thu của bệnh nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Thanh toán viện phí > Thanh toán viện phí cho bệnh nhân; dòng MD 25713, trang module 1437

### FAQ-911 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Thanh toán viện phí — 3.11.34.2. Tìm kiếm bệnh nhân cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn 3.11.34.2. tìm kiếm bệnh nhân cho bệnh nhân?
- huong dan 3.11.34.2. tim kiem benh nhan cho benh nhan?
- hd 3.11.34.2. tìm kiếm bn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Đường dẫn: Viện phí và bảo hiểm/ Thu viện phí bệnh nhân; 2) Hình ảnh chức năng; 3) Các bước thực hiện; 4) Người dùng click để mở màn hình tìm kiếm bệnh nhân nâng cao; 5) Người dùng chọn các điều kiện lọc để thực hiện tìm kiếm như: thời gian, trạng thái, loại KCB,….

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Thanh toán viện phí > 3.11.34.2. Tìm kiếm bệnh nhân cho bệnh nhân; dòng MD 25733, trang module 1437

### FAQ-912 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tai nạn thương tích — Thêm thông tin tai nạn thương tích

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn thêm thông tin tai nạn thương tích?
- huong dan them thong tin tai nan thuong tich?
- hd thêm thông tin tai nạn thương tích?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích; 2) Nhập các thông tin bắt buộc:; + Nếu chọn Tai nạn giao thông: hiện trường Loại tai nạn GT và Mũ; 3) Nhấn Lưu để lưu thông tin.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tai nạn thương tích > Thêm thông tin tai nạn thương tích; dòng MD 25879, trang module 1437

### FAQ-913 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tai nạn thương tích — Chỉnh sửa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chỉnh sửa thông tin?
- huong dan chinh sua thong tin?
- hd chỉnh sửa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Chỉnh sửa các thông tin cần thay đổi; 3) Nhấn Lưu để cập nhật thông tin thay đổi cho Tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tai nạn thương tích > Chỉnh sửa thông tin; dòng MD 25900, trang module 1437

### FAQ-914 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Tai nạn thương tích — Xóa thông tin

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xóa thông tin?
- huong dan xoa thong tin?
- hd xóa thông tin?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Vào chức năng Tai nạn thương tích, Tại màn hình chính, thông tin đã lưu sẽ được hiển thị; 2) Nhấn nút Xóa; 3) 1.22.6 In phiếu tai nạn thương tích; 4) Sau khi lưu thông tin, nhấn In, chọn loại phiếu; 5) Hệ thống sẽ xuất phiếu thông tin tai nạn thương tích.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Tai nạn thương tích > Xóa thông tin; dòng MD 25906, trang module 1437

### FAQ-915 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí ra viện

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí ra viện?
- huong dan xu tri ra vien?
- hd xử trí ra viện?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí ra viện cho bệnh nhân; 3) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 4) Người dùng điền thông tin hẹn khám cho bệnh nhân; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí ra viện; dòng MD 26383, trang module 1437

### FAQ-916 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí chuyển khoa

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí chuyển khoa?
- huong dan xu tri chuyen khoa?
- hd xử trí chuyển khoa?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí chuyển khoa cho bệnh nhân; 3) Người dùng điền các trường thông tin con lại khi chọn xử trí chuyển khoa, bao gồm; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí chuyển khoa; dòng MD 26419, trang module 1437

### FAQ-917 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí chuyển viện cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí chuyển viện cho bệnh nhân?
- huong dan xu tri chuyen vien cho benh nhan?
- hd xử trí chuyển viện cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí chuyển viện cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn chuyển viện, bao gồm; 4) Người dùng điền các trường thông tin tại mục Xử trí: thông tin ra viện; 5) Click để lưu xử trí, để lưu và ký số, để in form xử trí.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí chuyển viện cho bệnh nhân; dòng MD 26451, trang module 1437

### FAQ-918 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí hẹn khám cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí hẹn khám cho bệnh nhân?
- huong dan xu tri hen kham cho benh nhan?
- hd xử trí hẹn khám cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng chọn xử trí hẹn khám cho bệnh nhân; 2) Điền/ chỉnh sửa các trường thông tin trong mục thông tin hẹn khám; 3) Người dùng Click để lưu xử trí, để lưu và ký số, để in form xử trí; 4) Hệ thống báo cập nhật thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí hẹn khám cho bệnh nhân; dòng MD 26487, trang module 1437

### FAQ-919 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí cho bệnh nhân Xin về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí cho bệnh nhân xin về?
- huong dan xu tri cho benh nhan xin ve?
- hd xử trí cho bn xin về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí Xin về cho bệnh nhân; 3) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 4) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí cho bệnh nhân Xin về; dòng MD 26511, trang module 1437

### FAQ-920 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí cho bệnh nhân bỏ về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí cho bệnh nhân bỏ về?
- huong dan xu tri cho benh nhan bo ve?
- hd xử trí cho bn bỏ về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí bỏ về cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn Xử trí bỏ về, bao gồm; 4) Người dùng điền các trường thông tin tại mục Xử trí: thông tin bỏ về; 5) Người dùng điền thông tin hẹn khám cho bệnh nhân.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí cho bệnh nhân bỏ về; dòng MD 26531, trang module 1437

### FAQ-921 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí cho bệnh nhân đưa về

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí cho bệnh nhân đưa về?
- huong dan xu tri cho benh nhan dua ve?
- hd xử trí cho bn đưa về?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí đưa về cho bệnh nhân; 3) Người dùng điền các trường thông tin bắt buộc khi chọn Xử trí đưa về, bao gồm; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí cho bệnh nhân đưa về; dòng MD 26573, trang module 1437

### FAQ-922 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — Xử trí điều trị — Xử trí cho bệnh nhân tử vong

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn xử trí cho bệnh nhân tử vong?
- huong dan xu tri cho benh nhan tu vong?
- hd xử trí cho bn tử vong?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dùng điền các trường thông tin còn trống trên form xử trí; 2) Người dùng chọn xử trí tử vong cho bệnh nhân; 3) Nhập thông tin tử vong; 4) Click để lưu xử trí, để lưu và ký số, để in form xử trí; 5) Hệ thống báo thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > Xử trí điều trị > Xử trí cho bệnh nhân tử vong; dòng MD 26603, trang module 1437

### FAQ-923 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Công khám

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu công khám?
- huong dan danh sach phieu cong kham?
- hd danh sách phiếu công khám?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN -> Nhấn “Bắt đầu khám” (đối với BN chờ khám) hoặc nhấn “Khám bệnh” (đối với BN đang khám) hoặc click đúp vào BN; 2) Chọn DS phiếu đã chỉ định -> Chọn tab “Công khám”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Công khám; dòng MD 26974, trang module 1437

### FAQ-924 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Xét nghiệm

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu xét nghiệm?
- huong dan danh sach phieu xet nghiem?
- hd danh sách phiếu xét nghiệm?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 2) Chọn tab “Xét nghiệm”; 3) Sao chép phiếu; 4) Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 5) Màn hình.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Xét nghiệm; dòng MD 27016, trang module 1437

### FAQ-925 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Chẩn đoán hình ảnh

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu chẩn đoán hình ảnh?
- huong dan danh sach phieu chan doan hinh anh?
- hd danh sách phiếu chẩn đoán hình ảnh?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 2) Chọn tab “CĐHA”; 3) Sao chép phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Chẩn đoán hình ảnh; dòng MD 27150, trang module 1437

### FAQ-926 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Phẫu thuật thủ thuật

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu phẫu thuật thủ thuật?
- huong dan danh sach phieu phau thuat thu thuat?
- hd danh sách phiếu phẫu thuật thủ thuật?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 2) Chọn tab “PTTT”; 3) Sao chép phiếu; 4) Cập nhật PTTT; Mô tả tóm tắt: Hướng dẫn nhập kết quả thực hiện PTTT; Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; Màn hình:; Các bước thực hiện; 5) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”/ Chọn tab “PTTT”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Phẫu thuật thủ thuật; dòng MD 27229, trang module 1437

### FAQ-927 — QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ — DS phiếu đã chỉ định — Danh sách phiếu Hội chẩn

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn danh sách phiếu hội chẩn?
- huong dan danh sach phieu hoi chan?
- hd danh sách phiếu hội chẩn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Người dung vào chức năng “Khám bệnh”; 2) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; 3) Chọn tab “Phiếu hội chẩn”; Mô tả tóm tắt: Hướng dẫn cập nhật/ chỉnh sửa biên bản hội chẩn; Đường dẫn: Ngoại trú/ Khám bệnh/ Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”; Màn hình:; Các bước thực hiện; 4) Chọn BN/ Nhấn “Khám bệnh” hoặc click đúp vào BN/ Chọn “DS phiếu đã chỉ định”/ Chọn tab “phiếu hội chẩn”; 5) Chọn phiếu/ Chọn thao tác trên dịch vụ/ Nhấn “Cập nhật Biên bản hội chẩn”.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ ĐIỀU TRỊ NỘI TRÚ > DS phiếu đã chỉ định > Danh sách phiếu Hội chẩn; dòng MD 27555, trang module 1437

### FAQ-928 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Bổ sung, hoàn trả thuốc, vật tư tủ trực — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Bổ sung, hoàn trả thuốc, vật tư tủ trực🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Bổ sung, hoàn trả thuốc, vật tư tủ trực > Tạo phiếu dự trù; dòng MD 28650, trang module 2348

### FAQ-929 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Bổ sung, hoàn trả thuốc, vật tư tủ trực — Tạo phiếu hoàn trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hoàn trả?
- huong dan tao phieu hoan tra?
- hd tạo phiếu hoàn trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng Bổ sung, hoàn trả thuốc, vật tư tủ trực 🡪 Chọn Tạo phiếu hoàn trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho nhận, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc thực hiện gửi yêu cầu duyệt cho phiếu luôn bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Bổ sung, hoàn trả thuốc, vật tư tủ trực > Tạo phiếu hoàn trả; dòng MD 28682, trang module 2348

### FAQ-930 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Quản lý phiếu lĩnh thuốc, vật tư — Tạo phiếu lĩnh thuốc/vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu lĩnh thuốc/vật tư?
- huong dan tao phieu linh thuoc/vat tu?
- hd tạo phiếu lĩnh thuốc/vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú →Quản lý thuốc vật tư 🡪 Quản lý phiếu lĩnh thuốc, vật tư, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Quản lý phiếu lĩnh thuốc, vật tư > Tạo phiếu lĩnh thuốc/vật tư; dòng MD 28788, trang module 2348

### FAQ-931 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực — Tạo phiếu lĩnh thuốc/vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu lĩnh thuốc/vật tư?
- huong dan tao phieu linh thuoc/vat tu?
- hd tạo phiếu lĩnh thuốc/vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực > Tạo phiếu lĩnh thuốc/vật tư; dòng MD 28873, trang module 2348

### FAQ-932 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Tổng hợp phiếu trả thuốc, vật tư — Tạo phiếu trả thuốc/vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu trả thuốc/vật tư?
- huong dan tao phieu tra thuoc/vat tu?
- hd tạo phiếu trả thuốc/vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu trả thuốc, vật tư, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Tổng hợp phiếu trả thuốc, vật tư > Tạo phiếu trả thuốc/vật tư; dòng MD 28958, trang module 2348

### FAQ-933 — QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ — Tổng hợp phiếu trả thuốc, vật tư tủ trực — Tạo phiếu trả thuốc/vật tư

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu trả thuốc/vật tư?
- huong dan tao phieu tra thuoc/vat tu?
- hd tạo phiếu trả thuốc/vật tư?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Nội trú → Quản lý thuốc vật tư → Quản lý phiếu trả thuốc, vật tư tủ trực, các bước được mô tả: 1) Nhập thông tin để tìm các phiếu thuốc cần tổng hợp: Kho lập, Bác sĩ,Ngày lập, Loại bệnh nhân, loại tổng hợp, phòng, loại phiếu, sau đó nhấn tìm kiếm; 2) Hệ thống trả kết quả các phiếu thuốc vật tư được lập trong khoảng thời gian đó và có các thông tin khớp lựa chọn; 3) Người dùng check vào các phiếu thuốc vật tư của BN cần tổng hợp phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ THUỐC VẬT TƯ KHOA ĐIỀU TRỊ > Tổng hợp phiếu trả thuốc, vật tư tủ trực > Tạo phiếu trả thuốc/vật tư; dòng MD 29043, trang module 2348

### FAQ-934 — QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN — Đặt suất ăn — Tạo phiếu suất ăn cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu suất ăn cho bệnh nhân?
- huong dan tao phieu suat an cho benh nhan?
- hd tạo phiếu suất ăn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn BN trong danh sách bệnh nhân; 3) Nhập thông tin phiếu suất ăn; 4) Nhấn để thực hiện tạo phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN > Đặt suất ăn > Tạo phiếu suất ăn cho bệnh nhân; dòng MD 29191, trang module 2376

### FAQ-935 — QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN — Nhà ăn chốt suất ăn — Chốt suất ăn cho bệnh nhân

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn chốt suất ăn cho bệnh nhân?
- huong dan chot suat an cho benh nhan?
- hd chốt suất ăn cho bn?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Chọn tab bệnh nhân; 2) Chọn danh sách suất ăn bệnh nhân; 3) Nhấn “Chốt SA” để chốt suất ăn, hoặc nhấn “Hủy chốt” để hủy chốt suất ăn.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** QUẢN LÝ SUẤT ĂN CHO BỆNH NHÂN > Nhà ăn chốt suất ăn > Chốt suất ăn cho bệnh nhân; dòng MD 29232, trang module 2376

### FAQ-936 — LIÊN THÔNG HIS L2 – HMIS — Dự trù liên thông — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù liên thông > Tạo phiếu dự trù; dòng MD 33525, trang module 2597

### FAQ-937 — LIÊN THÔNG HIS L2 – HMIS — Dự trù liên thông — Gửi yêu cầu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn gửi yêu cầu?
- huong dan gui yeu cau?
- hd gửi yêu cầu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Tạo phiếu dự trù, các bước được mô tả: 1) Chọn phiếu cần gửi từ danh sách; 2) Nhấn Gửi yêu cầu, hệ thống báo thành công nếu gửi thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù liên thông > Gửi yêu cầu; dòng MD 33543, trang module 2597

### FAQ-938 — LIÊN THÔNG HIS L2 – HMIS — Dự trù liên thông — Duyệt nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt nhận?
- huong dan duyet nhan?
- hd duyệt nhận?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Duyệt nhận, các bước được mô tả: 1) Chọn phiếu cần gửi từ danh sách; 2) Nhấn Gửi yêu cầu, hệ thống báo thành công nếu gửi thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù liên thông > Duyệt nhận; dòng MD 33557, trang module 2597

### FAQ-939 — LIÊN THÔNG HIS L2 – HMIS — Dự trù liên thông — Hủy và từ chối phiếu nhận

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hủy và từ chối phiếu nhận?
- huong dan huy va tu choi phieu nhan?
- hd hủy và từ chối phiếu nhận?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Hủy và từ chối phiếu nhận, các bước được mô tả: 1) Chọn phiếu cần gửi từ danh sách; 2) Nhấn Hủy và từ chối phiếu nhận, hệ thống báo thành công nếu gửi thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù liên thông > Hủy và từ chối phiếu nhận; dòng MD 33571, trang module 2597

### FAQ-940 — LIÊN THÔNG HIS L2 – HMIS — Hoàn trả liên thông — Tạo phiếu hoàn trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hoàn trả?
- huong dan tao phieu hoan tra?
- hd tạo phiếu hoàn trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Tạo phiếu hoàn trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu phiếu bằng nút Lưu phiếu hoặc gửi yêu cầu để gửi lên tuyến trên.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Hoàn trả liên thông > Tạo phiếu hoàn trả; dòng MD 33605, trang module 2597

### FAQ-941 — LIÊN THÔNG HIS L2 – HMIS — Hoàn trả liên thông — Hủy và từ chối phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn hủy và từ chối phiếu?
- huong dan huy va tu choi phieu?
- hd hủy và từ chối phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Hủy và từ chối phiếu nhận, các bước được mô tả: 1) Chọn phiếu cần gửi từ danh sách; 2) Nhấn Hủy và từ chối phiếu, hệ thống báo thành công nếu gửi thành công.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Hoàn trả liên thông > Hủy và từ chối phiếu; dòng MD 33623, trang module 2597

### FAQ-942 — LIÊN THÔNG HIS L2 – HMIS — Cấu hình - Đăng ký liên thông — Cấu hình liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn cấu hình liên thông?
- huong dan cau hinh lien thong?
- hd cấu hình liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD, các bước được mô tả: 1) Nhập các thông tin, chọn enale nếu sử dụng liên thông; 2) Nhấn Lưu cài đặt; 3) Nhấn Kiểm tra kết nối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Cấu hình - Đăng ký liên thông > Cấu hình liên thông; dòng MD 33689, trang module 2597

### FAQ-943 — LIÊN THÔNG HIS L2 – HMIS — Cấu hình - Đăng ký liên thông — Đăng ký liên thông

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn đăng ký liên thông?
- huong dan dang ky lien thong?
- hd đăng ký liên thông?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Vào chức năng 🡪 Chọn tab Đăng ký liên thông, các bước được mô tả: 1) Chọn thông tin đơn vị tuyến trên, tuyến dưới và kho được cấp thuốc tương ứng; 2) Nhấn Lưu để lưu thông tin.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Cấu hình - Đăng ký liên thông > Đăng ký liên thông; dòng MD 33703, trang module 2597

### FAQ-944 — LIÊN THÔNG HIS L2 – HMIS — Dự trù hoàn trả liên thông His 4.0 - His 4.0 — Tạo phiếu dự trù

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu dự trù?
- huong dan tao phieu du tru?
- hd tạo phiếu dự trù?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Dự trù, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu và gửi phiếu bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù hoàn trả liên thông His 4.0 - His 4.0 > Tạo phiếu dự trù; dòng MD 33747, trang module 2597

### FAQ-945 — LIÊN THÔNG HIS L2 – HMIS — Dự trù hoàn trả liên thông His 4.0 - His 4.0 — Tạo phiếu hoàn trả

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn tạo phiếu hoàn trả?
- huong dan tao phieu hoan tra?
- hd tạo phiếu hoàn trả?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Hoàn trả, các bước được mô tả: 1) Người dùng nhập các thông tin phiếu, kiểm tra phải có đầy đủ các thông tin bắt buộc: Kho lập, Kho xuất, Ngày lập; 2) Nhập thông tin thuốc vật tư vào danh sách – thêm danh sách thuốc vật tư cho phiếu. Gõ mã hoặc tên thuốc vào ô Mã thuốc, nhập các thông tin bắt buộc của thuốc: Số lượng. Các ô thông tin còn lại sẽ load theo thông tin thuốc được chọn; 3) Lưu và gửi phiếu bằng nút Gửi yêu cầu.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Dự trù hoàn trả liên thông His 4.0 - His 4.0 > Tạo phiếu hoàn trả; dòng MD 33765, trang module 2597

### FAQ-946 — LIÊN THÔNG HIS L2 – HMIS — Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0 — Duyệt phiếu

**Câu hỏi người dùng có thể nhập:**
- Hướng dẫn duyệt phiếu?
- huong dan duyet phieu?
- hd duyệt phiếu?

**Bot trả lời/hành động mong đợi:** Theo HDSD: Từ màn hình chính chức năng 🡪 Chọn Phiếu cần duyệt trên danh sách 🡪 Nhấn Duyệt phiếu, các bước được mô tả: 1) Người dùng kiểm tra các thông tin trên phiếu; 2) Nhấn Chấp nhận để duyệt phiếu, nhấn Từ chối để từ chối duyệt phiếu. Phiếu đã bị từ chối thì không thể huỷ trạng thái từ chối.

**Không được suy diễn:** Chỉ nêu các bước trong tiểu mục này; không gộp với quy trình khác.

**Nguồn HDSD:** LIÊN THÔNG HIS L2 – HMIS > Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0 > Duyệt phiếu; dòng MD 33803, trang module 2597

## Mẫu xử lý câu hỏi đa nghĩa

**Người dùng:** Hướng dẫn tôi tiếp nhận.  
**Bot:** Mình thấy bạn đang ở màn hình Tiếp nhận. Bạn tiếp nhận bệnh nhân BHYT hay viện phí/dịch vụ/miễn phí?  
**Người dùng:** BHYT.  
**Bot:** Chọn đối tượng BHYT, điền thông tin hành chính, bảo hiểm y tế và phiếu khám; có thể quét QR để tự điền một số thông tin rồi bổ sung phần còn thiếu. Sau đó lưu. HDSD ghi màn hình báo thành công và tự làm mới sau 5 giây.

## Ghi chú phạm vi

FAQ có câu trả lời đầy đủ ở những chỗ HDSD mô tả quy trình/kiểm soát cụ thể. Với các chức năng chỉ có tên heading hoặc chưa nêu quy trình, bot phải áp dụng hướng dẫn ở đầu tài liệu và không tự tạo câu trả lời nghiệp vụ.
