# Bổ sung kịch bản còn thiếu 1.9.5 — đối chiếu nguồn web

Ngày đối chiếu: 17/12/2026. Kịch bản ghi 1.9.5 nhưng GitHub canonical mới
v1.9.0-test (commit 3ff5c55); đợt này đóng bản mới tăng từ nền GitHub thật.
Tổng mục còn thiếu: insufficient 34 + conflicting 19 = 53.

## Mục bổ sung được kèm nguồn web

- Nhập bù thuốc, vật tư / Xuất thừa thuốc, vật tư: định nghĩa chức năng
  kiểm kê (nhập bổ sung phần thiếu / xuất phần thừa giữa thực tế và kho)
  trong phụ lục mô tả chức năng VNPT HIS của Sở Y tế/đơn vị công khai:
  https://sannhivinhphuc.vn/wp-content/uploads/2025/11/Thu-moi-bao-gia-phan-mem-quan-ly-benh-vien.pdf
  và http://trungtamytebaolam.vn/uploads/news/2026_02/baogiahislis.pdf
  Menu/route theo bản đồ menu khảo sát thật: Dược → Kiểm kê → Nhập bù
  thuốc vật tư (/new/his/duoc/kiem-ke/nhap-bu), Xuất thừa thuốc vật tư
  (/new/his/duoc/kiem-ke/xuat-thua). Bước trường form chưa có nguồn nên
  bot nêu giới hạn, không bịa.
- Đồng bộ/liên thông đơn thuốc cổng dược: VNPT hướng dẫn liên thông đơn
  thuốc quốc gia, điều kiện mã liên thông cơ sở/người kê đơn, kết nối API,
  kê đơn điện tử trên HIS rồi gửi lên Hệ thống đơn thuốc Quốc gia
  (Quyết định 425/QĐ-BYT 2025):
  https://vnpt.vn/doanh-nghiep/tu-van/lien-thong-don-thuoc-quoc-gia-la-gi.html
  Menu/nút đồng bộ riêng trong HIS 4.0 chưa có nguồn, bot hỏi làm rõ.
- EMR kết xuất/theo dõi lưu trữ/mượn trả bệnh án/xuất PDF HSBA: VNPT EMR
  tiếp nhận hồ sơ từ HIS, xem PDF/HL7, lưu XML, danh sách lưu trữ, bàn
  giao, duyệt/tiếp nhận, theo dõi mượn trả, chuyển/hủy/sao lưu:
  https://vnptit.vn/en/products/health/emr
  Nút kết xuất/xuất PDF/mượn trả trên form HIS thật chưa có nguồn, bot
  hỏi làm rõ và hướng quy trình đơn vị.
- Chuẩn hóa danh mục dùng chung VNPT-HIS (ánh xạ vật tư/dịch vụ/khoa):
  https://yte-quangnam.vnpthis.vn/web_his/resources/images/HD_chuan_hoa_DMDC.pdf
  Chỉ xác minh công cụ ánh xạ danh mục cũ, không xác minh import danh mục
  HIS 4.0 bằng file mẫu; import vẫn nêu giới hạn, hướng quản trị.

## Mục vẫn thiếu, giữ nêu giới hạn

Quản lý Kinh doanh & Dịch vụ, Quản trị hệ thống (mục bao, cần tách con,
Admin), tài khoản cổng dược (cấu hình xác thực, Admin), bệnh án chuyên
khoa Bỏng/Ung bướu/Răng Hàm Mặt/Mắt và kết thúc/lịch sử khám chuyên khoa
(HDSD chép mẫu sai), xóa bệnh nhân (không tự suy thao tác xóa), báo cáo
từng mẫu (thiếu tham số lọc), chỉ định dịch vụ lúc tiếp nhận (chỉ xác
minh điều kiện Viện phí tích Mua dịch vụ), phiếu chăm sóc/lọc máu HDF/
hiển thị màn hình chờ/ngày giường/phiếu vận chuyển/lịch sử tiếp nhận vào
khoa/PTTT/tạo tờ điều trị/xử trí/xếp giường/kê giường/ký số họ chứng từ/
danh mục phiếu CA/cấu hình đăng ký liên thông và các mục conflicting
trùng lặp (QĐ 824, DS phiếu thu, chuyển thông tin bảo hiểm, đăng ký lịch
khám, quản lý lịch hẹn khám): web công khai không có bước form HIS 4.0
xác minh được, bot nêu giới hạn và hướng BA/quản trị xác nhận, không bịa.

## Bằng chứng menu HIS thật (quan sát trực tiếp 17/12/2026, chỉ mở menu)

Menu cấp 1: Trang chủ; Ngoại trú; Viện phí và bảo hiểm; Cận lâm sàng &
Module khác; Nội trú; Điều trị ngoại trú; Dược; Báo cáo và tra cứu; tràn
⋮: Danh mục; Quản trị hệ thống; Hồ Sơ Bệnh Án.
Có thật: Import danh mục = Dược → Import dữ liệu → Import danh mục thuốc
vật tư; Đăng ký lịch khám = Ngoại trú → Quản lý hẹn khám → Đăng ký lịch
khám; Gửi đơn thuốc lên cổng đơn thuốc quốc gia trong Dược → Liên thông
dược. Không thấy tên menu: Quản lý kinh doanh dịch vụ, Tài khoản cổng
dược, Cài đặt hẹn khám, Danh sách ngày giường, Danh sách phiếu vận
chuyển, Chuyển thông tin bảo hiểm — bot nêu không thấy + mục gần nhất.
Kết luận theo phân quyền tài khoản hiện tại, chưa bấm vào từng chức năng.
