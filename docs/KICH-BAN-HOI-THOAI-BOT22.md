# Kịch bản hội thoại BOT-01 đến BOT-22 — nguồn kiến thức bổ sung

Nguồn: kịch bản kiểm thử chatbot Emma gửi 15/12/2026, traceability HDSD DMS
VNPT HIS 4.0 UM 1.0.0. Chỉ nạp các điểm có căn cứ trong kịch bản/HDSD:

- Tiếp nhận cần phân nhánh BHYT hay viện phí/dịch vụ/miễn phí trước khi hướng dẫn.
- Tiếp nhận BHYT: chọn đối tượng BHYT, quét/nhập thẻ (QR BHYT/CCCD/VSSID/mã
  bệnh án có thể tự điền), điền hành chính + BHYT + phiếu khám, Lưu; hệ thống
  báo thành công và tự làm mới màn hình sau 5 giây.
- Tiếp nhận viện phí/dịch vụ/miễn phí: chọn đối tượng Viện phí, điền hành
  chính + phiếu khám, quét QR CCCD/VSSID/mã bệnh án tự điền một số trường,
  Lưu; báo thành công, tự làm mới sau 5 giây. Không trộn trường BHYT.
- Thẻ BHYT: manual nêu "Mã thẻ BHYT không hợp lệ" và "Thẻ BHYT hết hạn";
  không nói rõ thẻ hết hạn có cho lưu hồ sơ hay không — phải nêu giới hạn,
  yêu cầu BA/quản trị xác nhận, không suy diễn chặn lưu.
- Ngày sinh: chưa nhập ngày/tháng/năm sinh thì phải nhập hoặc chọn Năm sinh;
  có ngày sinh đầy đủ thì năm sinh tự điền.
- Mã bệnh nhân: CCCD và tên trùng dữ liệu đã có thì hệ thống tự điền mã bệnh
  nhân hiện có; không trùng thì tạo mã mới. Không tự gộp hồ sơ.
- Khám lâm sàng: lý do vào viện, quá trình bệnh lý, tiền sử, sinh tồn, khám
  toàn thân/bộ phận, chẩn đoán; cân nặng bắt buộc; BMI tính từ cân nặng/chiều cao.
- Chỉ định CLS tại tiếp nhận: chỉ bệnh nhân Viện phí đã tích Mua dịch vụ khi
  tiếp nhận; ngoài trường hợp đó dùng Chỉ định dịch vụ CLS trong Khám bệnh.
- Thanh toán viện phí: Viện phí và bảo hiểm / Thu viện phí bệnh nhân, nhập/
  quét mã bệnh án, Enter xem thông tin + dịch vụ + phiếu thu, Thêm để thu,
  Lưu; hiển thị phiếu thu/chi và hóa đơn tương ứng.
- Thu viện phí không tìm thấy bệnh nhân: kiểm tra mã BA/mã BN, trạng thái,
  thời gian, loại KCB; không khớp hiển thị "Không có kết quả trùng khớp".
- Đổi công khám: công khám đã thanh toán thì không đổi công khám, chỉ đổi
  phòng khám; bệnh nhân không còn hiển thị ở phòng khám cũ.
- Đồng bộ EMR: có nhánh đồng bộ bệnh nhân, hủy đồng bộ, xem hồ sơ chi tiết —
  hỏi chọn nhánh, không suy ra thời điểm/điều kiện thành công.
- Heading chỉ có tên, thiếu bước: nói rõ chưa đủ hướng dẫn, hỏi ngữ cảnh
  hoặc ghi nhận BA bổ sung; không tự tạo quy trình.
- "Chỗ này bị sai": bot đọc trực tiếp màn hình HIS đang mở (chủ dự án chốt),
  không xin ảnh chụp; không đọc được mới hỏi tên menu/chỗ sai.
