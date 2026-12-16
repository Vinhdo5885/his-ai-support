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

### Vòng 4 trở đi - Lặp có kiểm soát
Nếu còn bất đồng kỹ thuật quan trọng:
- ChatGPT tạo `docs/reviews/CHATGPT-REBUTTAL-ROUND-N.md`
- Muse tạo `docs/reviews/MUSE-RESPONSE-ROUND-N-PLUS-1.md`
- Mỗi vòng phải dẫn chiếu ID finding và kết luận vòng trước.
- Không lặp lại nội dung đã thống nhất, trừ khi có bằng chứng mới.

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

Giới hạn vòng: tối đa 5 vòng qua lại sau báo cáo đầu tiên. Nếu vẫn còn bất đồng sau 5 vòng, dừng và chuyển danh sách bất đồng cho chủ dự án. Không kéo dài vô hạn.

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
