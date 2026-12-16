# QUY TRÌNH PHẢN BIỆN NHIỀU VÒNG: CHỦ DỰ ÁN - CHATGPT - MUSE

- Repository: `Vinhdo5885/his-chatbot`
- Branch: `feat/schema-v1.4-rollout`
- Yêu cầu gốc: `docs/reviews/MUSE-REVIEW-REQUEST-PR1-V1.4.md`
- Mục tiêu: đạt kết luận kỹ thuật có căn cứ, không phải đạt đồng thuận bằng mọi giá.

## 1. Vai trò

### Muse
- Đọc repository và yêu cầu phản biện gốc.
- Đưa ra findings độc lập, có bằng chứng.
- Phản hồi từng phản biện của ChatGPT.
- Chấp nhận, bác bỏ hoặc điều chỉnh finding khi có bằng chứng.
- Không sửa code, không commit thay đổi ngoài các file báo cáo phản biện được chỉ định.

### ChatGPT
- Đọc báo cáo Muse trực tiếp từ GitHub.
- Kiểm chứng các finding với mã nguồn, test, tài liệu và lịch sử commit.
- Phản biện lại kết luận thiếu căn cứ, sai kỹ thuật, mâu thuẫn hoặc bỏ sót.
- Ghi rõ điểm đồng ý, không đồng ý và bằng chứng.
- Đưa câu hỏi cần chủ dự án quyết định thành danh sách riêng, không tự quyết thay.

### Chủ dự án
- Là người quyết định cuối cùng về yêu cầu nghiệp vụ, trade-off, phạm vi và phê duyệt triển khai.
- Không mặc định rằng kết luận của Muse hoặc ChatGPT tự động trở thành quyết định của chủ dự án.

## 2. Nguyên tắc tranh luận

1. Tranh luận trên bằng chứng repository, không tranh luận theo thẩm quyền hay cảm tính.
2. Mỗi nhận định quan trọng phải dẫn file/đường dẫn, hàm, commit, kết quả test hoặc lý do chưa thể kiểm chứng.
3. Phân biệt FACT, INFERENCE và HYPOTHESIS.
4. Khi hai bên bất đồng, phải mô tả chính xác bất đồng, bằng chứng mỗi bên và phép kiểm chứng có thể phân xử.
5. Không hạ mức độ nghiêm trọng chỉ để đạt đồng thuận.
6. Không tự biến PROPOSED/PENDING_OWNER_CONFIRMATION thành quyết định đã duyệt.
7. Không thay đổi code, dữ liệu, cấu hình, release hoặc production trong quá trình phản biện.
8. Không đưa Codex hoặc bên đánh giá thứ ba vào quy trình.
9. Không truy cập, sao chép hoặc đưa dữ liệu bệnh nhân, secret, token, API key, mật khẩu hay thông tin định danh vào báo cáo.
10. Không coi test mock là bằng chứng nghiệm thu HIS thật.

## 3. Vòng phản biện

### Vòng 1 - Muse review
Muse thực hiện theo file yêu cầu gốc và ghi:
`docs/reviews/MUSE-REVIEW-RESPONSE-PR1-V1.4.md`

### Vòng 2 - ChatGPT audit và phản biện
Sau khi báo cáo Vòng 1 xuất hiện, ChatGPT:
- Kiểm tra từng finding quan trọng.
- Phân loại: CONFIRMED / PARTIALLY_CONFIRMED / DISPUTED / NOT_VERIFIABLE.
- Ghi phản biện vào:
  `docs/reviews/CHATGPT-REBUTTAL-ROUND-2.md`
- Không sửa file báo cáo gốc của Muse.

### Vòng 3 - Muse trả lời phản biện
Muse đọc báo cáo Vòng 2 và ghi:
`docs/reviews/MUSE-RESPONSE-ROUND-3.md`

Muse phải trả lời từng finding/bất đồng, không chỉ viết lại báo cáo ban đầu. Mỗi mục phải có một trong:
- ACCEPT
- ACCEPT_WITH_MODIFICATION
- MAINTAIN_WITH_EVIDENCE
- WITHDRAW
- UNRESOLVED_NEEDS_OWNER_DECISION

### Không có Vòng 4
Vòng 3 là lượt phản hồi cuối cùng của Muse. Sau đó ChatGPT lập kết luận cuối và đóng quy trình.
- Không tạo `CHATGPT-REBUTTAL-ROUND-4.md` hoặc bất kỳ vòng tiếp theo nào.
- Bất đồng chưa giải quyết được ghi là UNRESOLVED, kèm bằng chứng hai phía và câu hỏi cần chủ dự án quyết định.
- Không kéo dài quy trình để ép hai bên đồng thuận.

## 4. Điều kiện dừng

Dừng phản biện khi đồng thời đạt các điều kiện:
1. Không còn bất đồng kỹ thuật P0/P1 có thể giải quyết bằng cách kiểm tra repository hoặc chạy test an toàn.
2. Mọi finding P0/P1 có trạng thái cuối: CONFIRMED, FIX_REQUIRED, ACCEPTED_RISK hoặc NOT_VERIFIABLE_WITH_REASON.
3. Mọi vấn đề nghiệp vụ/chi phí/phạm vi/quyền riêng tư cần chủ dự án quyết định được liệt kê riêng.
4. Có ma trận release gate và tiêu chí nghiệm thu rõ ràng.
5. Hai bên lập báo cáo kết luận cuối:
   - Muse: `docs/reviews/MUSE-FINAL-REVIEW.md`
   - ChatGPT: `docs/reviews/CHATGPT-FINAL-ASSESSMENT.md`
6. Báo cáo cuối phải ghi rõ các điểm còn bất đồng và giới hạn chưa thể kiểm chứng. Không được tuyên bố “đồng thuận hoàn toàn” nếu thực tế chưa đồng thuận.
7. Báo cáo cuối phải được lập ngay sau Vòng 3; không chờ hai bên đồng ý 100%.

Giới hạn cứng: **tối đa 3 vòng tổng cộng**, tính cả báo cáo độc lập ban đầu của Muse:
1. Vòng 1: Muse review độc lập.
2. Vòng 2: ChatGPT kiểm chứng và phản biện.
3. Vòng 3: Muse trả lời phản biện cuối cùng.
Sau Vòng 3, ChatGPT tổng hợp báo cáo cuối và đóng quy trình. **Không có Vòng 4, không gia hạn, không tự mở vòng mới.** Nếu còn bất đồng, ghi UNRESOLVED và chuyển chủ dự án quyết định. Có thể kết thúc sớm nếu các finding trọng yếu đã được phân loại và không cần thêm bằng chứng từ bên kia.

## 5. Tiêu chuẩn kết quả cuối

Kết quả cuối phải trả lời:
- PR #1: KEEP / MODIFY / SPLIT / CLOSE, kèm lý do.
- Schema V1.4: READY_FOR_IMPLEMENTATION / NEEDS_REVISION / NOT_READY.
- Có thể bắt đầu code validator/schema ở branch riêng chưa?
- Có thể chuyển đổi 12 Scenario và bộ Test Case cũ chưa?
- Những mục nào bắt buộc phải có UI test HIS thật?
- Những quyết định nào đang chờ chủ dự án?
- Các gate bắt buộc trước ZIP/release và trước production.
- Danh sách việc theo thứ tự ưu tiên, phụ thuộc, tiêu chí nghiệm thu.

## 6. Hành vi sau khi có file phản hồi

Mỗi bên phải đọc file phản hồi mới nhất của bên kia trước khi viết vòng tiếp theo. Không tạo báo cáo trùng lặp. Không tuyên bố đã hoàn tất vòng nếu file chưa được tạo và kiểm tra lại trên GitHub.

**Lưu ý vận hành:** Quy trình này là giao thức làm việc qua các file GitHub. Nó không tự khởi chạy Muse. Muse phải được người dùng hoặc môi trường Muse kích hoạt để đọc yêu cầu và ghi phản hồi. Khi file mới xuất hiện, ChatGPT có thể tiếp tục vòng kế tiếp bằng cách đọc repository và commit báo cáo của mình.
