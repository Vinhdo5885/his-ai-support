# Báo cáo kiểm trùng dữ liệu HIS AI Support

Rà ngày 14/12/2026 trên v1.3.8, phát hành kết quả ở v1.3.9. Không chứa dữ liệu bệnh nhân hay secret.

## Tiêu chí

Chuẩn hóa để so: chữ thường, bỏ dấu tiếng Việt và dấu câu, `đ` thành `d`, gộp khoảng trắng; xét thêm bản bỏ số mục ở đầu câu trả lời. Phân loại:

1. Trùng nguyên văn/chuẩn hóa.
2. Trùng tiêu đề và cùng nội dung.
3. Cùng ý định/câu hỏi và nội dung đã được ý định ưu tiên hoặc mục chi tiết bao phủ hoàn toàn.
4. Gần trùng nhưng còn chi tiết riêng (điều kiện, cảnh báo, giới hạn, tham số, nút/menu, chức năng) — giữ.

Đã so toàn bộ cặp trong kho dự phòng (nội dung bao hàm, hệ số Jaccard tập từ và độ bao phủ), ý định với ý định (mã, tiêu đề, câu trả lời, mẫu khớp, câu ví dụ), kho với từng ý định, mục chọn lọc/chỉ dẫn với nội dung còn lại, và menu theo đường cha-con + route. Route trùng tên nhưng khác cha-con/route không coi là trùng. FAQ và quy trình cùng chủ đề nhưng khác câu hỏi/chi tiết không tự xóa.

## Số trước/sau

| Dữ liệu chạy | Trước | Sau |
| --- | ---: | ---: |
| Ý định từng bước (`chatbot-intents.js`) | 88 | 88 |
| Kho dự phòng (`chatbot-kb.js`) | 534 | 534 |
| Mục chọn lọc/chỉ dẫn tài liệu (`CHATBOT_KB` trong `chatbot.js`) | 48 | 43 |
| Chức năng menu (`MENU_MAP_ENTRIES`) | 101 | 101 |
| Tổng mục trên | 771 | 766 |

Kết quả chính: kho dự phòng **không có** cặp trùng nguyên văn/chuẩn hóa, không trùng tiêu đề, không mục nào nằm trọn trong mục khác. Ý định không trùng mã, tiêu đề, mẫu khớp hay câu ví dụ. Menu không trùng đường cha-con, route hay tiêu đề. Không mục kho nào được một ý định bao phủ hoàn toàn: độ bao phủ từ cao nhất là 68% (Tiếp nhận bệnh nhân · 8.7. Xóa dữ liệu lưới so với ý định `xoa-luoi-import`), nên xóa kho theo chủ đề Tiếp nhận/BADN/XML sẽ làm mất chi tiết.

## Đã bỏ qua: 5 mục chỉ dẫn

Cả 5 chỉ là câu “Tài liệu liên quan: … mở tài liệu này trong Google Sheet/Drive”, không có bước thao tác riêng. Đã kiểm câu hỏi đúng tên từng mục trước và sau khi bỏ: câu trả lời giống hệt.

| Mục bỏ | Nguồn | Lý do | Bản giữ |
| --- | --- | --- | --- |
| Quy trình dược | `CHATBOT_KB`, chỉ dẫn checklist | Trùng đúng khóa hỏi với mục tổng quan chi tiết đứng trước; mục chi tiết luôn thắng | Mục “Luồng Dược, vật tư gồm các chức năng chính” và 51 mục kho luồng Dược |
| Cập nhật dữ liệu XML sau khi duyệt bảo hiểm | `CHATBOT_KB`, chỉ dẫn checklist | Đã có quy trình và FAQ thành ý định ưu tiên; câu đúng tên vào `xml-tong` | 23 ý định XML, gồm FAQ 30 câu |
| Bệnh án dài ngày | `CHATBOT_KB`, chỉ dẫn checklist | Đã có ý định ưu tiên, kể cả câu mơ hồ vào `badn-lam-ro` | 9 ý định BADN và 9 mục kho BADN còn chi tiết riêng |
| Quy trình tiếp nhận | `CHATBOT_KB`, chỉ dẫn checklist | Đã có ý định Tiếp nhận và kho H004001; câu đúng tên vào `tiep-nhan-moi` | 56 ý định Tiếp nhận/tình huống và 97 mục kho H004001 |
| Import danh mục VNPT HIS 4.0 | `CHATBOT_KB`, chỉ dẫn checklist | Trùng chủ đề với mục Import danh mục chi tiết đã có; câu hỏi thuộc phạm vi cấu hình nên chatbot vẫn chặn như trước | Mục Import danh mục chi tiết trong `CHATBOT_KB` và hàng rào phạm vi |

## Gần trùng được giữ

- **Nhóm lớn nhất — mẫu câu Dược:** sau khi bỏ số mục đầu câu có 3 nhóm thân câu giống nhau (9 mục): “In phiếu” ở 5 chức năng (Nhập khác; Xuất khác, xuất hủy; Duyệt yêu cầu, hoàn trả từ kho khác; Duyệt yêu cầu điều chỉnh; Duyệt thuốc, vật tư cho bệnh nhân) và “Xem danh sách phiếu” ở 2 cặp chức năng. Giữ tất cả vì tiêu đề là chức năng khác nhau và là dữ liệu tìm kiếm; bỏ đi sẽ mất ngữ cảnh chức năng mà thân câu không tự nêu. Tổng cộng 75 cặp kho gần trùng theo ngưỡng Jaccard ≥ 0,65 hoặc bao phủ ≥ 0,92, hầu hết là mẫu Dược khác chức năng, khác thao tác (tạo phiếu nhập/xuất trả, dự trù/hoàn trả, hủy/duyệt/in) hoặc khác nút được phép; không cặp nào đủ chắc để bỏ.
- **BADN trong kho (9 mục):** còn phạm vi bệnh mạn tính, một bệnh nhân chỉ 01 bệnh án dài ngày mạn tính trong năm, biến thể theo đơn vị và tham số; ý định 3–7 bước không bao phủ hết. Mục tham số vẫn bị hàng rào phạm vi chặn khi trả lời người dùng cuối.
- **H004001 (97 mục) và hướng dẫn hợp nhất:** còn trường, trạng thái, thông báo và tình huống ngoài 56 ý định rút gọn.
- **Hai ý định BADN cùng một câu giới hạn** (`badn-chua-co-kb`, `badn-ngoai-tai-lieu`): cùng hằng số văn bản nhưng mẫu khớp khác nhau — một bắt thao tác cụ thể như xóa/sửa ngày/mở lại, một là lưới chắn cuối cho mọi câu BADN còn lại. Bỏ một sẽ đổi thứ tự khớp, nên giữ.
- **41 mục chỉ dẫn còn lại:** hoặc chưa có nội dung chi tiết tương ứng (ví dụ Tích hợp LIS RIS/PACS, Smart EMR, Kiosk HIS4.0, Quyết định 3556/QĐ-BYT vẫn là câu trả lời duy nhất), hoặc chủ đề chỉ trùng một phần nên chưa đủ chắc để bỏ.
- **`STEP_NAV` 7 đường menu** là tập con của 101 chức năng menu, nhưng là khóa điều hướng ổn định mà ý định tham chiếu; giữ để không đổi hành vi điều hướng chỉ vì dọn dữ liệu. Khi sửa route phải sửa cả hai nơi.
- **`BAN-DO-MENU-HIS.md` có ở `docs/` và `extension/`:** bản trong addon để người dùng mở/tải, bản `docs/` là nguồn cho agent. Đây là bản sao có chủ đích, phải cập nhật cùng đợt; runtime chỉ nạp bản trong addon.
- **Tài liệu nguồn `docs/`** (BADN, quy trình XML, FAQ XML, bản đồ, khảo sát, tổng hợp NotebookLM) không xóa chỉ vì đã chuyển một phần thành ý định; runtime không nạp trùng các file nguồn này, trừ bản đồ nêu trên.
- 93 mục kho thuộc cấu hình/quản trị đang bị hàng rào phạm vi chặn không phải dữ liệu trùng; đợt này không xóa theo phạm vi, chỉ ghi nhận.

## Quy tắc cho lần thêm sau

Xem mục “Thêm kho kiến thức hoặc menu” trong README Blueprint: kiểm trùng trước khi thêm theo chuẩn hóa không dấu + ý định + nội dung; trùng thì bỏ qua, chỉ thêm phần mới khác biệt và cập nhật báo cáo này.

## Kiểm thử

163 câu vàng của 88 ý định, 30/30 FAQ XML nguyên văn, hồi quy BADN/Tiếp nhận/điều hướng/so sánh phiên bản và 10 câu đối chiếu trước/sau (5 mục đã bỏ, nhóm Dược gần trùng, mục chỉ dẫn còn duy nhất) cho câu trả lời không đổi. Chưa kiểm chứng Load unpacked Chrome/HIS thật ở đợt này.

## Đợt Dashboard động 14/12/2026 (chưa đóng gói/phát hành)

| Dữ liệu chạy | Trước | Sau |
| --- | ---: | ---: |
| Ý định người dùng thường | 88 | 92 |
| Ý định Admin | 1 | 10 |
| Kho dự phòng | 534 | 534 |
| Mục chọn lọc/chỉ dẫn | 43 | 42 |
| Menu thường + Admin | 101 + 87 | 101 + 87 |

Đã bỏ mục chỉ dẫn "HDSD chức năng tự cấu hình, thiết kế Dashboard" trong `CHATBOT_KB`: chỉ là câu trỏ tới tài liệu, nay đã có 4 ý định xem cho người thường, 1 ý định cấu hình dataset và 8 ý định tạo/thiết kế/ngưng chỉ Admin từ `docs/HDSD-DASHBOARD-DONG.md`. Mục kho "Báo cáo & Phiếu in · Quản lý từng chức năng · 4.7 Biểu mẫu dataset" được giữ vì nói template dataset báo cáo chung (tìm mẫu, Tạo template, Lưu template), khác cấu hình dataset riêng cho Dashboard (loại Dashboard, nhóm kcb/dc/vp, mặc định lấy tất cả). Không ý định/menu cũ nào có Dashboard/Báo cáo động; menu Quản lý báo cáo V2 đã có được tái dùng, không thêm menu trùng. Kiểm thử giả: 12 kiểm tra Dashboard, 173 câu vàng/92 ý định thường, 30/30 FAQ XML và 38 kiểm tra Admin đạt; các khẳng định số lượng cũ 88/43 trong test v1.3.7–v1.3.9 không còn đúng sau đợt này. Chưa kiểm chứng Chrome/HIS/quyền VNPT thật.

## Đợt CV BHXH 14/12/2026 (chưa đóng gói/phát hành)

| Dữ liệu chạy | Trước | Sau |
| --- | ---: | ---: |
| Ý định người dùng thường | 92 | 111 |
| Ý định Admin | 10 | 20 |
| Kho dự phòng | 534 | 533 |
| Mục chọn lọc/chỉ dẫn | 42 | 40 |
| Menu thường + Admin | 101 + 87 | 101 + 87 |

Thêm 19 ý định người dùng, 6 cấu hình hệ thống chỉ Admin và 4 thao tác Admin từ `docs/HUONG-DAN-CV-BHXH.md`. Đã bỏ hai mục chỉ dẫn "Hướng dẫn His4.0 CV BHXH" và "Quyết định 3556/QĐ-BYT" vì nội dung chi tiết nay là ý định ưu tiên, cùng mục kho chỉ có tiêu đề "BHXH · Bảng kê mới QĐ 697/QĐ-BYT (CV BHXH)" đã được ý định template Admin bao phủ. Bỏ mẫu khớp lặp "ma doi tuong kcb khong khop" khỏi ý định lỗi thẻ cũ vì ý định CV chuyên biệt đã giữ mẫu này. Giữ 23 ý định Cập nhật XML/FAQ vì nói thao tác sửa XML sau duyệt, khác tra trường QĐ 3556; giữ Tiếp nhận H004001 vì CV chỉ thêm Đối tượng/Mã loại KCB và BNCCT khác biệt; giữ chỉ dẫn "Cấu hình ICD 10" rộng hơn CHECKICD Thông tư 06 và các mục kho BADN/BHYT/bảng kê còn chi tiết riêng. Kiểm thử giả: 14 kiểm tra CV BHXH, 228 câu vàng/111 ý định thường, 30/30 FAQ XML và 40 kiểm tra Admin (gồm băm tên/quét chữ rõ) đạt trước các khẳng định số lượng/phiên bản cũ trong test lịch sử. Chưa kiểm chứng Chrome/HIS thật.
