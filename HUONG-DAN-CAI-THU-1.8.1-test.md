# Hướng dẫn cài thử His 4.0 Chatbox Support 1.8.1-test

Đây là bản kiểm tra, chưa phát hành. Chỉ thử điều hướng và câu hỏi hướng
dẫn. **Không dùng hồ sơ bệnh nhân thật để tạo lỗi**, không nhập dữ liệu
thật vào khung chat, không bấm Lưu/Xóa/Duyệt trên hồ sơ thật khi thử.

## Cài đặt / cập nhật từng bước (Chrome trên Mac)

File gửi cài đặt là `his-4.0-chatbox-support-v1.8.1-test-addon.zip`, chỉ
chứa addon; `manifest.json` nằm ngay ở gốc thư mục giải nén.

1. Bấm đúp ZIP để giải nén, mở thư mục
   `his-4.0-chatbox-support-v1.8.1-test-addon` và kiểm tra thấy
   `manifest.json` ngay trong đó.
2. Đã cài bản cũ và muốn giữ cài đặt: chọn tất cả file trong thư mục vừa
   giải nén, chép đè vào thư mục `extension` cũ mà Chrome đang chạy,
   chọn **Replace** khi Mac hỏi. Sau đó mở `chrome://extensions`, bấm
   nút **Reload** (mũi tên tròn) trên thẻ His 4.0 Chatbox Support.
3. Cài mới hoặc không tìm thấy thư mục cũ: mở `chrome://extensions`,
   bật **Developer mode**, bấm **Load unpacked** và chọn ngay thư mục
   `his-4.0-chatbox-support-v1.8.1-test-addon` (không chọn ZIP). Nếu còn
   bản cũ ở thư mục khác, tắt bản cũ để khỏi trùng. Giữ nguyên thư mục
   đã chọn, không xóa hay di chuyển.
4. Kiểm tra thẻ addon là **1.8.1-test** và logo robot y tế trên chữ H.
5. Mở panel trên tab HIS: đầu panel phải nói thật “Đã kết nối trang HIS”,
   “Có tab HIS nhưng chưa kết nối” hoặc chưa có tab. Addon tự kết nối lại
   tab HIS mở từ trước, không tự tải lại trang; chỉ tải lại trang HIS khi
   addon báo rõ chưa kết nối được và không có dữ liệu đang nhập dở.

## 6 câu thử Highlight

Gõ từng câu vào khung chat, chờ câu trả lời, rồi bấm nút
**Chỉ đường Highlight từng cấp menu** dưới câu trả lời (nếu Cài đặt đang
để Tự mở thì nút ghi **Tự mở từng cấp menu**). Ghi lại cho mỗi câu:
có nút không, menu sáng đúng không, dừng ở cấp nào.

1. `khám bệnh thao tác như thế nào`
   Kỳ vọng: hướng dẫn khám bệnh + nút; Highlight Ngoại trú → Khám bệnh.
2. `cách tiếp nhận khám bệnh`
   Kỳ vọng: nút; Highlight 3 cấp Ngoại trú → Tiếp nhận khám bệnh →
   Tiếp nhận khám bệnh (menu cha và menu con trùng tên — đây là ca khó
   nhất, xem kỹ cấp 2 và 3).
3. `cập nhật XML`
   Kỳ vọng: nút; Highlight Viện phí và bảo hiểm → Duyệt bảo hiểm.
   Chỉ xem menu sáng, không chọn hồ sơ thật, không sửa XML thật.
4. `Hướng dẫn tiếp nhận đăng ký khám bệnh cho bệnh nhân?`
   Kỳ vọng: câu trả lời FAQ kèm nút Highlight tới Tiếp nhận khám bệnh
   (bản 1.7.0 câu FAQ kiểu này không có nút).
5. `Hướng dẫn danh sách bệnh nhân?`
   Kỳ vọng: bot hỏi chọn đúng phân hệ (nhiều nút mục), không chọn bừa.
   Bấm một mục và xem có ra đúng hướng dẫn + nút không.
6. `lịch sử KCB trong tỉnh khi khám`
   Kỳ vọng: nút tới Ngoại trú → Khám bệnh. Thử thêm câu bỏ chữ
   "khi khám": kỳ vọng không có nút, bot nêu cả hai nơi.

Thử thêm nếu muốn: đứng sẵn ở màn hình Duyệt bảo hiểm rồi hỏi lại
`cập nhật XML` — bot phải nói đang ở đúng màn hình và vẫn còn nút.

## Hàng chờ câu chưa trả lời (chỉ xem trên máy)

1. Hỏi một mã không có thật, ví dụ `MSG999999`.
2. Mở Cài đặt trong khung chat, mở mục **Câu chưa trả lời**: câu trên
   phải nằm trong hàng chờ trên chính máy này.
3. Chưa cấu hình trung gian nên addon không gửi đi đâu cả. Không cần
   nhập địa chỉ hay mã nào trong đợt thử này.

## Nếu không chạy

- Không thấy nút Highlight: ghi lại nguyên văn câu đã gõ và chụp khung
  chat.
- Bấm nút mà menu không sáng: ghi lại màn hình HIS đang đứng, menu có
  đang thu gọn không, và dòng trạng thái dưới nút ghi gì.
- Đừng tự sửa code; gửi lại các ghi chép trên để sửa đúng chỗ.
