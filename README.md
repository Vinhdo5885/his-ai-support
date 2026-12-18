# HIS AI Support — Blueprint dự án

## Tải và cài 1.9.24-test (Chrome / Edge / Cốc Cốc)

GitHub: https://github.com/Vinhdo5885/his-chatbot — Release: https://github.com/Vinhdo5885/his-chatbot/releases/tag/v1.9.24-test

| Bản | Thư mục source | ZIP tải trực tiếp | Cài |
|---|---|---|---|
| Chrome (bản chính) | `extension/` | https://github.com/Vinhdo5885/his-chatbot/releases/download/v1.9.24-test/HIS-AI-1.9.24.zip | Giải nén, `chrome://extensions` → Developer mode → Load unpacked → chọn `HIS-AI` |
| Edge | `edge/` | https://github.com/Vinhdo5885/his-chatbot/releases/download/v1.9.24-test/HIS-AI-1.9.24-Edge.zip | Giải nén, `edge://extensions` → Developer mode → Load unpacked → chọn `HIS-AI-Edge` |
| Cốc Cốc | `coccoc/` | https://github.com/Vinhdo5885/his-chatbot/releases/download/v1.9.24-test/HIS-AI-1.9.24-CocCoc.zip | Giải nén, `coccoc://extensions` → Chế độ nhà phát triển → Tải tiện ích đã giải nén → chọn `HIS-AI-CocCoc` |

Clone Git: PNG không đẩy qua connector nên chạy `node scripts/tao-logo-png.js` (Chrome, vào `extension/`), `node scripts/tao-logo-png.js edge`, `node scripts/tao-logo-png.js coccoc` để khôi phục đủ 6 PNG (icon 16/32/48/128, logo, mascot) trước khi Load unpacked. ZIP ở Release đã đủ PNG. Đây là bản test 1.9.24-test, chưa nghiệm thu đầy đủ trên HIS thật/Edge/Cốc Cốc thật; nội dung Admin dạng rõ trong source, Authenticator chỉ che giao diện.


**1.9.24-test (18/12/2026, local; chưa Git/Release/Chrome thật):** sửa vòng lặp chip lỗi HIS thật 13:25: bấm “Không phải, tôi đang gặp lỗi” không hỏi lại câu cũ, loại trừ ý định vừa trả sai khỏi lượt kế, bot hỏi lỗi cụ thể kèm chip Đọc lỗi màn hình + Nhờ admin hỗ trợ, ghi phản hồi đáp án sai gửi Admin; mô tả lỗi xong mới tìm hướng dẫn, chưa có ghi hàng chờ gửi Admin + thông báo. Chip Nhờ admin hỗ trợ hiện luôn cạnh chip báo sai cùng hàng dưới đáp án. Thêm kịch bản: quy trình khám đến gửi BHXH; chuyển kho nội bộ, dự trù/hoàn trả điểm trạm (menu Điều chuyển giữa các kho → Nhập xuất từ kho khác); cập nhật số lô/hạn dùng (Công cụ dược → Thay đổi số lô, hạn dùng, căn cứ bản đồ); nhập kho quy cách; chuyển thanh lý (bản đồ chưa có menu riêng, không bịa, không tự hủy chưa duyệt); báo cáo 01/BH, 02/BH có trong danh sách 164 Báo cáo V2, 06/DM + 03/DM không thấy trong danh sách nên bot báo rõ; kiểm kê mẫu báo cáo docs/KIEM-KE-MAU-BAO-CAO.md (164 mẫu, 147 trả lời được/121 có Bước, 17 chưa đủ); thực hiện CLS phân biệt chỉ định; cấu hình LIS giữ intent Admin khóa sẵn có, người thường blocked. Test giả/mock/DOM 7 suite **819 đạt, 0 fail** (309+21+88+38+29+49+285). Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

**1.9.23-test (18/12/2026, local; chưa Git/Release/deploy relay/Chrome thật):** chốt 13:01 Telegram + dòng Sheet hiện **[mã đơn vị] - [tên tài khoản đăng nhập HIS]**, không lấy tên đơn vị vào (danh sách 764 vẫn giữ trong relay cho tra cứu khác, không hiển thị thông báo). Addon đọc nhãn tài khoản an toàn như đầu panel, giữ tên trong bộ nhớ phiên, đính `accountName` mọi items/feedback/support và kiến thức Admin dạy; mục cũ hàng chờ đính tên hiện tại lúc gửi. Relay validate/lọc nhạy cảm tên tài khoản, Telegram mọi loại 🚑⚠️❓💬📚 hiện `🏥 [mã] - [tên]`, Sheet tiền tố `[mã - tên] — nội dung` không phá A:R; thiếu mã hiện “chưa khai mã đơn vị”, thiếu tên hiện “chưa rõ tên tài khoản”. Tên tài khoản chỉ gửi thông báo hỗ trợ/lỗi/phản hồi cho Admin, không gửi AI, không ghi tên thật vào tài liệu/test. Bổ sung lỗi HIS thật 13:03: “thêm danh mục xét nghiệm” là khai danh mục dịch vụ xét nghiệm (Danh mục → Danh mục dịch vụ → Danh mục dịch vụ, chọn nhóm xét nghiệm), không phải chỉ định CLS cho bệnh nhân; mẫu chỉ định loại trừ ngữ cảnh danh mục, rà thêm danh mục thuốc/vật tư/giường/khoa phòng, đối chứng chỉ định xét nghiệm cho bệnh nhân vẫn luồng CLS. Test giả/mock/DOM 7 suite **813 đạt, 0 fail** (303+21+88+38+29+49+285). Relay bundle 1.273 dòng chờ dán Cloudflare; Apps Script không đổi. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

**1.9.22-test (18/12/2026, local; chưa Git/Chrome thật):** sửa ảnh HIS thật 12:37–12:40: (1) đầu panel thiếu tên đăng nhập khi nhãn tài khoản hai dòng tên nhiều chữ viết hoa + vai trò — nay tách vai trò cuối chuỗi, nhận tên hiển thị 2–4 chữ trong vùng user/có vai trò/viết hoa dải trên, vẫn chỉ local không lưu/gửi, đầu panel giữ dạng “[mã đơn vị] - [tên đăng nhập]” theo chốt 1.9.20. (2) Thêm/sửa danh mục dịch vụ chung bị chặn nhầm liên hệ quản trị do thiếu ý định chung + heuristic chủ đề Admin — thêm intent `195-danh-muc-dich-vu-chung` (Danh mục → Danh mục dịch vụ → Danh mục dịch vụ, Thêm/Sửa, mã/tên/nhóm/giá/BHYT/thuộc tính, Lưu) mở người thường; ba nhóm Cấu hình hệ thống/Phân quyền/Quản trị hệ thống vẫn khóa. (3) Điều hướng chốt lại: bỏ xe cấp cứu/timeline tự chạy và hover tự sang cấp; Highlight thủ công từng bước chờ người dùng bấm đúng mục đang sáng (đọc chữ thật trên menu) → highlight mất → đọc cấp tiếp theo → highlight bước kế tới mục cuối; bấm sai không nhảy bước, nhắc bấm mục đang sáng; panel chỉ hiện Bước x/y + tên mục cần bấm + Dừng/Đóng; Tự mở tách rõ chế độ riêng, nhịp Vừa 450+200ms/cấp giữ nguyên, chờ hover mở menu con tối đa 1.000ms (trước 1.800ms) rồi mới bấm cha. Test giả/mock/DOM 7 suite 805 đạt, 0 fail (300+21+83+38+29+49+285), gồm tên nhiều chữ, danh mục dịch vụ, menu mở chậm 800ms, bấm sai, dừng giữa chừng, hover không tự sang cấp. Giả lập không thay HIS thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

**1.9.21-test (18/12/2026, local; chưa ZIP/Git/Chrome thật):** gộp hai tài liệu chủ dự án gửi: (1) Cập nhật dữ liệu XML sau duyệt bảo hiểm (HDSD 1.0, 9/2026): thêm intent `xml-bang-y-nghia` đủ Bảng 1–15, làm giàu chọn Mã LK/cột/dòng (Tất cả/Xóa/gõ tìm kiếm, Hướng dẫn cột Công văn 130/4750/3176), sửa ô theo loại văn bản/số/ngày/ngày giờ/danh sách/ICD-YHCT, Hủy ô/Hủy bỏ, N ô đã sửa, Lưu/xác nhận/tiến trình/Thành công-Thất bại, Log lọc, cảnh báo xanh/vàng (Bảng 11/13/14), lỗi kiểm tra bắt buộc/độ dài/giới hạn số/luật nhóm/liên cột-ngày; hiểu câu ngắn không dấu BHYT/BHXH (sua xml bhyt, bang 2 xml, log xml, luu xml loi). (2) Luồng Dược/vật tư (14 mục, mục 10 trống): thêm 6 intent `duoc-ncc-bo-sung`, `duoc-ncc-xuat-tra-lo`, `duoc-ncc-thao-tac-phieu`, `duoc-kho-khac-thao-tac-phieu`, `duoc-duyet-du-tru-kho-khac`, `duoc-duyet-hoan-tra-kho-khac`; làm giàu thầu/nhập khác/khóa lô/duyệt điều chỉnh/tra cứu trong `chatbot-scenarios-195.js` và nhập/xuất trả NCC, kho khác, xuất khác/hủy, duyệt phát ngoại trú; viết tắt NCC/VT. Điều hướng dùng nhãn menu thật đã khảo sát khi tài liệu lệch (xem báo cáo đợt). Test giả/mock/DOM 7 suite 800 đạt, 0 fail (299+21+83+38+29+284+46). Web giả lập đồng bộ 1.9.21. Mac offline nên chưa cập nhật `DU-AN-HIS-AI-SUPPORT.md` trên Mac. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

**1.9.20-test (18/12/2026, local; chưa ZIP/Git/Chrome thật):** sửa test thật 1.9.19: Nhờ admin tự dùng mã đơn vị đã lưu, không hỏi lại, chỉ hỏi khi chưa có mã; đầu panel chỉ hiện “[mã đơn vị] - [tên tài khoản đăng nhập]”, bỏ tên đơn vị dài; Xóa hội thoại xóa toàn bộ ngữ cảnh phiên, luồng Nhờ admin/Admin học đang chờ, chip/trạng thái và lượt cũ đang xếp hàng, câu tiếp theo là hội thoại mới.


> **Agent/người phát triển mới: đọc `AGENTS.md` trước.** File đó ghi bản chuẩn hiện tại, đã làm tới đâu, chưa chứng minh gì, việc tiếp theo và quy tắc bắt buộc, để không phải giải thích lại từ đầu.
>
> Bản chuẩn hiện tại: **1.9.19-test (18/12/2026, local; chưa ZIP/Git/production/Chrome thật)** — chi tiết 1.9.19 ở mục ngay dưới; nền 1.9.16: tin đầu tiên khi mở bot/panel, chưa cài mã đơn vị thì bot nhắc cài đặt kèm Bước 1 bánh răng Cài đặt → Bước 2 nhập mã 5 số đầu 72/74/79 → Bước 3 Lưu; đã cài không nhắc, không nhắc lặp trong phiên. Danh sách đơn vị thật 764 cặp mã→tên (Sheet chủ dự án, chỉ cột Mã+Tên, mã đầu 72/74/79) đã nạp `relay/unit-directory.json` + nhúng relay-bundle 1.237 dòng; mã đúng hiện “mã — tên”, mã lạ “mã — chưa rõ tên”. ZIP HIS-AI-1.9.16.zip đóng/chép Mac sáng 18/12/2026, relay-bundle.txt chép Mac chờ chủ dự án dán Cloudflare Deploy thì tra tên/mỗi mục một tin/mã đơn vị sống thật; Apps Script không đổi. Test giả/mock/DOM 7 suite 765 đạt, 0 fail (279+21+83+38+29+31+284). Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.17-test (18/12/2026, local; ZIP đã đóng/gửi, chưa Git/production/Chrome thật):** sửa theo ảnh HIS thật 1.9.14 panel nhận đúng Duyệt phát thuốc ngoại trú nhưng Highlight báo chưa thấy “Dược” dù thanh ngang hiện Dược xanh đang chọn. Nguyên nhân khả nghi theo code cũ: thanh ngang thật có thể nằm trong `main` bao toàn app/wrapper ngang class `dropdown-menu` bị luật loại, hoặc trùng nhãn khiến chọn mơ hồ dừng; chưa có chẩn đoán DOM thật nên không khẳng định một nguyên nhân duy nhất. Nay menu cấp 1 active/selected/aria-current, nhãn/mũi tên tách node, menu ngang ngoài nav trong main (đòi >=4 nhãn cùng hàng, active >=3) hoặc wrapper ngang thấp-rộng đều qua hình học hàng; trùng nhãn đúng một active thì chọn active, hai active/không active vẫn dừng; form/bảng/tab/menu con dọc và nút chồng hình học lên menu thật vẫn loại. Đầu panel thêm dòng local “mã đơn vị đã khai - tên cơ sở • tên đăng nhập” đọc allowlist hẹp header/dải trên (tên cơ sở chứa từ khóa cơ sở y tế góc trái, tên đăng nhập token góc phải vùng user/account/profile), không lưu tên đăng nhập, không gửi AI/relay/Sheet/Telegram/chẩn đoán, không chắc/duy nhất thì ẩn. Test giả/mock/DOM 7 suite 771 đạt, 0 fail (279+21+83+38+29+37+284), gồm Dược active trong main/wrapper dropdown ngang, trùng nhãn một active, mọi nhãn cấp 1, form trùng nhãn 0 click, header identity và không rò tên đăng nhập. Web giả lập đồng bộ 1.9.17. ZIP HIS-AI-1.9.17.zip đã đóng sáng 18/12/2026 (26 file, 1.356.621 byte, SHA-256 75ba7d8b…afe1e) và gửi người dùng; Mac offline lúc đóng nên chưa chép ZIP sang Mac, file dự án Mac chưa cập nhật mục này; chưa Git, chưa nghiệm thu HIS thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.18-test (18/12/2026, local; chưa ZIP/Git/production/Chrome thật):** rà toàn bộ đáp án chatbot theo ảnh HIS thật 1.9.14: phần Lưu ý dài về bản đồ thật/DMS/Chấp nhận/chưa khảo sát/không khẳng định BHYT/addon chỉ chỉ đường là ghi chú nội bộ thừa, không phải hướng dẫn. Nay `scrubAnswerText` lọc tập trung mọi đường trả lời người dùng nhìn thấy (ý định, FAQ, kho tài liệu, kiến thức đã duyệt, học liệu, AI qua `appendChat`): bỏ ghi chú bản đồ/khảo sát/route/selector, DMS nội bộ, giới hạn HDSD/tài liệu/Knowledge Base/kho, dòng Nguồn/Theo HDSD, tên tham số kỹ thuật ở đáp án người thường và câu addon/chatbot chỉ-không; chỉ giữ bước thao tác + cảnh báo an toàn lâm sàng/quyền/riêng tư thật sự cần viết ngắn, không bịa bước thay thế. Duyệt phát thuốc ngoại trú chỉ còn Lưu ý ngắn kiểm tra đúng kho/phiếu/thuốc/vật tư/số lượng trước khi duyệt phát. Rà examples mọi ý định phiên thường/Admin và 1.961 tiêu đề FAQ/kho tài liệu: 0 dòng nội bộ còn lọt (Admin cấu hình vẫn giữ tên tham số cần thao tác). Test giả/mock/DOM 7 suite 775 đạt, 0 fail (283+21+83+38+29+37+284), gồm chặn hồi quy Duyệt phát, example đầu mỗi ý định thường/Admin, lọc toàn bộ FAQ/kho thô và đáp án AI/học liệu. Web giả lập đồng bộ 1.9.18. Mac offline khi làm nên file dự án Mac chưa cập nhật mục này; chưa đóng ZIP/Git, chưa nghiệm thu HIS thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.19-test (18/12/2026, local/web giả lập/ZIP; chưa Git/production/Chrome thật, Mac offline nên chưa chép ZIP/cập nhật file dự án Mac):** sửa theo HIS thật 1.9.18 (panel nhận Trang chủ + tên đăng nhập nhưng Highlight chưa thấy Ngoại trú, đầu panel chưa hiện mã - tên cơ sở, đã lưu mã vẫn bị nhắc, Admin thiếu SYNC_CODE/Cấu hình AI, Highlight tự hiện khoanh Lưu (F4) không tự tắt, mascot nhảy cả hình). (1) Menu cấp 1 quét sâu composed tree: custom element, shadow DOM mở, slot, nhãn tách node, ancestor bấm được là custom element; chỉ khớp chính xác nhãn đã khảo sát, hàng trên cùng >=3 nhãn, loại form/bảng/tab/menu con dọc/nút nghiệp vụ, trùng ứng viên không phân biệt được thì dừng 0 click; submenu container trong shadow cho cả Highlight và Tự mở; shadow đóng không đọc được thì dừng, không đoán. (2) Identity quét sâu dải header trên trái (custom/shadow/text tách node), nhiều biến thể chọn tên cụ thể/duy nhất an toàn, nhiều tên khác nhau thì ẩn; đầu panel hiện mã đã lưu - tên theo danh mục 764 nhúng sẵn trong addon (`extension/unit-directory.js` sinh từ relay, relay không đổi), mã ngoài danh mục chỉ hiện mã, chưa khai mã hiện tên cơ sở header; lưu mã cập nhật đầu panel ngay (kể cả panel khác qua storage change); tên đăng nhập chỉ local, không lưu/gửi. (3) Ô Mã đơn vị có dropdown gợi ý tìm theo mã/tên không dấu trong 764 đơn vị, chọn điền mã + hiện tên, giữ validate 5 số đầu 72/74/79; đã lưu mã thì không nhắc lại kể cả mở lại panel/chat mới, tin trạng thái Highlight chỉ khi vừa đổi cài đặt. (4) Admin: mục rõ “Mã đồng bộ Admin (SYNC_CODE)” ô nhập + Lưu/Xóa, không hiện lại mã dạng rõ chỉ trạng thái đã/chưa lưu; khôi phục “Cấu hình AI” mở sẵn một lớp (trước bị details lồng nhau + summary khác tên nên khó thấy), giữ cấu hình/key đã lưu, không lộ key; toàn bộ giao diện Admin tối tương phản cao, người thường giữ nguyên. (5) Highlight không tự hiện khi mở panel/chưa có hướng dẫn: form highlight chỉ trong phiên hướng dẫn vừa hoàn thành điều hướng + công tắc bật, tự tắt sau 12 giây; câu hỏi mới/xóa chat/đổi route gửi lệnh xóa khung/badge/icon cũ; Highlight thủ công chờ quá 45 giây tự tắt; hoàn thành là tắt ngay khung/badge/icon/hộp tiến trình, không treo chờ (lỗi Admin giữ hộp để chép chẩn đoán). (6) Mascot SVG tách lớp mắt/đầu/tay trái/tay phải/bàn phím giữ dáng robot tai nghe HIS: idle nháy mắt + nghiêng đầu nhẹ, thinking/typing hai tay gõ luân phiên + phím sáng + mắt nhìn xuống, done gật đầu, error lắc đầu + miệng lỗi; reduced-motion tắt hết; không còn transform toàn ảnh. (7) Chẩn đoán Admin: nút “Chép chẩn đoán menu” hiện ngay trong hộp tiến trình khi Highlight/Tự mở lỗi ở phiên Admin (vẫn còn trong Cài đặt → Screen Intelligence), chỉ nhãn cấp 1 đã khảo sát, tag/class rút gọn leaf/item/ancestor gần, custom/shadow, hình học, active, row labels, lý do loại, version; không form/bệnh nhân/route/tên đăng nhập. Test giả/mock/DOM 7 suite 793 đạt, 0 fail (292+21+83+38+29+46+284), gồm custom/shadow menu + submenu, duplicate ambiguous 0 click, identity biến thể, dropdown mã, SYNC_CODE/Cấu hình AI/theme Admin, vòng đời Highlight, mascot từng trạng thái. Chưa nghiệm thu Chrome/HIS thật 1.9.19 (selector/identity/mascot thật), chưa ZIP/Git/Release, relay không đổi nên không gộp relay-bundle mới. Nội dung Admin dạng rõ trong source, Authenticator chỉ che giao diện, không phải bảo vệ thật.
**1.9.15-test (LOCAL, 18/12/2026; chưa ZIP/Git/production, ZIP mới nhất 1.9.7 đã đóng/chép Mac, Git nhánh `feat/1.9.4-schema-v1.4-integration` 1.9.4/main 1.9.0, Chrome thật đã cài 1.9.7 chưa nghiệm thu 1.9.9, schema V1.4 chờ duyệt/chưa validator, chưa merge/Release)** (bản test, KHÔNG phải production, chưa nghiệm thu HIS thật).
**1.9.15-test (18/12/2026, local; chưa ZIP/Git/production/Chrome thật):** mã đơn vị khai một lần: ô Mã đơn vị trong Cài đặt (giao diện thường) + nhớ mã từ luồng Nhờ admin, lưu chrome.storage `hisUnitCodeV1`, tự đính kèm mọi thông báo lỗi/câu chưa có/phản hồi/nhờ admin; mã là 5 chữ số bắt đầu bằng 74, 79 hoặc 72 + 3 số sau, sai báo rõ không lưu, áp cả ô Cài đặt lẫn Nhờ admin. Chưa khai không chặn gửi, Telegram hiện 🏥 Đơn vị: chưa khai, bot nhắc nhẹ một lần mỗi phiên mở panel kèm Bước 1 bánh răng Cài đặt → Bước 2 nhập mã 5 chữ số → Bước 3 Lưu. Relay nhận/validate unitCode cho items/feedback, Sheet ghi tiền tố mã đơn vị vào nội dung (không phá A:R), Telegram mọi loại 🚑⚠️❓💬📚 hiện 🏥 Đơn vị. Mỗi mục một tin Telegram riêng (không gộp), chỉ báo mục mới/notifyRetry, lỗi một tin trả telegramFailed đúng mục đó để retry không trùng tin đã gửi, không ok giả. Danh sách đơn vị thật đã nạp 18/12/2026 từ Sheet chủ dự án chia sẻ (tab Danh mục KCB Ban Đầu, chỉ cột Mã+Tên, mã 5 số đầu 72/74/79): 764 cặp mã→tên không trùng/thiếu tên trong `relay/unit-directory.json`, `scripts/gop-relay-bundle.js` nhúng vào bundle, mã đúng hiện “mã — tên”, mã lạ hiện “mã — chưa rõ tên”. relay-bundle.js đã gộp lại 1.237 dòng, chủ dự án dán Cloudflare Deploy thì sống thật; Apps Script không đổi. Test giả/mock/DOM 7 suite 764 đạt, 0 fail (279+21+82+38+29+31+284). Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

**1.9.14-test (18/12/2026, local; chưa ZIP/Git/production/Chrome thật):** sửa 5 loại Telegram hoạt động thật sau khi test 5 tin đều ra 🚑 vì gửi qua endpoint support. Relay công khai không Admin/cấu hình/SYNC_CODE/GITHUB_TOKEN cho 🚑 Nhờ admin, ⚠️ Lỗi chưa có hướng dẫn, ❓ Câu chưa có trong kho, 💬 Phản hồi: validate schema chặt/một batch, giới hạn body/batch, lọc nhạy cảm phía server, rate-limit 10 yêu cầu/10 phút/IP trong một isolate, chống giả loại support qua items, Sheet là nơi lưu chính, dedup theo ID/hash, ghi đúng Loại Sheet, Telegram đúng biểu tượng; existing không gửi lại Telegram trừ notifyRetry sau lỗi Telegram rõ ràng; thiếu results/kênh chưa cấu hình không báo ok giả và addon giữ hàng chờ. Addon tự gửi miss lỗi/câu thường, popup lỗi, phản hồi “Không phải…” và Nhờ admin qua relay mặc định; web giả lập không gọi relay thật. 📚 Kiến thức Admin dạy vẫn chỉ Admin và cần SYNC_CODE ở Cloudflare + máy Admin, không nhúng secret. Test giả/mock/DOM 7 suite 751 đạt, 0 fail (279+21+69+38+29+31+284), gồm 5 loại added/existing, đúng Loại Sheet/biểu tượng Telegram, không ok giả khi thiếu results/kênh chưa cấu hình, knowledge sai/thiếu SYNC_CODE bị 401. Web giả lập đồng bộ 1.9.14: 21/21 asset khớp source, audit 0 lỗi console/mạng ngoài, mobile không tràn; probe Tiếp nhận Bước 1–5, miss ghi hàng chờ không báo đã gửi Telegram/Sheet; chip Nhờ admin chưa chụp trực tiếp do chạy chữ headless chưa kết thúc, đã kiểm điều kiện trong source/test. relay-bundle.txt + apps-script.gs 1.9.14 đã chép Mac, file dự án Mac cập nhật mục này. Chủ dự án cần dán relay-bundle.txt vào Cloudflare Deploy, dán apps-script.gs vào Apps Script triển khai phiên bản mới, đặt SYNC_CODE cho luồng Admin dạy; Muse không tự deploy. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.13-test (18/12/2026, local; chưa ZIP/Git/production/Chrome thật):** sửa lỗi relay Nhờ admin hỗ trợ phát hiện khi gửi test 5 nội dung Telegram: Apps Script trước đây chỉ nhận mã ghi nhận dạng hash 64 hex nên loại mã support, Sheet không có dòng mới mà relay vẫn báo sheet/telegram ok giả. Nay Apps Script nhận mã support và giữ Loại=Nhờ admin hỗ trợ; relay map action theo hash của sheetRow, Sheet thiếu results thì channels.sheet=error, Telegram chỉ ok khi thật sự gửi dòng mới hoặc mọi mục existing hợp lệ. Test giả/mock/DOM 7 suite 745 đạt 0 fail (280+21+63+38+28+31+284), gồm hồi quy support added/existing/thiếu results. Web giả lập đồng bộ 1.9.13: 21/21 asset khớp source. Chủ dự án cần dán lại relay-bundle.txt vào Cloudflare Deploy và apps-script.gs vào Apps Script triển khai phiên bản mới; Muse không tự deploy. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.12-test (17/12/2026, local + web giả lập; chưa ZIP/Git/production/Chrome thật 1.9.12):** (1) Đồng bộ kiến thức đã duyệt Sheet → addon: Admin chỉ điền cột J Hướng dẫn (nền vàng) + đổi cột O Duyệt học=Duyệt (nền xanh); Apps Script `listApproved` qua POST secret phía server, relay `GET /knowledge` công khai chỉ đọc (cache 5 phút, lọc nhạy cảm, rate-limit, không SYNC_CODE, không lộ SHEET_SECRET), addon mở panel + mỗi 15 phút fetch URL mặc định, cache chrome.storage, khớp chắc câu hỏi/từ khóa trả trước Smart Menu/AI, Bước đậm/Lưu ý nghiêng, không bịa menu, lỗi mạng giữ cache cũ không chặn chat, không gửi dữ liệu người dùng khi fetch; web giả lập không gọi relay (guard chrome-extension:). (2) Telegram biểu tượng 5 loại 🚑 Nhờ admin (🏥 Đơn vị/🖥️ Màn hình/❓ nội dung/🔖 mã 8 ký tự), ⚠️ Lỗi, ❓ Câu chưa có, 💬 Phản hồi, 📚 Kiến thức chờ duyệt; mã đầy đủ giữ trong Sheet khử trùng/tra cứu. (3) Logo/icon 16/32/48/128 + logo 512 cắt đầu robot từ ảnh poster nền xanh HIS AI CHATBOT; mascot panel là ảnh robot nền trắng `mascot.png` cử động toàn thân CSS 46px (idle nhấp nhô nghiêng, thinking/typing nhún + hào quang cyan, done bật nhẹ, error lắc, Admin viền cam, reduced-motion đứng yên, aria-hidden); hai ảnh hai vai trò. Relay Cloudflare + Sheet/Telegram đã deploy/đủ 4 secret/test mục giả sheet ok/telegram ok tối 17/12/2026, gửi lại existing; SYNC_CODE/GITHUB_TOKEN chưa đặt. Cần chủ dự án dán lại relay-bundle.txt vào Cloudflare Deploy + apps-script.gs vào Apps Script triển khai phiên bản mới thì đồng bộ mới sống. Test giả/mock/DOM 7 suite 742 đạt 0 fail (280+21+60+38+28+31+284). Web giả lập đồng bộ 1.9.12: 20/20 asset chạy web khớp source (21/21 tính BAN-DO-MENU-HIS.md), audit 0 console/mạng ngoài, probe Tiếp nhận Bước 1–5 + mascot robot. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.11-test (17/12/2026, local; chưa ZIP/Git/production/Chrome thật):** sửa lỗi P2 giao diện: đáp án đầu đã miss/không xử lý được thì chỉ hiện chip “Nhờ admin hỗ trợ”, không còn ghi chú popup của chip “Đọc lỗi màn hình” khi chip đó không hiện; ghi chú chỉ đi cùng chip Đọc lỗi ở đáp án thường đầu tiên; relay chỉ đếm hạn mức cho yêu cầu Nhờ admin thật, yêu cầu đồng bộ sai mã không ăn hạn mức máy hợp lệ. Test giả/mock/DOM 7 suite 732 đạt, 0 fail (275+21+55+38+28+31+284). Web giả lập đã đồng bộ 1.9.11: 19/19 asset khớp source, audit 0 lỗi console/mạng ngoài; probe miss đầu không chip/ghi chú Đọc lỗi, chip Nhờ admin chưa chụp trực tiếp do chạy chữ đóng băng trong probe, dựa code đồng bộ + test source. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.
**1.9.10-test (17/12/2026, local, test kỹ trước đóng ZIP sáng 18/12; chưa ZIP/Git/production/Chrome thật):** sửa 2 lỗi an toàn tìm thấy khi test kỹ (hỏi liều lâm sàng dạng “liều bao nhiêu” và hỏi mật khẩu admin trước đây lọt xuống kho, nay blocked; nhập liều thuốc/quên mật khẩu vẫn hỗ trợ). Thêm luồng Nhờ admin hỗ trợ: bot không xử lý được (miss/lỗi chưa có) thì CHỈ hiện chip nhỏ “Nhờ admin hỗ trợ” (không kèm Đọc lỗi màn hình; chip đọc lỗi chỉ đáp án đầu), bấm chip bot hỏi mã đơn vị, câu trả lời kế tiếp là mã (chữ/số/gạch nối/gạch dưới ≤32, hủy được, mã sai hỏi lại), ghi hàng chờ kèm mã đơn vị + lỗi/màn hình/MSG đã lọc, relay ghi Sheet A:R (Loại=Nhờ admin hỗ trợ, nội dung có mã đơn vị) + Telegram báo Admin có ĐƠN VỊ + mã ghi nhận; relay chưa cấu hình/lỗi giữ hàng chờ, báo trung thực sẽ tự gửi, không báo khống. Relay/token chưa deploy nên Sheet/Telegram chưa nhận thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.


> **ZIP test 1.9.7 (17/12/2026):** chủ dự án yêu cầu đóng gói + chép Mac; `HIS-AI-1.9.7.zip` chỉ addon, 24 file trong `HIS-AI/`, manifest 1.9.7/1.9.7-test ở gốc, đủ 5 PNG, 874.970 byte, SHA-256 `900bd80c32f910bd2d4c7a7a24e693456840cdc78d36dd7d4b01d1ebcb1bea82`; giải nén khớp source, không docs/tests/relay/mac-api/config/secret, 7 suite giả/mock/DOM 690 đạt (259+21+39+38+28+21+284), 0 fail; đã chép Mac + đọc ngược khớp SHA, file dự án Mac đã cập nhật; Git main 1.9.0/nhánh tích hợp 1.9.4, Chrome thật 1.8.9, chưa Git/Release/production/nghiệm thu HIS thật.
>
> **ZIP test 1.9.5 (17/12/2026):** chủ dự án yêu cầu đóng gói; `HIS-AI-1.9.5.zip` chỉ addon, 24 file trong `HIS-AI/`, manifest 1.9.5/1.9.5-test ở gốc, đủ 5 PNG, 870.331 byte, SHA-256 `31ca5732fd5482edac96a5dc57d26b0018d79f36c7cfa73f5ca5381c3fb06881`; giải nén thử khớp source, không docs/tests/relay/mac-api/config/secret, 7 suite giả/mock 671 đạt (240+21+39+38+28+21+284), 0 fail. Web giả lập đã đồng bộ 1.9.5; Mac offline khi đóng gói, tối 17/12/2026 Mac online lại đã chép ZIP sang Mac, đọc ngược khớp SHA và file dự án Mac đã cập nhật đợt đóng gói; Git main 1.9.0/nhánh tích hợp 1.9.4, Chrome thật 1.8.9, chưa Git/Release/production/nghiệm thu HIS thật.

> **ZIP test 1.9.4 (17/12/2026):** chủ dự án yêu cầu chuẩn bị bản mới nhất để test Chrome; `HIS-AI-1.9.4.zip` chỉ addon, 23 file trong `HIS-AI/`, đủ 5 PNG, 845.004 byte, SHA-256 `01516226475e361d4e9605c5c55889a3f13f338bdefe6854c8af1b68b4f6d976`, đã chép Mac và đọc ngược khớp hash. Code không đổi so với commit `d3309f32c06ba5159a2457951e5a81f3b0dc3bf7`, 5 suite local 366 đạt/0 fail. QA ngoài kết luận MODIFY với P0-QA-01..03 và P1-QA-01..05 nhưng chưa có chi tiết/báo cáo trên Git; chưa nghiệm thu, chưa Release/production/merge, Chrome thật vẫn 1.8.9 trước khi chủ dự án cài test.

> **Đóng gói 1.8.9:** ZIP chỉ-addon 1.8.9 đã đóng local ngày 16/12/2026 theo yêu cầu chủ dự án (`HIS-AI-1.8.9.zip`, 22 file, 819.675 byte, SHA-256 `c3d91f6d805a9a27c8e8295a3ea1fa893acdf09f28bdba4d04c195c03c4d627e`, đủ 5 PNG, test giả/mock 208+21+39+36 đạt); chưa production, chưa Release, chưa đẩy tài liệu đóng gói này lên Git nên local lệch Git ở README/AGENTS/version/hướng dẫn cài 1.8.9, code addon không đổi; Mac offline nên ZIP chưa chép Mac và file dự án Mac chưa cập nhật, Chrome/HIS thật còn 1.8.7.

### Bản 1.9.9-test (17/12/2026) — học Admin qua chat vào Sheet + định dạng Bước/Lưu ý + selector cấp 1 bền hơn, local, chưa ZIP/Git/production/Chrome thật

- **Luồng học Admin (chốt 17/12/2026):** chỉ phiên Admin, gõ đúng “học” (không dấu/hoa thường chấp nhận) → bot trả “Vui lòng nhập câu hỏi vào kho kiến thức”. Admin nhập câu hỏi (≤500 ký tự, lọc nhạy cảm) → bot tạo mã `learn-...`, tự đưa vào Sheet qua relay (Loại=Kiến thức Admin dạy, Nội dung/Từ khóa=câu hỏi, Trạng thái=Đang xử lý, Duyệt học=Chưa duyệt) rồi trả “Vui lòng nhập hướng dẫn trả lời vào kho kiến thức”; relay chưa cấu hình/lỗi thì giữ hàng chờ riêng `hisKnowledgeQueueV1` trên máy, báo trung thực sẽ tự gửi, vẫn tiếp tục. Admin nhập hướng dẫn (≤5.000 ký tự, lọc nhạy cảm) → phân tích xác định trên máy (tách dòng/đánh số/gạch đầu dòng/câu, bỏ số cũ, bỏ “Sau đó” đầu mệnh lệnh, không AI, không bịa menu/nút) → xem trước Bước 1, Bước 2... kèm đúng 3 nút nhỏ “Gửi xác nhận”/“Sửa lại”/“Hủy”. Gửi xác nhận cập nhật **cùng mã ghi nhận** (Apps Script upsert theo cột A, LockService, không dòng trùng khi thử lại), Trạng thái=Đã bổ sung hướng dẫn, Duyệt học vẫn Chưa duyệt, báo Admin vào Sheet duyệt; Telegram chỉ báo một lần khi hướng dẫn xác nhận và Sheet ghi thành công. Hủy: chưa gửi thì xóa local; đã gửi/có thể đã tới máy chủ thì cập nhật Không xử lý, không xóa dòng Sheet. Người thường gõ “học” không vào luồng; phiên hết hạn giữa chừng xóa state, không gửi thêm. Giữ cú pháp cũ `Học: [câu hỏi] => [câu trả lời]` (nháp cục bộ phiên Admin). **Giới hạn:** relay/token chưa deploy nên chưa ghi Sheet/Telegram thật; dòng Sheet đã duyệt chưa tự phát hành/sync vào addon mọi máy.
- **Định dạng đáp án:** mọi dòng “Bước N.” in đậm riêng nhãn, nội dung sau giữ thường; toàn bộ dòng/phần “Lưu ý:” in nghiêng cả nhãn lẫn nội dung. Áp dụng kho/AI/Admin học xem trước, chạy chữ và hiện đủ; escape toàn bộ trước khi chèn thẻ hệ thống; Copy/Reply vẫn chữ thường.
- **Mascot:** bỏ cung bong bóng đỏ lệch bên phải (trông như viền thừa), giữ vòng tròn trọn cân đối + robot/dấu cộng/bàn phím/tay gõ phím, Admin đổi màu.
- **Selector menu cấp 1:** không chỉ dựa class/nav giả lập — quét nút chữ lá đúng nhãn ở dải trên (top ≤220), leo phần tử cha bấm được gần nhất, hình học cùng hàng ≥3 nhãn cấp 1 đã khảo sát gồm Trang chủ, duy nhất; chịu nhãn/mũi tên/icon tách node, class tùy biến, span/div/li/a/button/p/strong, active underline, panel che mép. Nút nghiệp vụ trùng nhãn trong `main`/dưới dải trên 0 click; hai ứng viên cùng đủ bằng chứng dừng mơ hồ. **Chẩn đoán Admin an toàn:** nút “Chép chẩn đoán menu” chỉ gồm nhãn cấp 1, tag/class đã lọc, rect, số ứng viên/lý do loại, version content script — không nội dung trang/bệnh nhân/route nhạy cảm. DOM giả mô phỏng sát ảnh + cấu trúc lạ đạt Highlight/Tự mở Ngoại trú→Khám bệnh 1/2→2/2, nhưng **giả lập không chứng minh HIS thật đạt**; cài thử 1.9.9 trên Chrome/HIS thật, nếu còn lỗi dùng nút chép chẩn đoán gửi lại.
- **Tiến trình điều hướng (chốt cuối):** hộp xe cấp cứu trong panel tự đóng ~2 giây sau hoàn tất (đèn tắt, giữ mốc cuối), có nút “Đóng” đóng sớm; lỗi/dừng tự đóng ~8 giây + Đóng rõ. Hộp góc dưới trái trang HIS giữ lại, cũng tự đóng sau hoàn tất/lỗi, đang chạy có Dừng; Highlight viền/tam giác giữ nguyên. Bấm Đóng chỉ ẩn hộp, không xóa đáp án; lượt mới hiện lại.
- Test giả/mock/DOM/relay giả **7 suite 725 đạt, 0 fail (272+21+51+38+28+31+284)**: run-tests 272 + menu-suggestions 21 + feedback 51 + mac-api 38 + safety-1.9.4 28 + screen-nav-1.9.5 31 + scenarios-1.9.5 284. Chưa ZIP/Git/production 1.9.9, ZIP mới nhất 1.9.7 đã chép Mac, Git nhánh tích hợp 1.9.4/main 1.9.0, Chrome thật đã cài 1.9.7 chưa nghiệm thu 1.9.9. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

### Bản 1.9.7-test (17/12/2026) — mascot robot HIS gõ phím + xe cấp cứu timeline, local/web giả lập, chưa ZIP/Git/production/Chrome thật

- Mascot robot HIS SVG/CSS từng lớp 46px ở đầu panel, giữ nhận diện xanh/đỏ/dấu cộng/bong bóng chat HIS CHAT, không thư viện/CDN; icon Chrome vẫn PNG tĩnh. Idle nhấp nhô/chớp mắt; “Đang suy nghĩ…” và lúc chạy chữ hai tay gõ phím luân phiên, mắt nhìn bàn phím, ăng-ten/phím nhấp nháy; xong gật đầu/vẫy tay rồi idle; miss/blocked/ambiguous/error lắc đầu; Admin đổi màu nhấn sau Authenticator, 5 giây che không lộ; `prefers-reduced-motion` đứng yên; mascot `aria-hidden`.
- Timeline Highlight/Tự mở có xe cấp cứu SVG 28px nét đậm/dấu cộng đỏ chạy dọc các mốc theo cấp thật đã xác nhận, đường 2/4/5 cấp chia đều, giữ chữ 1/3→2/3→3/3 và tên cấp, `aria-valuenow` đúng. Bánh xe quay/nhấp nhô, đèn nóc nhấp nháy đỏ/xanh chỉ khi đang chạy; hoàn thành/lỗi/dừng xe dừng tại mốc và đèn tắt hẳn; reduced-motion xe nhảy mốc.
- Không đổi Copy/Reply đúng 2 biểu tượng, chạy chữ, Highlight/Tự mở hay AI gate. Test giả/mock/DOM stub **7 suite 690 đạt, 0 fail (259+21+39+38+28+21+284)**; quét secret phần đã sửa không có khóa thật. Web giả lập đồng bộ cùng đợt; chưa ZIP/Git/production 1.9.7, ZIP mới nhất 1.9.5 đã chép Mac, Git nhánh tích hợp 1.9.4/main 1.9.0, Chrome thật 1.8.9, chưa nghiệm thu HIS thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

### Bản 1.9.6-test (17/12/2026) — đúng 2 biểu tượng Reply/Sao chép + đáp án chạy chữ, local/web giả lập, chưa ZIP/Git/production/Chrome thật

- Chủ dự án chốt: bong bóng chỉ có **đúng 2 biểu tượng nhỏ Reply và Sao chép** ở góc trên bên phải, rê chuột/focus mới hiện, cảm ứng luôn hiện mờ, bấm trực tiếp; **không dấu …, không menu mở thêm, không Phản hồi, không Gửi AI, không nút chữ to**. Copy thành công đổi dấu tích tạm thời; clipboard lỗi báo thật và giữ hộp chép tay. Chỉ bỏ UI Phản hồi/Gửi AI một tin: hàng chờ phản hồi cũ giữ nguyên, câu kho chưa có vẫn tự chuyển AI đã cấu hình, giữ nguyên cổng nhạy cảm/Admin/lâm sàng. Popup/Authenticator/thông báo hệ thống `noActions` không có biểu tượng.
- Đáp án bot sau “Đang suy nghĩ…” chạy chữ dần ở panel khoảng 0,8–1,5 giây cho đáp án thường, dài hơn tăng tốc tối đa khoảng 1,8 giây, giữ xuống dòng/Bước 1,2,3. Highlight/Tự mở, nút lựa chọn và 2 biểu tượng chỉ hiện khi chạy xong; bấm bong bóng hiện đủ ngay; gửi câu mới giữa chừng không mất/đảo thứ tự; `prefers-reduced-motion` hiện đủ ngay; `aria-live` tắt trong lúc chạy, nội dung đầy đủ khi xong. Đây là hiệu ứng panel sau khi kho/API trả nguyên khối, **chưa phải streaming thật từ Gemini/Groq/API Mac**.
- Test giả/mock/DOM stub **7 suite 675 đạt, 0 fail (244+21+39+38+28+21+284)**; quét secret phần đã sửa không có khóa thật. Web giả lập đã đồng bộ 1.9.6: 19/19 assets khớp source extension byte-for-byte, probe giữa chừng chạy chữ chưa Highlight/2 biểu tượng, xong đủ Bước + Highlight + đúng 2 biểu tượng 28×28, hover/focus/Copy dấu tích/Reply-hủy đạt, gửi câu 2 giữa chừng đúng thứ tự, Tra cứu thuốc bán theo ngày Bước 1–7 không hồi quy, 0 lỗi console/mạng ngoài; probe không lái được click chuột trực tiếp vào đoạn văn nên click chứng minh bằng test DOM + Enter trên web. Chưa ZIP/Git/production 1.9.6, ZIP mới nhất 1.9.5 đã chép Mac, Git nhánh tích hợp 1.9.4/main 1.9.0, Chrome thật 1.8.9, chưa nghiệm thu HIS thật. Nội dung Admin dạng rõ, Authenticator chỉ che giao diện.

### Bản 1.9.5-test (17/12/2026) — 236 kịch bản HDSD + nhận diện/điều hướng, local, chưa ZIP/Git/web/Mac/Chrome thật

- **1.9.5-test (17/12/2026, local; coordinator làm web/ZIP/Git/Mac sau, chưa nghiệm thu Chrome/HIS thật):** Kịch bản `extension/chatbot-scenarios-195.js` từ HDSD (bước form) + bản đồ menu 14/12/2026 (đường menu), trạng thái từng mục ở `docs/KICH-BAN-1.9.5-TRANG-THAI.md`: 390 mục A = **new 207 + partial_supplement 29 + existing_duplicate 101 + insufficient 34 + conflicting 19**, thêm **236 intent (235 thường + 1 Admin Quản lý form động thuộc Cấu hình hệ thống; 194 có menuPath/nút điều hướng, 42 không có lá menu chắc chắn nên không đoán nav)**; 118 menu Phần B đã có chỉ đường đúng menuPath, không bịa form. Gộp trùng thật cùng màn hình (xem viện phí, giấy chứng sinh, tạo phiếu/đặt suất ăn, tóm tắt hồ sơ/bệnh án nội trú); chức năng có ở cả điều trị ngoại trú và nội trú (truyền dịch/máu, chăm sóc cấp II-III, trả thuốc, tóm tắt bệnh án, phục hồi chức năng, tử vong, danh sách phiếu) bắt buộc ngữ cảnh phân hệ trong pattern để không trả nhầm — **giới hạn còn mở: câu trần không ngữ cảnh của các cặp này chưa hỏi nhánh, có thể xuống kho KB cũ**. Mỗi intent 2 examples tới đúng id qua `chatbotAnswerDetailed`, mỗi cấp menu một Bước, dòng Bước ≤140 ký tự, toàn đáp án ≤1200 ký tự, không đoạn HDSD dài; gồm Tra cứu thuốc bán theo ngày/"xem thuốc bán hôm nay". **Bước form HDSD chưa nghiệm thu form HIS thật** (ô bắt buộc/nút/thông báo thật có thể lệch, vd Duyệt BHYT mỏng nên hỏi vị trí Duyệt bảo hiểm vẫn giữ chưa có form chung đã xác minh + nút XML). Nhận diện màn hình: 147 route bản đồ (146 nhận diện, 1 tiền tố kháng sinh đồ không phải màn hình), route/tab bổ sung chỉ ở dữ liệu màn hình không vào kho trả lời, slug his4/mau09/tt22 không bị che `:id` trong khi mã dài/UUID vẫn che, tiền tố khác/hash `#`/`#!`/màn con `:id`, dự phòng nhãn Khám bệnh/CLS đủ chắc mới nhận, SPA đổi URL/hash không tải lại (poll theo URL, thử lại chưa nhận diện có giới hạn), tab mở trước cài tiêm đúng một lần và script cũ khác version không tiêm chồng, chẩn đoán chỉ phiên Admin (route đã che, không tài khoản/bảng). Điều hướng Highlight/Tự mở: icon/span/badge/mũi tên, dropdown bọc `ul`, overlay pane/menu lồng nhau, cha-con trùng tên, menu ⋮ thanh điều hướng (`more_vert`, ⋮ lưới 0 click), hover mở chậm, cha duy nhất không mũi tên, href ngắn/khác tiền tố, hủy giữa chừng không click tiếp, nhịp Vừa 450+200ms/cấp + timeline; **P0-006 giữ nguyên**: ứng viên trùng nhãn trong đúng container hoặc chỉ nút nghiệp vụ ngoài nav thì dừng 0 click. Một nguồn version từ manifest (`1.9.5`/`1.9.5-test`), `version.json` khớp và vẫn đóng băng tải (không zipUrl/sha256 bịa). Test giả/mock/DOM stub **7 suite 671 đạt, 0 fail: run-tests 240 + menu-suggestions 21 + feedback 39 + mac-api 38 + safety-1.9.4 28 + screen-nav-1.9.5 21 + scenarios-1.9.5 284**; test cũ chỉ đổi số đếm thật (ý định có bước 530 = 448 nav + 35 shared + 5 ngoại lệ cũ + 42 kịch bản không menu từng mã; Admin khóa 26→27), hồi quy còn lại sửa bằng siết pattern/need-rules tối thiểu. Nội dung Admin vẫn dạng rõ trong source, Authenticator/TOTP chỉ che giao diện, không phải bảo vệ thật. Chưa ZIP/Git/web/Mac/Chrome thật 1.9.5, không phải production.

### Bản 1.9.4-test (16/12/2026) — siết an toàn + schema V1.4 chờ duyệt, nhánh tích hợp, chưa ZIP/Release/merge

- **1.9.4-test (16/12/2026, local + web giả lập + Git nhánh tích hợp `feat/1.9.4-schema-v1.4-integration`; chưa ZIP/Release/merge/production):** Siết an toàn theo phản biện vòng 3. P0-005+P1-010: đóng băng đường tải cập nhật/`main.zip`, allowlist host/repo, SHA-256 bắt buộc, timeout — không có gói cài thật kèm mã kiểm tra thì không mời tải. P0-004: một nguồn version từ manifest; CI sinh 5 PNG từ `assets/logo-base64.json` và tách suite với `if: always()`. P0-006: Tự mở strict theo `NAV_SCOPE`/container cha/ứng viên duy nhất/nhãn chính xác/route và kiểm lại trước click; Highlight thủ công hết fallback toàn trang. P0-007: `hisFeedback` ngừng lưu nguyên văn, export scrub + metadata chặt, **không xóa dữ liệu cũ**. P0-008: `sensitive-policy` dùng chung addon/hàng chờ/export/relay/Mac (3 bản khớp byte). Đã làm P1-005, P1-006, P1-008, P2-002; P1-007/P1-009 và P2-001/P2-003/P2-004/P2-006 mới một phần. `docs/schema-v1.4/` gồm 6 file, 910 dòng, 78 ca DIT đều `NOT_RUN`, **chờ duyệt, chưa validator, chưa migration**; DEC-014/015/016 đang pending và 6 quyết định chưa được chủ dự án chọn — không tự chọn thay. Test giả/mock **240+21+39+38+28 = 366 đạt, 0 fail**. Web giả lập 1.9.4: 18 asset khớp source, probe Tiếp nhận/Highlight 3/3/Tự mở 3/3/feedback/nhạy cảm bị chặn/không `main.zip`, 0 lỗi console/mạng ngoài — không phải Chrome/HIS thật. API Mac code local **0.1.3-test**; Mac offline khi kiểm tối 16/12/2026 nên chưa chép/chạy lại và file dự án Mac chưa cập nhật trong đợt này. Nội dung Admin vẫn dạng rõ trong source công khai, Authenticator/TOTP chỉ che giao diện. Gate còn mở: duyệt schema + validator + 78 DIT, DEC-014/015/016 và 6 quyết định, phần P1/P2 còn lại, gói cập nhật thật kèm SHA-256, relay thật/token, nghiệm thu Chrome/HIS thật; chưa merge/production/ZIP/Release/dữ liệu thật/migration.

- **Git 1.9.4 — một nhánh tích hợp, không tách 3 nhánh:** nền local 1.9.3/1.9.4 và remote 1.9.0 + 8 commit vá hẹp của agent khác trên `feat/schema-v1.4-rollout` (sau `22a7d20`, HEAD khi kiểm trước khi tạo nhánh `1ac227120aa193f1aadfb3e5abf257d5bf78c03d`; `main` `3ff5c5513944d03c990c94b5f424a3adc75f2374`, 1.9.0) chồng nhau trên cùng file lõi, nên tách 3 nhánh sẽ tạo ba nền không kiểm được chung. 8 commit đó đã được đối chiếu: local là superset và đã vá thêm 2 điểm remote chặt hơn; CI của nhánh cũ từng có 2 run failure khi audit. Nhánh `feat/1.9.4-schema-v1.4-integration` được tạo từ HEAD `feat/schema-v1.4-rollout` đó để giữ nguyên `docs/reviews/` remote; không sửa `feat/schema-v1.4-rollout`/PR #1/`main`, không merge. Trên nhánh tích hợp mới, bản local 1.9.4 là bản được chọn cho file chồng nhau sau đối chiếu (chủ dự án đã duyệt triển khai local lên Git); commit mới nhất xem HEAD của nhánh. Connector GitHub của Muse chỉ đẩy file text UTF-8 nên 5 PNG binary không vào repo trong đợt này — khác phương án đưa PNG thật vào repo; CI và máy clone sinh lại PNG từ base64 bằng `node scripts/tao-logo-png.js`. Không đẩy `config.txt`/secret/sync records. CI kích hoạt khi push `feat/**`; kết quả thật phải xem trên GitHub Actions của đúng HEAD, tài liệu này không tuyên bố CI xanh trước khi thấy kết quả. `.github/workflows/test.yml` bản 1.9.4 (5 suite, `if: always()`, Node 22.14.0) bị GitHub từ chối 403 `Resource not accessible by integration` qua connector, sau đó đã lên nhánh tích hợp bằng Chrome của chủ dự án (commit `b644188`). CI thật đầu tiên của workflow mới (run 49836303582) đỏ Suite 5: test TOTP nạp `admin-auth.js` trong `vm.createContext` nên `ArrayBuffer` cross-realm bị SubtleCrypto của Node 22 từ chối (Node 24 local chấp nhận; Chrome thật code và crypto cùng realm, không phải lỗi addon). Đã sửa chỉ ở test (truyền `ArrayBuffer`/`Uint8Array`/`DataView` cùng realm với `crypto.webcrypto`), giữ nguyên 1.9.4, không sửa code addon; kết quả CI cuối xem trên GitHub Actions của đúng HEAD.

- Trạng thái bản sao: **Local:** 1.9.4-test (code + test giả/mock 240+21+39+38+28 = 366, 0 fail + `docs/schema-v1.4/` chờ duyệt). **Web kiểm tra:** web giả lập **1.9.4-test**, 18 asset khớp source; probe Tiếp nhận/Highlight 3/3/Tự mở 3/3/feedback/nhạy cảm bị chặn/không `main.zip`, 0 lỗi console/mạng ngoài — không thay Chrome/HIS thật. **GitHub công khai `his-chatbot`:** nhánh tích hợp `feat/1.9.4-schema-v1.4-integration` (commit xem HEAD), tạo từ `feat/schema-v1.4-rollout` `1ac227120aa193f1aadfb3e5abf257d5bf78c03d`, giữ `docs/reviews/`; `main` vẫn 1.9.0 `3ff5c5513944d03c990c94b5f424a3adc75f2374`, không merge, không sửa PR #1/nhánh cũ. 5 PNG không đẩy qua connector, CI sinh từ base64. **ZIP/Release:** ZIP test mới nhất 1.9.4 (`HIS-AI-1.9.4.zip`, 23 file, đủ 5 PNG, 845.004 byte, SHA-256 `01516226475e361d4e9605c5c55889a3f13f338bdefe6854c8af1b68b4f6d976`, local+Mac); chưa Release, đường tải cập nhật đang đóng băng. **Chrome/HIS thật:** 1.8.9; 1.9.4 chưa cài/nghiệm thu thật. **Mac:** offline khi kiểm tối 16/12/2026, file dự án Mac và API 0.1.3-test chưa cập nhật/chạy lại trên Mac trong đợt này.

### Bản 1.9.3-test (16/12/2026) — mở khóa trừ 3 nhóm Admin + chuẩn hóa đợt ưu tiên, chưa ZIP/Release/Git

- **1.9.3-test (16/12/2026, local; web đã đồng bộ 1.9.3, 17/17 assets khớp source, probe giả lập đạt các ca mở/khóa/đổi PK/ngữ cảnh/Xét nghiệm 4 nhánh, 0 lỗi console/mạng ngoài, chưa ZIP/Git/Release):** Quyền mới theo quyết định 17:20 +07: mở tất cả trừ **Cấu hình hệ thống, phân quyền, Quản trị hệ thống** còn Admin; danh mục/báo cáo/cấu hình nghiệp vụ ngoài Cấu hình hệ thống mở cho người thường, không khóa chỉ vì chữ cấu hình/tham số/nhãn Admin cũ. Số code thật (ước ma trận nền 25/70 đã hòa giải): ý định Admin cũ **24/50 mở, 26 khóa**; menu Admin cũ **66/87 mở, 21 khóa** (6 Cấu hình hệ thống + 11 Quản trị hệ thống + 4 lá mơ hồ); FAQ Admin cũ **87/125 mở**, KB Admin cũ **81/90 mở**; **927 tham số** ở Cấu hình hệ thống > Cấu hình nghiệp vụ vẫn khóa; nhóm mơ hồ giữ khóa (HL7 test/log, liên thông DMS/tổng quan, ký số/tổng quan HMIS, Danh mục hệ thống/chức năng hệ thống/log Mongodb/form động); cài đặt kỹ thuật addon/API/hàng chờ vẫn Admin, secret/dữ liệu bệnh nhân không hiện/gửi AI, Authenticator chỉ che giao diện. `mac-api/server.js` bỏ chặn rộng chữ “cau hinh”: kiểm lại theo câu khớp `RESTRICTED_PHRASES/PATTERNS` của chatbot, chỉ chặn ba nhóm khóa + cổng/kết nối/thanh toán/secret, cộng nhạy cảm/lâm sàng/lỗi hệ thống như cũ; prompt addon/server khớp nhau (server không có kho 927 tham số nên cổng addon vẫn là lớp theo dữ liệu thật). Chuẩn hóa **đợt ưu tiên, chưa chuẩn hóa hết**: gói KCB, đổi phòng/PK, NXT liên thông, CCCD, sinh thiết, ICD/MSG (mã trần giữ thẻ MSG/tham số), lâm sàng chặn ngay, clarify BADN/liên thông/import/khám xong/xóa lịch có nút nhánh, Xét nghiệm (4 nhánh)/Duyệt bảo hiểm (3 nhánh) giữ nói rõ chưa có form chung đã xác minh, không bịa nút. Ma trận sau sửa (329 ý định, 294 có bước): đạt tự động **127**, thiếu cách hỏi **85**, thiếu bước/kiểm tra riêng **85**, clarify chưa xong **19**, chưa tài liệu **10**, sai-không khớp **3** (nền 1.9.2: 117/82/81/24/9/16 — phân loại chính theo ưu tiên nên ca sai cũ nay lộ phần thiếu); menu 188: đạt **19**, chỉ menu có ý định cụ thể **15**, KB/FAQ thô **26**, chưa tài liệu xác minh **126**, sai **2**. File thiếu: `~/workspace/goals/his-ai-support/files/KICH-BAN-HIS-CON-THIEU-SO-VOI-HDSD-1.9.3.md` (390 mục A + 118 menu B) và `files/KICH-BAN-1.9.3/01-04`. Test giả/mock **240+21+39+38 đạt, 0 fail** (mac-api +2 ca mở/khóa). QA chạy lại đúng bộ 1.9.2 vào `files/QA-chatbot-1.9.3/`: **1.011 PASS/7 PARTIAL/2 FAIL**/1.020, holdout cũ 50/50 nhưng **đã nhìn nên không độc lập**; 2 FAIL chủ ý là tham số ICD trần giữ thẻ tham số, reply trích dẫn còn PARTIAL. QA hỏi Admin cũ ở phiên Admin như bộ cũ — quyền người thường chứng minh bằng run-tests/test-mac-api. Probe harness giả lập: danh mục thuốc vật tư/báo cáo V2/cấu hình dịch vụ phòng mở, ba nhóm khóa blocked, đổi PK đúng ý định, ĐK khám → Vào rồi → Lưu ở đâu theo ngữ cảnh, Xét nghiệm 4 nhánh. Chưa Chrome/HIS thật, chưa production.

### Bản 1.9.2-test (16/12/2026) — nhu cầu/ngữ cảnh/XV local/web, chưa ZIP/Release/Git

- sửa theo QA nhu cầu/ngữ cảnh 1.9.1 + mục XV 16:44. Lớp ánh xạ nhu cầu (`needText`/`NEED_RULES`/`matchNeedIntent` trong `extension/chatbot.js`): động từ+đối tượng+trạng thái, đồng nghĩa quầy/phòng, không dấu, viết tắt có trong code (BN/PK/CK/BHYT/BHXH/XN/CLS/BADN/KSK/KCB/CĐHA/KQ/BS/DTNT/STT; ĐK/TN chỉ theo ngữ cảnh, TT/HS trần chưa xác minh nên không tự mở), lỗi gõ nhẹ an toàn; chỉ trỏ ý định đã có, không viết bước/menu/nút mới. Vị trí pipeline: sau cổng audience, bỏ qua mã MSG/lâm sàng/vị trí menu thuần; ý định cũ khớp khác chỉ bị ghi đè khi luật strong phân nhánh rõ, còn lại FAQ/KB/MSG/Smart Menu/cổng giữ nguyên. Ngữ cảnh phiên chỉ bộ nhớ (`chatSessionContext`: ý định/menu/stage/nhánh đang chờ; không storage, không dữ liệu bệnh nhân, không vào payload AI — `askAi` chỉ câu hiện tại): Vào rồi/đã mở màn hình -> phần nhập, Nhập xong -> lưu, Lưu ở đâu -> chỉ nút lưu+kiểm tra, đã lưu -> chỉ kiểm tra, không thấy nút/chọn nhầm/không quyền/sửa-hủy theo chức năng đang nói (sửa/hủy chưa có bước riêng đã xác minh thì nói rõ, không bịa nút); chặng kế cùng phân hệ XML/DTNT/BADN/XN/CĐHA; câu rõ thoát ngữ cảnh, xóa hội thoại xóa ngữ cảnh, không ngữ cảnh hỏi một câu ngắn. XV mơ hồ: một câu hỏi ngắn + nút nhánh (chuyển bệnh nhân = phòng khám/tới khoa-nhập viện/chuyển viện, kho không có chuyển khoa nội trú riêng; kết quả XN/CĐHA; báo cáo), trả lời ngắn tiếp đúng nhánh. Dòng Kiểm tra kết quả chung an toàn khi kho chưa có kiểm tra riêng (không thêm Bước, Tiếp nhận vẫn 5 bước, không bịa trạng thái). Test giả/mock **229+21+39+36 đạt, 0 fail** (trước 219+21+39+36). QA lại đúng bộ 1.9.1 (`~/workspace/goals/his-ai-support/files/QA-chatbot-1.9.2/`, 01-10): tổng 1.020 ca 718/190/112 -> **984 PASS/8 PARTIAL/28 FAIL** (dòng kiểm tra chung làm nhiều PARTIAL thành PASS theo mẫu chữ script, không phải trạng thái riêng có căn cứ tài liệu); nhu cầu 54: 8/4/42 -> 54 PASS (bộ đã nhìn khi sửa); lượt mơ hồ 0/14 -> 14/14 PASS; xuyên suốt 3/2/15 -> 20/20 PASS; lỗi 29: 15/10/4 -> 28/1/0; cơ bản/không dấu FAIL giữ nguyên 14+14 ca cũ. Holdout 50 câu viết trước khi chỉnh pattern: **44 PASS/0 PARTIAL/6 FAIL** (baseline 9/50 đúng id). XV 34 ca thang giao tiếp 100: 33 PASS/1 PARTIAL, TB 99,4; holdout XV 20 câu: 18 PASS/1 PARTIAL/1 FAIL, TB 95,5 (chấm tự động mẫu chữ/số dòng, cùng agent viết holdout — chưa phải câu vàng nhân viên thật). Chưa ZIP/Release/Git 1.9.2 (Git 1.9.0 `3ff5c55`, ZIP local 1.8.9), Chrome thật 1.8.9, chưa nghiệm thu HIS thật/production. Web `ban-web-kiem-tra-his-ai-support` đã đồng bộ 1.9.2: 17/17 assets khớp source byte-for-byte, `chatbot.js` `bede376c36bd`, `chatbot-intents.js` `a452d3ddef33`, ping shim `1.9.2-test`; probe giả lập đạt thanh toán tự nhiên, thuốc giao kho, XV ĐK khám BN mới → Vào rồi → Nhập xong → Lưu ở đâu không lặp, chuyển bệnh nhân hỏi một câu 3 nhánh, DTNT 6 bước+3 nhánh, xuất thuốc 4 nhánh, 0 lỗi console/mạng ngoài — không phải Chrome/HIS thật.

### Bản 1.9.1-test (16/12/2026) — gộp an toàn local, chưa ZIP/Release/Git

- Nền local 1.8.10 + port chọn lọc Git 1.9.0-test commit `3ff5c5513944d03c990c94b5f424a3adc75f2374` của agent kia (đọc tĩnh, không chạy code/test Git nguyên bản). Giữ local: DTNT tổng quát H006 Bước 1–6 + 3 nhánh, đơn thuốc/kê đơn theo ngữ cảnh, bỏ “Addon dừng ở menu”, tổ hợp nhãn chặt Khám. Đưa sang có sửa: Dược E9 Duyệt phát thuốc ngoại trú (nút thật Duyệt phát), E5 nhập/xuất trả nhà cung cấp, E8 nhập xuất kho khác, E7 xuất khác/xuất hủy — đúng nhãn/route bản đồ thật 14/12, nút chỉ trong DMS hạ xuống Lưu ý; “xuất thuốc” trần có 4 nút nhánh thật; lỗi chung có nút nhánh, nói rõ không đọc được mọi popup/iframe/popup đã đóng và phải che dữ liệu bệnh nhân. Nhận diện: nhánh route `ngoaitru/kb` chỉ kèm Ngoại trú/tab/tiêu đề form CLS allowlist; DTNT phân biệt `dtnt` với `mo-dtnt`, anh em lạ không đoán; ping content script có version `1.9.1-test`, tab cũ không tiêm chồng/không tự reload mà báo lưu rồi tải lại; không `all_frames`. Không lấy: DTNT tổng quát Git (hẹp, thiếu nhánh, phần chưa đủ căn cứ H006), 6 mục trái lượt khám thành menu trên 3 cấp, nhận diện một nhãn chung, nhãn Dược sai bản đồ, `zipUrl` cũ (local giữ `his-chatbot`), test mỏng Git. Kiểm kê ý định có bước 294 = 254 nav chắc chắn + 35 shared + 5 ngoại lệ. Test giả/mock **219+21+39+36 đạt, 0 fail** (trước gộp 213+21+39+36). Quy tắc phối hợp 2 agent: kiểm HEAD Git + local trước mỗi đợt; một agent sửa file lõi chung mỗi đợt; ghi nền/file đang làm; số phiên bản từ nền chuẩn đã thống nhất; test hồi quy + AGENTS/README/version/web cùng đợt; không ghi đè khi chưa biết lỗi. Chưa ZIP/Release/Git 1.9.1 (Git 1.9.0 `3ff5c55`, ZIP local 1.8.9), Chrome thật 1.8.9, chưa nghiệm thu HIS thật/production. Web `ban-web-kiem-tra-his-ai-support` đã đồng bộ 1.9.1: 17/17 assets khớp source byte-for-byte, `chatbot.js` `087ca7b2c556`, `chatbot-intents.js` `a452d3ddef33`, `highlight.js` source `288ed5b75ed6` qua shim mô phỏng (ping `1.9.1-test`); probe giả lập đạt 6 ca DTNT/xuất thuốc 4 nhánh+bấm Cấp phát/nhập nhà cung cấp/lỗi iframe/đơn thuốc/Tiếp nhận, 0 lỗi console/mạng ngoài — không phải Chrome/HIS thật. QA chatbot theo MASTER PROMPT 16:26 (nhân viên đã biết nghiệp vụ, chỉ chấm thao tác HIS; không sửa code trong pha QA): 1.023 lượt gọi engine local thật, 1.020 ca/lượt chấm 718 PASS/190 PARTIAL/112 FAIL nhưng tổng bị chi phối bởi examples tự khớp+bản đồ; nhu cầu tự nhiên không mớm menu chỉ 8 PASS/4 PARTIAL/42 FAIL (54 ca, 30,0 điểm), lượt mơ hồ ngữ cảnh FAIL 14/14, xuyên suốt 15/20 chặng FAIL, 2.537/2.900 heading tài liệu NOT TESTED. 8 sản phẩm ở `~/workspace/goals/his-ai-support/files/QA-chatbot-1.9.1/`. Mac offline từ 14:25 +07 16/12, lịch `his-189-mac-sync` đã sửa gồm 1.8.9/1.8.10/audit 1.9.0/1.9.1/QA.

### Bản 1.8.10-test (16/12/2026) — local/web kiểm tra, chưa ZIP/Release/Git

- thêm ý định tổng quát `h006-tong-quat` từ HDSD-H006 — câu chung “điều trị ngoại trú”/“hướng dẫn điều trị ngoại trú”/“khám điều trị ngoại trú”, không dấu và cách hỏi tự nhiên tương đương ra Bước 1–6 từng cấp menu + Highlight/Tự mở + 3 nút nhánh Bệnh nhân đang điều trị/Chờ nhập khoa/Mở đợt mới, không thẻ kho không bước, không giấy nghỉ BHXH, không Smart Menu chồng; câu cụ thể mở đợt/nhập khoa/chỉ định CLS/kết thúc/mở lại/giấy nghỉ hưởng BHXH vẫn đúng ý định. Bỏ “addon dừng ở menu/danh sách” khỏi mọi Bước người dùng nhìn thấy (giới hạn chỉ tới menu giữ ở Lưu ý). Ảnh HIS thật 16:05 +07 16/12/2026: Chrome thật đã v1.8.9 nhưng Khám bệnh chi tiết “Chưa nhận diện màn hình” và “đơn thuốc” trả sai tra cứu Dược (không ghi dữ liệu bệnh nhân trong ảnh); route thật chưa biết vì ảnh không hiện thanh địa chỉ, nguyên nhân code là `bestMenuMatches` đòi đủ lõi route lá liên tục và allowlist tab chưa có Danh sách khám bệnh. 1.8.10 thêm dự phòng tổ hợp nhãn allowlist: menu Ngoại trú + tab Danh sách khám bệnh, hoặc menu Ngoại trú + ≥3 mục lượt khám trong đó ≥2 mục đặc trưng; mục đang chọn chắc chắn thì hiện vd “Khám bệnh • Chỉ định dịch vụ CLS”; chỉ vùng điều hướng, không thân trang/bảng/dòng/giá trị ô/hồ sơ, không gửi nhãn/route lên AI. “kê đơn/kê đơn thuốc” rõ vào chỉ định thuốc khi khám; câu trần “đơn thuốc” đang ở Khám bệnh thì kê thuốc, không ngữ cảnh thì hỏi nhánh Kê đơn/Tra cứu Dược, tra cứu Dược/kho vẫn Dược. Kiểm kê ý định có bước: 289 = 249 nav chắc chắn + 35 shared + 5 ngoại lệ. Test giả/mock **213+21+39+36 đạt, 0 fail**. Web `ban-web-kiem-tra-his-ai-support` đã đồng bộ 1.8.10 (17/17 assets khớp source, `chatbot.js` `6ba2b67f8c1e`, `chatbot-intents.js` `699a531a1b72`, `highlight.js` source `9cd6a84274af` do shim mô phỏng chứ không nạp trực tiếp; probe giả lập: v1.8.10, ba câu Điều trị ngoại trú Bước 1–6 + 3 nhánh, bấm Mở đợt mới đúng, kê đơn thuốc đúng Khám, đơn thuốc hỏi nhánh, Tiếp nhận Bước 1–5, màn giả lập Khám bệnh • Chỉ định dịch vụ CLS, 0 lỗi console/mạng ngoài); test giả không chứng minh selector/route HIS thật — cần cài bản sau, tải lại tab HIS và thử lại, vẫn chưa nhận diện thì gửi route đã che mã định danh. Chưa ZIP/Release/Git 1.8.10 (Git/ZIP local 1.8.9), Mac offline nên file dự án Mac còn chờ lịch `his-189-mac-sync`, Chrome thật 1.8.9, Tiếp nhận/Highlight thật chưa nghiệm thu.


### Bản 1.8.9-test (16/12/2026) — local/web/GitHub, ZIP test local, chưa Release

- Tách từng cấp menu hoàn thiện: 288 ý định có bước = 248 nav chắc chắn (bổ sung 2 nav có căn cứ) + 35 shared có ngữ cảnh + 5 ngoại lệ từng mã trong `AGENTS.md`/`docs/KIEM-KE-TACH-BUOC-1.8.9.md`; 14 FAQ đường menu khớp bản đồ + đầu FAQ/bước Đường dẫn/Nhấn menu tách theo nhãn HDSD, KB không hiện Đường dẫn thô, 188 gợi ý menu, Tiếp nhận 1.8.8 nguyên vẹn, đúng màn hình không mất phần form.
- Sửa nốt sau probe web trong cùng đợt (giữ nguyên 1.8.9-test, chưa phát hành): “duyet bao hiem o dau” từng xuống kho dự phòng và hiện “Viện phí và bảo hiểm → Duyệt bảo hiểm” thay bước. Nay hỏi vị trí/tìm menu trực tiếp, mục bản đồ thắng điểm trong kho và trả lời trích dẫn đều qua `menuGuideResult`/`menuLevelSteps`: 101 menu thường + 87 Admin lái bằng câu hỏi vị trí thật đều từng cấp một Bước, người thường không nhận menu Admin, chưa có form nói ngắn, Tiếp nhận nguyên vẹn. Kiểm kê mũi tên giữ lại có lý do ở `docs/KIEM-KE-TACH-BUOC-1.8.9.md`.
- Cài đặt gọn: bỏ Quick Actions, Bản đồ menu, Cập nhật addon/Kiểm tra ngay và mọi ghi chú giải thích giao diện; mục quản trị/kỹ thuật chỉ trong phiên Admin (chỉ che giao diện); bản mới chỉ hiện một dòng nhỏ tự động. `main.zip` thiếu 5 PNG vẫn là giới hạn ghi cho agent trong AGENTS.
- Test giả/mock 208+21+39+36 đạt. Web `ban-web-kiem-tra-his-ai-support` đã đồng bộ lại đúng source 1.8.9 sau sửa nốt (17/17 assets khớp, `chatbot.js` `12b093568bd5`, `chatbot-intents.js` `6eb20b369a0d`; probe giả lập: “duyet bao hiem o dau” Bước 1–2 không mũi tên, Tiếp nhận Bước 1–5, Xét nghiệm Bước 1–2, Cài đặt chỉ Cấu hình hỗ trợ, 0 lỗi console/mạng ngoài). GitHub công khai `his-chatbot` đã đẩy và kiểm tra lại 1.8.9-test (commit code `741cd350f4a482792bcb5ed16b7bc53bca85908b`, xóa `extension/ban-do.html`/`ban-do.js`, đối chiếu 62/62 file text khớp trước commit tài liệu này, `version.json` trên Git là 1.8.9; commit mới nhất xem HEAD); chưa ZIP/Release, `main.zip` thiếu 5 PNG. Ảnh thật 14:02 +07 16/12/2026: Trang chủ, route `/new/his/trang-chu/` khớp route; Tiếp nhận/Highlight thật chưa nghiệm thu, Chrome thật còn 1.8.7.

### Bản 1.8.8-test (16/12/2026) — local/web kiểm tra, chưa ZIP/Git; Mac ZIP còn 1.8.7

- **Bằng chứng thật dẫn tới sửa:** 13:37 +07 ngày 16/12/2026, panel Chrome thật v1.8.7 hiện “Đã kết nối HIS • Trang chủ” và trang đúng Trang chủ (nhận diện Trang chủ đúng lần này), nhưng câu “tiếp nhận khám bệnh” ra thẻ hỏi BHYT hay viện phí/dịch vụ/miễn phí không nút nhánh rõ, có Highlight, rồi chồng Smart Menu “chưa xác định chính xác”. Không ghi tên cơ sở/tài khoản nào vào file.
- **Nguyên nhân chính xác (tái hiện bằng harness trước khi sửa):** `bot22-tiep-nhan-phan-nhanh` là `clarify:true` có nav Tiếp nhận nên `stepIntentResult` cho `status:'ambiguous'` không bước/không nút nhánh; `menuSuggestionsFor` bám mọi `ambiguous/miss` nên gắn thêm gợi ý Tiếp nhận khám bệnh + Khám bệnh.
- **Sửa:** câu Tiếp nhận chung (“tiếp nhận khám bệnh”, “cách tiếp nhận khám bệnh”, “tiếp nhận”, kể cả đăng ký khám/hướng dẫn tiếp nhận cùng mẫu) trả bước chung đã có của `tiep-nhan-moi` + Highlight/Tự mở ngay (`baseIntent`, không chép/bịa bước), nút **Bệnh nhân BHYT** và **Viện phí / dịch vụ / miễn phí** sau bước chung bấm ra đúng ý định nhánh đã có. Smart Menu chỉ còn cho miss/ambiguous thật chưa có ý định/menu rõ: đã có ý định chọn lọc (kể cả clarify XML/BADN/import/xóa lịch), menuPath, FAQ tranh chấp phân hệ, nút thao tác/lỗi, clarify ambiguous cụ thể hoặc nút nhánh thì không gợi ý; clarify của miss kho yếu (vd “xét nghien”) vẫn được Smart Menu thay như trước. Đáp án điều hướng nêu ngắn màn hình hiện tại khi nhận diện chắc chắn (vd “Anh/chị đang ở Trang chủ.”), chưa nhận diện nói rõ, màn hình hệ thống không lộ tên; ghi chú chỉ hiển thị (`screenNote`), không ghép vào text/tin đã đăng ký nên Sao chép/Gửi AI/hàng chờ không mang màn hình hay route.
- **Bổ sung cùng ngày sau ảnh thật thứ hai (13:45 +07, bản 1.8.7 thật):** bấm gợi ý Tiếp nhận khám bệnh chỉ ra đường menu rồi nói chưa có hướng dẫn chi tiết đã xác minh, và chủ dự án chốt cách trả lời phải đúng từng Bước 1, Bước 2, ... Nguyên nhân đường gợi ý: `showMenuSuggestion` chỉ hỏi lại "Hướng dẫn <tên menu>" và đòi `status:'answered'`, nên ý định Tiếp nhận dạng clarify phân nhánh của 1.8.7 bị coi như không có hướng dẫn dù HDSD/ý định Tiếp nhận đã có bước. Nay bấm gợi ý tìm ý định hướng dẫn tương ứng trước qua bảng đường menu đã đối chiếu tay (`MENU_GENERAL_INTENTS`: Tiếp nhận khám bệnh, Khám bệnh, Thu viện phí bệnh nhân, Mở điều trị ngoại trú, hai menu dự trù/hoàn trả liên thông His 4.0) hoặc tên ý định trùng đúng tên menu và nav đúng đường đó (vd Thiết lập khung giờ khám, Tra cứu nhập xuất tồn liên thông, Map thuốc vật tư vào kho trong phiên Admin); cố ý không suy từ nav dùng chung vì một nav có rất nhiều ý định cụ thể và có menu chỉ có ý định hẹp, chọn bừa là chỉ sai thao tác. Chỉ khi không có ý định tương ứng mới xuống kho theo tên, rồi mới nói chưa có hướng dẫn chi tiết và mời hỏi thao tác cụ thể. Mọi bước của ý định/FAQ có bước thật/KB có bước thật nay một chuẩn `Bước 1. ...` mỗi bước một dòng (`numberedSteps`, bỏ `- Bước 1:` và gạch đầu dòng KB); Tiếp nhận đúng 5 bước đã có trong code (Ngoại trú; menu cha Tiếp nhận khám bệnh ▸; menu con Tiếp nhận khám bệnh; Nhập mới (F5) + ô bắt buộc dấu * + yêu cầu khám/phòng + kiểm tra; Lưu (F4)), không bịa thêm. FAQ thẻ "chưa có đủ các bước" không còn che ý định có bước khớp cùng câu (qua đúng cổng phân quyền, nav phải khớp menu chắc chắn khi có); FAQ/KB không bước thật nói rõ không tự viết bước. Sửa kèm pattern `cap-nhat-hanh-chinh`: chữ "chinh" trơ trọi từng khớp "hành chính bệnh nhân" nên tên menu Quản lý thông tin hành chính bị ra bước Sửa. Giới hạn thật: bước trong ý định giữ đúng như đã viết trong code (nhiều ý định gộp đường menu vào Bước 1, chưa tách từng cấp menu như Tiếp nhận); menu không có ý định chung (vd Xét nghiệm, Duyệt bảo hiểm) vẫn chỉ nêu tài liệu không ghi bước chung và mời hỏi thao tác cụ thể, không chọn bừa ý định cụ thể cùng nav.
- Test giả/mock sau sửa: `tests/run-tests.js` **189 đạt, 0 fail**; `tests/test-menu-suggestions.js` **21 đạt**; `tests/test-feedback.js` **39 đạt**; `tests/test-mac-api.js` **36 đạt**. Gồm hồi quy đúng câu trong ảnh, bấm nút gợi ý Tiếp nhận trong stub ra đúng 5 bước, định dạng Bước n. của ý định/FAQ/KB, menu không ý định chung không bịa bước, gợi ý Admin không lọt cho người thường, bấm hai nhánh trong stub, màn hình lạ, khám bệnh/xét nghiệm/duyệt bảo hiểm/thu viện phí không chồng Smart Menu, gói Gửi AI không màn hình/route. Không phải bằng chứng Chrome/HIS thật.
- **Web kiểm tra đã đồng bộ 1.8.8:** web `ban-web-kiem-tra-his-ai-support` đã đồng bộ đúng source 1.8.8 (`chatbot.js` `43b80492d92c`, `chatbot-intents.js` `db3a2eb0a3c4`); probe giả lập: 3 câu Tiếp nhận ra Bước 1–5, không Smart Menu/Đường menu/“chưa có hướng dẫn”, “xét nghien” vẫn có gợi ý và không bịa bước, 0 lỗi console, 0 mạng ngoài. Đây là web giả lập, không chứng minh Chrome/HIS thật. Giới hạn còn lại: nhiều ý định vẫn gộp đường menu vào Bước 1; Xét nghiệm/Duyệt bảo hiểm chưa có ý định chung.
- **Trạng thái bản sao:** local/web kiểm tra 1.8.8-test; Git/ZIP/Mac ZIP còn 1.8.7; Chrome thật vẫn 1.8.7 đã cài, nhận diện Trang chủ đúng, Tiếp nhận/Highlight thật chưa nghiệm thu. Chưa đóng gói/đẩy Git/cài thật 1.8.8; chỉ làm khi chủ dự án yêu cầu.

### Bản 1.8.7-test (16/12/2026) — đã đẩy GitHub his-chatbot, ZIP chỉ-addon đã đóng/chép Mac, chưa Release

- **Smart Menu phương án A cục bộ** (`extension/menu-suggestions.js`): câu ambiguous/miss được gợi ý tối đa 5 menu từ danh sách menu trong code/bản đồ khảo sát một phần được truyền vào (bản đồ còn phần CHƯA CHỐT và khác biệt nhãn/route chưa thống nhất, chưa chứng minh trên HIS thật), không bịa menu ngoài danh sách đó, không ép đủ 5, mỗi gợi ý có lý do ngắn và phân quyền thường/Admin; bấm một mục ra hướng dẫn đã có hoặc vị trí + Highlight/Tự mở (chưa có hướng dẫn chi tiết thì nói rõ, không tự viết bước trong form), có “Không phải các mục trên”. Hàng chờ miss và AI tự chuyển giữ nguyên, không hiện clarify trùng cùng lượt. **Giới hạn thật:** ngưỡng precision-first chưa đo bằng bộ câu vàng, recall cố ý thấp, chỉ 4 cụm đồng nghĩa đã xác minh.
- **Thao tác một bong bóng** (`extension/chatbot.js`): **Sao chép** toàn bộ tin (clipboard lỗi thì hộp chép tay), **Trả lời** trích dẫn một tin (câu nối tiếp dùng đúng menu đã trích), **Gửi AI** chỉ tin đã chọn + yêu cầu qua cổng Admin/popup/lỗi/lâm sàng/cấu hình/hệ thống/nghi nhạy cảm, payload ≤950 ký tự, không lịch sử/route/popup/hồ sơ; AI chưa cấu hình thì báo rõ và không gửi đi đâu. Chọn nhiều tin là V2, chưa làm.
- **Phản hồi mỗi đáp án (Feedback):** 6 loại (Hữu ích/Sai/Chưa đầy đủ/Không tìm thấy nội dung/Gợi ý menu không đúng/Khác), mô tả tùy chọn, xem trước đúng bản đã che rồi mới lưu, Feedback ID ổn định chống trùng (idempotency), hàng chờ riêng `hisFeedbackQueueV1` tối đa 50 trên máy, mục nghi nhạy cảm chỉ ở trên máy, gửi lô chỉ Admin sau xem trước, phản hồi không tự thành kiến thức. Relay **code** (`relay/worker.js`) đã nhận feedback với chỉ một mã đồng bộ chung (`SYNC_CODE` — ai có mã vẫn gọi được relay, quy tắc chỉ Admin gửi chỉ nằm ở addon, không phải xác thực từng người), nhưng relay **chưa triển khai/chưa token**, Google Sheets chưa nối, và hai hàng chờ miss/feedback chưa khử trùng chéo.
- **Quyết định chủ dự án 13:17 +07 ngày 16/12/2026:** phản hồi và câu chưa trả lời đi vào kho riêng **`his-ai-support-private`**, **KHÔNG gom với `his-4.0-admin`** (kho đó là code addon Admin riêng, tách hẳn). Kho `his-ai-support-private` hiện Private; cập nhật 13:20 +07 ngày 16/12/2026: người dùng đã Save cấp quyền, Muse nay đọc được kho này qua connector và đã xác minh kho chỉ có `README.md`. Relay/Cloudflare/token vẫn chưa triển khai nên chưa có phản hồi hay câu chưa trả lời nào tự đồng bộ vào. Tiêu chí relay thật trong Bảng 2 của `AGENTS.md` ghi đích là `his-ai-support-private`, không phải `his-4.0-admin`.
- **Theme Admin hổ phách-đỏ:** chỉ sau Authenticator đúng và phiên 15 phút đang mở mới đổi màu đầu panel/viền/nút chính/badge, kèm chữ `ADMIN` + đếm ngược `MM:SS`; hết hạn/Khóa/đóng panel về màu thường; trước xác thực và trong 5 giây che không đổi màu. Tương phản `#9A3412`/trắng 7.31:1, `#7A1F1F`/trắng 10.28:1, `focus-visible` riêng. Authenticator vẫn chỉ che giao diện, không phải bảo mật thật.
- Dấu chống trùng trong `extension/highlight.js` vẫn là `1.8.6-test-connect` vì đợt này không đổi `highlight.js`.
- Test giả/mock chạy lại sau sửa 16/12/2026: `tests/run-tests.js` **173 đạt, 0 fail**; `tests/test-menu-suggestions.js` **21 đạt**; `tests/test-feedback.js` **39 đạt**; `tests/test-mac-api.js` **36 đạt**. Là test giả/mock (relay thử với GitHub giả trong bộ nhớ), không phải bằng chứng Chrome/HIS/API/relay thật.
- Trạng thái bản sao khi viết mục này: **local 1.8.7-test**; web giả lập đã đồng bộ 1.8.7 và probe bấm thật 22/22 đạt (gợi ý menu, Sao chép/Trả lời/Gửi AI khóa/Phản hồi, 0 lỗi console, 0 mạng ngoài; phiên Admin trên web không lái được mà không tạo cửa sau nên theme Admin chỉ kiểm tĩnh + test giả); **GitHub `his-chatbot` đẩy 1.8.7-test trong chính commit chứa file này** (mã commit xem HEAD); ZIP chỉ-addon 1.8.7 đã đóng/chép Mac (`HIS-AI-1.8.7.zip`, 24 file, 817.506 byte), chưa Release; Chrome thật lần cuối xác nhận 1.8.3; kho riêng `his-ai-support-private` Private, 13:20 +07 ngày 16/12/2026 Muse đã đọc được qua connector và xác minh chỉ có `README.md`, relay/Cloudflare/token vẫn chưa triển khai; API Mac 0.1.2-test code đã chép, tiến trình cũ từng chiếm cổng 8787, Gemini từng timeout/Groq chưa cấu hình. Kiểm kê hiện có/chưa có và việc tiếp theo: xem `AGENTS.md`.

### Bản 1.8.6-test (16/12/2026) — lịch sử; đã lên GitHub cùng commit 1.8.7

- **Thông báo bản mới chỉ một dòng:** có bản mới hơn thì ngay dưới tiêu đề chat chỉ hiện dòng chú ý nhỏ "Đã có phiên bản tối ưu mới [mã phiên bản]" + nút **Tải về**. Bỏ banner dài, hướng dẫn, notes kỹ thuật, meta tự hiện, bong bóng chat và cơ chế "Để sau"/bỏ qua chặn thông báo.
- Bấm **Tải về** mới mở hộp "Giới thiệu phiên bản mới [mã]": tính năng nổi bật từ trường `highlights` (mảng chuỗi ngắn, tối đa 6 mục/160 chữ, bỏ thẻ HTML, hiện bằng `textContent`) trong `version.json`; thiếu/rỗng thì ghi đúng "Bản cập nhật mới tối ưu trải nghiệm." Notes kỹ thuật không hiện cho người dùng thường. Hộp có **Tải** (mở `zipUrl` HTTPS đã kiểm tra ở tab mới, `noopener`) và **Hủy** (đóng hộp, dòng chú ý vẫn còn).
- **Tần suất/cache:** gọi mạng tự động vẫn tối đa 1 lần/24 giờ (`hisUpdateLastCheckAt`), nhưng bản mới đã biết được cache trong `chrome.storage.local` (`hisUpdateKnownVersion`: chỉ version/zipUrl/highlights/publishedAt) nên dòng chú ý hiện ngay khi mở panel dù chưa tới hạn; cache hỏng/bằng/cũ hơn bản đang dùng thì không hiện và bị dọn. (1.8.9 bỏ mục Cập nhật/Kiểm tra ngay khỏi Cài đặt.)
- **GIỚI HẠN THẬT của nút Tải:** `zipUrl` hiện trỏ `main.zip` của kho `his-chatbot`, mà kho không có 5 PNG logo/icon nên người dùng thường tải về **chưa cài được ngay** (phải chạy script khôi phục PNG trước). Đề xuất đợt sau: ZIP chỉ-addon đính kèm Release khi chủ dự án yêu cầu; đợt này không tự tạo Release/ZIP.
- Test giả/mock 16/12/2026: `tests/run-tests.js` **142 đạt, 0 fail**; `tests/test-mac-api.js` **36 đạt, 0 fail**. Là test giả/stub, chưa thử Chrome/HIS thật.
- Trạng thái bản sao khi viết mục này: **local 1.8.6-test**; web kiểm tra sẽ đồng bộ sau (chưa xác nhận trong đợt code này); lúc đó GitHub `his-chatbot` còn 1.8.5-test (`ad0a611`); nay 1.8.6 đã lên GitHub cùng commit 1.8.7 `58ea419c362acb4f93f3f23e5a5e123f1d237309`.

### Bản 1.8.5-test (16/12/2026) — lịch sử; GitHub nay đã 1.8.7-test

Logo HIS CHAT mới chủ dự án gửi: icon Chrome cắt phần biểu tượng (robot + dấu thập, bỏ chữ để icon nhỏ còn nhìn ra), `logo.png` 512×512 đầy đủ có chữ. Kèm `assets/logo-base64.json` + `scripts/tao-logo-png.js` (Node stdlib) và test khôi phục trong thư mục tạm, để agent kéo repo về không còn mất logo. Không đổi hành vi nghiệp vụ so với 1.8.4; test giả/mock **127 + 36 đạt**.

### Bản 1.8.4-test (16/12/2026)

Kiến trúc: kho trên máy trả lời trước; câu kho chưa có (miss thật, đủ điều kiện) ghi hàng chờ trên máy **trước**, rồi tự chuyển AI đã cấu hình (API Mac: Gemini chính, Groq dự phòng), không hộp xác nhận; popup lỗi chỉ cục bộ; Highlight/Tự mở chỉ menu; Admin Authenticator chỉ che giao diện, source công khai đọc được; kho riêng `his-ai-support-private` có tồn tại nhưng relay Cloudflare chưa triển khai/chưa token nên hàng chờ vẫn trên máy.

- 1.8.3-test: bỏ hộp "Gửi lần này", nhận diện màn hình ở đầu panel, popup lỗi mặc định tự đọc cục bộ, miss ghi hàng chờ trước AI. Cài thật 15/12/2026 vẫn "Chưa nhận diện màn hình" ở Tiếp nhận.
- 1.8.4-test: nhận diện chịu route khác tiền tố, thêm tab Tiếp nhận, dự phòng menu/tab đang chọn, Screen Intelligence hiện route an toàn + cách khớp, chờ nạp cài đặt AI, AI chưa cấu hình thì báo rõ.
- Test giả/mock chạy lại 16/12/2026: `tests/run-tests.js` **126 đạt, 0 fail**; `tests/test-mac-api.js` **36 đạt, 0 fail**. Không phải bằng chứng HIS thật.
- **Chưa chứng minh thật:** nhận diện màn hình 1.8.4, tam giác Highlight/Tự mở, popup thật, Gemini trả lời thật (log thật `gemini=timeout`, Groq chưa cấu hình; sáng 16/12 API cũ còn chiếm cổng 8787), máy khác/HTTPS, relay kho riêng. Việc tiếp theo và quy tắc: xem `AGENTS.md`.

### Bản 1.8.2-test (15/12/2026) — gói cài thử API Mac, CHƯA phát hành

Chủ dự án yêu cầu đóng gói để cài thử API. Bản này gồm các sửa sau gói 1.8.1: chào/cảm ơn/ok/tạm biệt đứng một mình; một cửa gửi chống Enter của bộ gõ tiếng Việt/phím lặp/trùng kích hoạt; không thẻ “chưa rõ” thừa; thanh điều hướng thành công tự tắt sau 2 giây; lựa chọn **API HIS trên Mac của tôi**. Khi lưu endpoint localhost, addon xin đúng mẫu quyền `http://127.0.0.1/*` đã khai trong manifest (không gắn cổng vào mẫu quyền; URL gọi vẫn `http://127.0.0.1:8787/v1/chat`). ZIP chỉ addon là `HIS-AI-1.8.2.zip`, thư mục `HIS-AI/`. Chưa đẩy GitHub; API trên Mac đã hiện health thật, nhưng bản addon này chưa được cài/thử Gemini/Groq thật khi đóng gói.

### Bản 1.8.1-test (15/12/2026) — bản sửa sau lần thử Chrome/HIS thật đầu tiên, CHƯA phát hành

Đợt sửa này lúc đầu giữ nguyên số 1.8.0-test nên không phân biệt được với bản cũ; nay nâng lên **1.8.1-test** (manifest `1.8.1` / `1.8.1-test`), chỉ đổi số phiên bản so với gói sửa đó, không đổi hành vi khác. Lịch sử 1.8.0-test giữ ở mục dưới.

- **Tự kết nối trang HIS (15/12/2026, sau lần thử Chrome/HIS thật đầu tiên):** người dùng đã Load unpacked và thử một phần — panel nhận tab HIS, nút Highlight trong chatbox hiện, nhưng tam giác trên menu không hiện và bot không đọc được Trang chủ. Nay thêm quyền `scripting` (host HIS `https://*.vnpthis.vn/*` giữ nguyên): trước Highlight/đọc màn hình addon ping content script, không phản hồi thì tiêm lại `highlight.js` vào đúng tab HIS một lần (từng phần tự đánh dấu, không chạy trùng) rồi gửi lại; tiêm vẫn lỗi thì báo rõ bằng chữ lớn, **không tự reload tab**. Đầu panel phân biệt “Đã kết nối trang HIS” / “Có tab HIS nhưng chưa kết nối” / chưa có tab; content script vắng vẫn nhận diện màn hình bằng route sạch từ `tab.url` (bỏ query/hash/định danh), kể cả Trang chủ. Bỏ chữ cứng “đang ở màn hình Tiếp nhận” trong bot22 (rà toàn bộ bot22, chỉ còn câu điều kiện “Nếu…”); câu một từ mơ hồ như “nhận” hỏi lại kèm lựa chọn có Highlight, không xuống thẻ kho chung; `hasSubmenu()` nhận thêm ▼/▾ và icon chữ Material phổ biến. Selector trên HIS thật **chưa được chứng minh** sau sửa — cần người dùng cài lại và thử.
- **Logo mới (15/12/2026):** robot y tế trên chữ H, nền xanh dương, từ ảnh chủ dự án gửi; cắt vuông quanh họa tiết, bỏ vùng trống thừa và dấu sao nhỏ góc dưới phải; `logo.png` 512×512, icon 16/32/48/128 đúng kích thước, manifest trỏ đủ.
- **ZIP cài đặt chỉ chứa addon:** `his-4.0-chatbox-support-v1.8.1-test-addon.zip` chỉ có file chạy của addon (gồm bản đồ menu trong addon), `manifest.json` ở gốc thư mục giải nén để Load unpacked ngay; không kèm `docs/`, `relay/`, `tests/` hay README dự án. Source đầy đủ vẫn ở thư mục dự án.
- **Test trong gói:** `tests/run-tests.js` (chạy `node tests/run-tests.js`), dữ liệu giả/stub, fetch toàn cục bị chặn — đợt này **74 đạt, 0 fail** (thêm ping fail → tiêm → gửi lại, tiêm fail báo rõ, trạng thái ba mức, route Trang chủ dự phòng, bot22 không chữ cứng, câu ngắn). Test stub không chứng minh Highlight chạy trên DOM HIS thật, selector menu/popup/form thật, hay Chrome thật.
- **Sửa sau khi đóng gói 1.8.1, đang thử trên web (15/12/2026 tối):** chủ dự án chốt đồng bộ web kiểm tra trước, chỉ đóng gói khi yêu cầu, nên các sửa sau đây đã vào source và bản web nhưng **chưa có ZIP mới và chưa nâng số phiên bản** — khi đóng gói phải nâng số để phân biệt: chào/cảm ơn/ok/tạm biệt đứng một mình trả lời ngắn, không thẻ “chưa rõ”; một cửa gửi duy nhất chặn Enter khi bộ gõ tiếng Việt đang composition, phím lặp và trùng kích hoạt trong 600 ms (nghi phạm lặp bong bóng, chưa tái hiện bằng bộ gõ thật trên Mac); câu trả lời được rồi dừng, không thêm thẻ “chưa rõ” thừa; thanh điều hướng “Đã tới chức năng cần mở” tự tắt sau khoảng 2 giây, nút Đóng tắt ngay, lỗi giữ lại để đọc. Test giả sau đợt này **81 đạt** và lái thử web giả lập đạt các ca trên; người dùng chưa xác nhận trên màn hình của mình, tam giác Highlight trên HIS thật vẫn chưa xác nhận.

- **API HIS trên Mac, bản thử localhost (15/12/2026 tối):** chủ dự án chọn Mac gọi Gemini chính, Groq dự phòng. Kho trong addon trả trước; lựa chọn `API HIS trên Mac của tôi` chỉ mở xem trước cho `miss` thật của người dùng thường, không câu mẫu/error/Admin/blocked/restricted/hệ thống/lâm sàng/nhạy cảm, xác nhận từng lần và payload chỉ `version + question` (không route/popup/ô/menu/hồ sơ). `mac-api/server.js` dùng Node stdlib, bắt buộc loopback, khóa truy cập riêng, giới hạn body/câu/tốc độ/đồng thời/timeout, kiểm tra lại chủ đề và dữ liệu nhạy cảm, không log câu/đáp án/khóa/IP; Gemini lỗi/429/timeout/rỗng mới sang Groq, cả hai lỗi thì addon giữ hàng chờ. Đáp án AI luôn `menuPath=null` trong bản thử vì chưa có ánh xạ menu đã xác minh. Test mock `tests/test-mac-api.js` **25 đạt**, hồi quy `tests/run-tests.js` **85 đạt**. Chưa có khóa thật, chưa gọi Gemini/Groq thật, chưa HTTPS/tunnel/máy nhân viên, Mac phải bật và cửa sổ API phải mở; chưa đóng ZIP addon hay đẩy GitHub trong đợt này.

### Bản 1.8.0-test (15/12/2026) — sửa Highlight + hàng chờ câu chưa trả lời, CHƯA phát hành

Nền là bản 1.7.0 trên GitHub (commit `605cfe34994ae7e875808ae035e565e75cbec293`); hàng chờ câu chưa trả lời và `relay/` ghép tay từ bản 1.4.2 local (bản 1.4.2 đó chưa từng lên GitHub). Bản này **chưa đẩy GitHub, chưa triển khai Cloudflare**; người dùng đã Load unpacked và thử một phần trên Chrome/HIS thật ngày 15/12/2026 (xem bản sửa 1.8.1-test ở trên), còn kiểm thử tự động dưới đây là dữ liệu giả/stub.

- **Highlight không còn bị nuốt:** FAQ và học liệu (chỉ Admin) thừa hưởng đường menu đã xác minh của ý định khớp; lối tắt khám bệnh có menu/route Khám bệnh; kho dự phòng chỉ gắn menu khi câu hỏi khớp đủ tên chức năng (mơ hồ thì không nút, không đoán); chức năng dùng chung chỉ có nút khi câu có ngữ cảnh khám/điều trị ngoại trú; đang ở đúng màn hình vẫn giữ nút Highlight/Tự mở; Highlight và Tự mở tìm tab HIS giống nhau, không gửi sang tab không phải HIS.
- **FAQ, số thật đo lại bằng test:** 946 mục thô; 925 lập chỉ mục (bỏ FAQ-001..021); **857 tới được bằng khóa duy nhất** (cách hỏi hoặc tiêu đề đầy đủ); **68 còn trùng cả tiêu đề** nên chưa tới được riêng lẻ. Cách hỏi tranh chấp nhiều phân hệ thì hỏi chọn đúng phân hệ, không chọn bừa. **Không tuyên bố 2.839 cách hỏi hay 22 ca BOT đạt**: đó là tuyên bố của bản 1.7.0, kho không có test chứng minh và đợt này không chạy lại toàn bộ.
- **Cổng audience trước mọi kho:** người thường không nhận nội dung cấu hình/Admin qua FAQ, kho, ý định, học liệu hay lối tắt; học liệu dạy tay/file và file xuất góp ý chỉ trong phiên Admin (dữ liệu đã lưu giữ nguyên). API key chỉ thuộc đúng một nhà cung cấp (tùy chỉnh: đúng một endpoint), đổi nơi mà không nhập key mới thì key cũ bị bỏ. `recordFeedback` ghi đúng mảng góp ý, không chạm học liệu.
- **Đọc màn hình hẹp lại:** bỏ đọc chữ toàn trang/dòng bệnh nhân; phân tích mặc định chỉ route đã sạch/module, đếm cấu trúc hay biểu tượng trạng thái chỉ khi người dùng xin rõ; Highlight ô bắt buộc trên form **mặc định tắt**, có công tắc trong Cài đặt. 5 file PNG biểu tượng là file thật; bản đồ menu lọc phần cấu hình khỏi giao diện xem (file gốc vẫn trong gói — chỉ che giao diện).
- **Hàng chờ câu chưa trả lời** (`extension/unanswered.js`): chỉ câu `miss` thật vào hàng chờ trên chính máy; `blocked`/`ambiguous`/`answered`, câu mẫu, phiên Admin, cấu hình/hệ thống, bí mật và popup tự thấy không ghi. Câu được che dữ liệu nhạy cảm, khử trùng, tối đa 200 mục; câu nghi nhạy cảm không gửi đồng bộ được. Chưa cấu hình trung gian thì addon không gọi mạng; chỉ Admin cấu hình, xem trước đúng lô và xác nhận mới gửi. Kho riêng đi kèm là `his-ai-support-private` (Private; theo bản ghi cũ mới có README, chưa có câu hỏi); trung gian Cloudflare trong `relay/` **chưa triển khai, chưa có token/mã thật**.
- **Che giao diện Admin không phải bảo mật thật:** Authenticator chỉ khóa giao diện trên máy này; tài liệu Admin vẫn dạng rõ trong source/gói, ai có file đều đọc được. Không đưa mật khẩu/token/CCCD/dữ liệu bệnh nhân thật vào gói.
- **Nhịp phản hồi (15/12/2026):** gửi câu hỏi là hiện “Đang suy nghĩ…” với ba chấm động nhẹ (tắt animation khi `prefers-reduced-motion`); xử lý chạy ngay, câu trả lời cục bộ hiện sau khoảng 1,5 giây kể từ tin nhắn hỏi, việc lâu hơn (đọc lỗi màn hình, AI ngoài) giữ chỉ báo tới khi xong và không cộng thêm thời gian chờ. Một chỉ báo cho hàng lượt hỏi, tự gỡ khi trả lời, gửi liên tiếp không mất/đảo thứ tự; luồng che Admin đi cùng nhịp này, Authenticator vẫn khoảng 5 giây sau tin nhắn.

### Bản 1.4.2 (15/12/2026)

- Nạp HDSD DMS VNPT HIS 4.0 UM 1.0.0 (tài liệu Word 141 MB chuyển Markdown bằng MarkItDown): nguồn sạch `docs/HDSD-DMS-VNPT-HIS4.0-UM-1.0.0.md`, thêm 489 mục chức năng vào kho kiến thức dự phòng (tổng 1.014 mục), bỏ ảnh chụp màn hình và các mục cấu hình nghiệp vụ. Chưa kiểm chứng Chrome/HIS thật.

### Bản 1.4.3 (15/12/2026)

- Phân biệt rõ hướng dẫn người dùng và cấu hình trong HDSD DMS UM 1.0.0: 399 mục gắn `audience=user`, 90 mục Quản trị hệ thống/Danh mục/cấu hình gắn `audience=admin`, chỉ trả lời khi Admin Authenticator đang mở; người thường không thấy các mục cấu hình.

### Bản 1.4.4 (15/12/2026)

- Biểu tượng trạng thái bệnh nhân trong chat: 🔴 Chờ khám, 🟠 Đang khám, 🟢 Kết thúc khám, 🚩 Chưa thực hiện CLS, 🟧 Đang thực hiện CLS, 🟩 Đã thực hiện CLS, 🔵 BN ưu tiên, 🔴 BN cấp cứu. Hỏi "trạng thái bệnh nhân" để chatbot nhận biết và đếm biểu tượng trên màn hình danh sách hiện tại (chỉ đếm, không đọc thông tin bệnh nhân).

### Bản 1.4.5 (15/12/2026)

- Cập nhật logo robot HIS 4.0 (icon16/32/48/128) cho thẻ extension, biểu tượng thanh công cụ, header khung chat và bong bóng nổi.

### Bản 1.4.6 (15/12/2026)

- Sửa lỗi không thấy menu cấp 1 "Ngoại trú" trên thanh ngang: tìm menu cả ngoài vùng nav ở dải trên cùng, trùng tên thì chọn mục trên cùng/trái nhất.

### Bản 1.4.7 (15/12/2026)

- Quét trực tiếp dải menu trên cùng theo chữ hiển thị để nhận diện menu cấp 1 khi bộ lọc vùng nav không khớp.

### Bản 1.4.8 (15/12/2026)

- Nhận diện menu con trong dropdown đang mở theo nhãn bản đồ menu, phân biệt menu cha có mũi tên và mục lá trùng tên.

### Bản 1.4.9 (15/12/2026)

- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y" để phân biệt với các bước hướng dẫn thao tác.

### Bản 1.5.0 (15/12/2026)

- Đọc hiểu từ viết tắt (BN, CLS, BHYT, BHXH, HĐĐT, BADN, KSK, KCB, CDHA, TDCN, HSBA, EMR...) và câu hỏi không dấu.
- Ghi nhận câu trả lời chưa đúng khi bấm "Không phải..."; xuất file góp ý trong Cài đặt để nạp kho `docs/FEEDBACK.md` trên Git.
- Tiến trình chỉ đường ghi rõ "Điều hướng menu x/y", tách khỏi bước hướng dẫn thao tác.

### Bản 1.5.1 (15/12/2026)

- Câu hỏi chưa rõ: chatbot hỏi lại, đưa tối đa 3 mục gần nhất để người dùng bấm chọn đúng hướng dẫn cần thiết.

### Bản 1.5.2 (15/12/2026)

- Hiểu câu nối tiếp "rồi thao tác khám bệnh ntn" sau tiếp nhận; câu mơ hồ thì hỏi lại chọn phần cần hướng dẫn.

### Bản 1.5.3 (15/12/2026)

- Tới đúng chức năng thì thông báo điều hướng tự đóng sau 1,5 giây.

### Bản 1.5.5 (15/12/2026)

- Nút Lưu bước tiếp theo highlight ngay cùng các ô nhập, không đợi nhập hết.

### Bản 1.5.6 (15/12/2026)

- Admin dạy kiến thức bằng lệnh "Học: [câu hỏi] => [câu trả lời]", dùng ngay trên máy, xuất file đồng bộ Git.

### Bản 1.5.7 (15/12/2026)

- Chế độ Admin hiện nút + cạnh khung chat để thêm file học liệu, xuất kèm file góp ý nạp Git.

### Bản 1.5.8 (15/12/2026)

- Chatbot tự tìm trong học liệu Admin đã thêm và trích dòng liên quan; học liệu phức tạp vẫn cần agent phân tích nạp kho Git.

### Bản 1.6.0 (15/12/2026)

- Vào đúng form menu tự tắt, highlight form nhập, nút Lưu kèm dấu !.

### Bản 1.6.1 (15/12/2026)

- Highlight ô nhập dấu * màu vàng, dấu ! cùng tông vàng.

### Bản 1.7.0 (15/12/2026)

- Nạp toàn bộ ngân hàng FAQ **946 mục** (`extension/chatbot-faq.js`, nguồn sạch `docs/NGAN-HANG-FAQ-CHATBOT.md`): 2.839 cách hỏi có dấu/không dấu/viết tắt trong dữ liệu (nhiều cách hỏi trùng nhau giữa các mục, xem số thật ở 1.8.0-test); 821 FAQ người dùng cuối trả lời theo HDSD kèm ranh giới không suy diễn và nguồn, 125 FAQ cấu hình/danh mục/quản trị chỉ mở trong Admin Authenticator, người thường bị từ chối lịch sự. Các bước dạng “1) …; 2) …” được trình bày gạch đầu dòng “- Bước 1: …”. Tuyên bố gốc của bản này là đã kiểm thử offline toàn bộ 2.839 cách hỏi + 22 ca BOT, nhưng kho không có test đi kèm và tuyên bố đó chưa được xác minh độc lập; số tới được thật đo lại ở mục 1.8.0-test trên.

### Bản 1.6.9 (15/12/2026)

- Nạp ngân hàng FAQ 21 mục (FAQ-001..021) và kịch bản hội thoại BOT-01..22 vào bot: phân nhánh tiếp nhận BHYT/viện phí, thẻ BHYT sai/hết hạn (không suy diễn chặn lưu), thiếu ngày sinh, trùng CCCD/tên, gọi lại STT, khám lâm sàng/cân nặng/BMI, chỉ định CLS tại tiếp nhận, thanh toán/không tìm thấy bệnh nhân, đổi công khám đã thanh toán, đồng bộ EMR, báo cáo xuất nhập tồn, heading thiếu bước thì nêu giới hạn và đề nghị BA bổ sung. Hiểu cách hỏi có dấu/không dấu/viết tắt (hd, bn, dv, ko, bc, stt...). Nguồn sạch: `docs/NGAN-HANG-FAQ-CHATBOT.md`, `docs/KICH-BAN-HOI-THOAI-BOT22.md`.

### Bản 1.6.8 (15/12/2026)

- Gạch đầu dòng mỗi bước hướng dẫn theo mẫu “- Bước 1: …”, “- Bước 2: …”.

### Bản 1.6.7 (15/12/2026)

- Kiểm thử offline 2.924 câu hỏi (4 dạng gợi ý × 731 chức năng): bổ sung chặn nội dung danh mục, quản lý nhân viên, quản lý kinh doanh, thiết lập đơn vị cho người dùng thường (chỉ mở trong Admin Authenticator); tăng tốc tra cứu kho kiến thức bằng cache bản không dấu.

### Bản 1.6.7 (15/12/2026)

- Chấm đầu dòng mỗi bước hướng dẫn: “• Bước 1: …”, “• Bước 2: …”.
- Tăng tốc trả lời bằng cache bản không dấu của kho kiến thức.

### Bản 1.6.6 (15/12/2026)

- “Chỗ này bị sai, chỉ tôi cách sửa”: bot đọc trực tiếp màn hình HIS đang mở trên máy người dùng — chức năng hiện tại, popup lỗi, trường bị đánh dấu sai, ô đang nhập — rồi chỉ cách sửa tại chỗ, không xin ảnh chụp.

### Bản 1.6.5 (15/12/2026)

- Học 4 dạng câu hỏi gợi ý trong bộ kiểm thử: “Hướng dẫn tôi X”, “Tôi làm X thế nào?”, “Chức năng X ở đâu?” đều hiểu là hỏi hướng dẫn chức năng X; “Chỗ này bị sai, chỉ tôi cách sửa” thì hỏi lại màn hình/ảnh lỗi thay vì đoán.

### Bản 1.6.4 (15/12/2026)

- Hỏi “khám bệnh / khám bệnh ngoại trú thì sao” trả hướng dẫn khám bệnh từng bước (vào menu, chọn bệnh nhân chờ khám, khám lâm sàng, chỉ định CLS/kê đơn, xử trí và Lưu) kèm nút chỉ đường, thay vì mục danh sách chờ khám/màn hình LCD.
- Trình bày câu trả lời từ HDSD DMS sạch hơn: bỏ ký hiệu #### và bảng thành phần, trích đúng Mô tả tóm tắt, Đường dẫn và Các bước thực hiện.

### Bản 1.6.3 (15/12/2026)

- Sửa lỗi cây menu không đóng sau khi điều hướng tới form: dừng vòng hover giữ menu mở, nhả hover/focus khỏi menu cha, gửi Escape và bấm ra vùng trống để đóng dropdown; highlight ô bắt buộc và nút Lưu giữ nguyên.

### Bản 1.6.2 (15/12/2026)

- Highlight đồng bộ màu vàng, viền ôm trọn nút menu, ô nhập và nút Lưu.

## 1. Mục tiêu và phạm vi

HIS AI Support là addon Chrome hỗ trợ nhân viên sử dụng VNPT HIS 4.0 bằng câu trả lời tiếng Việt ngắn, theo từng thao tác. Addon chỉ hướng dẫn và điều hướng menu; không tự thực hiện nghiệp vụ, không tư vấn hay quyết định lâm sàng.

Nguyên tắc trả lời:

- 3–7 bước, mỗi bước một thao tác rõ ràng; không đưa cả đoạn tài liệu dài.
- Dùng đúng tên menu, tab, ô và nút đã có bằng chứng.
- Không thấy hoặc không chắc thì nói rõ giới hạn, không bịa đường menu, route, nút hay nguyên nhân lỗi.
- Hiểu câu không dấu, viết tắt `BN` và sai chính tả nhẹ trong phạm vi đã kiểm thử giả.

Ngoài phạm vi người dùng cuối: quản trị tài khoản/phân quyền, cấu hình hệ thống (chỉ mở trong chế độ Admin Authenticator đang thử, xem mục 2), tự lưu/xóa/duyệt/in/gửi/ký, tự nhập hồ sơ, quyết định điều trị.

## 2. Trạng thái thật của dự án

### Bản 1.4.1 (15/12/2026)

- Luồng lỗi đối chiếu route đã che định danh (`:id`) với bản đồ menu: lá dài nhất khớp đúng từng segment, màn hình con sau lá vẫn nhận đúng lá, `:id` trong phần lá thì không đoán; nhiều lá dùng chung route chỉ nêu đường chung chắc chắn. Menu cấu hình/quản trị chỉ nêu khi Admin đang mở; người thường chỉ thấy "một màn hình hệ thống". Không thấy popup vẫn nêu menu nếu đọc được.
- Content script nhớ tạm trong bộ nhớ trang nhãn đã scrub của ô nhập focus gần nhất (bỏ password/hidden/nút/file/checkbox/radio), vì bấm sang side panel có thể mất focus. Câu lỗi hiển thị "Ô đang nhập" hoặc "Ô đang nhập gần nhất" kèm bắt buộc nếu chắc; tuyệt đối không giá trị, không vị trí ký tự, không lưu lâu dài, không gửi AI. Popup chưa khớp kho mới thử lại với chức năng + nhãn trường và chỉ nhận ý định chọn lọc. Chưa kiểm chứng Chrome/HIS thật.

### Bản 1.4.0 (15/12/2026)

- Số liệu runtime: 249 ý định thường, 50 ý định Admin, 36 mục chọn lọc, 525 mục kho dự phòng, 101 menu thường + 87 menu Admin, 1.077 mã thông báo MSG (108 mã tài liệu không ghi nội dung), 927 tham số thuộc 27 nhóm (chỉ Admin), 587 câu vàng thường. Dữ liệu MSG/tham số ở `extension/chatbot-data.js`; nguồn sạch từng tài liệu ở `docs/`.
- Phạm vi đợt này: Admin che 5 giây (chỉ tên Admin đứng một mình, bot nói chưa hiểu, khoảng 5 giây sau hiện Authenticator; mỗi máy QR riêng, **không có kho mã hóa** — chủ dự án đã hủy), Dashboard động, CV BHXH, H006 Điều trị ngoại trú, H005 Khám bệnh, H013/H014 Cận lâm sàng/PACS, cấu hình cơ bản HMIS đã làm sạch (chỉ Admin), Liên thông dược Trạm–Điểm trạm.
- Kho cũ đã làm sạch: bỏ 7 mục liên thông trạm trùng, 1 mục chứa giá trị giống xác thực, 11 link chia sẻ ngoài và 4 mục rỗng (stub).
- Giới hạn: chưa kiểm chứng trên Chrome/HIS thật; form chi tiết theo tài liệu HDSD, chưa đối chiếu hồ sơ giả; bản đồ menu đã công khai trong kho này; chế độ Admin chỉ che giao diện trên máy đó, không phải bảo mật thật (dữ liệu Admin dạng rõ vẫn trong source).

### Đã làm trong code

- Chrome Manifest V3, Side Panel và nút chat nổi trên `https://*.vnpthis.vn/*`.
- 249 ý định người dùng thường (gồm phần trước 1.4.0): 19 CV BHXH (ICD Thông tư 06, Đối tượng KCB QĐ 3276, Mã loại KCB QĐ 1804, BNCCT, Giấy ra viện/Tóm tắt HSBA, Check-in và XML1–XML14 QĐ 3556; `docs/HUONG-DAN-CV-BHXH.md`), 4 xem Dashboard động (mở/xem, chọn kỳ, Làm mới, Toàn màn hình/Thu nhỏ), 56 Tiếp nhận/tình huống liên quan, 9 Bệnh án dài ngày (BADN) và 23 Cập nhật dữ liệu XML sau duyệt bảo hiểm (quy trình 8 phần + FAQ 30 câu, `docs/QUY-TRINH-CAP-NHAT-XML-SAU-DUYET-BAO-HIEM.md` và `docs/FAQ-CAP-NHAT-DU-LIEU-XML.md`; điều hướng chỉ tới Viện phí và bảo hiểm → Duyệt bảo hiểm đã xác minh, không chọn hồ sơ, không bấm Cập nhật XML/Sửa/Lưu/gửi BHXH; khôi phục đã lưu sai, sửa sau gửi BHXH, mở khóa cột, cấp quyền và lỗi hệ thống trả lời đúng giới hạn tài liệu). BADN từ `docs/QUY-TRINH-BENH-AN-DAI-NGAY.md` — tạo mới, liên kết lần tái khám, gỡ lần khám gắn nhầm, đóng, bàn giao cuối năm, không thấy nút Mở BADN, hỏi mơ hồ và thao tác ngoài tài liệu. Thao tác BADN không có trong tài liệu (ví dụ xóa BADN, sửa ngày đã đóng) trả lời chưa có trong Knowledge Base; gỡ lần khám không biến thành xóa. Điều hướng BADN chỉ tới menu đã xác minh Ngoại trú → Khám bệnh; addon không chọn bệnh nhân, không bấm Mở BADN/Lưu/Đồng ý/Đóng/Ký.
- Kho kiến thức dự phòng 525 mục và bản đồ điều hướng cũ 101 chức năng.
- Highlight từng cấp menu với tam giác vàng dấu `!`; Tự mở chỉ bấm vùng menu/điều hướng.
- Xử lý menu cha-con trùng tên: cấp sau chỉ tìm trong menu con cấp trước mở ra; mơ hồ thì dừng, không bấm đoán, không đổi URL dự phòng.
- Timeline `1/3 → 2/3 → 3/3`; nhịp Chậm 750+400 ms, Vừa 450+200 ms, Nhanh 250+120 ms mỗi cấp.
- Tự phân loại câu hướng dẫn thao tác và câu xử lý lỗi; chỉ hỏi lại khi mơ hồ.
- Khi người dùng nhắn lỗi mới đọc ngữ cảnh lỗi hẹp: popup/alert/toast đang hiện, thông báo kiểm tra dữ liệu, nhãn trường lỗi, tên màn hình và route đã làm sạch.
- AI tùy chọn, mặc định tắt; mọi lần gửi phải xem trước, sửa được và xác nhận từng lần. Popup không tự gửi AI.
- (Lịch sử; 1.8.9 đã bỏ mục Bản đồ menu khỏi Cài đặt, giữ file/dữ liệu menu.)
- Kiểm tra `version.json` trên GitHub, so sánh phiên bản, báo bản mới và cho tải ZIP. Chrome ngoài Web Store **không tự cài** bản mới.

### Chế độ Admin Authenticator (đang thử, phát hành trong 1.4.0)

- Luồng chủ dự án chốt lại 14/12/2026, thay luồng hỏi tên cũ: chỉ khi tin nhắn là đúng một trong hai tên Admin đã chốt đứng một mình (source chỉ lưu bản băm SHA-256 của tên đã chuẩn hóa trong `admin-auth.js`, kiểm tra bằng `crypto.subtle`; không phân biệt hoa thường/khoảng trắng thừa, không chấp nhận tiền tố hay câu dài chứa tên), chatbox trả lời ngay “Dường như tôi chưa hiểu câu hỏi của bạn.” rồi khoảng 5 giây sau mới hiện một thẻ Authenticator hoặc trạng thái tạm khóa. Chỉ một timer/thẻ được chờ; nhắn lặp, tin khác trong lúc chờ hoặc Admin đang mở không tạo thẻ thứ hai. Câu xưng Admin và biến thể cũ được xử lý như câu thường, không hỏi tên hay lộ cách mở.
- TOTP chuẩn Google/Microsoft Authenticator, tự chứa, không gọi mạng: lần đầu sinh secret bằng `crypto` trên máy, hiện QR `otpauth` vẽ cục bộ (`vendor-qr.js`) + khóa nhập tay; mã 6 số đúng mới lưu secret vào `chrome.storage.local`. Lần sau chỉ nhập mã. Mã chấp nhận ±1 chu kỳ 30 giây; sai 5 lần tạm khóa 5 phút.
- Phiên Admin 15 phút, chỉ ở bộ nhớ panel (không lưu qua lần mở lại), có badge và nút Khóa Admin, hết hạn tự khóa.
- Khi Admin đang mở: bỏ chặn cấu hình/tham số/phân quyền/hệ thống/quản trị trên dữ liệu hiện có, thêm 87 menu Danh mục/Cấu hình/Quản trị hệ thống từ bản đồ Phần G/H (42 mục Danh mục chung/dược chỉ có tên; Quản lý thông báo chưa thấy route riêng) và ý định Cấu hình cổng BHXH đã làm sạch — chỉ tên cấu hình cha/trường, không giá trị tài khoản, mật khẩu, họ tên, CCCD hay id thật. Câu trả lời kho vẫn che giá trị bí mật nếu có, và câu hỏi cấu hình không bao giờ được gửi AI ngoài. Người dùng thường giữ nguyên chặn như cũ.
- Dashboard động (HDSD 1.0 tháng 11/2026, `docs/HDSD-DASHBOARD-DONG.md`, phát hành trong 1.4.0): tài liệu **không nêu tên quyền VNPT**, phân loại theo tác động. Người thường chỉ mở/xem Dashboard → Báo cáo động, chọn kỳ, Làm mới, Toàn màn hình/Thu nhỏ. Cấu hình dataset (Danh mục → Quản lý báo cáo V2 → tab Biểu mẫu dataset; mặc định tất cả, chỉ cấu hình khi bỏ bớt; kcb/dc/vp) và tạo/thiết kế/sắp xếp/lưu/ngưng bảng là 9 ý định chỉ mở trong chế độ Admin; người thường hỏi các việc này bị chặn, không lộ bước. Bản đồ chưa ghi route Dashboard/Báo cáo động nên chỉ điều hướng theo nhãn menu, không tự tạo route và không bấm nút nghiệp vụ. Chưa kiểm chứng HIS/quyền VNPT thật.
- CV BHXH (phát hành trong 1.4.0): 6 ý định cấu hình hệ thống chỉ Admin (lương cơ bản, CHECKICD, VPI_BAOHIEM, ICD/Đối tượng KCB, Mã loại KCB, VPI_XML) và 4 ý định Admin (template bảng kê QĐ 697, danh mục dịch vụ/giường, dược, rà soát QĐ 3556). Người thường chỉ nhận thao tác/tên tham số để báo Admin, không giá trị hay cách sửa. Mọi ý định CV có điều hướng menu đã xác minh/gần nhất; Tóm tắt bệnh án trong file không khớp bản đồ nên dùng Ngoại trú → Khám bệnh và nêu giới hạn. Link import ngoài chưa đọc; biến thể Có/Không của `checkDKMaLoaiKCB=0`, cảnh báo mức 2 và khóa giao diện Mã loại KCB chưa chốt.
- **Giới hạn:** Băm tên chỉ tránh đọc trực tiếp tên trong source, không làm tên thành bí mật thật: tên dễ đoán vẫn có thể bị thử đoán, và code phía máy người dùng vẫn sửa/bỏ qua được. Luồng chờ 5 giây và Authenticator cục bộ chỉ là che luồng giao diện trên máy đó, không phải bảo mật thật hay bảo mật máy chủ; tài liệu Admin dạng rõ đóng gói trong addon vẫn nằm trong source nên không được bảo mật thật, và người cài đầu tiên trên một máy là người giữ mã của máy đó. Tuyệt đối không đưa secret thật vào kho Admin; muốn bảo mật thật phải dùng kho mã hóa hoặc máy chủ riêng; chủ dự án đã hủy kho mã hóa. Chưa kiểm chứng quét QR bằng ứng dụng Authenticator thật hay Chrome/HIS thật.
- Giao diện không còn khu câu hỏi gợi ý nhanh/chips dưới khung chat (chủ dự án yêu cầu bỏ 14/12/2026); giữ ô nhập (Quick Actions sau đó cũng bị bỏ ở 1.8.9).

### Đã khảo sát giao diện thật, chỉ đọc

- Cây menu cấp 1 và các màn hình lá ghi trong `docs/BAN-DO-MENU-HIS.md`, gồm route sạch, tab, nhãn ô/nút kể cả mờ và cột nhìn thấy.
- Danh mục chung 22 và Danh mục dược 20 chỉ ghi tên theo yêu cầu chủ dự án.
- Danh sách khám bệnh đã có bộ lọc, trạng thái, nút và tên cột; một số khác biệt nhãn giữa các lượt quan sát được ghi là chưa thống nhất trong bản đồ.

### Chưa có hoặc chưa kiểm chứng

- Form khám chi tiết bên trong hồ sơ: khám, chẩn đoán, chỉ định, kê đơn, kết luận. Cần hồ sơ giả/kiểm thử rõ ràng hoặc tài liệu hướng dẫn Khám bệnh.
- Form phải chọn hồ sơ/phiếu giả, hộp thoại con, tham số chạy/in/xuất của 73 + 164 báo cáo, một số menu ba chấm/nút thả xuống và quy tắc kiểm tra dữ liệu thật.
- Selector menu/popup, Load unpacked và toàn bộ luồng của bản mới nhất trên Chrome/HIS thật chưa được nghiệm thu đầy đủ; phần lớn kết quả hiện tại là kiểm thử DOM/dữ liệu giả.
- Chưa có Google Drive sync, embedding/vector RAG, backend, cách ly cơ sở, Human Review, gói tri thức ký số hay cơ chế thu hồi tri thức.
- `sources/` và `build_kb.py` của bản gốc không có trong kho này, nên chưa tái tạo kho dự phòng gốc từ nguồn gốc.
- API key AI tùy chọn vẫn lưu trong `chrome.storage.local`; đây không phải nơi giữ bí mật production.

## 3. Kiến trúc Manifest V3

```text
Người dùng
  │
  ├─ Side Panel (extension/sidepanel.html)
  │    ├─ chatbot-intents.js  271 ý định thường + 50 Admin và bước trả lời
  │    ├─ chatbot-kb.js       1.015 mục dự phòng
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
2. `chatbot.js` chuẩn hóa tiếng Việt, phân loại hướng dẫn/lỗi, ưu tiên ý định có cấu trúc; kho 1.015 mục chỉ dự phòng ngắn.
3. Nếu ý định có đường menu chắc chắn, thẻ trả lời hiện Highlight hoặc Tự mở và timeline.
4. Side Panel gửi thông điệp tới `highlight.js` trong tab HIS; content script chỉ tìm/bấm phần tử menu theo quan hệ cha-con.
5. Popup lỗi/cảnh báo mặc định được tự đọc theo danh sách cho phép hẹp (có thể tắt trong Cấu hình); câu lỗi thủ công cũng đọc popup đang hiện. Cả hai xử lý cục bộ, không gửi popup lên AI.
6. AI chỉ chạy khi người dùng bật, tự nhập khóa, xem trước đúng nội dung và xác nhận từng lần.
7. Kiểm tra cập nhật chỉ GET `version.json` HTTPS, không gửi dữ liệu người dùng/bệnh nhân.

### Từng file trong `extension/`

| File | Vai trò |
|---|---|
| `manifest.json` | Manifest V3, phiên bản, quyền Side Panel/tabs/storage, host HIS/AI/GitHub raw và content script |
| `background.js` | Service worker mở Side Panel |
| `sidepanel.html` | Giao diện chat, cài đặt, cập nhật, bản đồ và CSS |
| `chatbot.js` | Logic chat, tìm kiếm, phân loại, điều hướng, popup và AI tùy chọn |
| `chatbot-intents.js` | 249 ý định thường + 50 ý định Admin có bước, đường menu và lưu ý; menu Admin đã làm sạch |
| `admin-auth.js` | Luồng Admin cục bộ: so SHA-256 tên đứng một mình, câu chưa hiểu + một timer 5 giây, TOTP, tạm khóa, phiên 15 phút |
| `vendor-qr.js` | Thư viện `qrcode` 1.5.4 (MIT) phần core + SVG, vẽ QR cục bộ không gọi mạng |
| `chatbot-data.js` | 1.077 mã MSG, 927 tham số/27 nhóm (tham số chỉ Admin) |
| `chatbot-kb.js` | `CHATBOT_DOCS`, 525 mục kho dự phòng |
| `highlight.js` | Content script HIS: nút nổi, menu cha-con, Highlight/Tự mở, ngữ cảnh lỗi hẹp |
| `BAN-DO-MENU-HIS.md` | Bản đồ giao diện dùng trong addon |
| `update-config.js` | Địa chỉ `version.json` mặc định |
| `update-check.js` | Kiểm tra tối đa 1 lần/24 giờ, kiểm tra ngay, so sánh phiên bản, banner tải ZIP |
| `version.example.json` | Mẫu định dạng phát hành |
| `icon.svg`, `icon16/32/48/128.png`, `logo.png` | Biểu tượng; manifest khai PNG thật |
| `chatbot-faq.js` | Ngân hàng FAQ 946 mục thô (925 lập chỉ mục, 857 khóa duy nhất, 68 trùng cả tiêu đề) |
| `unanswered.js` | Hàng chờ câu chưa trả lời trên máy, che dữ liệu, xem trước/gửi chỉ Admin |
| `README.md` | Ghi chú phiên bản và checklist cài bản kiểm tra |
| `AI_DEVELOPMENT_GUIDE.md` | Hướng dẫn phát triển cũ; nếu trái với Blueprint này thì ưu tiên Blueprint và code hiện tại |

## 4. Cấu trúc kho

```text
README.md                 Blueprint này
version.json              Đánh dấu bản test chưa phát hành (không phải link tải)
tests/                    Test dữ liệu giả: node tests/run-tests.js
relay/                    Trung gian Cloudflare câu chưa trả lời (chưa triển khai, không secret)
extension/                Source cài đặt; manifest.json nằm tại đây
docs/
  BAN-DO-MENU-HIS.md
  KHAO-SAT-NGOAI-TRU-HIS-2026-12-14.md
  TONG-HOP-HD-NGHIEP-VU-HIS4-NOTEBOOKLM.md
  QUY-TRINH-BENH-AN-DAI-NGAY.md
  QUY-TRINH-CAP-NHAT-XML-SAU-DUYET-BAO-HIEM.md
  FAQ-CAP-NHAT-DU-LIEU-XML.md
  HDSD-DASHBOARD-DONG.md
  HUONG-DAN-CV-BHXH.md
  BAO-CAO-TRUNG-DU-LIEU.md
  HDSD-H005-KHAM-BENH.md
  HDSD-H006-DIEU-TRI-NGOAI-TRU.md
  HDSD-H013-H014-CAN-LAM-SANG-PACS.md
  CAU-HINH-CO-BAN-HMIS-4.0-SACH.md
  LIEN-THONG-DUOC-TRAM-DIEM-TRAM.md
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
- Rà trùng 14/12/2026 (v1.3.9): 88 ý định, 534 mục kho, 101 menu giữ nguyên; mục chọn lọc/chỉ dẫn 48 → 43. Đợt Dashboard động cùng ngày: 92 ý định thường + 10 Admin, chọn lọc 43 → 42. Đợt CV BHXH cùng ngày: 111 ý định thường + 20 Admin, chọn lọc 42 → 40, kho 534 → 533; 1.4.0: 249 thường + 50 Admin, chọn lọc 36, kho 525. Xem `docs/BAO-CAO-TRUNG-DU-LIEU.md`.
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
- [ ] 271 ý định thường + 50 Admin, 525 mục kho và hồi quy điều hướng/cập nhật đạt, hoặc ghi rõ thay đổi có chủ đích.
- [ ] Quét khóa bí mật, dữ liệu bệnh nhân, email/số điện thoại và đường dẫn cá nhân.
- [ ] `manifest.json`, giao diện, README và `version.json` cùng phiên bản.
- [ ] ZIP tải về có `extension/manifest.json` đúng phiên bản.
- [ ] Ghi riêng kiểm thử giả và kiểm chứng Chrome/HIS thật; không gọi kiểm thử giả là nghiệm thu thật.

Kho công khai đã đổi tên ngày 16/12/2026 thành `his-chatbot`; link cũ tự chuyển hướng. Kho phản hồi riêng `his-ai-support-private` giữ nguyên tên và tách hẳn khỏi `his-4.0-admin`.
