# HIS AI Support — Blueprint dự án

> Phiên bản addon hiện tại: **1.3.9-test**. Đây là bản kiểm tra, chưa phải bản production đã nghiệm thu. File này là tài liệu chính để người phát triển hoặc AI/agent khác tiếp tục dự án mà không phải đoán lại kiến trúc.

## 1. Mục tiêu và phạm vi

HIS AI Support là addon Chrome hỗ trợ nhân viên sử dụng VNPT HIS 4.0 bằng câu trả lời tiếng Việt ngắn, theo từng thao tác. Addon chỉ hướng dẫn và điều hướng menu; không tự thực hiện nghiệp vụ, không tư vấn hay quyết định lâm sàng.

Nguyên tắc trả lời:

- 3–7 bước, mỗi bước một thao tác rõ ràng; không đưa cả đoạn tài liệu dài.
- Dùng đúng tên menu, tab, ô và nút đã có bằng chứng.
- Không thấy hoặc không chắc thì nói rõ giới hạn, không bịa đường menu, route, nút hay nguyên nhân lỗi.
- Hiểu câu không dấu, viết tắt `BN` và sai chính tả nhẹ trong phạm vi đã kiểm thử giả.

Ngoài phạm vi hiện tại: quản trị tài khoản/phân quyền, cấu hình hệ thống, tự lưu/xóa/duyệt/in/gửi/ký, tự nhập hồ sơ, quyết định điều trị.

## 2. Trạng thái thật của dự án

### Đã làm trong code

- Chrome Manifest V3, Side Panel và nút chat nổi trên `https://*.vnpthis.vn/*`.
- 88 ý định: 56 Tiếp nhận/tình huống liên quan, 9 Bệnh án dài ngày (BADN) và 23 Cập nhật dữ liệu XML sau duyệt bảo hiểm (quy trình 8 phần + FAQ 30 câu, `docs/QUY-TRINH-CAP-NHAT-XML-SAU-DUYET-BAO-HIEM.md` và `docs/FAQ-CAP-NHAT-DU-LIEU-XML.md`; điều hướng chỉ tới Viện phí và bảo hiểm → Duyệt bảo hiểm đã xác minh, không chọn hồ sơ, không bấm Cập nhật XML/Sửa/Lưu/gửi BHXH; khôi phục đã lưu sai, sửa sau gửi BHXH, mở khóa cột, cấp quyền và lỗi hệ thống trả lời đúng giới hạn tài liệu). BADN từ `docs/QUY-TRINH-BENH-AN-DAI-NGAY.md` — tạo mới, liên kết lần tái khám, gỡ lần khám gắn nhầm, đóng, bàn giao cuối năm, không thấy nút Mở BADN, hỏi mơ hồ và thao tác ngoài tài liệu. Thao tác BADN không có trong tài liệu (ví dụ xóa BADN, sửa ngày đã đóng) trả lời chưa có trong Knowledge Base; gỡ lần khám không biến thành xóa. Điều hướng BADN chỉ tới menu đã xác minh Ngoại trú → Khám bệnh; addon không chọn bệnh nhân, không bấm Mở BADN/Lưu/Đồng ý/Đóng/Ký.
- Kho kiến thức dự phòng 534 mục và bản đồ điều hướng cũ 101 chức năng.
- Highlight từng cấp menu với tam giác vàng dấu `!`; Tự mở chỉ bấm vùng menu/điều hướng.
- Xử lý menu cha-con trùng tên: cấp sau chỉ tìm trong menu con cấp trước mở ra; mơ hồ thì dừng, không bấm đoán, không đổi URL dự phòng.
- Timeline `1/3 → 2/3 → 3/3`; nhịp Chậm 750+400 ms, Vừa 450+200 ms, Nhanh 250+120 ms mỗi cấp.
- Tự phân loại câu hướng dẫn thao tác và câu xử lý lỗi; chỉ hỏi lại khi mơ hồ.
- Khi người dùng nhắn lỗi mới đọc ngữ cảnh lỗi hẹp: popup/alert/toast đang hiện, thông báo kiểm tra dữ liệu, nhãn trường lỗi, tên màn hình và route đã làm sạch.
- AI tùy chọn, mặc định tắt; mọi lần gửi phải xem trước, sửa được và xác nhận từng lần. Popup không tự gửi AI.
- Bản đồ menu HIS mở/xem và tải từ Cài đặt.
- Kiểm tra `version.json` trên GitHub, so sánh phiên bản, báo bản mới và cho tải ZIP. Chrome ngoài Web Store **không tự cài** bản mới.

### Đã khảo sát giao diện thật, chỉ đọc

- Cây menu cấp 1 và các màn hình lá ghi trong `docs/BAN-DO-MENU-HIS.md`, gồm route sạch, tab, nhãn ô/nút kể cả mờ và cột nhìn thấy.
- Danh mục chung 22 và Danh mục dược 20 chỉ ghi tên theo yêu cầu chủ dự án.
- Danh sách khám bệnh đã có bộ lọc, trạng thái, nút và tên cột; một số khác biệt nhãn giữa các lượt quan sát được ghi là chưa thống nhất trong bản đồ.

### Chưa có hoặc chưa kiểm chứng

- Form khám chi tiết bên trong hồ sơ: khám, chẩn đoán, chỉ định, kê đơn, kết luận. Cần hồ sơ giả/kiểm thử rõ ràng hoặc tài liệu hướng dẫn Khám bệnh.
- Form phải chọn hồ sơ/phiếu giả, hộp thoại con, tham số chạy/in/xuất của 73 + 164 báo cáo, một số menu ba chấm/nút thả xuống và quy tắc kiểm tra dữ liệu thật.
- Selector menu/popup, Load unpacked và toàn bộ luồng của bản mới nhất trên Chrome/HIS thật chưa được nghiệm thu đầy đủ; phần lớn kết quả hiện tại là kiểm thử DOM/dữ liệu giả.
- Chưa có Google Drive sync, embedding/vector RAG, backend, cách ly cơ sở, Human Review, gói tri thức ký số hay cơ chế thu hồi tri thức.
- `sources/` và `build_kb.py` của bản gốc không có trong kho này, nên chưa tái tạo kho 534 mục từ nguồn gốc.
- API key AI tùy chọn vẫn lưu trong `chrome.storage.local`; đây không phải nơi giữ bí mật production.

## 3. Kiến trúc Manifest V3

```text
Người dùng
  │
  ├─ Side Panel (extension/sidepanel.html)
  │    ├─ chatbot-intents.js  88 ý định và bước trả lời
  │    ├─ chatbot-kb.js       534 mục dự phòng
  │    ├─ chatbot.js          phân loại, tìm kiếm, thẻ trả lời, AI tùy chọn
  │    ├─ update-config.js    địa chỉ version.json mặc định
  │    └─ update-check.js     kiểm tra/so sánh phiên bản
  │
  ├─ background.js            service worker, mở Side Panel
  │
  └─ Trang HIS
       └─ highlight.js        nút nổi, Highlight/Tự mở menu, đọc lỗi hẹp
```

Luồng dữ liệu chính:

1. Người dùng nhập câu hỏi trong Side Panel.
2. `chatbot.js` chuẩn hóa tiếng Việt, phân loại hướng dẫn/lỗi, ưu tiên ý định có cấu trúc; kho 534 mục chỉ dự phòng ngắn.
3. Nếu ý định có đường menu chắc chắn, thẻ trả lời hiện Highlight hoặc Tự mở và timeline.
4. Side Panel gửi thông điệp tới `highlight.js` trong tab HIS; content script chỉ tìm/bấm phần tử menu theo quan hệ cha-con.
5. Câu lỗi mới kích hoạt đọc popup/kiểm tra dữ liệu theo danh sách cho phép hẹp, xử lý cục bộ và đối chiếu kho.
6. AI chỉ chạy khi người dùng bật, tự nhập khóa, xem trước đúng nội dung và xác nhận từng lần.
7. Kiểm tra cập nhật chỉ GET `version.json` HTTPS, không gửi dữ liệu người dùng/bệnh nhân.

### Từng file trong `extension/`

| File | Vai trò |
|---|---|
| `manifest.json` | Manifest V3, phiên bản, quyền Side Panel/tabs/storage, host HIS/AI/GitHub raw và content script |
| `background.js` | Service worker mở Side Panel |
| `sidepanel.html` | Giao diện chat, cài đặt, cập nhật, bản đồ và CSS |
| `chatbot.js` | Logic chat, tìm kiếm, phân loại, điều hướng, popup và AI tùy chọn |
| `chatbot-intents.js` | 88 ý định có bước, đường menu và lưu ý |
| `chatbot-kb.js` | `CHATBOT_DOCS`, 534 mục kho dự phòng |
| `highlight.js` | Content script HIS: nút nổi, menu cha-con, Highlight/Tự mở, ngữ cảnh lỗi hẹp |
| `ban-do.html`, `ban-do.js` | Mở xem bản đồ menu đi kèm |
| `BAN-DO-MENU-HIS.md` | Bản đồ giao diện dùng trong addon |
| `update-config.js` | Địa chỉ `version.json` mặc định |
| `update-check.js` | Kiểm tra tối đa 1 lần/24 giờ, kiểm tra ngay, so sánh phiên bản, banner tải ZIP |
| `version.example.json` | Mẫu định dạng phát hành |
| `icon.svg` | Biểu tượng trong giao diện; manifest không khai biểu tượng PNG nên Chrome dùng biểu tượng mặc định cho thanh công cụ |
| `README.md` | Ghi chú phiên bản và checklist cài bản kiểm tra |
| `AI_DEVELOPMENT_GUIDE.md` | Hướng dẫn phát triển cũ; nếu trái với Blueprint này thì ưu tiên Blueprint và code hiện tại |

## 4. Cấu trúc kho

```text
README.md                 Blueprint này
version.json              Phiên bản phát hành và link ZIP
extension/                Source cài đặt; manifest.json nằm tại đây
docs/
  BAN-DO-MENU-HIS.md
  KHAO-SAT-NGOAI-TRU-HIS-2026-12-14.md
  TONG-HOP-HD-NGHIEP-VU-HIS4-NOTEBOOKLM.md
  QUY-TRINH-BENH-AN-DAI-NGAY.md
  QUY-TRINH-CAP-NHAT-XML-SAU-DUYET-BAO-HIEM.md
  FAQ-CAP-NHAT-DU-LIEU-XML.md
```

Tài liệu NotebookLM là tổng hợp nghiệp vụ nháp, thiếu tên menu/nút thật ở nhiều phần; không được biến thẳng thành bước bấm nếu chưa đối chiếu giao diện hoặc tài liệu chính thức. Kho không chứa tài liệu gốc do người dùng tải lên, file dự án nội bộ, khóa bí mật hay dữ liệu bệnh nhân.

## 5. Cài đặt lần đầu

1. Tải ZIP của kho và giải nén.
2. Mở thư mục vừa giải nén, rồi mở tiếp thư mục `extension`. Kiểm tra thấy `manifest.json` ngay trong `extension`.
3. Đổi tên hoặc chép thư mục `extension` tới một vị trí cố định, ví dụ `His-AI-Support`, và không xóa/di chuyển sau khi cài.
4. Mở Chrome, gõ `chrome://extensions` rồi nhấn Enter.
5. Bật **Developer mode**.
6. Tắt bản His 4.0 cũ nếu có.
7. Bấm **Load unpacked**, chọn đúng thư mục cố định chứa `manifest.json`.
8. Kiểm tra phiên bản trên thẻ addon, mở HIS và tải lại trang một lần.

## 6. Cập nhật

Addon so sánh phiên bản trong `manifest.json` trên máy với `version.json` trên GitHub. Có bản mới thì hiện thông báo và nút tải ZIP; người dùng vẫn phải:

1. Tải và giải nén ZIP mới.
2. Mở thư mục `extension` trong bản mới.
3. Chép toàn bộ nội dung của `extension` ghi đè vào đúng thư mục addon cố định cũ. Không chép thêm một lớp thư mục lồng.
4. Mở `chrome://extensions`, bấm **Reload** trên thẻ addon.
5. Tải lại trang HIS một lần.

Không xóa thư mục cũ trước khi ghi đè nếu muốn giữ vị trí cài đặt. Tự cập nhật thật cần Chrome Web Store hoặc chính sách quản lý máy của tổ chức.

## 7. Cách phát triển tiếp

### Thêm ý định

1. Xác minh menu/tab/ô/nút từ bản đồ, tài liệu chính thức hoặc hồ sơ giả.
2. Thêm ý định có mã ổn định, từ khóa có dấu/không dấu, loại hướng dẫn hoặc lỗi, 3–7 bước, tối đa một lưu ý ngắn và đường menu đầy đủ nếu chắc chắn.
3. Tên menu lặp phải ghi cả cha và con; không định danh chỉ bằng tên lá.
4. Thêm câu hỏi vàng đúng, câu không dấu, viết tắt, câu mơ hồ và câu không được khớp nhầm.
5. Chạy hồi quy và kiểm tra trên Chrome/HIS thật trước khi tuyên bố đạt.

### Thêm kho kiến thức hoặc menu

- Giữ nguồn, ngày và phạm vi của từng mục; kiểm trùng trước khi thêm.
- **Quy tắc chống trùng cố định:** trước khi thêm dữ liệu phải kiểm trùng trên cả ý định, kho dự phòng, mục chọn lọc/chỉ dẫn và menu/route, theo chuẩn hóa không dấu (chữ thường, bỏ dấu tiếng Việt/dấu câu, gộp khoảng trắng; xét riêng bản bỏ số mục đầu câu) + cùng ý định/câu hỏi + nội dung. Trùng nguyên văn/chuẩn hóa, trùng tiêu đề và nội dung, hoặc đã được ý định ưu tiên bao phủ hoàn toàn thì **bỏ qua**, không nạp lại. Gần trùng nhưng còn điều kiện, cảnh báo, giới hạn, tham số, nút/menu hay chức năng riêng thì giữ, hoặc gộp phần khác biệt vào bản chính rồi mới bỏ bản trùng. Chỉ thêm phần mới khác biệt và ghi `docs/BAO-CAO-TRUNG-DU-LIEU.md` (số trước/sau, mục bỏ, lý do, bản giữ, nhóm gần trùng được giữ). Route trùng tên nhưng khác cha-con/route không phải trùng; FAQ và quy trình cùng chủ đề nhưng khác câu hỏi/chi tiết không tự xóa. Tài liệu nguồn trong `docs/` không xóa chỉ vì đã chuyển thành ý định; runtime không nạp trùng bản nguồn.
- Rà trùng 14/12/2026 (v1.3.9): 88 ý định, 534 mục kho, 101 menu giữ nguyên; mục chọn lọc/chỉ dẫn 48 → 43. Xem `docs/BAO-CAO-TRUNG-DU-LIEU.md`.
- Không đưa cấu hình/quản trị/tài khoản vào câu trả lời người dùng cuối nếu ngoài phạm vi.
- Route phải bỏ query, hash và định danh. Không ghi giá trị cấu hình/xác thực.
- Cập nhật `docs/BAN-DO-MENU-HIS.md` và bản sao trong `extension/` cùng một đợt.
- Mọi thay đổi code/nghiệp vụ phải cập nhật Blueprint này, tăng phiên bản và `version.json` khi phát hành.

### Quy ước bước

- Mỗi bước bắt đầu bằng động từ: Mở, Chọn, Nhập, Kiểm tra, Bấm.
- Chỉ nêu ô bắt buộc/dấu `*` khi đã xác minh.
- Không hướng dẫn bấm Lưu/Xóa/Duyệt nếu quy trình nguồn không xác nhận.
- Lỗi chưa rõ nguyên nhân: nêu cách kiểm tra an toàn và khi nào liên hệ quản trị/IT, không khẳng định nguyên nhân.

## 8. Ranh giới dữ liệu bắt buộc

- Không tự đọc toàn bộ trang HIS hoặc thu thập hồ sơ bệnh án.
- Không đọc cookie, mật khẩu, session token, storage xác thực hay giá trị ô nhập/dòng bệnh nhân.
- Chỉ đọc ngữ cảnh lỗi hẹp khi người dùng chủ động nhắn lỗi.
- Không tự gửi dữ liệu bệnh nhân lên AI. Nội dung AI phải được lọc, hiển thị nguyên văn trước khi gửi và người dùng xác nhận từng lần; bộ lọc không bảo đảm bắt hết.
- Không ghi khóa API, token, mật khẩu, dữ liệu bệnh nhân, đường dẫn cá nhân hay giá trị cấu hình vào code, tài liệu, kiểm thử hoặc GitHub.
- Khảo sát form chi tiết chỉ dùng hồ sơ giả/kiểm thử rõ ràng hoặc ảnh đã che hết dữ liệu.
- Ưu tiên bảo mật và quyền riêng tư dữ liệu y tế hơn sự tiện lợi.

## 9. Lộ trình đề xuất, chưa phải quyết định

1. Nghiệm thu Load unpacked, Highlight/Tự mở Tiếp nhận, popup lỗi và cập nhật GitHub trên Chrome thật.
2. Khảo sát form khám bằng hồ sơ giả, rồi thêm ý định Khám–chẩn đoán–chỉ định–kê đơn–kết luận.
3. Bổ sung form và lỗi theo phân hệ, mỗi đợt có câu hỏi vàng và kiểm thử thật.
4. Quyết định kho tri thức chính thức: gói đã ký/backend/Drive, danh tính cơ sở, Human Review, thu hồi và cách ly dữ liệu.
5. Đo tìm kiếm toàn văn trước khi thêm embedding/RAG; không fine-tune khi chưa có dữ liệu được phép và số đo.

Các mục ở phần này là đề xuất. Không tự biến đề xuất, giá trị mặc định trong code hoặc nội dung NotebookLM thành quyết định của chủ dự án.

## 10. Danh sách kiểm tra trước mỗi bản phát hành

- [ ] Cú pháp JavaScript và JSON hợp lệ.
- [ ] 88 ý định, 534 mục kho và hồi quy điều hướng/cập nhật đạt, hoặc ghi rõ thay đổi có chủ đích.
- [ ] Quét khóa bí mật, dữ liệu bệnh nhân, email/số điện thoại và đường dẫn cá nhân.
- [ ] `manifest.json`, giao diện, README và `version.json` cùng phiên bản.
- [ ] ZIP tải về có `extension/manifest.json` đúng phiên bản.
- [ ] Ghi riêng kiểm thử giả và kiểm chứng Chrome/HIS thật; không gọi kiểm thử giả là nghiệm thu thật.
