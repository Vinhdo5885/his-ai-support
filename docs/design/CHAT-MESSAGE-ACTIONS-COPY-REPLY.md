# Thiết kế chức năng: Copy và Reply trên tin nhắn Chatbot

- Trạng thái: **ĐÃ CHỐT THIẾT KẾ – CHƯA TRIỂN KHAI**
- Phạm vi: Chrome Extension Chatbot HISVNPT
- Branch: `feat/schema-v1.4-rollout`
- Mục đích: mô tả yêu cầu UI/UX, hành vi và tiêu chí kiểm thử để Muse phản biện trước khi triển khai.

## 1. Mục tiêu

Bổ sung hai thao tác trực tiếp trên từng tin nhắn trong khung hội thoại:
- **Copy**: sao chép nội dung tin nhắn.
- **Reply**: trả lời một tin nhắn cụ thể, giữ liên kết với tin gốc và cung cấp ngữ cảnh phù hợp cho AI.

Ưu tiên giao diện gọn, không dùng nút chữ lớn làm tăng độ rối hoặc chiều cao bong bóng chat.

## 2. Quyết định UI đã chốt

| Thuộc tính | Quyết định |
|---|---|
| Copy | Icon `copy` |
| Reply | Icon `reply` |
| Vị trí | Góc trên bên phải của từng bong bóng tin nhắn |
| Desktop | Chỉ hiển thị hai icon khi hover vào tin nhắn |
| Thiết bị không có hover (điển hình mobile/touch) | Luôn hiển thị hai icon |
| Kích thước icon | 14–16 px |
| Vùng tương tác | Khoảng 28–32 px mỗi icon, đủ dễ chạm |
| Màu mặc định | Xám trung tính, độ tương phản đủ nhìn |
| Hover/focus | Đổi màu nhẹ, không dùng nền/nút màu nổi bật |
| Tooltip | “Sao chép” và “Trả lời” trên thiết bị hỗ trợ hover |
| Copy thành công | Hiện dấu tích tạm thời hoặc trạng thái “Đã sao chép” |
| Phạm vi tin nhắn | Áp dụng cho cả tin nhắn người dùng và tin nhắn chatbot |

### Quy tắc responsive và khả năng truy cập

- Dựa trên khả năng hover/pointer của thiết bị, không chỉ dựa vào chiều rộng màn hình. Thiết bị cảm ứng không có hover phải luôn thấy icon; desktop có hover thì chỉ hiện khi hover.
- Icon phải có tên truy cập (accessible name), ví dụ “Sao chép tin nhắn”, “Trả lời tin nhắn”.
- Có thể thao tác bằng bàn phím: khi tin nhắn hoặc action nhận focus, icon phải hiển thị và có focus indicator rõ ràng.
- Vùng bấm không được nhỏ hơn vùng tương tác đã thống nhất.
- Hai icon không che chữ, không làm thay đổi đáng kể chiều cao/bố cục tin nhắn.
- Bấm icon không được kích hoạt sự kiện click của bong bóng chat hoặc thao tác khác.
- Tooltip không phải cơ chế duy nhất để người dùng hiểu chức năng.

## 3. Đặc tả chức năng Copy

### 3.1 Hành vi

1. Mỗi tin nhắn có icon Copy ở góc trên bên phải.
2. Khi kích hoạt, sao chép nội dung của đúng tin nhắn được chọn vào clipboard.
3. Hỗ trợ cả tin nhắn người dùng và chatbot.
4. Nội dung sao chép là văn bản tin nhắn, không bao gồm icon, tooltip, timestamp hoặc thành phần điều khiển giao diện.
5. Bảo toàn nội dung có ý nghĩa: xuống dòng, đoạn văn, danh sách, mã lỗi và khối code.
6. Không tự ý thêm nhãn người gửi hoặc thời gian nếu các phần đó không thuộc nội dung tin nhắn.
7. Thành công: phản hồi trực quan ngắn (icon chuyển thành check hoặc thông báo “Đã sao chép”).
8. Thất bại hoặc trình duyệt từ chối clipboard: thông báo thất bại; tuyệt đối không hiển thị trạng thái thành công giả.
9. Thao tác Copy không gửi dữ liệu đến AI/server và không thay đổi lịch sử hội thoại.

### 3.2 Tiêu chí chấp nhận

- Clipboard chứa đúng nội dung của tin nhắn đã chọn.
- Không bị cắt nội dung với tin nhắn dài.
- Không sao chép các nút/icon/tooltip.
- Không nhầm nội dung khi người dùng copy liên tiếp nhiều tin.
- Lỗi clipboard được xử lý có kiểm soát.

## 4. Đặc tả chức năng Reply

### 4.1 Hành vi

1. Mỗi tin nhắn có icon Reply ở góc trên bên phải.
2. Khi chọn Reply, vùng soạn tin hiển thị một phần trích dẫn tin gốc.
3. Trích dẫn hiển thị người gửi và đoạn đầu nội dung; nội dung dài được rút gọn bằng dấu “…”.
4. Người dùng nhập nội dung phản hồi vào ô soạn tin hiện có.
5. Có thể hủy Reply trước khi gửi; hủy chỉ xóa trạng thái trích dẫn, không tạo tin nhắn.
6. Khi gửi, tin nhắn mới được liên kết với ID của tin gốc (ví dụ trường `reply_to_message_id` hoặc cấu trúc tương đương phù hợp với schema hiện hữu).
7. Bong bóng tin nhắn mới hiển thị trích dẫn để người dùng biết mình đang trả lời tin nào.
8. Khi bấm vào trích dẫn (nếu giao diện hỗ trợ), cuộn/định vị tới tin gốc đang có trong lịch sử.
9. Reply một tin cũ phải liên kết đúng ID tin cũ, không tự động đổi thành tin mới nhất.
10. Quan hệ Reply phải được giữ sau khi tải lại/khôi phục hội thoại nếu lịch sử hội thoại được lưu trữ.
11. Nếu tin gốc không còn được render hoặc không truy xuất được, không crash; hiển thị fallback phù hợp và giữ nguyên tham chiếu nếu dữ liệu vẫn còn.
12. Mỗi tin nhắn mới chỉ có một tin gốc được reply trực tiếp trong phiên bản này. Chưa yêu cầu reply nhiều tin hoặc thread lồng nhau.

### 4.2 Ngữ cảnh gửi cho AI

- Khi người dùng gửi Reply, ngữ cảnh xử lý phải bao gồm nội dung tin gốc được chọn và nội dung phản hồi mới, theo cấu trúc rõ ràng để AI hiểu quan hệ.
- Không được chỉ hiển thị trích dẫn trên UI nhưng bỏ tin gốc khỏi ngữ cảnh AI.
- Không được thay thế toàn bộ lịch sử hội thoại bằng một tin gốc nếu luồng hiện tại cần lịch sử gần nhất; phải tích hợp với cơ chế quản lý context hiện hữu.
- Tin gốc và nội dung phản hồi đều phải đi qua cùng các bước scrub/secret detection/suspect signals và chính sách bảo mật hiện hành trước khi gửi AI.
- Không được tạo đường bypass AI gate hoặc queue filter.
- Nếu tin gốc chứa dữ liệu nhạy cảm, không đưa nguyên văn dữ liệu đó vào payload AI. Phải áp dụng chính sách lọc hiện hành và xử lý fail-closed khi bộ lọc lỗi.
- Không gửi lại nội dung tin gốc nhiều lần ngoài nhu cầu xử lý của một lượt Reply.

### 4.3 Dữ liệu và tính nhất quán

- Dùng ID tin nhắn ổn định, không dùng vị trí index trong mảng làm định danh.
- Quan hệ reply phải trỏ đúng tin gốc trong cùng cuộc hội thoại/phiên.
- Không cho phép tham chiếu tin nhắn thuộc phiên khác.
- Nếu chưa có message ID/schema phù hợp, Muse phải nêu phương án tương thích tối thiểu trước khi triển khai, không tự ý thay đổi schema rộng.
- Không làm mất hoặc sửa nội dung tin nhắn gốc khi Reply.

## 5. Kịch bản kiểm thử Copy

| ID | Tiền điều kiện / thao tác | Kết quả mong đợi |
|---|---|---|
| CP01 | Copy một tin chatbot ngắn | Clipboard có đúng nội dung |
| CP02 | Copy một tin người dùng | Clipboard có đúng nội dung |
| CP03 | Copy tin có nhiều đoạn và xuống dòng | Giữ cấu trúc xuống dòng |
| CP04 | Copy tin có danh sách | Giữ thứ tự và nội dung mục |
| CP05 | Copy tin có mã lỗi HIS/ký tự đặc biệt | Không mất hoặc biến đổi ký tự |
| CP06 | Copy khối code | Giữ nội dung code, không lấy nút giao diện |
| CP07 | Copy tin rất dài | Không bị cắt |
| CP08 | Copy liên tiếp hai tin khác nhau | Mỗi lần lấy đúng tin vừa chọn |
| CP09 | Clipboard API bị từ chối/không khả dụng | Báo thất bại, không báo thành công |
| CP10 | Copy khi tin nhắn có tooltip/action icon | Clipboard không chứa UI controls |
| CP11 | Desktop không hover | Icon ẩn |
| CP12 | Desktop hover vào một tin | Icon Copy và Reply hiện đúng tin đó |
| CP13 | Desktop rời hover | Icon trở về trạng thái ẩn, không làm mất focus bàn phím |
| CP14 | Thiết bị touch/mobile | Icon luôn hiển thị |
| CP15 | Dùng bàn phím focus vào action | Icon có thể focus và kích hoạt, focus indicator rõ |
| CP16 | Bấm Copy | Không kích hoạt click handler của bong bóng hoặc Reply |

## 6. Kịch bản kiểm thử Reply

| ID | Tiền điều kiện / thao tác | Kết quả mong đợi |
|---|---|---|
| RP01 | Reply một tin chatbot | Trích dẫn đúng tin chatbot |
| RP02 | Reply một tin người dùng | Trích dẫn đúng tin người dùng |
| RP03 | Reply tin cũ ở phía trên lịch sử | Liên kết đúng ID tin cũ |
| RP04 | Chọn Reply | Vùng soạn tin hiện trích dẫn |
| RP05 | Nhập và gửi nội dung Reply | Tin mới được tạo và liên kết tin gốc |
| RP06 | AI xử lý nội dung Reply | AI hiểu cả tin gốc và nội dung phản hồi |
| RP07 | Hủy Reply trước khi gửi | Xóa trích dẫn; không tạo/gửi tin |
| RP08 | Reply liên tiếp hai tin gốc khác nhau | Mỗi lần gửi liên kết đúng tin tương ứng |
| RP09 | Reply tin có nội dung dài | Trích dẫn UI được rút gọn; tham chiếu vẫn chính xác |
| RP10 | Reload/khôi phục hội thoại | Quan hệ Reply vẫn đúng nếu lịch sử được lưu |
| RP11 | Tin gốc không còn trong DOM | Không crash; xử lý fallback |
| RP12 | Tin gốc thuộc phiên khác | Từ chối tham chiếu chéo phiên |
| RP13 | Tin gốc có dữ liệu nhạy cảm giả lập | Bộ lọc chặn/che theo chính sách; không rò rỉ vào AI |
| RP14 | Bộ lọc xử lý tin gốc bị lỗi | Fail closed; không gửi payload |
| RP15 | Gửi Reply khi AI/API timeout | Không tạo tin trùng khi retry |
| RP16 | Bấm vào trích dẫn | Định vị đúng tin gốc nếu tính năng jump-to-source được triển khai |
| RP17 | Tin gốc không truy xuất được sau khi khôi phục | Hiển thị fallback, không gắn nhầm sang tin khác |
| RP18 | Reply bằng bàn phím và trên touch | Có thể thao tác, không cần hover |

## 7. Kiểm thử giao diện và hồi quy

| ID | Kịch bản | Kết quả mong đợi |
|---|---|---|
| UI01 | Tin nhắn ngắn/dài | Icon không che nội dung |
| UI02 | Bong bóng sát mép phải/trái | Icon vẫn nằm trong bong bóng |
| UI03 | Cửa sổ addon hẹp | Không tràn ngang hoặc vỡ bố cục |
| UI04 | Desktop có chuột | Chỉ hiện icon khi hover hoặc focus |
| UI05 | Mobile/touch không có hover | Luôn hiện icon |
| UI06 | Zoom trình duyệt | Icon và vùng bấm vẫn dùng được |
| UI07 | Nhiều tin liên tiếp | Hover một tin không làm hiện nhầm toolbar của tin khác |
| UI08 | Bấm icon | Không gửi form ngoài ý muốn |
| UI09 | Chat đang streaming câu trả lời | Không làm hỏng trạng thái streaming; quy tắc action với tin đang streaming phải nhất quán |
| UI10 | Hội thoại cũ không có metadata reply | Render bình thường, không lỗi tương thích |

## 8. Điều kiện nghiệm thu

- [ ] Desktop: icon chỉ hiện khi hover; vẫn truy cập được bằng keyboard focus.
- [ ] Mobile/touch: icon luôn hiển thị.
- [ ] Cả hai icon ở góc trên bên phải từng tin nhắn.
- [ ] Không dùng nút chữ lớn; không làm tăng đáng kể chiều cao bong bóng.
- [ ] Copy đúng và đầy đủ nội dung.
- [ ] Reply lưu đúng quan hệ với tin gốc.
- [ ] AI thực sự nhận ngữ cảnh Reply, không chỉ hiển thị trích dẫn.
- [ ] Bộ lọc bảo mật áp dụng cho cả tin gốc và tin trả lời.
- [ ] Không có lỗi trộn phiên, gửi trùng hoặc hồi quy lịch sử.
- [ ] Các test có bằng chứng; test chưa chạy phải ghi BLOCKED/NOT_TESTED.

## 9. Phạm vi và trạng thái phê duyệt

**Đã chốt:** thiết kế icon, vị trí, hành vi hiển thị Desktop/Mobile, yêu cầu Copy và Reply ở mức sản phẩm.

**Chưa chốt/không được tự suy diễn:** thay đổi schema lớn, cấu trúc lưu lịch sử mới, reply nhiều cấp, reaction, chỉnh sửa/xóa tin nhắn, triển khai jump-to-source nếu kiến trúc hiện tại chưa hỗ trợ.

**Chưa được phép:** sửa code, commit triển khai tính năng, merge PR, release hoặc deploy.

## 10. Yêu cầu Muse phản biện

Đọc tài liệu này cùng mã nguồn hiện tại và phản hồi trên PR:
1. Thiết kế có phù hợp kiến trúc UI và message model hiện có không?
2. Cách xác định Desktop hover vs mobile/touch có xử lý đúng hybrid device và keyboard accessibility không?
3. Có thể triển khai Reply mà không thay đổi schema lớn không?
4. Context Reply có tạo nguy cơ bypass scrub/AI gate hoặc lộ dữ liệu nhạy cảm không?
5. Cần bổ sung test nào để tránh sai liên kết, gửi trùng, trộn phiên và lỗi streaming?
6. Chỉ ra điểm chưa rõ hoặc mâu thuẫn; đề xuất phương án tối thiểu.

Muse chỉ phản biện, không sửa code/commit trong bước này. Báo cáo phải phân biệt rõ finding, giả định, đề xuất và nội dung đã được chủ dự án chốt.
