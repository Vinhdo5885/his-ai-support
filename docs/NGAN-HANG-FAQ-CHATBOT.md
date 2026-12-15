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

Số FAQ: **21**. Mỗi FAQ gồm các cách hỏi ngắn có dấu/không dấu/viết tắt, hướng dẫn đáp án, ranh giới không được suy diễn và truy vết nguồn.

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

## Mẫu xử lý câu hỏi đa nghĩa

**Người dùng:** Hướng dẫn tôi tiếp nhận.  
**Bot:** Mình thấy bạn đang ở màn hình Tiếp nhận. Bạn tiếp nhận bệnh nhân BHYT hay viện phí/dịch vụ/miễn phí?  
**Người dùng:** BHYT.  
**Bot:** Chọn đối tượng BHYT, điền thông tin hành chính, bảo hiểm y tế và phiếu khám; có thể quét QR để tự điền một số thông tin rồi bổ sung phần còn thiếu. Sau đó lưu. HDSD ghi màn hình báo thành công và tự làm mới sau 5 giây.

## Ghi chú phạm vi

FAQ có câu trả lời đầy đủ ở những chỗ HDSD mô tả quy trình/kiểm soát cụ thể. Với các chức năng chỉ có tên heading hoặc chưa nêu quy trình, bot phải áp dụng hướng dẫn ở đầu tài liệu và không tự tạo câu trả lời nghiệp vụ.
