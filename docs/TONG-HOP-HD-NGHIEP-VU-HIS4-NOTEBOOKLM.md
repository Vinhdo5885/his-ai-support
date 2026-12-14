# Tổng hợp hướng dẫn nghiệp vụ HIS 4.0 (bản NotebookLM) — chuẩn bị cho chatbot

Ngày tổng hợp: 2026-12-14. Nguồn: `Huong_dan_nghiep_vu_su_dung_HIS4_NotebookLM__1.md` (1.119 dòng, 23 mục), do người dùng cung cấp. Đây là bản **tổng hợp thông tin trước**, chưa đưa vào code addon.

## 1. Phạm vi, độ tin cậy và giới hạn

- Phạm vi: 18 phân hệ nghiệp vụ (mục 2–19 của file nguồn) từ tiếp nhận đến liên thông bảo hiểm/XML, cộng tham số cấu hình theo đơn vị (mục 20), nguyên tắc kiểm soát chung (21), nội dung cơ sở phải quy định thêm (22) và luồng theo vai trò (23).
- Độ tin cậy: **bản tổng hợp NotebookLM**, không phải HDSD chính thức có số hiệu/phiên bản; không ghi nguồn từng mục, không ảnh màn hình. Dùng được làm kho kiến thức nghiệp vụ nháp, nhưng mọi bước bấm cụ thể phải đối chiếu giao diện VNPT thật hoặc HDSD chính thức trước khi chatbot khẳng định.
- Thiếu giao diện: gần như không có đường menu, tên nút, nhãn ô, phím tắt, nguyên văn thông báo lỗi hay mã lỗi. Vì vậy các bước dưới đây là **bước nghiệp vụ**, không phải bước bấm nút đã kiểm chứng.
- Quy định riêng cơ sở còn thiếu (file nguồn tự nêu ở mục 22): ma trận quyền, cảnh báo nào được bỏ qua, quy trình hủy nhập viện/ra viện/thu/ký, xử lý cận lâm sàng gửi lỗi, ký hàng loạt lỗi một phần, hoàn tiền/đối soát ngân hàng, điều chỉnh hóa đơn, lỗi gửi bảo hiểm, phiếu bắt buộc theo loại bệnh án, lưu trữ hồ sơ giấy, công thức chỉ tiêu báo cáo. Chatbot không được tự suy diễn các điểm này.
- Nguyên tắc xuyên suốt lấy được: phân biệt Lưu (có thể còn soạn thảo) / Lưu và gửi / Hủy yêu cầu / Xóa / Hoàn tác / Cảnh báo (có thể xác nhận tiếp) / Chặn; trình tự thời gian tiếp nhận → bắt đầu khám → y lệnh → chỉ định → thực hiện → kết quả → xử trí; sửa/hủy phải xét trạng thái liên phân hệ (kết quả, tồn kho, viện phí, ký số, bảo hiểm, bệnh án); thành công ở một màn chưa bảo đảm phân hệ khác đã đồng bộ.
- An toàn dữ liệu: nội dung này không chứa dữ liệu bệnh nhân. Khi đưa vào chatbot vẫn giữ ranh giới đã chốt: chỉ đọc ngữ cảnh lỗi khi người dùng yêu cầu, không quét hồ sơ, không tự gửi AI.

## 2. Bảng theo phân hệ

| # | Phân hệ | Quy trình chính | Điều kiện trước | Trạng thái/kết quả | Cảnh báo, chặn, lỗi suy ra trực tiếp | Tham số liên quan |
|---|---|---|---|---|---|---|
| 1 | Tiếp nhận, đăng ký khám | Tra cứu, chống trùng, chọn đối tượng/loại/công/phòng, kiểm BHYT và lượt trong ngày, lưu, kiểm hàng đợi; đổi công/phòng | Nhận diện người bệnh, loại tiếp nhận, đối tượng, công/phòng, thẻ BHYT hiệu lực | Lượt tiếp nhận hợp lệ, có trong danh sách chờ; đổi công thì tính lại giá/BHYT/đồng chi trả, đổi phòng giữ dịch vụ, STT có thể cấp lại | BHYT khác trong ngày, điều trị đang hoạt động, nợ viện phí, CCCD thuộc hồ sơ khác, phòng đạt giới hạn, đã xử trí/ra viện trong ngày, nhầm ngữ cảnh nhiều lượt | Nhóm `DANGKY_KHAM.*` |
| 2 | Khám ngoại trú | Mở danh sách phòng, chọn đúng người, bắt đầu khám, nhập lý do/bệnh sử/tiền sử/khám/sinh hiệu/chẩn đoán/hướng xử trí | Có lượt tiếp nhận; giờ bắt đầu không trước tiếp nhận | Đang khám; mở đường chỉ định, kê đơn, xử trí, phiếu chuyên môn | Thiếu trường bắt buộc, sinh hiệu/cân nặng bất hợp lý, chẩn đoán sai định dạng hoặc nhầm lượt, giờ khám sai, sửa công đã dùng/thu/ký | `KB_BAT_DAU_KHAM.updateTGKham`, `KB_KHAMLS.*` |
| 3 | Kết thúc khám, xử trí | Chọn hình thức (về, hẹn lại, chuyển viện, nhập viện, ra viện, tử vong theo phạm vi), nhập thông tin riêng, kiểm giờ/cảnh báo, lưu, kiểm trạng thái | Không phiếu dở, đủ cân nặng/chẩn đoán/bác sĩ, lượt chưa đóng, CLS/thuốc/liên phòng đã xử lý | Lượt đổi trạng thái; nhập viện có thể tạo đợt điều trị liên kết | Còn nợ/dịch vụ/phiếu, phiếu xử trí đã ký, giờ sai hoặc khám quá ngắn, trùng đợt điều trị, phòng khác chưa xong, bác sĩ BHYT thiếu mã, bệnh án dài ngày | Nhóm `XUTRI_KHAMBENH.*` |
| 4 | Điều trị ngoại/nội trú, bệnh án | Tiếp nhận điều trị, nhập bệnh án theo loại/chuyên khoa, đổi phòng/bác sĩ, đóng/mở lại | Xử trí phù hợp, đúng khoa/phòng/bác sĩ | Đợt điều trị + bệnh án; đóng thì nhiều chức năng phiếu bị khóa | Tab bắt buộc chưa đủ, xóa người đã phát sinh dữ liệu, mở lại ảnh hưởng ký/XML/viện phí | `XUTRI_KHAMBENH.checkDieuTri`, tham số đóng bệnh án ở viện phí |
| 5 | Chỉ định CLS, dịch vụ, ngày giường | Chọn nhóm/dịch vụ/phòng thực hiện, chẩn đoán/ghi chú/giờ, kiểm trùng, lưu soạn thảo hoặc gửi; chuyển phòng; giường | Lượt hợp lệ, bác sĩ, chẩn đoán, giờ, tờ điều trị nếu nội trú yêu cầu, dịch vụ hiệu lực, giá/đối tượng | Soạn thảo → chờ tiếp nhận sau gửi; không còn sửa/xóa tự do | Trùng dịch vụ/giờ, chỉ định sát giờ, xóa khi đã gửi/thực hiện/có kết quả/thu/ký, giường trùng hoặc ngoài đợt | `CHI_DINH_CLS.*` |
| 6 | Xét nghiệm, chẩn đoán hình ảnh | Tiếp nhận phiếu, lấy mẫu/thực hiện, nhập-nhận kết quả, duyệt, trả HIS | Phiếu đã gửi, chưa hủy; ngoại trú thu phí có thể phải thu trước | Dịch vụ con hoàn thành riêng; phiếu cha xong khi mọi con có kết quả hoặc hủy hợp lệ | Chưa thu phí, hủy lấy mẫu/duyệt, kết quả đã ký hoặc bệnh án đóng, lệch trạng thái HIS–hệ thống thực hiện, gửi lặp | Kiểm soát thu phí theo đơn vị (file không nêu tên tham số) |
| 7 | Thuốc, vật tư, đơn thuốc | Lập đơn, kiểm dị ứng/chẩn đoán/giới hạn, lưu, gửi; sao chép nhiều ngày; đánh số kháng sinh; đơn chuyên môn | Đúng lượt/tờ điều trị, loại phiếu, giờ y lệnh/sử dụng hợp lệ | Đơn soạn thảo → đã gửi; bản sao từng ngày | Giờ y lệnh trước tờ điều trị, giờ dùng trước y lệnh, sao chép lỗi một phần, xóa đơn đã gửi/phát/thu/ký | `KB_CHIDINHTVT_2.*`, `PTTT_COPYPHIEU.tinhNgayChiDinh` |
| 8 | Dược, tủ trực, tồn kho | Duyệt phát ngoại trú, phiếu lĩnh nội trú, cấp/bù tủ trực, trả/hoàn tác, khóa/chốt tồn | Đúng kho/lô, tồn khả dụng, quyền, kho chưa khóa | Trừ/cộng tồn theo kho-lô, trạng thái phiếu cập nhật | Tồn thiếu hoặc vừa bị người khác đổi, kỳ đã chốt, bệnh án đóng, duyệt vượt đề nghị, ngày duyệt sai | `PHARMA_DUYETPHATTHUOC.maKhoaXuatDuocBANT` |
| 9 | Tờ điều trị, chăm sóc, chức năng sống | Tờ theo ngày, phiếu/chi tiết chăm sóc, sinh hiệu, đồng bộ chức năng sống | Đúng đợt/ngày/cấp chăm sóc | Y lệnh và theo dõi theo mốc; sinh hiệu có thể đồng bộ hai phiếu | Hai phiếu/y lệnh quá gần nhau, quyền sửa theo người tạo/khoa, bệnh án đóng, sinh hiệu cũ còn hoặc nhân đôi | `PHIEU_DIEUTRI.*`, `PHIEU_CHAM_SOC.*` |
| 10 | Hội chẩn, phục hồi chức năng | Biên bản hội chẩn; chỉ định → phiếu thực hiện PHCN → hồ sơ | Đúng đợt, thành phần hội chẩn/chỉ định | Kết luận/hướng xử trí; phiếu PHCN liên kết chỉ định | Sửa/xóa phiếu đã ký hoặc đã làm căn cứ xử trí; hủy chỉ định còn phiếu thực hiện | `BB_HOICHAN.showDieuDuongvaoTVTK` |
| 11 | Phẫu thuật, thủ thuật, gây mê | Kế hoạch, duyệt, thực hiện, phiếu gây mê/theo dõi/kiểm đếm, hoàn thành; sao chép | Hồ sơ/xét nghiệm/điều kiện trước mổ, ê-kíp, phòng | Kế hoạch duyệt → thực hiện → hoàn thành; gỡ hoàn thành khác xóa | Thiếu dữ liệu bắt buộc, sao chép giữ giờ/người/trạng thái/chữ ký cũ, phiếu mê gắn sai lần | `PTTT_COPYPHIEU.tinhNgayChiDinh` |
| 12 | Bệnh án, biểu mẫu chuyên khoa | Đúng mẫu, lưu mẫu/sao chép, cam kết/bàn giao, xem trước | Dữ liệu đúng lượt/đợt, người thực hiện/giờ đúng | Phiếu chuyên khoa sẵn sàng ký | Dữ liệu lần trước tự điền sai, chữ ký phiếu khác, sai người ký/bên giao nhận | Không nêu riêng |
| 13 | Ký số | Ký từng phiếu, hàng loạt, ký người bệnh, hủy ký rồi ký lại đúng cấp | Phiếu đã lưu đủ, đúng vai, chứng thư/phương thức hợp lệ, xem trước đúng | Trạng thái ký theo cấp; hủy ký về chờ ký, giữ lịch sử | Chứng thư hết hạn/nhầm người, vai không thuộc người dùng, định dạng đổi sau ký, ảnh ký lặp/sai cỡ, hàng loạt lỗi một phần | Không nêu riêng |
| 14 | Hồ sơ điện tử | Theo dõi phiếu thiếu/chưa ký, kết xuất từng phiếu, ký bàn giao, lưu trữ | Điều trị kết thúc, đủ phiếu/chữ ký | Hoàn thành kết xuất hoặc báo phiếu lỗi; mỗi lần chạy lại có ghi nhận | Phiếu scan/chưa ký/đã ký xử lý khác nhau, một phiếu lỗi làm hồ sơ lỗi | Không nêu riêng |
| 15 | Viện phí, phiếu thu, hóa đơn | Tải khoản phải thu, kiểm BHYT/miễn giảm/tạm ứng, thu, in, hóa đơn điện tử, sửa/hủy theo quyền | Đúng lượt, khoản thu, hình thức thanh toán, số phiếu trong dải | Phiếu thu/hóa đơn; hủy đúng phải cập nhật dịch vụ, phiếu liên quan, tích hợp | Quyền/ngày hủy, tạm ứng đã dùng, duyệt kế toán, đã có hóa đơn, dịch vụ đã thực hiện, thanh toán không tiền mặt, số trùng | Nhóm `PHIEU_THANHTOAN.*` |
| 16 | Thanh toán QR | Tạo yêu cầu, hiển thị mã, ngân hàng báo, đối chiếu tiền, lập phiếu thu | Không yêu cầu chờ khác cùng lượt; file nêu hạn mã 15 phút | Chờ → đã thanh toán; thông báo lặp không tạo phiếu thứ hai | Hết hạn, tiền không khớp, ngân hàng đã thu chưa có phiếu, có phiếu nhưng trạng thái chưa cập nhật | `PHIEU_THANHTOAN.checkQuyenHuyChiHo` |
| 17 | Báo cáo, xem/in phiếu | Chọn mẫu, lọc thời gian/khoa/đối tượng, xem trước, đối chiếu, in/xuất | Đúng mẫu và phạm vi dữ liệu | Báo cáo/bản in | Tên báo cáo không nói công thức, sai khổ/ngắt trang/phiên bản, chữ ký sai vị trí | Giới hạn tìm kiếm viện phí liên quan một phần |
| 18 | Liên thông BHYT, chứng từ, XML | Kiểm thẻ, hồ sơ KSK điện tử, giấy BHXH/chứng sinh/báo tử, tạo-ký-gửi-theo dõi | Mã bệnh, giờ y lệnh/kết quả/lấy mẫu, người thực hiện, thuốc/dịch vụ đủ | Đang nhập → đã tạo → đã ký → đã gửi → thành công/lỗi | Cổng trả lỗi phải sửa dữ liệu nguồn rồi gửi lại; thao tác nhiều giấy lỗi từng giấy | `DANGKY_KHAM.checkTTCongBH`, tham số kỳ/duyệt BH |

## 3. Ưu tiên: Khám bệnh lấy được gì (phần H004001 thiếu)

1. **Bắt đầu khám:** từ danh sách người bệnh tại phòng, kiểm đúng người và thông tin tiếp nhận, ghi giờ bắt đầu (không trước tiếp nhận); lượt chuyển đang khám rồi mới nhập lâm sàng/chỉ định/kê đơn/xử trí. Khảo sát thật bổ sung điều kiện ngoài file: phải thiết lập khoa/phòng làm việc, nếu chưa sẽ có hộp xác nhận.
2. **Lâm sàng:** lý do, quá trình bệnh lý, tiền sử, khám toàn thân/bộ phận, sinh hiệu (mạch, nhiệt, huyết áp, nhịp thở, chiều cao, cân nặng), chẩn đoán chính/kèm theo + mã bệnh, hướng xử trí ban đầu; kiểm trường bắt buộc, không nhầm chẩn đoán lượt khác.
3. **Chỉ định:** điều kiện, soạn thảo khác đã gửi, kiểm trùng, phòng thực hiện, và ma trận hủy/xóa/hoàn tác theo trạng thái (soạn, đã gửi, đã thực hiện, có kết quả, đã thu, đã ký).
4. **Kê đơn:** thuốc/vật tư, liều, đường dùng, số lượng, thời gian, lời dặn; kiểm dị ứng/chẩn đoán/giới hạn; thứ tự giờ; sao chép; kháng sinh; hủy/xóa theo trạng thái.
5. **Kết thúc/xử trí:** 6 hình thức, 10 nhóm kiểm tra trước lưu, nhập viện tạo đợt liên kết, hủy nhập viện/mở lại, và bộ tham số giải thích chặn (nợ, giờ, thời lượng khám tối thiểu, khoảng cách CLS, phòng chưa kết thúc, bệnh án dài ngày, bác sĩ thiếu mã BHYT).
6. **Vẫn chưa có:** tên nút/tab/ô trong form khám VNPT, cách chọn ICD trên giao diện, nơi bấm chỉ định/kê đơn/kết luận, nguyên văn popup. Cần hồ sơ giả đã thiết lập khoa/phòng để khảo sát; trước đó chatbot chỉ được trả bước nghiệp vụ và điều hướng tới Ngoại trú → Khám bệnh, nói rõ chưa có nhãn nút.


## 4. Ý định đề xuất — Hướng dẫn thao tác (48)

Quy ước menu: **[Khảo sát]** = thấy thật 2026-12-14; **[Route code]** = có trong 101 route của addon, chưa xác minh HIS thật; **CHƯA CÓ** = không bịa đường menu. Bước là mức nghiệp vụ.

| ID | Câu hỏi mẫu không dấu | Trả lời 3–7 bước nghiệp vụ | Menu | Cần khảo sát |
|---|---|---|---|---|
| G01 | cach tiep nhan benh nhan | 1 Tra cứu; 2 chống trùng; 3 đối tượng/loại/công/phòng; 4 kiểm BHYT, lượt trong ngày, nợ; 5 lưu; 6 kiểm hàng đợi | Ngoại trú → Tiếp nhận khám bệnh → Tiếp nhận khám bệnh [Khảo sát] | Đã có form; validation thật |
| G02 | doi phong kham cong kham | 1 Chọn lượt; 2 chọn mới; 3 kiểm đã thu/gọi số/thực hiện; 4 xác nhận; 5 kiểm giá, BHYT, STT mới | Tiếp nhận [Khảo sát màn, chưa rõ nút] | Nút đổi, popup |
| G03 | bat dau kham benh | 1 Mở danh sách phòng; 2 chọn đúng người; 3 kiểm tiếp nhận; 4 bắt đầu khám; 5 kiểm giờ bắt đầu | Ngoại trú → Khám bệnh [Khảo sát] | Thiết lập khoa/phòng, nút bắt đầu |
| G04 | nhap kham lam sang | 1 Lý do; 2 bệnh sử, tiền sử; 3 khám toàn thân/bộ phận; 4 sinh hiệu; 5 chẩn đoán; 6 kiểm bắt buộc rồi lưu | Khám bệnh [Khảo sát màn danh sách] | Tab/ô/nút form khám |
| G05 | nhap sinh hieu kham | 1 Mở lượt đang khám; 2 nhập mạch, nhiệt, huyết áp, nhịp thở, cao, nặng; 3 kiểm hợp lý; 4 lưu | Khám bệnh [Khảo sát màn] | Nhãn ô, đồng bộ chăm sóc |
| G06 | nhap chan doan icd | 1 Chẩn đoán chính + mã; 2 kèm theo; 3 kiểm Tây y/YHCT nếu bật; 4 chắc đúng lượt; 5 lưu | Khám bệnh [Khảo sát màn] | Ô tìm ICD, danh mục |
| G07 | ket thuc kham xu tri | 1 Chọn hình thức; 2 nhập kết quả, bác sĩ, thông tin riêng; 3 kiểm giờ, phiếu, CLS, nợ; 4 lưu; 5 kiểm trạng thái | Khám bệnh [Khảo sát màn] | Nút/tab xử trí, danh sách hình thức |
| G08 | hen tai kham | 1 Hoàn thiện khám; 2 chọn xử trí hẹn lại; 3 nhập thông tin hẹn; 4 kiểm giờ/cảnh báo; 5 lưu | Khám bệnh; lịch hẹn có màn riêng [Khảo sát] | Quan hệ xử trí hẹn ↔ Đăng ký lịch khám |
| G09 | nhap vien tu kham | 1 Chọn nhập viện; 2 khoa/phòng, bác sĩ nhận; 3 kiểm giờ, trùng đợt; 4 lưu; 5 kiểm đợt điều trị mới | Khám bệnh [Khảo sát màn] | Form nhập viện |
| G10 | chuyen vien | 1 Kiểm phiếu/CLS/nợ; 2 chọn chuyển viện; 3 nơi chuyển, thông tin kèm; 4 lưu; 5 kiểm phiếu/trạng thái | Khám bệnh [Khảo sát màn] | Form chuyển viện |
| G11 | ra vien | 1 Hoàn thiện phiếu, thuốc, CLS; 2 chọn ra viện; 3 kết quả, giờ; 4 xử lý viện phí/BH; 5 lưu, kiểm hồ sơ | CHƯA CÓ (điều trị nội/ngoại trú là ứng viên) | Màn ra viện thật |
| G12 | tiep nhan dieu tri | 1 Chọn người có xử trí; 2 kiểm điều kiện; 3 khoa/phòng/bác sĩ; 4 xác nhận; 5 kiểm đợt và bệnh án | Điều trị nội trú/ngoại trú [Route code] | Đường menu, nút |
| G13 | nhap benh an chi tiet | 1 Đúng loại bệnh án; 2 hành chính, bệnh sử, tiền sử; 3 khám; 4 chẩn đoán vào/xác định/ra; 5 hướng điều trị, tổng kết | CHƯA CÓ | Tab bệnh án, trường bắt buộc |
| G14 | dong mo lai benh an | 1 Kiểm phiếu, CLS, thuốc, ký, viện phí/BH; 2 đóng; 3 muốn sửa thì mở lại theo quy trình; 4 kiểm ký/XML/viện phí | CHƯA CÓ | Nút, quyền, popup |
| G15 | chi dinh can lam sang | 1 Nhóm/dịch vụ; 2 phòng thực hiện; 3 chẩn đoán, giờ, ghi chú; 4 kiểm trùng; 5 lưu soạn thảo; 6 gửi | Khám bệnh [Khảo sát màn]; Danh sách phiếu đã chỉ định [Khảo sát tab] | Nút chỉ định, gói, gửi |
| G16 | huy xoa chi dinh | 1 Xem trạng thái; 2 soạn thì sửa/xóa; 3 đã gửi hủy yêu cầu trước; 4 đã làm/có kết quả hoàn tác nơi thực hiện; 5 đã thu/ký xử lý viện phí/hủy ký trước | CHƯA CÓ | Nút theo trạng thái |
| G17 | chuyen phong thuc hien cls | 1 Kiểm đã tiếp nhận chưa; 2 chọn phòng mới; 3 xác nhận; 4 kiểm nơi thực hiện/CĐHA đã cập nhật | Quản lý phòng thực hiện CLS [Route code] | Luồng thật |
| G18 | chi dinh ngay giuong | 1 Loại giường, khoa/phòng; 2 khoảng thời gian trong đợt; 3 tránh trùng; 4 lưu; 5 kiểm khi đổi khoa/ra viện | Quản lý giường [Route code] | Form giường |
| G19 | tiep nhan lay mau xet nghiem | 1 Tiếp nhận phiếu; 2 lấy mẫu, mã mẫu, giờ; 3 chuyển đang xử lý; 4 kiểm dịch vụ con | Xét nghiệm [Route code] | Nút/nhãn LIS-HIS |
| G20 | duyet ket qua xet nghiem | 1 Nhập/nhận kết quả từng dịch vụ; 2 người thẩm quyền duyệt; 3 trả HIS; 4 kiểm phiếu cha đủ con | Xét nghiệm [Route code] | Duyệt/hủy duyệt |
| G21 | thuc hien chan doan hinh anh | 1 Tiếp nhận; 2 đang xử lý; 3 người thực hiện, bác sĩ, giờ; 4 trả kết quả và link ảnh; 5 bác sĩ xem | Thực hiện CĐHA và TDCN [Route code] | Màn PACS/HIS |
| G22 | ke don thuoc | 1 Đúng lượt/tờ; 2 loại phiếu; 3 thuốc, liều, đường, số lượng, thời gian; 4 lời dặn, kiểm dị ứng/chẩn đoán; 5 lưu; 6 gửi dược | Khám bệnh [Khảo sát màn] | Tab kê đơn, kho, cảnh báo |
| G23 | sao chep don thuoc | 1 Đơn nguồn không phải phiếu trả; 2 ngày/số lần; 3 kiểm giờ từng bản; 4 chỉnh; 5 xác nhận; 6 kiểm bản lỗi | CHƯA CÓ | Nút sao chép |
| G24 | so lan khang sinh | 1 Kiểm thuốc thuộc diện; 2 xem tính theo thuốc/hoạt chất; 3 theo ngày/tờ; 4 kiểm khi đổi thuốc/sao chép | CHƯA CÓ | Hiển thị STT kháng sinh |
| G25 | duyet phat thuoc ngoai tru | 1 Mở đơn chờ; 2 kiểm người, đơn, kho, lô, tồn; 3 duyệt; 4 phát; 5 kiểm tồn/trạng thái | Dược → Duyệt phát thuốc ngoại trú [Route code] | Nút, lô |
| G26 | phieu linh noi tru | 1 Đúng loại/kiểu; 2 số đề nghị; 3 duyệt không vượt, có thể một phần/0; 4 kiểm ngày; 5 phát/trả theo trạng thái | Quản lý phiếu lĩnh nội trú [Route code] | Form duyệt |
| G27 | bu tu truc | 1 Khoa yêu cầu; 2 dược kiểm danh mục/tồn; 3 duyệt thực cấp; 4 xuất sang tủ; 5 ghi dùng/trả đúng hồ sơ | Phiếu lĩnh bù tủ trực [Route code] | Các màn liên quan |
| G28 | khoa chot ton kho | 1 Kiểm tồn/ngưỡng/hạn; 2 khóa khi kiểm kê; 3 chốt kỳ; 4 gỡ/chốt lại chỉ khi chuỗi kỳ hợp lệ | Chốt tồn kho dược, Khóa lô [Route code] | Khóa kho thật |
| G29 | lap to dieu tri | 1 Đợt/ngày; 2 tạo tờ; 3 diễn biến, chẩn đoán, y lệnh, bác sĩ; 4 thuốc/dịch vụ; 5 kiểm giờ; 6 lưu/ký | CHƯA CÓ | Form tờ điều trị |
| G30 | lap phieu cham soc | 1 Cấp chăm sóc/đợt; 2 tạo phiếu/chi tiết; 3 diễn biến, can thiệp, đánh giá; 4 sinh hiệu; 5 lưu/in/ký | CHƯA CÓ | Form, quyền |
| G31 | lap bien ban hoi chan | 1 Đợt; 2 lý do, diễn biến, chẩn đoán; 3 chủ trì, thư ký, thành viên; 4 kết luận; 5 lưu/in/ký | CHƯA CÓ | Màn hội chẩn |
| G32 | phuc hoi chuc nang | 1 Chỉ định kỹ thuật; 2 nơi thực hiện tiếp nhận; 3 tạo phiếu; 4 giờ, người, kết quả; 5 gắn hồ sơ, ký | CHƯA CÓ | Màn PHCN |
| G33 | ke hoach phau thuat | 1 Người/dịch vụ; 2 chẩn đoán, phương pháp, giờ, phòng; 3 ê-kíp; 4 kiểm hồ sơ/xét nghiệm; 5 gửi duyệt | Khám mê, Duyệt mổ [Route code] | Form kế hoạch |
| G34 | hoan thanh phieu pttt | 1 Giờ bắt đầu/kết thúc; 2 phương pháp thật, vô cảm, ê-kíp; 3 phiếu mê/theo dõi/kiểm đếm; 4 đủ bắt buộc mới hoàn thành | Thực hiện PTTT [Route code] | Nút hoàn thành/gỡ |
| G35 | dung mau bieu mau chuyen khoa | 1 Đúng mẫu nguồn; 2 kiểm trường chép; 3 xóa dữ liệu người/lần cũ; 4 nhập giờ, người, kết quả mới; 5 xem trước | CHƯA CÓ | Danh mục mẫu |
| G36 | ky so tung phieu | 1 Mở phiếu; 2 kiểm nội dung; 3 vai ký; 4 chứng thư; 5 ký; 6 kiểm người, giờ, vị trí | CHƯA CÓ (ký trong phiếu) | Phương thức ký cơ sở |
| G37 | ky so hang loat | 1 Danh sách phiếu; 2 lọc chưa ký; 3 chọn; 4 kiểm vai từng phiếu; 5 ký, chờ tiến độ; 6 kiểm từng phiếu lỗi | Ký duyệt nhanh [Route code] | Màn thật, tiến độ |
| G38 | huy ky so | 1 Chọn phiếu; 2 kiểm cấp được hủy; 3 lý do nếu hỏi; 4 hủy; 5 sửa rồi ký lại đúng thứ tự | CHƯA CÓ | Nút/quyền |
| G39 | theo doi ho so thieu phieu | 1 Lọc thời gian/khoa/loại; 2 tìm hồ sơ; 3 xem đã ký/tổng; 4 mở phiếu thiếu; 5 hoàn thiện | Theo dõi hồ sơ bệnh án [Route code] | Cột/bộ lọc |
| G40 | ket xuat ban giao ho so | 1 Hồ sơ kết thúc; 2 đủ phiếu/chữ ký; 3 sửa phiếu lỗi; 4 ký bàn giao; 5 kết xuất; 6 xác nhận hoàn thành | EMR - Bàn giao [Route code] | Trạng thái kết xuất |
| G41 | lap phieu thu vien phi | 1 Đúng lượt; 2 tải khoản phải thu; 3 kiểm BH, miễn giảm, tạm ứng; 4 chọn khoản/hình thức; 5 kiểm tổng; 6 lưu/in | Thu viện phí bệnh nhân [Route code] | Form thu |
| G42 | phat hanh hoa don dien tu | 1 Lập/gửi yêu cầu; 2 theo dõi trạng thái; 3 tải/xem PDF-HTML-XML; 4 điều chỉnh/thay thế nếu đủ điều kiện | Phát hành hoá đơn, Danh sách hoá đơn [Route code] | Nhà cung cấp, nút |
| G43 | tao ma qr thanh toan | 1 Lượt/số tiền; 2 ngân hàng; 3 tạo yêu cầu; 4 kiểm không có yêu cầu chờ; 5 hiển thị mã trong hạn | Tra cứu thanh toán QR [Route code, màn tạo chưa rõ] | Nơi tạo QR |
| G44 | xem bao cao | 1 Đúng mẫu; 2 thời gian/khoa/đối tượng; 3 xem trước; 4 đối chiếu chỉ tiêu; 5 in/xuất | Báo cáo/Báo cáo V2 [Route code] | Tên mẫu, công thức |
| G45 | in phieu dung kho | 1 Đúng người/phiên bản; 2 A4/A5, một/hai mặt; 3 kiểm ngắt trang, chữ ký; 4 in | CHƯA CÓ (in trong từng màn) | Hộp in, máy in |
| G46 | ho so kham suc khoe dien tu | 1 Nhập dữ liệu; 2 kết luận/bác sĩ/ngày; 3 tạo dữ liệu; 4 kiểm; 5 ký; 6 gửi, theo dõi | Giấy KSK lái xe đẩy cổng [Route code]; KSK đoàn [Khảo sát] | Loại hồ sơ, mẫu dưới 18 |
| G47 | giay bhxh chung sinh bao tu | 1 Đúng loại giấy; 2 kiểm nội dung/người ký; 3 ký/gửi hoặc xuất; 4 kiểm từng giấy | Quản lý hồ sơ chứng từ BHXH [Route code] | Form từng giấy |
| G48 | gui xml bao hiem | 1 Kiểm mã bệnh, giờ, người thực hiện, thuốc/dịch vụ; 2 tạo dữ liệu; 3 ký; 4 gửi; 5 theo dõi kết quả | Gửi bảo hiểm theo danh sách, Xuất file bảo hiểm [Route code] | Cổng, mã lỗi |

## 5. Ý định đề xuất — Xử lý lỗi (36)

Chatbot phải nói đây là **điểm cần kiểm tra theo nghiệp vụ**, không khẳng định nguyên nhân nếu popup chưa rõ; tham số chỉ là khả năng vì chưa biết giá trị cơ sở.

| ID | Câu hỏi mẫu không dấu | Kiểm tra và xử lý 3–7 bước | Menu | Cần khảo sát |
|---|---|---|---|---|
| E01 | bao da kham trong ngay bhyt | 1 Xem lượt gần nhất/trạng thái; 2 cấp cứu hay thường; 3 lượt trước đã xử trí chưa; 4 theo quy định cơ sở, không tạo lượt trùng | Tiếp nhận [Khảo sát] | Nguyên văn popup |
| E02 | dang dieu tri khong tiep nhan duoc | 1 Tìm đợt đang hoạt động; 2 trạng thái chờ/đang; 3 kết thúc/hủy đúng quy trình nếu sai; 4 thử lại | Tiếp nhận [Khảo sát] | Màn xem đợt |
| E03 | con no vien phi bi chan tiep nhan | 1 Kiểm khoản nợ; 2 vừa thu đã đồng bộ chưa; 3 người có quyền xác nhận nếu chỉ cảnh báo; 4 thu/xử lý nếu chặn | Tiếp nhận; Thu tiền công nợ [Route code] | Popup, quyền |
| E04 | trung so cccd | 1 Dừng tạo mới; 2 đối chiếu hồ sơ đang giữ CCCD; 3 sửa/hợp nhất theo quy trình; 4 tiếp nhận lại | Tiếp nhận, TTHC [Khảo sát] | Luồng hợp nhất |
| E05 | phong kham dat gioi han bhyt | 1 Kiểm số đã tiếp nhận/ngưỡng; 2 xác nhận nếu được phép; 3 hoặc đổi phòng; 4 kiểm hàng đợi | Tiếp nhận [Khảo sát] | Hiển thị công suất |
| E06 | loi cong bhyt the khong khop | 1 Giữ popup; 2 đối chiếu thẻ/người/hiệu lực/lịch sử; 3 sửa dữ liệu nhập sai; 4 cổng lỗi thì báo hỗ trợ, không chốt khi bị kiểm soát | Tiếp nhận [Khảo sát] | Mã lỗi cổng |
| E07 | chua thiet lap khoa phong lam viec | 1 Đọc hộp xác nhận; 2 thiết lập đúng khoa/phòng được phân; 3 mở lại Khám bệnh; 4 kiểm danh sách | Ngoại trú → Khám bệnh [Khảo sát thật] | Màn thiết lập |
| E08 | gio bat dau kham truoc tiep nhan | 1 So giờ tiếp nhận/bắt đầu; 2 sửa mốc sai theo quyền; 3 kiểm công khám có đồng bộ giờ; 4 lưu lại | Khám bệnh [Khảo sát màn] | Ô giờ, quyền sửa |
| E09 | khong luu duoc kham thieu truong | 1 Đọc validation; 2 bổ sung bắt buộc, cân nặng, chẩn đoán; 3 kiểm sinh hiệu; 4 đúng lượt; 5 lưu lại | Khám bệnh [Khảo sát màn] | Nhãn bắt buộc thật |
| E10 | loi chan doan icd yhct | 1 Kiểm mã chính/kèm; 2 danh mục Tây y/YHCT; 3 liên kết hai trường nếu bật; 4 chọn lại từ danh mục | Khám bệnh [Khảo sát màn] | Ô ICD |
| E11 | khong sua duoc cong kham | 1 Kiểm đã dùng/thu/ký; 2 hoàn tác bước liên quan trước; 3 sửa công/phòng; 4 kiểm giá/BH/STT | Tiếp nhận/Khám bệnh [Khảo sát màn] | Nút sửa |
| E12 | xu tri bao con phieu cls chua xong | 1 Liệt kê phiếu dở, CLS bắt buộc, thuốc; 2 hoàn thành/hủy hợp lệ; 3 kiểm liên phòng; 4 xử trí lại | Khám bệnh [Khảo sát màn] | Danh sách cảnh báo |
| E13 | xu tri con no tien | 1 Kiểm phải thu/tạm ứng; 2 đồng bộ phiếu thu mới; 3 xác nhận nếu cảnh báo và có quyền; 4 thu nếu chặn | Khám bệnh; Thu viện phí [Route code] | Popup |
| E14 | kham qua nhanh khong xu tri duoc | 1 So tiếp nhận/bắt đầu/xử trí; 2 thời lượng tối thiểu và khoảng cách CLS gần nhất; 3 đối tượng/hình thức/loại xử trí; 4 chờ/sửa mốc đúng thực tế, không sửa giờ giả | Khám bệnh [Khảo sát màn] | Nguyên văn, ngưỡng cơ sở |
| E15 | bac si chua co ma bao hiem | 1 Kiểm bác sĩ thực hiện; 2 bổ sung mã theo quản trị; 3 mở lại lượt; 4 xử trí lại | Khám bệnh [Khảo sát màn] | Nơi khai mã |
| E16 | con phong kham chua ket thuc | 1 Xem các phòng của lượt; 2 phòng liên quan hoàn tất; 3 kiểm loại xử trí thuộc diện; 4 xử trí lại | Khám bệnh [Khảo sát màn] | Hiển thị liên phòng |
| E17 | loi benh an dai ngay | 1 Chẩn đoán có thuộc danh mục; 2 đã có BADN chưa; 3 số ngày thuốc/ngưỡng; 4 mở/chỉnh theo quy định | Khám bệnh [Khảo sát màn] | Màn BADN; kho cũ có 9 mục |
| E18 | hai benh nhan thao tac qua gan nhau | 1 Dừng, kiểm đúng người/lượt; 2 so giờ hai phiếu/xử trí; 3 nếu đúng người thì xác nhận khi chỉ cảnh báo; 4 bị chặn thì theo ngưỡng/quyền | CHƯA CÓ | Popup từng phân hệ |
| E19 | benh an da dong khong sua duoc | 1 Kiểm trạng thái; 2 xin mở lại đúng quy trình; 3 sửa; 4 kiểm ký, XML, viện phí; 5 đóng lại | CHƯA CÓ | Quyền mở lại |
| E20 | chi dinh trung hoac sat gio | 1 Kiểm dịch vụ/giờ/phòng; 2 phiếu khác cùng người tạo trong ít phút; 3 đúng người bệnh; 4 bỏ trùng hoặc xác nhận nếu cảnh báo | Khám bệnh [Khảo sát màn] | Popup trùng |
| E21 | khong xoa duoc chi dinh | 1 Xác định trạng thái; 2 hủy yêu cầu/kết quả/hoàn tác nơi làm; 3 xử lý thu/ký; 4 mới xóa nếu còn phép | CHƯA CÓ | Nút theo trạng thái |
| E22 | cls chua thu tien khong thuc hien | 1 Đối tượng, cấp cứu/nội trú/giá 0; 2 trạng thái thu; 3 thu đúng khoản; 4 nơi thực hiện tải lại | Xét nghiệm/CĐHA [Route code] | Cờ thu phí |
| E23 | huy cls his khac he thong xet nghiem | 1 Không gửi lặp; 2 kiểm phiếu cha/con, kết quả, thu; 3 trạng thái hệ thống ngoài; 4 báo tích hợp nếu lệch | Xét nghiệm/CĐHA [Route code] | Màn trạng thái tích hợp |
| E24 | loi thoi gian don thuoc | 1 So tờ điều trị, y lệnh, sử dụng; 2 nằm trong đợt; 3 sửa mốc đúng thực tế; 4 lưu/gửi lại | Khám bệnh/điều trị [Màn đơn chưa rõ] | Ô giờ đơn |
| E25 | sao chep don loi mot ngay | 1 Kiểm bản lỗi đã bị loại hay còn soạn thảo; 2 giờ/ngày bản đó; 3 chỉ làm lại bản thiếu; 4 tránh trùng đơn | CHƯA CÓ | Kết quả sao chép |
| E26 | khong xoa duoc don thuoc | 1 Trạng thái đơn; 2 hủy nếu đã gửi; 3 hoàn tác dược/thu/ký nếu đã phát sinh; 4 xóa khi đủ điều kiện | CHƯA CÓ | Nút đơn |
| E27 | duyet phat bao ton khong du | 1 Tải lại tồn; 2 kho/lô/khả dụng; 3 người khác vừa đổi tồn; 4 đổi kho/lô hoặc xử lý phiếu, không tự sửa số ngoài phiếu | Duyệt phát thuốc ngoại trú [Route code] | Popup tồn |
| E28 | khong hoan tac duyet phat duoc | 1 Phiếu đã hủy/nhập lại/trả/dùng/thu; 2 kho khóa/kỳ chốt; 3 bệnh án đóng; 4 quyền/người đã duyệt | Dược [Route code nhóm] | Màn hoàn tác |
| E29 | khong sua phieu cham soc sinh hieu lech | 1 Người tạo/khoa, phiếu cha/chi tiết; 2 bệnh án đóng; 3 kiểm đồng bộ chức năng sống; 4 đối chiếu cả hai phiếu sau sửa | CHƯA CÓ | Form chăm sóc |
| E30 | ky so loi chung thu vai tro | 1 Đúng phiếu/vai; 2 chứng thư của mình, còn hạn, kết nối; 3 cấp trước; 4 xem trước rồi ký lại | CHƯA CÓ | Thiết bị/phương thức ký |
| E31 | ky hang loat loi mot phan | 1 Không ký lại cả danh sách; 2 lọc phiếu lỗi; 3 xử lý từng phiếu; 4 kiểm trạng thái cuối | Ký duyệt nhanh [Route code] | Báo lỗi từng dòng |
| E32 | ket xuat ho so co phieu loi | 1 Mở danh sách phiếu lỗi; 2 phân biệt scan/chưa ký/đã ký/chuyển đổi; 3 hoàn thiện; 4 kết xuất lại | EMR [Route code] | Chi tiết lỗi |
| E33 | khong huy duoc phieu thu | 1 Quyền/ngày; 2 tạm ứng, duyệt kế toán, hóa đơn; 3 dịch vụ đã làm, công khám, QR; 4 xử lý điều kiện chặn trước | Thu viện phí [Route code] | Popup hủy |
| E34 | qr da tra chua co phieu thu | 1 Không tạo mã mới vội; 2 tra yêu cầu/giao dịch/số tiền; 3 thử lập lại phiếu hoặc đối chiếu trạng thái; 4 hết hạn và chưa thu mới tạo lại | Tra cứu thanh toán QR [Route code] | Nút kiểm tra giao dịch |
| E35 | hoa don dien tu loi | 1 Xem trạng thái chờ/đang/thất bại; 2 kiểm phiếu thu liên kết; 3 thực hiện lại yêu cầu lỗi; 4 điều chỉnh/thay thế theo quy trình cơ sở | Danh sách hoá đơn [Route code] | Mã lỗi nhà cung cấp |
| E36 | cong bao hiem tra loi xml | 1 Đọc lỗi từng hồ sơ/giấy; 2 sửa dữ liệu nguồn (mã bệnh, giờ, người, thuốc/dịch vụ); 3 tạo-ký-gửi lại; 4 không chỉ sửa file ngoài | Gửi bảo hiểm/Sửa XML [Route code] | Danh mục mã lỗi cổng |


## 6. Đối chiếu với tài liệu và kho hiện có

### H004001 Tiếp nhận và 56 ý định v1.3.0
- **Trùng, giữ H004001 làm nguồn thao tác chính:** tiếp nhận mới/cũ, BHYT, phòng/công, lưu, đổi phòng/công, trùng hồ sơ, khám trong ngày, thẻ lỗi, nợ/công suất, sinh tồn, phiếu chỉ định, ký/in phiếu khám. File NotebookLM chỉ bổ sung lý do nghiệp vụ và tham số; không thay bước bấm H004001.
- **NotebookLM có thêm:** khám lâm sàng, xử trí, điều trị, CLS hai phía, kê đơn, dược, chăm sóc, hội chẩn/PHCN, PTTT, ký số toàn hồ sơ, EMR, viện phí/QR, báo cáo, XML và tham số.
- **H004001 có mà NotebookLM gần như không có:** hẹn khám/khung giờ/lịch bác sĩ, import hợp đồng, gọi số/STT, gói KCB, chụp ảnh, chuyển tuyến chi tiết, kết ca, phím tắt, mất kết nối khi lưu. Không được bỏ các ý định này.
- **Xung đột trực tiếp chưa thấy ở mức nghiệp vụ tiếp nhận**, nhưng có khác mức chắc chắn: NotebookLM nói cảnh báo/chặn tùy đơn vị, trong khi ý định H004001 có thể nghe như quy tắc cố định. Khi tích hợp phải thêm “tùy cấu hình cơ sở” cho nợ, giới hạn phòng, khám trong ngày, cổng BHYT.
- Ý định giới hạn “Khám bệnh chưa có bước chi tiết” của v1.3.0 sẽ lỗi thời một phần: nay có bước nghiệp vụ, nhưng vẫn chưa có nhãn nút form khám. Chỉ sửa khi người dùng duyệt đưa vào chatbot.

### Kho cũ 534 mục, 25 nguồn, 101 route
- Kho cũ mạnh ở hóa đơn điện tử (72+6), báo cáo/phiếu in (67), dược (51 và các nguồn nhỏ), HIS Mobile (26), EMR (13), bệnh án dài ngày (9), ký số chuyên đề; yếu/không rõ form khám chi tiết. NotebookLM lấp luồng ngang và điều kiện trạng thái, kho cũ có thể lấp tên chức năng chuyên đề — nhưng 534 mục chưa được kiểm chứng độ đúng và thiếu `sources/`/`build_kb.py`, nên không tự coi là đúng hơn.
- 101 route cho ứng viên menu viện phí, CLS, dược, EMR, nội trú, báo cáo; **chưa xác minh HIS thật ngoài phần Ngoại trú khảo sát**. Một số phân hệ NotebookLM không có route rõ: form khám chi tiết, tờ điều trị, chăm sóc, hội chẩn, PHCN, biểu mẫu chuyên khoa, ký từng phiếu.
- Nguy cơ trùng câu trả lời cao ở dược/hóa đơn/báo cáo/EMR: khi tích hợp cần ý định tuyển chọn đứng trước kho cũ, kho cũ chỉ dự phòng ngắn như hiện nay.

### Khảo sát Ngoại trú thật 2026-12-14
- Khớp: menu Tiếp nhận, Khám bệnh, TTHC, KSK đoàn, hẹn khám; form tiếp nhận có hành chính/BHYT/phiếu khám; Khám bệnh là danh sách lọc theo ngày/trạng thái/phòng.
- Khảo sát bổ sung điều kiện file không nêu: hộp chưa thiết lập khoa/phòng làm việc; phím F3/F4/F5; nhãn bắt buộc thật.
- Chưa kiểm chứng: mọi form chi tiết khám/chỉ định/kê đơn/kết luận, validation, popup nghiệp vụ, nút xử trí. File NotebookLM không lấp được phần giao diện này.
- Xung đột đã biết của H004001 với giao diện lịch khám/khung giờ không được NotebookLM giải quyết vì file không mô tả các màn đó.

## 7. Tham số cấu hình hữu ích cho giải thích lỗi

**Không biết giá trị đang áp dụng tại cơ sở.** Chatbot chỉ được nói “có thể do cấu hình…”, không khẳng định đang bật/chặn; không hướng dẫn người dùng thường tự đổi tham số. Quy ước 0/1/2 không thống nhất, có tham số ngược nhau; trống, 0 và không khai báo có thể khác nhau.

- **Tiếp nhận/khám/chỉ định (14):** `DANGKY_KHAM.checkTTCongBH` tra cổng BH; `.timKiemTheoSDT` tìm theo điện thoại; `.hienThiDiaChiBN` nạp địa chỉ CCCD; `.ngtCheckKhamTrongNgayNhiNd` lượt BH trong ngày; `.ngtCanhBaoNoTienVpi` nợ; `.hisKhoaKhongCheckDk` khoa miễn kiểm nợ; `.check65BhytTnCb` giới hạn BH/phòng/ngày; `.tiepNhanNhieuLan` tách ngữ cảnh nhiều lượt; `.checkTrungSoCCCD`; `KB_BAT_DAU_KHAM.updateTGKham` đồng bộ giờ công khám; `KB_KHAMLS.loadICDYHCT`, `.loadICDYHCTTayY`; `CHI_DINH_CLS.macDinhCheckLoadNgoaiBH`, `.checkTrungTG` chỉ định sát giờ.
- **Xử trí (19):** `XUTRI_KHAMBENH.checkDongTien`; `.checkTGXuTri` (quy ước khác thường); `.checkBS` mã bác sĩ BH; `.checkDieuTri`; `.checkTGXuTriCLS` phút tối thiểu sau CLS; `.checkDSXuTriCLS`; bộ thời lượng khám `.checkMinTGKham`, `.gioihanTGKham`, `.checkTGKhamDT`, `.checkTGKhamXT`, `.checkTGKhamHT`, `.checkTGKhamTGBD`; `.checkTrungTGXT`; `.checkTrungTGNhapVien`; `.checkTGCLSKeThuoc`; `.checkMoBADN`; `.checkICDBADN`; `.checkPhongChuaKT`; `.checkPhongChuaKTXT`.
- **Điều trị/chăm sóc/kê thuốc (9):** `PHIEU_DIEUTRI.checktrungTGPhieu2phut` (1/2 ngược nhiều tham số khác); `PHIEU_CHAM_SOC.suaPCS`, `.dongBoChucNangSong`, `.loadThongTinPCSGanNhat`; `BB_HOICHAN.showDieuDuongvaoTVTK`; `PTTT_COPYPHIEU.tinhNgayChiDinh`; `KB_CHIDINHTVT_2.keThuocTheoMaThuoc`, `.keThuocNSDToDieuTri`; `PHARMA_DUYETPHATTHUOC.maKhoaXuatDuocBANT`.
- **Viện phí/hóa đơn (26):** `PHIEU_THANHTOAN.checkQuyenHuyHD`, `.userHuyHDDT`, `.userHoanDV`, `.checkQuyenHuyPT` (7 kiểu quyền), `.checkQuyenHuyChiHo`, `.checkHuyTUDaSD`, `.checkGoDuyetKTKhiHuyPT`, `.checkHuyPTKhiDaThucHienCLS`, `.checkHuyCongKham`, `.qTrVienPhi`, `.checkDuyetKTKhiDongBA`, `.checkTyLeCK`, `.cauHinhDuyetBH`, `.checkQuyenSoKT`, `.maxSoNgayTimKiem`, `.searchNgayRV`, `.macdinhTamUngNGT`, `.macdinhTamUngNTU`, `.checkND80`, `.checkGuiHDThuLai`, `.checkThuNTU`, `.checkQuyenGoDuyetKT`, `.checkKhoaSoLieu`, `.checkKyChotBH`, `.loadSTTDuyetBH`, `.loadDLThau`.
- Tổng 68 tham số được nêu. Hữu ích nhất cho popup thường gặp: nợ tiếp nhận/xử trí, khám trong ngày, trùng CCCD, giới hạn phòng, thời lượng khám, khoảng cách CLS, phòng chưa kết thúc, BADN, quyền hủy phiếu thu, CLS đã thực hiện khi hủy thu.

## 8. Còn thiếu và thứ tự nên đưa vào chatbot

1. **Khảo sát form khám bằng hồ sơ giả trước** (thiết lập khoa/phòng): nút bắt đầu, tab lâm sàng/ICD, chỉ định, kê đơn, xử trí, popup validation. Đây là nút thắt lớn nhất.
2. Đưa **Khám ngoại trú + xử trí + chỉ định + kê đơn** (G03–G10, G15–G16, G22–G24, E07–E18, E20–E21, E24–E26), thay ý định giới hạn cũ nhưng giữ cảnh báo nhãn nút chưa khảo sát ở phần chưa thấy.
3. Bổ sung giải thích lỗi tiếp nhận bằng tham số, không viết lại bước H004001.
4. CLS hai phía và dược, đối chiếu kho cũ 51 mục dược để tránh trùng; xác minh route thật.
5. Viện phí/QR/hóa đơn, đối chiếu 78 mục hóa đơn cũ và quy trình tiền của cơ sở; phần hoàn tiền/đối soát còn thiếu nên chatbot phải chuyển người phụ trách.
6. Điều trị/chăm sóc/hội chẩn/PTTT/biểu mẫu sau khi có màn hình thật; đây là nhóm thiếu menu nhất.
7. Ký số/EMR/báo cáo/XML cuối, kèm mã lỗi thật của cổng/nhà cung cấp và công thức báo cáo của cơ sở.

Cần xin thêm nếu có: HDSD chính thức Khám bệnh, danh sách popup/mã lỗi thật đã che dữ liệu bệnh nhân, giá trị tham số đang áp dụng do quản trị công bố, ma trận quyền và quy trình hủy/hoàn tiền của cơ sở.
