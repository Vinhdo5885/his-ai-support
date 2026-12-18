// 1.9.5-test: kịch bản bổ sung từ HDSD (bước form) + bản đồ menu 14/12/2026 (đường menu).
// Ngắn gọn: chỉ bước cần làm, mỗi cấp menu một Bước (tự tách lúc chạy). Chưa nghiệm thu form HIS thật.
// Nguồn/trạng thái từng mục: docs/KICH-BAN-1.9.5-TRANG-THAI.md
const SCENARIOS_195 = [
 {
  "id": "195-quan-ly-danh-muc-dich-vu-thuc-hien-xet-nghiem",
  "title": "Thêm mới danh mục dịch vụ thực hiện xét nghiệm",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục thực hiện xét nghiệm"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu thuc hien xet nghiem( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu thuc hien xet nghiem(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu thuc hien xet nghiem o dau",
   "(them moi|them|tao) dich vu thuc hien xet nghiem( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ thực hiện xét nghiệm",
   "them moi danh muc dich vu thuc hien xet nghiem"
  ],
  "task": "thêm mới danh mục dịch vụ thực hiện xét nghiệm",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục thực hiện xét nghiệm.",
   "Nhấn Thêm mới.",
   "Nhập chỉ số con, cận trên, cận dưới, đơn vị, mã dùng chung.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-phau-thuat-thu-thuat",
  "title": "Thêm mới danh mục dịch vụ phẫu thuật thủ thuật",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu phau thuat thu thuat( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu phau thuat thu thuat(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu phau thuat thu thuat o dau",
   "(them moi|them|tao) dich vu phau thuat thu thuat( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ phẫu thuật thủ thuật",
   "them moi danh muc dich vu phau thuat thu thuat"
  ],
  "task": "thêm mới danh mục dịch vụ phẫu thuật thủ thuật",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ.",
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ phẫu thuật thủ thuật theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-chan-doan-hinh-anh",
  "title": "Thêm mới danh mục dịch vụ chẩn đoán hình ảnh",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu chan doan hinh anh( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu chan doan hinh anh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu chan doan hinh anh o dau",
   "(them moi|them|tao) dich vu chan doan hinh anh( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ chẩn đoán hình ảnh",
   "them moi danh muc dich vu chan doan hinh anh"
  ],
  "task": "thêm mới danh mục dịch vụ chẩn đoán hình ảnh",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ chẩn đoán hình ảnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-cong-ty-kham-suc-khoe-theo-doan",
  "title": "Thêm mới danh mục công ty KSK theo đoàn",
  "menuPath": [
   "Ngoại trú",
   "Khám sức khỏe theo đoàn",
   "Danh mục",
   "DM công ty"
  ],
  "patterns": [
   "^(huong dan )?danh muc cong ty (ksk|kham suc khoe) theo doan( o dau)?$",
   "(them moi|them|tao|nhap) danh muc cong ty (ksk|kham suc khoe) theo doan(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc cong ty (ksk|kham suc khoe) theo doan o dau",
   "(them moi|them|tao) cong ty (ksk|kham suc khoe) theo doan( moi)?$"
  ],
  "examples": [
   "Danh mục công ty KSK theo đoàn",
   "them moi danh muc cong ty kham suc khoe theo doan"
  ],
  "task": "thêm mới danh mục công ty KSK theo đoàn",
  "steps": [
   "Vào Ngoại trú → Khám sức khỏe theo đoàn → Danh mục → DM công ty.",
   "Nhấn Thêm mới.",
   "Nhập thông tin công ty KSK theo đoàn theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-mau-ket-qua-thuc-hien",
  "title": "Thêm mới danh mục mẫu kết quả thực hiện",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc mau ket qua thuc hien( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc mau ket qua thuc hien(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc mau ket qua thuc hien o dau",
   "(them moi|them|tao) mau ket qua thuc hien( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục mẫu kết quả thực hiện",
   "them moi danh muc mau ket qua thuc hien"
  ],
  "task": "thêm mới danh mục mẫu kết quả thực hiện",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin mẫu kết quả thực hiện theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-doi-tuong-benh-nhan-chi-tiet",
  "title": "Thêm mới đối tượng bệnh nhân chi tiết",
  "menuPath": [
   "Danh mục",
   "Quản lý đối tượng bệnh nhân chi tiết"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?doi tuong benh nhan chi tiet( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?doi tuong benh nhan chi tiet(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?doi tuong benh nhan chi tiet o dau",
   "(them moi|them|tao) doi tuong benh nhan chi tiet( moi)?$"
  ],
  "examples": [
   "Quản lý đối tượng bệnh nhân chi tiết",
   "them moi doi tuong benh nhan chi tiet"
  ],
  "task": "thêm mới đối tượng bệnh nhân chi tiết",
  "steps": [
   "Vào Danh mục → Quản lý đối tượng bệnh nhân chi tiết.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đối tượng bệnh nhân chi tiết theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-doi-tuong-kham-benh-chua-benh",
  "title": "Thêm mới danh mục đối tượng khám bệnh chữa bệnh",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục đối tượng KCB"
  ],
  "patterns": [
   "^(huong dan )?danh muc doi tuong kham benh chua benh( o dau)?$",
   "(them moi|them|tao|nhap) danh muc doi tuong kham benh chua benh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc doi tuong kham benh chua benh o dau",
   "(them moi|them|tao) doi tuong kham benh chua benh( moi)?$"
  ],
  "examples": [
   "Danh mục đối tượng khám bệnh chữa bệnh",
   "them moi danh muc doi tuong kham benh chua benh"
  ],
  "task": "thêm mới danh mục đối tượng khám bệnh chữa bệnh",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục đối tượng KCB.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đối tượng khám bệnh chữa bệnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-xet-nghiem",
  "title": "Thêm mới danh mục dịch vụ xét nghiệm",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu xet nghiem( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu xet nghiem(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu xet nghiem o dau",
   "(them moi|them|tao) dich vu xet nghiem( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ xét nghiệm",
   "them moi danh muc dich vu xet nghiem"
  ],
  "task": "thêm mới danh mục dịch vụ xét nghiệm",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ.",
   "Nhấn Thêm mới.",
   "Nhập mã dùng chung, giá theo thông tư, nhóm BHXH, chuyên khoa.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-dich-vu-chung",
  "title": "Thêm/sửa danh mục dịch vụ",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) (quan ly )?danh muc dich vu( moi)?$",
   "^(huong dan )?(them moi|them|tao) dich vu moi$",
   "^(huong dan )?danh muc dich vu$",
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) (quan ly )?danh muc (dich vu )?xet nghiem( moi)?$",
   "^(huong dan )?danh muc (dich vu )?xet nghiem$"
  ],
  "examples": [
   "thêm danh mục dịch vụ mới",
   "them danh muc xet nghiem moi"
  ],
  "task": "thêm/sửa danh mục dịch vụ",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ.",
   "Bấm Thêm để tạo dịch vụ mới, hoặc chọn dịch vụ rồi bấm Sửa.",
   "Nhập mã, tên, nhóm, giá, BHYT và thuộc tính của dịch vụ.",
   "Nếu khai dịch vụ xét nghiệm, chọn đúng nhóm xét nghiệm trong ô Nhóm.",
   "Bấm Lưu, rồi kiểm tra dịch vụ vừa thêm/sửa trong danh sách."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-van-chuyen",
  "title": "Thêm mới danh mục dịch vụ vận chuyển",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu van chuyen( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu van chuyen(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu van chuyen o dau",
   "(them moi|them|tao) dich vu van chuyen( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ vận chuyển",
   "them moi danh muc dich vu van chuyen"
  ],
  "task": "thêm mới danh mục dịch vụ vận chuyển",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ vận chuyển theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-kham-benh",
  "title": "Thêm mới danh mục dịch vụ khám bệnh",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu kham benh( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu kham benh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu kham benh o dau",
   "(them moi|them|tao) dich vu kham benh( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ khám bệnh",
   "them moi danh muc dich vu kham benh"
  ],
  "task": "thêm mới danh mục dịch vụ khám bệnh",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục dịch vụ.",
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ khám bệnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-loai-nhom-dich-vu",
  "title": "Thêm mới danh mục loại nhóm dịch vụ",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc loai nhom dich vu( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc loai nhom dich vu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc loai nhom dich vu o dau",
   "(them moi|them|tao) loai nhom dich vu( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục loại nhóm dịch vụ",
   "them moi danh muc loai nhom dich vu"
  ],
  "task": "thêm mới danh mục loại nhóm dịch vụ",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin loại nhóm dịch vụ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-bang-kiem-an-toan-phau-thuat",
  "title": "Thêm mới danh mục bảng kiểm an toàn phẫu thuật",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục bảng kiểm an toàn phẫu thuật"
  ],
  "patterns": [
   "^(huong dan )?danh muc bang kiem an toan phau thuat( o dau)?$",
   "(them moi|them|tao|nhap) danh muc bang kiem an toan phau thuat(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc bang kiem an toan phau thuat o dau",
   "(them moi|them|tao) bang kiem an toan phau thuat( moi)?$"
  ],
  "examples": [
   "Danh mục bảng kiểm an toàn phẫu thuật",
   "them moi danh muc bang kiem an toan phau thuat"
  ],
  "task": "thêm mới danh mục bảng kiểm an toàn phẫu thuật",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục bảng kiểm an toàn phẫu thuật.",
   "Nhấn Thêm mới.",
   "Nhập thông tin bảng kiểm an toàn phẫu thuật theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-thu-khac",
  "title": "Thêm mới danh mục dịch vụ thu khác",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu thu khac( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu thu khac(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu thu khac o dau",
   "(them moi|them|tao) dich vu thu khac( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ thu khác",
   "them moi danh muc dich vu thu khac"
  ],
  "task": "thêm mới danh mục dịch vụ thu khác",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ thu khác theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-benh-theo-icd10",
  "title": "Thêm mới danh mục bệnh theo ICD10",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục mã ICD"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc benh theo icd10( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc benh theo icd10(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc benh theo icd10 o dau",
   "(them moi|them|tao) benh theo icd10( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục bệnh theo ICD10",
   "them moi danh muc benh theo icd10"
  ],
  "task": "thêm mới danh mục bệnh theo ICD10",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục mã ICD.",
   "Nhấn Thêm mới.",
   "Nhập thông tin bệnh theo ICD10 theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-ma-nhom-dich-vu",
  "title": "Thêm mới danh mục mã nhóm dịch vụ",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc ma nhom dich vu( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc ma nhom dich vu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc ma nhom dich vu o dau",
   "(them moi|them|tao) ma nhom dich vu( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục mã nhóm dịch vụ",
   "them moi danh muc ma nhom dich vu"
  ],
  "task": "thêm mới danh mục mã nhóm dịch vụ",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin mã nhóm dịch vụ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dich-vu-phu-thu",
  "title": "Thêm mới danh mục dịch vụ phụ thu",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dich vu phu thu( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dich vu phu thu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dich vu phu thu o dau",
   "(them moi|them|tao) dich vu phu thu( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dịch vụ phụ thu",
   "them moi danh muc dich vu phu thu"
  ],
  "task": "thêm mới danh mục dịch vụ phụ thu",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin dịch vụ phụ thu theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-cong-ty-bao-hiem-bao-lanh",
  "title": "Thêm mới danh mục công ty bảo hiểm bảo lãnh",
  "patterns": [
   "^(huong dan )?danh muc cong ty bao hiem bao lanh( o dau)?$",
   "(them moi|them|tao|nhap) danh muc cong ty bao hiem bao lanh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc cong ty bao hiem bao lanh o dau",
   "(them moi|them|tao) cong ty bao hiem bao lanh( moi)?$"
  ],
  "examples": [
   "Danh mục công ty bảo hiểm bảo lãnh",
   "them moi danh muc cong ty bao hiem bao lanh"
  ],
  "task": "thêm mới danh mục công ty bảo hiểm bảo lãnh",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin công ty bảo hiểm bảo lãnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-thuoc-vat-tu-co-dieu-kien",
  "title": "Thêm mới danh mục thuốc vật tư có điều kiện",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục thuốc, vật tư có điều kiện"
  ],
  "patterns": [
   "^(huong dan )?danh muc thuoc vat tu co dieu kien( o dau)?$",
   "(them moi|them|tao|nhap) danh muc thuoc vat tu co dieu kien(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc thuoc vat tu co dieu kien o dau",
   "(them moi|them|tao) thuoc vat tu co dieu kien( moi)?$"
  ],
  "examples": [
   "Danh mục thuốc vật tư có điều kiện",
   "them moi danh muc thuoc vat tu co dieu kien"
  ],
  "task": "thêm mới danh mục thuốc vật tư có điều kiện",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục thuốc, vật tư có điều kiện.",
   "Nhấn Thêm mới.",
   "Nhập thông tin thuốc vật tư có điều kiện theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-loai-hinh-kham-chua-benh",
  "title": "Thêm mới danh mục loại hình khám chữa bệnh",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục mã loại KCB"
  ],
  "patterns": [
   "^(huong dan )?danh muc loai hinh kham chua benh( o dau)?$",
   "(them moi|them|tao|nhap) danh muc loai hinh kham chua benh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc loai hinh kham chua benh o dau",
   "(them moi|them|tao) loai hinh kham chua benh( moi)?$"
  ],
  "examples": [
   "Danh mục loại hình khám chữa bệnh",
   "them moi danh muc loai hinh kham chua benh"
  ],
  "task": "thêm mới danh mục loại hình khám chữa bệnh",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục mã loại KCB.",
   "Nhấn Thêm mới.",
   "Nhập thông tin loại hình khám chữa bệnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-goi-kham-benh",
  "title": "Thêm mới danh mục gói khám bệnh",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc goi kham benh( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc goi kham benh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc goi kham benh o dau",
   "(them moi|them|tao) goi kham benh( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục gói khám bệnh",
   "them moi danh muc goi kham benh"
  ],
  "task": "thêm mới danh mục gói khám bệnh",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin gói khám bệnh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-nhom-dich-vu",
  "title": "Nhập danh mục nhóm dịch vụ",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục nhóm dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc nhom dich vu( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc nhom dich vu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc nhom dich vu o dau",
   "(them moi|them|tao) nhom dich vu( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục nhóm dịch vụ",
   "nhap danh muc nhom dich vu"
  ],
  "task": "nhập danh mục nhóm dịch vụ",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục nhóm dịch vụ.",
   "Nhập thông tin nhóm dịch vụ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-nghe-nghiep",
  "title": "Thêm mới danh mục nghề nghiệp",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục nghề nghiệp"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc nghe nghiep( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc nghe nghiep(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc nghe nghiep o dau",
   "(them moi|them|tao) nghe nghiep( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục nghề nghiệp",
   "them moi danh muc nghe nghiep"
  ],
  "task": "thêm mới danh mục nghề nghiệp",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục nghề nghiệp.",
   "Nhấn Thêm mới.",
   "Nhập thông tin nghề nghiệp theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-ly-do-khuyen-cao-thuoc",
  "title": "Thêm mới danh mục lý do khuyến cáo thuốc",
  "patterns": [
   "^(huong dan )?danh muc ly do khuyen cao thuoc( o dau)?$",
   "(them moi|them|tao|nhap) danh muc ly do khuyen cao thuoc(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc ly do khuyen cao thuoc o dau",
   "(them moi|them|tao) ly do khuyen cao thuoc( moi)?$"
  ],
  "examples": [
   "Danh mục lý do khuyến cáo thuốc",
   "them moi danh muc ly do khuyen cao thuoc"
  ],
  "task": "thêm mới danh mục lý do khuyến cáo thuốc",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin lý do khuyến cáo thuốc theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-hoi-dong-kiem-nhap",
  "title": "Thêm mới hội đồng kiểm nhập",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục hội đồng kiểm nhập"
  ],
  "patterns": [
   "^(huong dan )?(danh muc )?hoi dong kiem nhap( o dau)?$",
   "(them moi|them|tao|nhap) (danh muc )?hoi dong kiem nhap(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(danh muc )?hoi dong kiem nhap o dau",
   "(them moi|them|tao) hoi dong kiem nhap( moi)?$"
  ],
  "examples": [
   "Hội đồng kiểm nhập",
   "them moi hoi dong kiem nhap"
  ],
  "task": "thêm mới hội đồng kiểm nhập",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục hội đồng kiểm nhập.",
   "Nhấn Thêm mới.",
   "Nhập thông tin hội đồng kiểm nhập theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-benh-vien",
  "title": "Thêm mới danh mục bệnh viện",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục bệnh viện"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc benh vien( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc benh vien(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc benh vien o dau",
   "(them moi|them|tao) benh vien( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục bệnh viện",
   "them moi danh muc benh vien"
  ],
  "task": "thêm mới danh mục bệnh viện",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục bệnh viện.",
   "Nhấn Thêm mới.",
   "Nhập thông tin bệnh viện theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-quoc-tich",
  "title": "Thêm mới danh mục quốc tịch",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc quoc tich( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc quoc tich(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc quoc tich o dau",
   "(them moi|them|tao) quoc tich( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục quốc tịch",
   "them moi danh muc quoc tich"
  ],
  "task": "thêm mới danh mục quốc tịch",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin quốc tịch theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-loai-tuong-tac-thuoc",
  "title": "Thêm mới danh mục loại tương tác thuốc",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục loại tương tác thuốc, vật tư"
  ],
  "patterns": [
   "^(huong dan )?danh muc loai tuong tac thuoc( o dau)?$",
   "(them moi|them|tao|nhap) danh muc loai tuong tac thuoc(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc loai tuong tac thuoc o dau",
   "(them moi|them|tao) loai tuong tac thuoc( moi)?$"
  ],
  "examples": [
   "Danh mục loại tương tác thuốc",
   "them moi danh muc loai tuong tac thuoc"
  ],
  "task": "thêm mới danh mục loại tương tác thuốc",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục loại tương tác thuốc, vật tư.",
   "Nhấn Thêm mới.",
   "Nhập thông tin loại tương tác thuốc theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dia-danh",
  "title": "Thêm mới danh mục địa danh",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục địa danh"
  ],
  "patterns": [
   "^(quan ly )?danh muc dia danh( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dia danh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dia danh o dau",
   "(them moi|them|tao) dia danh( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục địa danh",
   "them moi danh muc dia danh"
  ],
  "task": "thêm mới danh mục địa danh",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục địa danh.",
   "Nhấn Thêm mới.",
   "Nhập thông tin địa danh theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-doi-tuong-benh-nhan",
  "title": "Thêm mới danh mục đối tượng bệnh nhân",
  "patterns": [
   "^(huong dan )?danh muc doi tuong benh nhan( o dau)?$",
   "(them moi|them|tao|nhap) danh muc doi tuong benh nhan(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc doi tuong benh nhan o dau",
   "(them moi|them|tao) doi tuong benh nhan( moi)?$"
  ],
  "examples": [
   "Danh mục đối tượng bệnh nhân",
   "them moi danh muc doi tuong benh nhan"
  ],
  "task": "thêm mới danh mục đối tượng bệnh nhân",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin đối tượng bệnh nhân theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-gia-xang",
  "title": "Thêm mới danh mục giá xăng",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc gia xang( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc gia xang(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc gia xang o dau",
   "(them moi|them|tao) gia xang( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục giá xăng",
   "them moi danh muc gia xang"
  ],
  "task": "thêm mới danh mục giá xăng",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin giá xăng theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-don-vi-tinh-quy-doi",
  "title": "Thêm mới danh mục đơn vị tính quy đổi",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "DM đơn vị tính quy đổi"
  ],
  "patterns": [
   "^(huong dan )?danh muc don vi tinh quy doi( o dau)?$",
   "(them moi|them|tao|nhap) danh muc don vi tinh quy doi(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc don vi tinh quy doi o dau",
   "(them moi|them|tao) don vi tinh quy doi( moi)?$"
  ],
  "examples": [
   "Danh mục đơn vị tính quy đổi",
   "them moi danh muc don vi tinh quy doi"
  ],
  "task": "thêm mới danh mục đơn vị tính quy đổi",
  "steps": [
   "Vào Danh mục → Danh mục dược → DM đơn vị tính quy đổi.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đơn vị tính quy đổi theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-dan-toc",
  "title": "Thêm mới danh mục dân tộc",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục dân tộc"
  ],
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc dan toc( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc dan toc(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc dan toc o dau",
   "(them moi|them|tao) dan toc( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục dân tộc",
   "them moi danh muc dan toc"
  ],
  "task": "thêm mới danh mục dân tộc",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục dân tộc.",
   "Nhấn Thêm mới.",
   "Nhập thông tin dân tộc theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-suat-an",
  "title": "Thêm mới danh mục suất ăn",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc suat an( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc suat an(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc suat an o dau",
   "(them moi|them|tao) suat an( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục suất ăn",
   "them moi danh muc suat an"
  ],
  "task": "thêm mới danh mục suất ăn",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin suất ăn theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-phuong-phap-vo-cam",
  "title": "Thêm mới danh mục phương pháp vô cảm",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục phương pháp vô cảm"
  ],
  "patterns": [
   "^(huong dan )?danh muc phuong phap vo cam( o dau)?$",
   "(them moi|them|tao|nhap) danh muc phuong phap vo cam(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc phuong phap vo cam o dau",
   "(them moi|them|tao) phuong phap vo cam( moi)?$"
  ],
  "examples": [
   "Danh mục phương pháp vô cảm",
   "them moi danh muc phuong phap vo cam"
  ],
  "task": "thêm mới danh mục phương pháp vô cảm",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục phương pháp vô cảm.",
   "Nhấn Thêm mới.",
   "Nhập thông tin phương pháp vô cảm theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-phuong-phap-gay-me",
  "title": "Thêm mới danh mục phương pháp gây mê",
  "patterns": [
   "^(huong dan )?danh muc phuong phap gay me( o dau)?$",
   "(them moi|them|tao|nhap) danh muc phuong phap gay me(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc phuong phap gay me o dau",
   "(them moi|them|tao) phuong phap gay me( moi)?$"
  ],
  "examples": [
   "Danh mục phương pháp gây mê",
   "them moi danh muc phuong phap gay me"
  ],
  "task": "thêm mới danh mục phương pháp gây mê",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin phương pháp gây mê theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-nguon-chuong-trinh",
  "title": "Thêm mới danh mục nguồn chương trình",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "DM nguồn chương trình"
  ],
  "patterns": [
   "^(huong dan )?danh muc nguon chuong trinh( o dau)?$",
   "(them moi|them|tao|nhap) danh muc nguon chuong trinh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc nguon chuong trinh o dau",
   "(them moi|them|tao) nguon chuong trinh( moi)?$"
  ],
  "examples": [
   "Danh mục nguồn chương trình",
   "them moi danh muc nguon chuong trinh"
  ],
  "task": "thêm mới danh mục nguồn chương trình",
  "steps": [
   "Vào Danh mục → Danh mục dược → DM nguồn chương trình.",
   "Nhấn Thêm mới.",
   "Nhập thông tin nguồn chương trình theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-loai-thuoc-vat-tu",
  "title": "Thêm mới danh mục loại thuốc vật tư",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "DM loại thuốc vật tư"
  ],
  "patterns": [
   "^(huong dan )?danh muc loai thuoc vat tu( o dau)?$",
   "(them moi|them|tao|nhap) danh muc loai thuoc vat tu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc loai thuoc vat tu o dau",
   "(them moi|them|tao) loai thuoc vat tu( moi)?$"
  ],
  "examples": [
   "Danh mục loại thuốc vật tư",
   "them moi danh muc loai thuoc vat tu"
  ],
  "task": "thêm mới danh mục loại thuốc vật tư",
  "steps": [
   "Vào Danh mục → Danh mục dược → DM loại thuốc vật tư.",
   "Nhấn Thêm mới.",
   "Nhập thông tin loại thuốc vật tư theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-thuoc-kem-dich-vu",
  "title": "Thêm mới danh mục thuốc kèm dịch vụ",
  "menuPath": [
   "Danh mục",
   "Danh mục dịch vụ",
   "Danh mục thuốc kèm dịch vụ"
  ],
  "patterns": [
   "^(huong dan )?danh muc thuoc kem dich vu( o dau)?$",
   "(them moi|them|tao|nhap) danh muc thuoc kem dich vu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc thuoc kem dich vu o dau",
   "(them moi|them|tao) thuoc kem dich vu( moi)?$"
  ],
  "examples": [
   "Danh mục thuốc kèm dịch vụ",
   "them moi danh muc thuoc kem dich vu"
  ],
  "task": "thêm mới danh mục thuốc kèm dịch vụ",
  "steps": [
   "Vào Danh mục → Danh mục dịch vụ → Danh mục thuốc kèm dịch vụ.",
   "Nhấn Thêm mới.",
   "Nhập thông tin thuốc kèm dịch vụ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-vi-tri-sinh-thiet",
  "title": "Thêm mới danh mục vị trí sinh thiết",
  "patterns": [
   "^(huong dan )?danh muc vi tri sinh thiet( o dau)?$",
   "(them moi|them|tao|nhap) danh muc vi tri sinh thiet(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc vi tri sinh thiet o dau",
   "(them moi|them|tao) vi tri sinh thiet( moi)?$"
  ],
  "examples": [
   "Danh mục vị trí sinh thiết",
   "them moi danh muc vi tri sinh thiet"
  ],
  "task": "thêm mới danh mục vị trí sinh thiết",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin vị trí sinh thiết theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-ly-do-xuat-kho",
  "title": "Thêm mới lý do xuất kho",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục lý do xuất kho"
  ],
  "patterns": [
   "^(huong dan )?(danh muc )?ly do xuat kho( o dau)?$",
   "(them moi|them|tao|nhap) (danh muc )?ly do xuat kho(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(danh muc )?ly do xuat kho o dau",
   "(them moi|them|tao) ly do xuat kho( moi)?$"
  ],
  "examples": [
   "Lý do xuất kho",
   "them moi ly do xuat kho"
  ],
  "task": "thêm mới lý do xuất kho",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục lý do xuất kho.",
   "Nhấn Thêm mới.",
   "Nhập thông tin lý do xuất kho theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-danh-muc-thuoc",
  "title": "Thêm mới danh mục thuốc",
  "patterns": [
   "^(huong dan )?(quan ly )?danh muc thuoc( o dau)?$",
   "(them moi|them|tao|nhap) (quan ly )?danh muc thuoc(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "(quan ly )?danh muc thuoc o dau",
   "(them moi|them|tao) thuoc( moi)?$"
  ],
  "examples": [
   "Quản lý danh mục thuốc",
   "them moi danh muc thuoc"
  ],
  "task": "thêm mới danh mục thuốc",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin thuốc theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-mau-thuoc-vat-tu",
  "title": "Thêm mới danh mục mẫu thuốc, vật tư",
  "patterns": [
   "^(huong dan )?danh muc mau thuoc vat tu( o dau)?$",
   "(them moi|them|tao|nhap) danh muc mau thuoc vat tu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc mau thuoc vat tu o dau",
   "(them moi|them|tao) mau thuoc vat tu( moi)?$"
  ],
  "examples": [
   "Danh mục mẫu thuốc, vật tư",
   "them moi danh muc mau thuoc vat tu"
  ],
  "task": "thêm mới danh mục mẫu thuốc, vật tư",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin mẫu thuốc, vật tư theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-bai-thuoc-dong-y",
  "title": "Thêm mới danh mục bài thuốc đông y",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục bài thuốc đông y"
  ],
  "patterns": [
   "^(huong dan )?danh muc bai thuoc dong y( o dau)?$",
   "(them moi|them|tao|nhap) danh muc bai thuoc dong y(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc bai thuoc dong y o dau",
   "(them moi|them|tao) bai thuoc dong y( moi)?$"
  ],
  "examples": [
   "Danh mục bài thuốc đông y",
   "them moi danh muc bai thuoc dong y"
  ],
  "task": "thêm mới danh mục bài thuốc đông y",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục bài thuốc đông y.",
   "Nhấn Thêm mới.",
   "Nhập thông tin bài thuốc đông y theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-nguoi-gioi-thieu",
  "title": "Thêm mới danh mục người giới thiệu",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục người giới thiệu"
  ],
  "patterns": [
   "^(huong dan )?danh muc nguoi gioi thieu( o dau)?$",
   "(them moi|them|tao|nhap) danh muc nguoi gioi thieu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc nguoi gioi thieu o dau",
   "(them moi|them|tao) nguoi gioi thieu( moi)?$"
  ],
  "examples": [
   "Danh mục người giới thiệu",
   "them moi danh muc nguoi gioi thieu"
  ],
  "task": "thêm mới danh mục người giới thiệu",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục người giới thiệu.",
   "Nhấn Thêm mới.",
   "Nhập thông tin người giới thiệu theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-phac-do-dieu-tri",
  "title": "Thêm mới danh mục phác đồ điều trị",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục phác đồ điều trị"
  ],
  "patterns": [
   "^(huong dan )?danh muc phac do dieu tri( o dau)?$",
   "(them moi|them|tao|nhap) danh muc phac do dieu tri(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc phac do dieu tri o dau",
   "(them moi|them|tao) phac do dieu tri( moi)?$"
  ],
  "examples": [
   "Danh mục phác đồ điều trị",
   "them moi danh muc phac do dieu tri"
  ],
  "task": "thêm mới danh mục phác đồ điều trị",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục phác đồ điều trị.",
   "Nhấn Thêm mới.",
   "Nhập thông tin phác đồ điều trị theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-doi-tuong-bhyt",
  "title": "Thêm mới danh mục đối tượng BHYT",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục đối tượng BHYT"
  ],
  "patterns": [
   "^(huong dan )?danh muc doi tuong bhyt( o dau)?$",
   "(them moi|them|tao|nhap) danh muc doi tuong bhyt(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc doi tuong bhyt o dau",
   "(them moi|them|tao) doi tuong bhyt( moi)?$"
  ],
  "examples": [
   "Danh mục đối tượng BHYT",
   "them moi danh muc doi tuong bhyt"
  ],
  "task": "thêm mới danh mục đối tượng BHYT",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục đối tượng BHYT.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đối tượng BHYT theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-phan-loai-kham-suc-khoe",
  "title": "Thêm mới phân loại khám sức khỏe",
  "menuPath": [
   "Ngoại trú",
   "Khám sức khỏe theo đoàn",
   "Danh mục",
   "DM phân loại sức khỏe"
  ],
  "patterns": [
   "^(huong dan )?phan loai kham suc khoe( o dau)?$",
   "(them moi|them|tao|nhap) phan loai kham suc khoe(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "phan loai kham suc khoe o dau",
   "(them moi|them|tao) phan loai kham suc khoe( moi)?$"
  ],
  "examples": [
   "Phân loại khám sức khỏe",
   "them moi phan loai kham suc khoe"
  ],
  "task": "thêm mới phân loại khám sức khỏe",
  "steps": [
   "Vào Ngoại trú → Khám sức khỏe theo đoàn → Danh mục → DM phân loại sức khỏe.",
   "Nhấn Thêm mới.",
   "Nhập thông tin phân loại khám sức khỏe theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-nuoc-san-xuat",
  "title": "Thêm mới danh mục nước sản xuất",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục nước sản xuất"
  ],
  "patterns": [
   "^(huong dan )?danh muc nuoc san xuat( o dau)?$",
   "(them moi|them|tao|nhap) danh muc nuoc san xuat(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc nuoc san xuat o dau",
   "(them moi|them|tao) nuoc san xuat( moi)?$"
  ],
  "examples": [
   "Danh mục nước sản xuất",
   "them moi danh muc nuoc san xuat"
  ],
  "task": "thêm mới danh mục nước sản xuất",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục nước sản xuất.",
   "Nhấn Thêm mới.",
   "Nhập thông tin nước sản xuất theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-hang-san-xuat",
  "title": "Thêm mới danh mục hãng sản xuất",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục hãng sản xuất"
  ],
  "patterns": [
   "^(huong dan )?danh muc hang san xuat( o dau)?$",
   "(them moi|them|tao|nhap) danh muc hang san xuat(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc hang san xuat o dau",
   "(them moi|them|tao) hang san xuat( moi)?$"
  ],
  "examples": [
   "Danh mục hãng sản xuất",
   "them moi danh muc hang san xuat"
  ],
  "task": "thêm mới danh mục hãng sản xuất",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục hãng sản xuất.",
   "Nhấn Thêm mới.",
   "Nhập thông tin hãng sản xuất theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-loai-benh-an",
  "title": "Thêm mới danh mục loại bệnh án",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục loại bệnh án"
  ],
  "patterns": [
   "^(huong dan )?danh muc loai benh an( o dau)?$",
   "(them moi|them|tao|nhap) danh muc loai benh an(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc loai benh an o dau",
   "(them moi|them|tao) loai benh an( moi)?$"
  ],
  "examples": [
   "Danh mục loại bệnh án",
   "them moi danh muc loai benh an"
  ],
  "task": "thêm mới danh mục loại bệnh án",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục loại bệnh án.",
   "Nhấn Thêm mới.",
   "Nhập thông tin loại bệnh án theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-nha-cung-cap",
  "title": "Thêm mới danh mục nhà cung cấp",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục nhà cung cấp"
  ],
  "patterns": [
   "^(huong dan )?danh muc nha cung cap( o dau)?$",
   "(them moi|them|tao|nhap) danh muc nha cung cap(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc nha cung cap o dau",
   "(them moi|them|tao) nha cung cap( moi)?$"
  ],
  "examples": [
   "Danh mục nhà cung cấp",
   "them moi danh muc nha cung cap"
  ],
  "task": "thêm mới danh mục nhà cung cấp",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục nhà cung cấp.",
   "Nhấn Thêm mới.",
   "Nhập thông tin nhà cung cấp theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-thuoc-vat-tu",
  "title": "Thêm mới danh mục thuốc – vật tư",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục thuốc vật tư"
  ],
  "patterns": [
   "^(huong dan )?danh muc thuoc vat tu( o dau)?$",
   "(them moi|them|tao|nhap) danh muc thuoc vat tu(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc thuoc vat tu o dau",
   "(them moi|them|tao) thuoc vat tu( moi)?$",
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) danh muc (thuoc|vat tu)( moi)?$"
  ],
  "examples": [
   "Danh mục thuốc – vật tư",
   "them moi danh muc thuoc vat tu"
  ],
  "task": "thêm mới danh mục thuốc – vật tư",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục thuốc vật tư.",
   "Nhấn Thêm mới.",
   "Nhập thông tin thuốc – vật tư theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-phu-cap-pttt",
  "title": "Thêm mới danh mục phụ cấp PTTT",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục phụ cấp PTTT"
  ],
  "patterns": [
   "^(huong dan )?danh muc phu cap pttt( o dau)?$",
   "(them moi|them|tao|nhap) danh muc phu cap pttt(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc phu cap pttt o dau",
   "(them moi|them|tao) phu cap pttt( moi)?$"
  ],
  "examples": [
   "Danh mục phụ cấp PTTT",
   "them moi danh muc phu cap pttt"
  ],
  "task": "thêm mới danh mục phụ cấp PTTT",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục phụ cấp PTTT.",
   "Nhấn Thêm mới.",
   "Nhập thông tin phụ cấp PTTT theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-khoa-bac-si",
  "title": "Thêm mới danh mục khoa bác sĩ",
  "patterns": [
   "^(huong dan )?danh muc khoa bac si( o dau)?$",
   "(them moi|them|tao|nhap) danh muc khoa bac si(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc khoa bac si o dau",
   "(them moi|them|tao) khoa bac si( moi)?$"
  ],
  "examples": [
   "Danh mục khoa bác sĩ",
   "them moi danh muc khoa bac si"
  ],
  "task": "thêm mới danh mục khoa bác sĩ",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin khoa bác sĩ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-don-vi-tinh",
  "title": "Thêm mới danh mục đơn vị tính",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "DM đơn vị tính"
  ],
  "patterns": [
   "^(huong dan )?danh muc don vi tinh( o dau)?$",
   "(them moi|them|tao|nhap) danh muc don vi tinh(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc don vi tinh o dau",
   "(them moi|them|tao) don vi tinh( moi)?$"
  ],
  "examples": [
   "Danh mục đơn vị tính",
   "them moi danh muc don vi tinh"
  ],
  "task": "thêm mới danh mục đơn vị tính",
  "steps": [
   "Vào Danh mục → Danh mục dược → DM đơn vị tính.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đơn vị tính theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-trang-thai",
  "title": "Thêm mới danh mục trạng thái",
  "patterns": [
   "^(huong dan )?danh muc trang thai( o dau)?$",
   "(them moi|them|tao|nhap) danh muc trang thai(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc trang thai o dau",
   "(them moi|them|tao) trang thai( moi)?$"
  ],
  "examples": [
   "Danh mục trạng thái",
   "them moi danh muc trang thai"
  ],
  "task": "thêm mới danh mục trạng thái",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin trạng thái theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-duong-dung",
  "title": "Thêm mới danh mục đường dùng",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục đường dùng"
  ],
  "patterns": [
   "^(huong dan )?danh muc duong dung( o dau)?$",
   "(them moi|them|tao|nhap) danh muc duong dung(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc duong dung o dau",
   "(them moi|them|tao) duong dung( moi)?$"
  ],
  "examples": [
   "Danh mục đường dùng",
   "them moi danh muc duong dung"
  ],
  "task": "thêm mới danh mục đường dùng",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục đường dùng.",
   "Nhấn Thêm mới.",
   "Nhập thông tin đường dùng theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-chinh-sach",
  "title": "Thêm mới danh mục chính sách",
  "patterns": [
   "^(huong dan )?danh muc chinh sach( o dau)?$",
   "(them moi|them|tao|nhap) danh muc chinh sach(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc chinh sach o dau",
   "(them moi|them|tao) chinh sach( moi)?$"
  ],
  "examples": [
   "Danh mục chính sách",
   "them moi danh muc chinh sach"
  ],
  "task": "thêm mới danh mục chính sách",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin chính sách theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-thong-bao",
  "title": "Thêm mới danh mục thông báo",
  "patterns": [
   "^(huong dan )?danh muc thong bao( o dau)?$",
   "(them moi|them|tao|nhap) danh muc thong bao(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc thong bao o dau",
   "(them moi|them|tao) thong bao( moi)?$"
  ],
  "examples": [
   "Danh mục thông báo",
   "them moi danh muc thong bao"
  ],
  "task": "thêm mới danh mục thông báo",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin thông báo theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-hoat-chat",
  "title": "Thêm mới danh mục hoạt chất",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục hoạt chất"
  ],
  "patterns": [
   "^(huong dan )?danh muc hoat chat( o dau)?$",
   "(them moi|them|tao|nhap) danh muc hoat chat(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc hoat chat o dau",
   "(them moi|them|tao) hoat chat( moi)?$"
  ],
  "examples": [
   "Danh mục hoạt chất",
   "them moi danh muc hoat chat"
  ],
  "task": "thêm mới danh mục hoạt chất",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục hoạt chất.",
   "Nhấn Thêm mới.",
   "Nhập thông tin hoạt chất theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-biet-duoc",
  "title": "Thêm mới danh mục biệt dược",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục biệt dược"
  ],
  "patterns": [
   "^(huong dan )?danh muc biet duoc( o dau)?$",
   "(them moi|them|tao|nhap) danh muc biet duoc(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc biet duoc o dau",
   "(them moi|them|tao) biet duoc( moi)?$"
  ],
  "examples": [
   "Danh mục biệt dược",
   "them moi danh muc biet duoc"
  ],
  "task": "thêm mới danh mục biệt dược",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục biệt dược.",
   "Nhấn Thêm mới.",
   "Nhập thông tin biệt dược theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-loai-thau",
  "title": "Thêm mới danh mục loại thầu",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục loại thầu"
  ],
  "patterns": [
   "^(huong dan )?danh muc loai thau( o dau)?$",
   "(them moi|them|tao|nhap) danh muc loai thau(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc loai thau o dau",
   "(them moi|them|tao) loai thau( moi)?$"
  ],
  "examples": [
   "Danh mục loại thầu",
   "them moi danh muc loai thau"
  ],
  "task": "thêm mới danh mục loại thầu",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục loại thầu.",
   "Nhấn Thêm mới.",
   "Nhập thông tin loại thầu theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-mien-giam",
  "title": "Thêm mới danh mục miễn giảm",
  "patterns": [
   "^(huong dan )?danh muc mien giam( o dau)?$",
   "(them moi|them|tao|nhap) danh muc mien giam(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc mien giam o dau",
   "(them moi|them|tao) mien giam( moi)?$"
  ],
  "examples": [
   "Danh mục miễn giảm",
   "them moi danh muc mien giam"
  ],
  "task": "thêm mới danh mục miễn giảm",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin miễn giảm theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-cach-dung",
  "title": "Thêm mới danh mục cách dùng",
  "patterns": [
   "^(huong dan )?danh muc cach dung( o dau)?$",
   "(them moi|them|tao|nhap) danh muc cach dung(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc cach dung o dau",
   "(them moi|them|tao) cach dung( moi)?$"
  ],
  "examples": [
   "Danh mục cách dùng",
   "them moi danh muc cach dung"
  ],
  "task": "thêm mới danh mục cách dùng",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin cách dùng theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-quan-ham",
  "title": "Thêm mới danh mục quân hàm",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục quân hàm"
  ],
  "patterns": [
   "^(huong dan )?danh muc quan ham( o dau)?$",
   "(them moi|them|tao|nhap) danh muc quan ham(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc quan ham o dau",
   "(them moi|them|tao) quan ham( moi)?$"
  ],
  "examples": [
   "Danh mục quân hàm",
   "them moi danh muc quan ham"
  ],
  "task": "thêm mới danh mục quân hàm",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục quân hàm.",
   "Nhấn Thêm mới.",
   "Nhập thông tin quân hàm theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-nhom-khoa",
  "title": "Thêm mới nhóm khoa",
  "menuPath": [
   "Danh mục",
   "Danh mục hệ thống",
   "Quản lý nhóm khoa"
  ],
  "patterns": [
   "^(huong dan )?quan ly nhom khoa( o dau)?$",
   "(them moi|them|tao|nhap) quan ly nhom khoa(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "quan ly nhom khoa o dau",
   "(them moi|them|tao) nhom khoa( moi)?$"
  ],
  "examples": [
   "Quản lý nhóm khoa",
   "them moi quan ly nhom khoa"
  ],
  "task": "thêm mới nhóm khoa",
  "steps": [
   "Vào Danh mục → Danh mục hệ thống → Quản lý nhóm khoa.",
   "Nhấn Thêm mới.",
   "Nhập thông tin nhóm khoa theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-giuong",
  "title": "Thêm mới danh mục giường",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục giường bệnh"
  ],
  "patterns": [
   "^(huong dan )?danh muc giuong( o dau)?$",
   "(them moi|them|tao|nhap) danh muc giuong(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc giuong o dau",
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) danh muc giuong( benh)?( moi)?$"
  ],
  "examples": [
   "Danh mục giường",
   "them moi danh muc giuong"
  ],
  "task": "thêm mới danh mục giường",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục giường bệnh.",
   "Nhấn Thêm mới.",
   "Nhập thông tin giường theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-phong",
  "title": "Thêm mới phòng",
  "menuPath": [
   "Danh mục",
   "Danh mục hệ thống",
   "Quản lý phòng"
  ],
  "patterns": [
   "^(huong dan )?quan ly phong( o dau)?$",
   "(them moi|them|tao|nhap) quan ly phong(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "quan ly phong o dau",
   "(them moi|them|tao) phong( moi)?$",
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) danh muc phong( moi)?$"
  ],
  "examples": [
   "Quản lý phòng",
   "them moi quan ly phong"
  ],
  "task": "thêm mới phòng",
  "steps": [
   "Vào Danh mục → Danh mục hệ thống → Quản lý phòng.",
   "Nhấn Thêm mới.",
   "Nhập thông tin phòng theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-khoa",
  "title": "Thêm mới khoa",
  "menuPath": [
   "Danh mục",
   "Danh mục hệ thống",
   "Quản lý khoa"
  ],
  "patterns": [
   "^(huong dan )?quan ly khoa( o dau)?$",
   "(them moi|them|tao|nhap) quan ly khoa(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "quan ly khoa o dau",
   "(them moi|them|tao) khoa( moi)?$",
   "^(huong dan )?(them moi|them|tao|sua|cap nhat) danh muc khoa( phong)?( moi)?$"
  ],
  "examples": [
   "Quản lý khoa",
   "them moi quan ly khoa"
  ],
  "task": "thêm mới khoa",
  "steps": [
   "Vào Danh mục → Danh mục hệ thống → Quản lý khoa.",
   "Nhấn Thêm mới.",
   "Nhập thông tin khoa theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-muc-kho",
  "title": "Thêm mới danh mục kho",
  "menuPath": [
   "Danh mục",
   "Danh mục dược",
   "Danh mục kho"
  ],
  "patterns": [
   "^(huong dan )?danh muc kho( o dau)?$",
   "(them moi|them|tao|nhap) danh muc kho(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "danh muc kho o dau",
   "(them moi|them|tao) kho( moi)?$"
  ],
  "examples": [
   "Danh mục kho",
   "them moi danh muc kho"
  ],
  "task": "thêm mới danh mục kho",
  "steps": [
   "Vào Danh mục → Danh mục dược → Danh mục kho.",
   "Nhấn Thêm mới.",
   "Nhập thông tin kho theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-the",
  "title": "Thêm mới thẻ",
  "patterns": [
   "^(huong dan )?quan ly the( o dau)?$",
   "(them moi|them|tao|nhap) quan ly the(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "quan ly the o dau",
   "(them moi|them|tao) the( moi)?$"
  ],
  "examples": [
   "Quản lý thẻ",
   "them moi quan ly the"
  ],
  "task": "thêm mới thẻ",
  "steps": [
   "Nhấn Thêm mới.",
   "Nhập thông tin thẻ theo yêu cầu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-nt-pttt-phu-thu-ds",
  "title": "Danh sách phiếu phụ thu nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "(danh sach|ds|xem) phieu phu thu.*noi tru|noi tru.*(danh sach|ds) phieu phu thu"
  ],
  "examples": [
   "Danh sách phiếu phụ thu nội trú",
   "noi tru ds phieu phu thu pttt"
  ],
  "task": "xem danh sách phiếu phụ thu nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Danh sách phiếu phụ thu."
  ]
 },
 {
  "id": "195-nt-pttt-tvt-ds",
  "title": "Danh sách phiếu TVT đi kèm nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "(danh sach|ds|xem) phieu tvt di kem.*noi tru|noi tru.*(danh sach|ds) phieu tvt"
  ],
  "examples": [
   "Danh sách phiếu TVT đi kèm nội trú",
   "noi tru ds phieu tvt di kem"
  ],
  "task": "xem danh sách phiếu TVT đi kèm nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Danh sách phiếu thuốc, vật tư đi kèm."
  ]
 },
 {
  "id": "195-nt-ba-chi-tiet-thong-tin-bn",
  "title": "Thông tin bệnh nhân trong bệnh án chi tiết",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "thong tin benh nhan.*benh an chi tiet|benh an chi tiet.*thong tin benh nhan"
  ],
  "examples": [
   "Thông tin bệnh nhân trong bệnh án chi tiết",
   "benh an chi tiet xem thong tin benh nhan"
  ],
  "task": "xem thông tin bệnh nhân trong bệnh án chi tiết",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi Bệnh án chi tiết.",
   "Click vào dòng có tên bệnh nhân để mở tab thông tin bệnh nhân."
  ]
 },
 {
  "id": "195-nt-tong-hop-phieu-tra",
  "title": "Tổng hợp phiếu trả thuốc, vật tư",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu trả thuốc, vật tư"
  ],
  "patterns": [
   "tong hop phieu tra thuoc(?!.*tu truc)|quan ly phieu tra thuoc.*noi tru"
  ],
  "examples": [
   "Tổng hợp phiếu trả thuốc, vật tư",
   "quan ly phieu tra thuoc noi tru"
  ],
  "task": "tổng hợp phiếu trả thuốc, vật tư",
  "steps": [
   "Vào Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu trả thuốc, vật tư.",
   "Nhập Kho lập, Bác sĩ, Ngày lập, Loại bệnh nhân.",
   "Chọn loại tổng hợp, phòng, loại phiếu, rồi tìm kiếm.",
   "Tick các phiếu thuốc vật tư của bệnh nhân cần tổng hợp.",
   "Nhấn Tạo phiếu hoặc Tạo phiếu theo mã BA.",
   "Sang Tab Danh sách phiếu trả để xem phiếu đã tổng hợp."
  ]
 },
 {
  "id": "195-nt-pttt-tvt-tao",
  "title": "Tạo phiếu TVT đi kèm nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tao phieu (tvt|thuoc.*vat tu) di kem.*noi tru|noi tru.*tao phieu tvt"
  ],
  "examples": [
   "Tạo phiếu TVT đi kèm nội trú",
   "noi tru tao phieu tvt di kem pttt"
  ],
  "task": "tạo phiếu thuốc vật tư đi kèm nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Tạo phiếu thuốc, vật tư đi kèm.",
   "Nhập thông tin còn thiếu hoặc chọn mẫu.",
   "Nhấn Lưu hoặc Lưu và In."
  ]
 },
 {
  "id": "195-thong-tin-tu-vong",
  "title": "Thông tin tử vong",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "(thong tin tu vong|bien ban kiem diem tu vong).*dieu tri ngoai tru",
   "dieu tri ngoai tru.*(thong tin tu vong|bien ban kiem diem tu vong)"
  ],
  "examples": [
   "thông tin tử vong điều trị ngoại trú",
   "dieu tri ngoai tru bien ban kiem diem tu vong"
  ],
  "task": "nhập thông tin tử vong",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Khác.",
   "Nhấn Thông tin tử vong.",
   "Nhập thông tin tử vong.",
   "Cần biên bản: tích Biên bản kiểm điểm tử vong để hiện phần nhập biên bản.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-nt-pttt-chuyen-loai",
  "title": "Chuyển loại PTTT nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "chuyen (loai|hang) pttt.*noi tru|noi tru.*chuyen (loai|hang) pttt"
  ],
  "examples": [
   "Chuyển loại PTTT nội trú",
   "noi tru chuyen hang pttt"
  ],
  "task": "chuyển hạng PTTT nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Chuyển hạng PTTT.",
   "Nhấn vào hạng muốn chuyển."
  ]
 },
 {
  "id": "195-nt-hoi-chan-thuoc-duyet-lanh-dao",
  "title": "Hội chẩn thuốc duyệt lãnh đạo",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "hoi chan thuoc duyet lanh dao|bien ban hoi chan.*duyet.*lanh dao"
  ],
  "examples": [
   "Tạo hội chẩn thuốc duyệt lãnh đạo",
   "bien ban hoi chan duyet thuoc lanh dao"
  ],
  "task": "tạo biên bản hội chẩn thuốc duyệt lãnh đạo",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc click đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu biên bản hội chẩn thuốc duyệt lãnh đạo.",
   "Nhập thông tin phiếu biên bản.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-xu-tri-dieu-tri-ngoai-tru",
  "title": "Xử trí điều trị ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "xu tri dieu tri( ngoai tru)?",
   "xu tri (ra vien|chuyen khoa|chuyen vien|xin ve|bo ve).*dieu tri"
  ],
  "examples": [
   "xử trí điều trị ngoại trú",
   "xu tri ra vien khi dieu tri"
  ],
  "task": "xử trí điều trị ngoại trú",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân trong danh sách điều trị.",
   "Mở Xử trí điều trị ngoại trú.",
   "Điền các trường thông tin còn trống trên form xử trí.",
   "Chọn loại xử trí: ra viện, chuyển khoa, chuyển viện, hẹn khám, xin về, bỏ về, đưa về hoặc tử vong.",
   "Điền các trường ở mục Xử trí tương ứng.",
   "Lưu xử trí."
  ],
  "note": "Thời gian ra viện/ra khoa phải lớn hơn thời gian vào viện/nhập khoa."
 },
 {
  "id": "195-danh-muc-phieu-in-ky-so",
  "title": "Xem, chỉnh sửa danh mục phiếu in, ký số",
  "menuPath": [
   "Danh mục",
   "Danh mục chung",
   "Danh mục phiếu in, ký số"
  ],
  "patterns": [
   "^(huong dan )?danh muc phieu in ky so( o dau)?$",
   "(xem chi tiet|chi tiet|sua|chinh sua) danh muc phieu in ky so",
   "danh muc phieu in ky so o dau"
  ],
  "examples": [
   "Danh mục phiếu in, ký số",
   "xem chi tiet danh muc phieu in ky so"
  ],
  "task": "xem, chỉnh sửa danh mục phiếu in, ký số",
  "steps": [
   "Vào Danh mục → Danh mục chung → Danh mục phiếu in, ký số.",
   "Nhấn Chi tiết để xem và chỉnh sửa."
  ]
 },
 {
  "id": "195-vp-chung-tu-bhxh",
  "title": "Quản lý hồ sơ chứng từ bảo hiểm xã hội",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý hồ sơ chứng từ bảo hiểm xã hội"
  ],
  "patterns": [
   "(quan ly )?(ho so )?chung tu (bhxh|bao hiem xa hoi|day cong)"
  ],
  "examples": [
   "Quản lý chứng từ đẩy cổng BHXH",
   "tìm hồ sơ chứng từ BHXH"
  ],
  "task": "tìm hồ sơ chứng từ bảo hiểm xã hội",
  "steps": [
   "Vào Viện phí và bảo hiểm → Quản lý hồ sơ chứng từ bảo hiểm xã hội.",
   "Chọn Ngày tiếp nhận, Loại chứng từ, Trạng thái.",
   "Nhập mã hoặc tên cần tìm.",
   "Bấm Tìm kiếm (F3).",
   "Xem Trạng thái của chứng từ trên danh sách."
  ]
 },
 {
  "id": "195-nt-pttt-cap-nhat-nhieu",
  "title": "Cập nhật nhiều PTTT nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "cap nhat nhieu.*pttt.*noi tru|noi tru.*cap nhat nhieu.*pttt"
  ],
  "examples": [
   "Cập nhật nhiều PTTT nội trú",
   "noi tru cap nhat nhieu phieu pttt"
  ],
  "task": "cập nhật nhiều phiếu PTTT nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Cập nhật nhiều phiếu PTTT.",
   "Nhập các thông tin còn thiếu.",
   "Nhấn Cập nhật."
  ]
 },
 {
  "id": "195-duoc-bo-sung-hoan-tra-tu-truc",
  "title": "Bổ sung, hoàn trả thuốc vật tư tủ trực",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Bổ sung, hoàn trả thuốc vật tư tủ trực"
  ],
  "patterns": [
   "bo sung.*hoan tra.*tu truc|(du tru|hoan tra) thuoc.*tu truc"
  ],
  "examples": [
   "Bổ sung, hoàn trả thuốc vật tư tủ trực",
   "tao phieu du tru thuoc tu truc"
  ],
  "task": "tạo phiếu dự trù hoặc hoàn trả tủ trực",
  "steps": [
   "Vào Dược → Điều chuyển giữa các kho → Bổ sung, hoàn trả thuốc vật tư tủ trực.",
   "Chọn Tạo phiếu dự trù hoặc Tạo phiếu hoàn trả.",
   "Nhập Kho lập, Kho xuất hoặc Kho nhận, Ngày lập.",
   "Gõ mã/tên vào ô Mã thuốc, nhập Số lượng từng dòng.",
   "Nhấn Lưu phiếu hoặc Gửi yêu cầu."
  ]
 },
 {
  "id": "195-chon-phong-kham-suc-khoe",
  "title": "Chọn phòng khám sức khỏe cá nhân khi tiếp nhận",
  "menuPath": [
   "Ngoại trú",
   "Tiếp nhận khám bệnh",
   "Tiếp nhận khám bệnh"
  ],
  "patterns": [
   "chon phong kham suc khoe",
   "phong kham suc khoe ca nhan.*(tiep nhan|chon|yeu cau kham)"
  ],
  "examples": [
   "chọn phòng khám sức khỏe",
   "chon phong kham suc khoe ca nhan khi tiep nhan"
  ],
  "task": "chọn phòng khám sức khỏe",
  "steps": [
   "Vào Ngoại trú → Tiếp nhận khám bệnh → Tiếp nhận khám bệnh.",
   "Chọn Đối tượng bệnh nhân.",
   "Điền thông tin hành chính, bảo hiểm y tế (nếu có), thông tin phiếu khám.",
   "Ở Thông tin phiếu khám, chọn Yêu cầu khám.",
   "Mở Chọn phòng khám sức khỏe cá nhân theo yêu cầu khám.",
   "Tích chọn phòng khám nhận kết quả khám (một phòng Không bắt buộc).",
   "Lưu phòng khám vừa chọn để đóng drawer.",
   "Lưu thông tin tiếp nhận cho bệnh nhân."
  ]
 },
 {
  "id": "195-benh-an-phuc-hoi-chuc-nang",
  "title": "Bệnh án ngoại trú Phục hồi chức năng",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "benh an.*(phuc hoi chuc nang|phcn).*dieu tri ngoai tru",
   "dieu tri ngoai tru.*benh an.*(phuc hoi chuc nang|phcn)"
  ],
  "examples": [
   "bệnh án phục hồi chức năng điều trị ngoại trú",
   "dieu tri ngoai tru benh an phcn"
  ],
  "task": "nhập bệnh án phục hồi chức năng",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Bệnh án chi tiết.",
   "Nhập thông tin các tab Hỏi khám bệnh.",
   "Nhập thông tin tổng kết bệnh án.",
   "Nhấn Lưu để lưu toàn bộ thông tin bệnh án."
  ]
 },
 {
  "id": "195-duoc-duyet-dieu-chuyen-kho",
  "title": "Duyệt điều chuyển giữa các kho",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt điều chuyển giữa các kho"
  ],
  "patterns": [
   "duyet.*dieu chuyen.*(kho khac|giua cac kho)"
  ],
  "examples": [
   "duyệt điều chuyển giữa các kho",
   "duyet dieu chuyen giua cac kho"
  ],
  "task": "duyệt điều chuyển giữa các kho",
  "steps": [
   "Vào Dược → Duyệt yêu cầu → Duyệt điều chuyển giữa các kho.",
   "Chọn Tên kho, khoảng ngày, Loại phiếu, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn phiếu cần duyệt, kiểm tra thuốc và số lượng.",
   "Bấm Duyệt phiếu, kiểm tra thông tin trên phiếu.",
   "Bấm Chấp nhận để duyệt, hoặc Từ chối để từ chối duyệt.",
   "Hủy gửi duyệt: chọn phiếu, bấm Hủy gửi duyệt và đồng ý xác nhận; phiếu về trạng thái tạo mới. In phiếu: chọn phiếu rồi chọn mẫu in."
  ],
  "note": "Phiếu đã Từ chối không hủy được trạng thái từ chối."
 },
 {
  "id": "195-nt-phieu-linh",
  "title": "Phiếu lĩnh thuốc, vật tư nội trú",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu lĩnh thuốc, vật tư nội trú"
  ],
  "patterns": [
   "phieu linh thuoc.*noi tru|tong hop phieu linh.*noi tru"
  ],
  "examples": [
   "Quản lý phiếu lĩnh thuốc, vật tư nội trú",
   "tong hop phieu linh thuoc noi tru"
  ],
  "task": "tổng hợp phiếu lĩnh thuốc, vật tư nội trú",
  "steps": [
   "Vào Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu lĩnh thuốc, vật tư nội trú.",
   "Nhập Kho lập, Bác sĩ, Ngày lập, Loại bệnh nhân.",
   "Chọn loại tổng hợp, phòng, loại phiếu, rồi tìm kiếm.",
   "Tick các phiếu thuốc vật tư của bệnh nhân cần tổng hợp.",
   "Nhấn Tạo phiếu hoặc Tạo phiếu theo mã BA.",
   "Sang Tab Danh sách phiếu lĩnh để xem phiếu đã tổng hợp."
  ]
 },
 {
  "id": "195-nt-lich-su-benh-nhan",
  "title": "Lịch sử bệnh nhân nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "lich su benh nhan.*noi tru|noi tru.*lich su benh nhan"
  ],
  "examples": [
   "Lịch sử bệnh nhân nội trú",
   "noi tru xem lich su benh nhan"
  ],
  "task": "xem lịch sử bệnh nhân nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, vào Lịch sử bệnh nhân.",
   "Tìm trong danh sách các lần khám.",
   "Chọn một bản ghi để xem chi tiết."
  ]
 },
 {
  "id": "195-nt-pttt-phu-thu-tao",
  "title": "Tạo phiếu phụ thu PTTT nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tao phieu phu thu.*noi tru|noi tru.*tao phieu phu thu"
  ],
  "examples": [
   "Tạo phiếu phụ thu PTTT nội trú",
   "noi tru tao phieu phu thu"
  ],
  "task": "tạo phiếu phụ thu nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Tạo phiếu phụ thu.",
   "Nhập thông tin còn thiếu hoặc chọn mẫu.",
   "Nhấn Lưu hoặc Lưu và In."
  ]
 },
 {
  "id": "195-nt-pttt-truoc-mo",
  "title": "Chuẩn bị trước mổ nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "chuan bi truoc mo.*noi tru|noi tru.*chuan bi truoc mo"
  ],
  "examples": [
   "Chuẩn bị trước mổ nội trú",
   "noi tru nhap chuan bi truoc mo"
  ],
  "task": "nhập chuẩn bị trước mổ nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên dịch vụ, nhấn Chuẩn bị trước mổ.",
   "Nhập thông tin còn thiếu hoặc chọn mẫu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-quan-ly-file-dinh-kem",
  "title": "Quản lý file đính kèm",
  "patterns": [
   "quan ly file dinh kem",
   "(upload|tai len|dinh kem) file.*(ho so|benh an|phieu)",
   "chon file pdf hinh anh.*dinh kem"
  ],
  "examples": [
   "Quản lý file đính kèm",
   "upload file dinh kem ho so benh an"
  ],
  "task": "đính kèm file vào hồ sơ",
  "steps": [
   "Chọn đúng bệnh nhân.",
   "Mở tab Danh sách phiếu đính kèm.",
   "Chọn loại mẫu người dùng đính kèm.",
   "Nhấn Chọn file PDF, hình ảnh.",
   "Chọn file cần tải lên rồi nhấn Open.",
   "Kiểm tra file đã hiện trong danh sách đính kèm."
  ],
  "note": "Chưa chọn loại phiếu, hệ thống cảnh báo khi tải file."
 },
 {
  "id": "195-cls-ke-thuoc-kem-xet-nghiem",
  "title": "Kê thuốc, vật tư kèm xét nghiệm",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "(xuat|ke) thuoc.*(kem|theo).*(xet nghiem|dich vu xn)",
   "thuoc vat tu kem theo xet nghiem"
  ],
  "examples": [
   "Xuất thuốc kèm theo xét nghiệm",
   "kê thuốc vật tư kèm xét nghiệm"
  ],
  "task": "kê thuốc, vật tư kèm xét nghiệm",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân, nhấp đúp dịch vụ cần kê thuốc kèm theo.",
   "Mở tab Kê thuốc, vật tư kèm theo.",
   "Chọn Loại kê, Kho thuốc và các trường bắt buộc.",
   "Kê thuốc, vật tư vào danh sách.",
   "Bấm Lưu (F4)."
  ]
 },
 {
  "id": "195-phieu-cham-soc-cap-2-3",
  "title": "Phiếu chăm sóc cấp II, III",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "phieu cham soc cap (2|3|ii|iii).*dieu tri ngoai tru",
   "dieu tri ngoai tru.*phieu cham soc cap (2|3|ii|iii)",
   "pcsii.*dieu tri ngoai tru"
  ],
  "examples": [
   "phiếu chăm sóc cấp 2 3 điều trị ngoại trú",
   "tao moi pcsii dieu tri ngoai tru"
  ],
  "task": "tạo phiếu chăm sóc cấp II, III",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Phiếu chăm sóc cấp II, III.",
   "Nhấn Tạo mới PCSII.",
   "Nhập thông tin phiếu chăm sóc cấp II, III (phiếu chung).",
   "Lưu phiếu, hoặc nhấn Lưu & tạo PCSII CT để tạo tiếp phiếu chi tiết."
  ]
 },
 {
  "id": "195-phieu-truyen-dich",
  "title": "Phiếu thông tin truyền dịch",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "phieu (thong tin )?truyen dich.*dieu tri ngoai tru",
   "dieu tri ngoai tru.*phieu (thong tin )?truyen dich"
  ],
  "examples": [
   "phiếu truyền dịch điều trị ngoại trú",
   "tao phieu thong tin truyen dich dieu tri ngoai tru"
  ],
  "task": "tạo phiếu truyền dịch",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Phiếu thông tin truyền dịch.",
   "Tạo phiếu mới.",
   "Nhập thông tin phiếu truyền dịch.",
   "Lưu để phiếu hiện lên danh sách phiếu truyền dịch."
  ]
 },
 {
  "id": "195-duoc-du-tru-tieu-hao",
  "title": "Dự trù, hoàn trả tiêu hao khoa phòng",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Dự trù, hoàn trả tiêu hao khoa phòng"
  ],
  "patterns": [
   "^(tao phieu |lap phieu )?du tru( vat tu)? tieu hao"
  ],
  "examples": [
   "Dự trù vật tư tiêu hao",
   "tạo phiếu dự trù tiêu hao"
  ],
  "task": "tạo phiếu dự trù tiêu hao",
  "steps": [
   "Vào Dược → Điều chuyển giữa các kho → Dự trù, hoàn trả tiêu hao khoa phòng.",
   "Chọn kho, khoảng ngày, Trạng thái, bấm Tìm kiếm (F3).",
   "Chọn Tạo phiếu dự trù.",
   "Nhập Kho lập, Kho xuất, Ngày lập.",
   "Thêm vật tư ở ô Mã thuốc, nhập Số lượng.",
   "Bấm Lưu phiếu hoặc Gửi yêu cầu."
  ]
 },
 {
  "id": "195-nt-pttt-phcn",
  "title": "Phiếu thực hiện PHCN nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu thuc hien phcn.*noi tru|noi tru.*phieu.*phcn"
  ],
  "examples": [
   "Tạo phiếu thực hiện PHCN nội trú",
   "noi tru tao phieu phcn"
  ],
  "task": "tạo phiếu thực hiện PHCN nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, mở DS phiếu đã chỉ định.",
   "Chọn tab PTTT, chọn phiếu và dịch vụ.",
   "Chọn thao tác trên phiếu, nhấn Phiếu thực hiện kỹ thuật PHCN.",
   "Nhập thông tin còn thiếu hoặc chọn mẫu.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-kiem-tra-the-bh-cong-bh",
  "title": "Kiểm tra thẻ BHYT từ cổng bảo hiểm tại tiếp nhận",
  "menuPath": [
   "Ngoại trú",
   "Tiếp nhận khám bệnh",
   "Tiếp nhận khám bệnh"
  ],
  "patterns": [
   "kiem tra the (bh|bhyt|bao hiem).*(cong|tiep nhan)",
   "(cong bao hiem|kiem tra bhyt).*(tiep nhan|the)"
  ],
  "examples": [
   "kiểm tra thẻ BHYT từ cổng bảo hiểm",
   "kiem tra the bhyt o tiep nhan"
  ],
  "task": "kiểm tra thẻ BHYT từ cổng bảo hiểm",
  "steps": [
   "Vào Ngoại trú → Tiếp nhận khám bệnh → Tiếp nhận khám bệnh.",
   "Chọn Đối tượng bệnh nhân là BHYT.",
   "Điền mã thẻ BHYT vào trường Mã thẻ ở phần Bảo hiểm y tế.",
   "Bấm Kiểm tra BHYT.",
   "Xem kết quả ở màn hình Kiểm tra bảo hiểm y tế."
  ]
 },
 {
  "id": "195-xem-vien-phi-benh-nhan",
  "title": "Xem thông tin viện phí của bệnh nhân",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu viện phí bệnh nhân"
  ],
  "patterns": [
   "xem (thong tin )?vien phi( cua)?( benh nhan| bn)?",
   "thong tin vien phi cua (benh nhan|bn)"
  ],
  "examples": [
   "xem thông tin viện phí của bệnh nhân",
   "xem vien phi benh nhan"
  ],
  "task": "xem thông tin viện phí",
  "steps": [
   "Vào Viện phí và bảo hiểm → Thu viện phí bệnh nhân.",
   "Quét hoặc nhập mã BA để tìm kiếm.",
   "Xem Danh sách dịch vụ và Danh sách phiếu thu của bệnh nhân."
  ]
 },
 {
  "id": "195-benh-an-chi-tiet",
  "title": "Nhập thông tin chi tiết bệnh án ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "(nhap|dien).*(chi tiet benh an|benh an chi tiet)",
   "benh an chi tiet.*(dieu tri ngoai tru|nhap|o dau)"
  ],
  "examples": [
   "nhập thông tin chi tiết bệnh án",
   "benh an chi tiet dieu tri ngoai tru o dau"
  ],
  "task": "nhập chi tiết bệnh án",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Bệnh án chi tiết.",
   "Nhập thông tin các tab Hỏi khám bệnh.",
   "Nhập thông tin tổng kết bệnh án.",
   "Nhấn Lưu để lưu toàn bộ thông tin bệnh án."
  ]
 },
 {
  "id": "195-nt-so-ket-dieu-tri",
  "title": "Sơ kết điều trị nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so ket dieu tri.*noi tru|noi tru.*so ket dieu tri"
  ],
  "examples": [
   "Sơ kết điều trị nội trú",
   "noi tru tao so ket dieu tri"
  ],
  "task": "tạo phiếu sơ kết điều trị nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc click đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Sơ kết điều trị.",
   "Nhập thông tin sơ kết điều trị.",
   "Nhấn Lưu.",
   "Kiểm tra phiếu vừa thêm trong danh sách phiếu sơ kết."
  ]
 },
 {
  "id": "195-nt-tom-tat-benh-an",
  "title": "Tóm tắt bệnh án nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tom tat benh an.*noi tru|noi tru.*tom tat benh an",
   "tom tat ho so benh an.*noi tru"
  ],
  "examples": [
   "Tóm tắt bệnh án nội trú",
   "noi tru nhap tom tat benh an"
  ],
  "task": "nhập tóm tắt bệnh án nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc click đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Tóm tắt bệnh án.",
   "Nhập thông tin tóm tắt bệnh án.",
   "Nhập chẩn đoán vào viện, chẩn đoán ra viện, lý do vào viện, diễn biến, tiền sử, dấu hiệu lâm sàng.",
   "Ở tóm tắt kết quả CLS, có thể bấm ... để lấy CLS đã thực hiện.",
   "Ở Phẫu thuật, có thể bấm ... để lấy phẫu thuật đã thực hiện.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-danh-sach-to-dieu-tri",
  "title": "Cập nhật tờ điều trị trong danh sách tờ điều trị",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh"
  ],
  "patterns": [
   "(danh sach|cap nhat|sao chep|in) to dieu tri",
   "to dieu tri.*(cap nhat|sao chep|danh sach phieu)"
  ],
  "examples": [
   "danh sách tờ điều trị",
   "cap nhat to dieu tri"
  ],
  "task": "cập nhật tờ điều trị",
  "steps": [
   "Vào Ngoại trú → Khám bệnh.",
   "Chọn bệnh nhân, mở Danh sách phiếu chỉ định.",
   "Chọn tab Tờ điều trị.",
   "Bấm 3 chấm tại tờ điều trị, chọn Cập nhật phiếu.",
   "Nhập thông tin, nhấn Lưu (F4).",
   "Nhấn X để đóng form."
  ]
 },
 {
  "id": "195-phieu-truyen-mau",
  "title": "Phiếu truyền máu",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "phieu truyen mau(?! hoa hop).*dieu tri ngoai tru",
   "dieu tri ngoai tru.*phieu truyen mau(?! hoa hop)"
  ],
  "examples": [
   "phiếu truyền máu điều trị ngoại trú",
   "tao phieu truyen mau dieu tri ngoai tru"
  ],
  "task": "tạo phiếu truyền máu",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu truyền máu.",
   "Tạo phiếu mới.",
   "Nhập thông tin phiếu truyền máu chi tiết.",
   "Lưu để phiếu hiện lên danh sách phiếu truyền máu."
  ]
 },
 {
  "id": "195-lich-su-trong-nganh",
  "title": "Lịch sử khám chữa bệnh trong ngành",
  "menuPath": [
   "Ngoại trú",
   "Tiếp nhận khám bệnh",
   "Tiếp nhận khám bệnh"
  ],
  "patterns": [
   "lich su (kham|kham chua benh|bhyt) trong nganh"
  ],
  "examples": [
   "lịch sử khám chữa bệnh trong ngành",
   "lich su bhyt trong nganh"
  ],
  "task": "tra cứu lịch sử khám chữa bệnh trong ngành",
  "steps": [
   "Vào Ngoại trú → Tiếp nhận khám bệnh → Tiếp nhận khám bệnh.",
   "Chọn Lịch sử khám chữa bệnh trong ngành trên màn hình Tiếp nhận.",
   "Nhập Mã BHYT của bệnh nhân.",
   "Chọn Từ ngày - Đến ngày muốn tra cứu.",
   "Bấm tra cứu để xem lịch sử."
  ]
 },
 {
  "id": "195-phieu-da-chi-dinh-tab-xet-nghiem",
  "title": "Phiếu đã chỉ định – tab Xét nghiệm",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh"
  ],
  "patterns": [
   "phieu da chi dinh.*(tab xet nghiem|xet nghiem)",
   "tab xet nghiem.*(phieu|chi dinh|kham benh)"
  ],
  "examples": [
   "phiếu đã chỉ định tab xét nghiệm",
   "tab xet nghiem trong phieu da chi dinh"
  ],
  "task": "xem phiếu xét nghiệm đã chỉ định",
  "steps": [
   "Vào Ngoại trú → Khám bệnh.",
   "Chọn bệnh nhân, nhấn Khám bệnh hoặc nhấp đúp vào bệnh nhân.",
   "Chọn DS phiếu đã chỉ định.",
   "Chọn tab Xét nghiệm.",
   "Xem danh sách phiếu xét nghiệm đã chỉ định cho bệnh nhân."
  ]
 },
 {
  "id": "195-vp-phat-hanh-hoa-don-gop",
  "title": "Phát hành hoá đơn (gộp)",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Phát hành hoá đơn (gộp)"
  ],
  "patterns": [
   "^(huong dan |cach )?phat hanh hoa don( gop)?$",
   "phat hanh hoa don gop"
  ],
  "examples": [
   "Phát hành hóa đơn",
   "phat hanh hoa don gop"
  ],
  "task": "phát hành hóa đơn gộp",
  "steps": [
   "Vào Viện phí và bảo hiểm → Phát hành hoá đơn (gộp).",
   "Chọn Từ–Đến ngày HĐ, Đối tượng, Trạng thái, Người thu.",
   "Bấm Tìm kiếm.",
   "Tích chọn hóa đơn cần phát hành.",
   "Bấm Phát hành.",
   "Kiểm tra, bổ sung thông tin trong Phát hành hóa đơn.",
   "Bấm Lưu và phát hành."
  ]
 },
 {
  "id": "195-duyet-phieu-lt-his4-bo-sung",
  "title": "Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0"
  ],
  "patterns": [
   "huy duyet phieu.*lien thong his 4",
   "chap nhan.*duyet phieu.*his 4",
   "duyet phieu du tru hoan tra lien thong his 4"
  ],
  "examples": [
   "Duyệt phiếu dự trù hoàn trả liên thông His 4.0 - His 4.0",
   "huy duyet phieu lien thong his 4.0"
  ],
  "task": "duyệt, từ chối hoặc hủy duyệt phiếu liên thông His 4.0",
  "steps": [
   "Vào Dược → Liên thông dược → Duyệt phiếu dự trù, hoàn trả liên thông His 4.0 - His 4.0.",
   "Chọn kho, thời gian, loại phiếu, hình thức, trạng thái.",
   "Nhấn tìm kiếm.",
   "Chọn phiếu cần duyệt rồi nhấn Duyệt phiếu.",
   "Kiểm tra thông tin trên phiếu.",
   "Nhấn Chấp nhận để duyệt hoặc Từ chối để từ chối."
  ],
  "note": "Phiếu đã từ chối không hủy được trạng thái từ chối; hủy duyệt bằng nút Huỷ duyệt."
 },
 {
  "id": "195-benh-an-y-hoc-co-truyen",
  "title": "Bệnh án ngoại trú Y học cổ truyền",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "benh an (ngoai tru )?(y hoc co truyen|yhct)"
  ],
  "examples": [
   "bệnh án ngoại trú y học cổ truyền",
   "benh an yhct"
  ],
  "task": "nhập bệnh án y học cổ truyền",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Bệnh án chi tiết.",
   "Nhập thông tin các tab Hỏi khám bệnh.",
   "Nhập thông tin tổng kết bệnh án.",
   "Nhấn Lưu để lưu toàn bộ thông tin bệnh án."
  ]
 },
 {
  "id": "195-vp-duyet-bao-hiem",
  "title": "Duyệt BHYT",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Duyệt bảo hiểm"
  ],
  "patterns": [
   "^duyet (bhyt|bao hiem)( ho so| benh nhan)?$",
   "duyet ho so (bhyt|bao hiem)"
  ],
  "examples": [
   "Duyệt BHYT",
   "duyệt hồ sơ bảo hiểm"
  ],
  "task": "duyệt hồ sơ bảo hiểm",
  "steps": [
   "Vào Viện phí và bảo hiểm → Duyệt bảo hiểm.",
   "Chọn Ngày ra viện, Đối tượng, Loại KCB, Trạng thái duyệt.",
   "Bấm Tìm kiếm (F3).",
   "Tích chọn hồ sơ cần duyệt.",
   "Bấm Duyệt.",
   "Kiểm tra Trạng thái duyệt trên danh sách."
  ]
 },
 {
  "id": "195-nt-tao-phieu-truyen-dich",
  "title": "Tạo phiếu truyền dịch",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tao phieu (thong tin )?truyen dich.*noi tru",
   "noi tru.*tao phieu (thong tin )?truyen dich"
  ],
  "examples": [
   "Tạo phiếu truyền dịch nội trú",
   "noi tru tao phieu truyen dich"
  ],
  "task": "tạo phiếu truyền dịch",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin truyền dịch.",
   "Nhập thông tin phiếu truyền dịch.",
   "Lưu phiếu; bản ghi hiện trong danh sách phiếu truyền dịch."
  ]
 },
 {
  "id": "195-nt-benh-an-phuc-hoi-chuc-nang",
  "title": "Bệnh án phục hồi chức năng",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an phuc hoi chuc nang(?! nhi).*noi tru",
   "noi tru.*benh an phuc hoi chuc nang(?! nhi)"
  ],
  "examples": [
   "Nhập bệnh án phục hồi chức năng nội trú",
   "noi tru nhap benh an phuc hoi chuc nang"
  ],
  "task": "nhập bệnh án phục hồi chức năng",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án phục hồi chức năng.",
   "Điền tab Khám bệnh, đủ Lý do vào viện.",
   "Điền tab Tổng kết hồ sơ bệnh án.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-phieu-di-ung-thuoc",
  "title": "Phiếu dị ứng thuốc",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh"
  ],
  "patterns": [
   "phieu di ung thuoc",
   "(nhap|ghi) di ung thuoc.*(kham benh|phieu)"
  ],
  "examples": [
   "phiếu dị ứng thuốc",
   "nhap phieu di ung thuoc o kham benh"
  ],
  "task": "nhập phiếu dị ứng thuốc",
  "steps": [
   "Vào Ngoại trú → Khám bệnh.",
   "Chọn bệnh nhân, nhấn Bắt đầu khám hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Danh sách phiếu.",
   "Nhấn Phiếu dị ứng thuốc.",
   "Làm mới form nhập.",
   "Nhập tên thuốc để tìm kiếm, chọn thuốc.",
   "Nhập tình trạng dị ứng, biểu hiện vào ô nội dung.",
   "Nhấn Lưu để phiếu hiện xuống lưới danh sách dị ứng thuốc."
  ]
 },
 {
  "id": "195-cls-nhap-papanicolaou",
  "title": "Nhập KQ nhuộm phiến đồ Papanicolaou",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq).*(papanicolaou|phien do)"
  ],
  "examples": [
   "Nhập KQ nhuộm phiến đồ Papanicolaou",
   "nhap ket qua papanicolaou"
  ],
  "task": "nhập kết quả Papanicolaou",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả nhuộm phiến đồ Papanicolaou.",
   "Chọn Mô tả, Chẩn đoán tế bào học; nhập Kết luận.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-nt-kham-chuyen-khoa-noi-vien",
  "title": "Khám chuyên khoa nội viện",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "^(?!.*tra cuu).*kham chuyen khoa.*noi vien"
  ],
  "examples": [
   "Khám chuyên khoa nội viện",
   "xem phieu chuyen kham chuyen khoa noi vien"
  ],
  "task": "xem phiếu khám chuyên khoa nội viện",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị.",
   "Nhấn Chuyên khoa, rồi Khám chuyên khoa (nội viện).",
   "Xem danh sách phiếu chuyển khám chuyên khoa nội viện."
  ]
 },
 {
  "id": "195-nt-thong-tin-tu-vong",
  "title": "Thông tin tử vong",
  "patterns": [
   "(thong tin tu vong|phieu tu vong).*noi tru",
   "noi tru.*(thong tin tu vong|phieu tu vong)"
  ],
  "examples": [
   "Thông tin tử vong nội trú",
   "noi tru nhap phieu tu vong"
  ],
  "task": "nhập thông tin tử vong",
  "steps": [
   "Mở hồ sơ bệnh nhân, vào menu Khác/Thông tin tử vong.",
   "Nhập thông tin tử vong.",
   "Cần biên bản kiểm điểm thì tick Biên bản kiểm điểm tử vong rồi nhập.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-nt-ds-cho-tiep-nhan",
  "title": "Danh sách bệnh nhân chờ tiếp nhận nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "danh sach benh nhan cho tiep nhan noi tru"
  ],
  "examples": [
   "Danh sách bệnh nhân chờ tiếp nhận nội trú",
   "danh sach benh nhan cho tiep nhan noi tru"
  ],
  "task": "xem bệnh nhân chờ tiếp nhận nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn trạng thái Chờ nhập khoa.",
   "Nhập mã hoặc tên bệnh nhân, khoảng ngày vào nếu cần.",
   "Nhấn Tìm kiếm."
  ]
 },
 {
  "id": "195-nt-tao-phieu-truyen-mau",
  "title": "Tạo phiếu truyền máu",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tao phieu truyen mau(?! hoa hop).*noi tru",
   "noi tru.*tao phieu truyen mau(?! hoa hop)"
  ],
  "examples": [
   "Tạo phiếu truyền máu nội trú",
   "noi tru tao phieu truyen mau"
  ],
  "task": "tạo phiếu truyền máu",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Tạo phiếu truyền máu.",
   "Nhập thông tin phiếu truyền máu chi tiết.",
   "Lưu phiếu; bản ghi hiện trong danh sách phiếu truyền máu."
  ]
 },
 {
  "id": "195-nt-chuyen-vien",
  "title": "Chuyển viện nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "chuyen vien.*noi tru|noi tru.*chuyen vien"
  ],
  "examples": [
   "Chuyển viện nội trú",
   "noi tru chuyen vien cho benh nhan"
  ],
  "task": "chuyển viện cho bệnh nhân nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, vào Chuyển viện.",
   "Nhập Nơi chuyển đến và Lý do chuyển viện.",
   "Nhập các thông tin liên quan, đủ ô bắt buộc *.",
   "Nhấn Lưu (F4)."
  ]
 },
 {
  "id": "195-ky-va-trinh-ky-so",
  "title": "Ký và trình Ký số/ Ký điện tử",
  "patterns": [
   "ky va trinh ky so",
   "ky so phieu da chi dinh.*(trinh|hoan tat)",
   "hoan tat ky so phieu chi dinh"
  ],
  "examples": [
   "Ký và trình Ký số/ Ký điện tử",
   "ky va trinh ky so phieu da chi dinh"
  ],
  "task": "ký số phiếu đã chỉ định",
  "steps": [
   "Chọn bệnh nhân trong danh sách bệnh nhân chờ ký.",
   "Mở tab Danh phiếu đã chỉ định.",
   "Chọn phiếu cần ký số.",
   "Kiểm tra nội dung phiếu hiển thị.",
   "Chọn Thêm chữ ký và chọn chữ ký phù hợp.",
   "Kéo chữ ký đến đúng vị trí trên phiếu.",
   "Nhấn Hoàn tất ký số.",
   "Kiểm tra thông báo Ký số thành công."
  ],
  "note": "Không chia sẻ PIN/mật khẩu ký số trong chat."
 },
 {
  "id": "195-dong-bo-his-emr",
  "title": "Đồng bộ thông tin bệnh án từ HIS sang EMR",
  "patterns": [
   "dong bo thong tin benh an tu his sang emr",
   "dong bo benh nhan len emr",
   "huy dong bo emr.*benh an"
  ],
  "examples": [
   "Đồng bộ thông tin bệnh án từ HIS sang EMR",
   "dong bo benh nhan len emr"
  ],
  "task": "đồng bộ bệnh án HIS sang EMR",
  "steps": [
   "Chọn Từ ngày, Đến ngày, Trạng thái, Khoa, Phòng, Đối tượng.",
   "Nhấn Làm mới.",
   "Mở tab DS BN cần sang gửi EMR.",
   "Tích các bệnh nhân cần đồng bộ.",
   "Nhấn Đồng bộ EMR.",
   "Kiểm tra thông báo Đồng bộ EMR thành công."
  ],
  "note": "Hủy: ở DS bệnh nhân đã gửi EMR, tích hồ sơ rồi nhấn Hủy đồng bộ EMR."
 },
 {
  "id": "195-so-ket-dieu-tri-15-ngay",
  "title": "Sơ kết điều trị 15 ngày",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "so ket (dieu tri|to dieu tri)( 15 ngay)?"
  ],
  "examples": [
   "sơ kết điều trị 15 ngày",
   "tao phieu so ket dieu tri"
  ],
  "task": "tạo phiếu sơ kết điều trị",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Sơ kết điều trị.",
   "Tạo phiếu mới.",
   "Nhập thông tin sơ kết điều trị.",
   "Nhấn Lưu để phiếu hiện lên danh sách phiếu sơ kết."
  ]
 },
 {
  "id": "195-vp-ky-danh-muc-bhyt",
  "title": "Ký số và xuất danh mục BHYT",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Ký số và xuất danh mục BHYT"
  ],
  "patterns": [
   "ky (so )?(va xuat )?danh muc (bhxh|bhyt)",
   "xuat danh muc (bhxh|bhyt)"
  ],
  "examples": [
   "Ký danh mục BHXH",
   "ký số và xuất danh mục BHYT"
  ],
  "task": "ký số và xuất danh mục BHYT",
  "steps": [
   "Vào Viện phí và bảo hiểm → Ký số và xuất danh mục BHYT.",
   "Chọn Loại danh mục, nhập Từ khóa nếu cần.",
   "Bấm Tìm kiếm.",
   "Tích chọn danh mục cần ký.",
   "Bấm Ký số.",
   "Bấm Xuất danh mục."
  ]
 },
 {
  "id": "195-nha-thuoc-duyet-nha-thuoc-khac",
  "title": "Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt điều chuyển giữa các kho"
  ],
  "patterns": [
   "duyet.*(du tru|hoan tra).*nha thuoc khac"
  ],
  "examples": [
   "Duyệt dự trù, hoàn trả thuốc từ nhà thuốc khác",
   "duyet hoan tra nha thuoc khac"
  ],
  "task": "duyệt dự trù, hoàn trả nhà thuốc khác",
  "steps": [
   "Vào Dược → Duyệt yêu cầu → Duyệt điều chuyển giữa các kho.",
   "Chọn Tên kho, khoảng ngày, Loại phiếu, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn phiếu cần duyệt, kiểm tra thuốc và số lượng.",
   "Bấm Duyệt phiếu.",
   "Bấm Chấp nhận để duyệt."
  ],
  "note": "Phiếu đã Từ chối không hủy được trạng thái từ chối."
 },
 {
  "id": "195-du-tru-lien-thong",
  "title": "Dự trù liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Dự trù liên thông"
  ],
  "patterns": [
   "^du tru lien thong$",
   "tao phieu du tru lien thong(?!.*his 4)",
   "gui yeu cau du tru lien thong(?!.*his 4)"
  ],
  "examples": [
   "Dự trù liên thông",
   "tao phieu du tru lien thong"
  ],
  "task": "tạo phiếu dự trù liên thông",
  "steps": [
   "Vào Dược → Liên thông dược → Dự trù liên thông.",
   "Chọn Tạo phiếu dự trù.",
   "Nhập Kho lập, Kho xuất, Ngày lập.",
   "Gõ mã hoặc tên thuốc vào ô Mã thuốc.",
   "Nhập Số lượng cho từng thuốc vật tư.",
   "Nhấn Lưu phiếu.",
   "Chọn phiếu rồi nhấn Gửi yêu cầu để gửi tuyến trên."
  ]
 },
 {
  "id": "195-hoan-tra-lien-thong",
  "title": "Hoàn trả liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Hoàn trả liên thông"
  ],
  "patterns": [
   "^hoan tra lien thong$",
   "tao phieu hoan tra lien thong(?!.*his 4)"
  ],
  "examples": [
   "Hoàn trả liên thông",
   "tao phieu hoan tra lien thong"
  ],
  "task": "tạo phiếu hoàn trả liên thông",
  "steps": [
   "Vào Dược → Liên thông dược → Hoàn trả liên thông.",
   "Chọn Tạo phiếu hoàn trả.",
   "Nhập Kho lập, Kho xuất, Ngày lập.",
   "Gõ mã hoặc tên thuốc vào ô Mã thuốc.",
   "Nhập Số lượng cho từng thuốc vật tư.",
   "Nhấn Lưu phiếu hoặc gửi yêu cầu lên tuyến trên."
  ]
 },
 {
  "id": "195-vp-gui-bao-hiem-danh-sach",
  "title": "Gửi bảo hiểm theo danh sách",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Gửi bảo hiểm theo danh sách"
  ],
  "patterns": [
   "gui bao hiem theo danh sach",
   "gui (ho so )?(bhyt|bao hiem).*cong bhxh"
  ],
  "examples": [
   "Gửi bảo hiểm theo danh sách",
   "gửi hồ sơ BHYT lên cổng BHXH"
  ],
  "task": "gửi bảo hiểm theo danh sách",
  "steps": [
   "Vào Viện phí và bảo hiểm → Gửi bảo hiểm theo danh sách.",
   "Chọn Ngày gửi, Trạng thái gửi, Loại KCB.",
   "Bấm Tìm kiếm (F3).",
   "Tích chọn hồ sơ cần gửi.",
   "Bấm Kiểm tra XML.",
   "Bấm Gửi bảo hiểm.",
   "Kiểm tra Trạng thái gửi và Kết quả."
  ]
 },
 {
  "id": "195-duoc-thau-thuoc",
  "title": "Quản lý thầu thuốc, vật tư",
  "menuPath": [
   "Dược",
   "Quản lý thầu thuốc, vật tư"
  ],
  "patterns": [
   "quan ly thau thuoc",
   "(them|tao).*(thau thuoc|dau thau thuoc)",
   "thau thuoc( vt| vat tu)?",
   "(sao chep|xoa|sua|ket thuc|mo|lich su|in).*thau",
   "(khoa|mo khoa|xoa) thuoc.*thau"
  ],
  "examples": [
   "Quản lý thầu thuốc, vật tư",
   "thêm mới thầu thuốc"
  ],
  "task": "quản lý thầu thuốc, vật tư",
  "steps": [
   "Vào Dược → Quản lý thầu thuốc, vật tư.",
   "Lọc kho, thời gian, mã thuốc, trạng thái, nhà cung cấp, mã thầu rồi Tìm kiếm; bấm phiếu xem chi tiết bên phải.",
   "Thêm mới thầu: bấm Thêm mới (F2), nhập Mã đấu thầu và Ngày QĐ (bắt buộc).",
   "Gõ mã hoặc tên ở ô Mã thuốc, nhập Số lượng; xóa một thuốc bằng nút Xóa (thùng rác đỏ).",
   "Bấm Lưu đấu thầu; đóng tab bằng dấu X tại tên tab nếu không lưu.",
   "Thao tác tùy trạng thái: Sửa thầu, Xóa thầu, Sao chép phiếu, Kết thúc, Mở thầu, Lịch sử; in ở nút In phiếu.",
   "Trên danh sách thuốc của thầu có thể khóa thuốc, mở khóa thuốc, xóa thuốc."
  ]
 },
 {
  "id": "195-cls-nhap-vk-lao",
  "title": "Nhập kết quả VK lao",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq) (vk lao|vi khuan lao)"
  ],
  "examples": [
   "Nhập kết quả VK lao",
   "nhap kq vi khuan lao"
  ],
  "task": "nhập kết quả vi khuẩn lao",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả VK Lao.",
   "Nhập kết quả mẫu 1, mẫu 2 và Kết luận.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-cls-nhap-pap-smear",
  "title": "Nhập KQ XN PAP SMEAR",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq).*(pap smear|papsmear)"
  ],
  "examples": [
   "Nhập KQ XN PAP SMEAR",
   "nhap ket qua pap smear"
  ],
  "task": "nhập kết quả PAP SMEAR",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả PAP SMEAR.",
   "Chọn kết quả, nhập Kết luận, Kiến nghị, tải ảnh.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-nt-dat-suat-an",
  "title": "Đặt suất ăn",
  "menuPath": [
   "Nội trú",
   "Quản lý suất ăn",
   "Đặt suất ăn"
  ],
  "patterns": [
   "dat suat an|phieu suat an cho benh nhan",
   "tao phieu suat an"
  ],
  "examples": [
   "Đặt suất ăn",
   "tao phieu suat an cho benh nhan"
  ],
  "task": "đặt suất ăn cho bệnh nhân",
  "steps": [
   "Vào Nội trú → Quản lý suất ăn → Đặt suất ăn.",
   "Chọn tab Bệnh nhân.",
   "Lọc Ngày đặt, Khoa, Phòng, Bữa ăn, rồi nhấn Tìm kiếm F3.",
   "Chọn bệnh nhân, nhập Suất ăn và Số lượng.",
   "Nhấn Lưu đặt suất."
  ]
 },
 {
  "id": "195-vp-ds-phieu-thu-le",
  "title": "DS phiếu thu, hóa đơn (lẻ) của BN",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "DS phiếu thu, hóa đơn (lẻ) của BN"
  ],
  "patterns": [
   "ds phieu thu hoa don",
   "danh sach phieu thu.*(benh nhan|bn|le)",
   "duyet phieu thu hoa don le"
  ],
  "examples": [
   "DS phiếu thu, hóa đơn của BN",
   "danh sách phiếu thu lẻ của bệnh nhân"
  ],
  "task": "tìm và duyệt phiếu thu, hóa đơn lẻ",
  "steps": [
   "Vào Viện phí và bảo hiểm → DS phiếu thu, hóa đơn (lẻ) của BN.",
   "Chọn Từ ngày–Đến ngày thu, Loại phiếu, Đối tượng, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Tích chọn phiếu thu hoặc hóa đơn cần duyệt.",
   "Bấm Duyệt.",
   "Kiểm tra thông báo khóa thành công."
  ]
 },
 {
  "id": "195-tao-to-dieu-tri",
  "title": "Tạo tờ điều trị",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "tao (to|phieu) dieu tri( ngoai tru)?$",
   "tao phieu dieu tri cho benh nhan"
  ],
  "examples": [
   "tạo tờ điều trị",
   "tao phieu dieu tri"
  ],
  "task": "tạo tờ điều trị",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu điều trị.",
   "Làm mới form nhập.",
   "Nhập thông tin phiếu điều trị.",
   "Nhấn Lưu để phiếu vào Danh sách chỉ định / tab Điều trị."
  ]
 },
 {
  "id": "195-duoc-tra-cuu-nhap-xuat-ton",
  "title": "Tra cứu nhập xuất tồn",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu nhập xuất tồn"
  ],
  "patterns": [
   "tra cuu nhap xuat ton(?! lien thong)",
   "xem nhap xuat ton thuoc"
  ],
  "examples": [
   "Tra cứu nhập xuất tồn",
   "xem nhập xuất tồn thuốc"
  ],
  "task": "tra cứu nhập xuất tồn",
  "steps": [
   "Vào Dược → Tra cứu → Tra cứu nhập xuất tồn.",
   "Nhập kho lập, loại, nhóm, nguồn CT, khoảng ngày.",
   "Bấm Tìm kiếm (F3).",
   "Xem danh sách thuốc vật tư trong kho và dữ liệu nhập xuất tồn (Tồn đầu, Nhập, Xuất, Tồn cuối).",
   "Bấm In phiếu để in báo cáo."
  ]
 },
 {
  "id": "195-nt-ds-phieu-truyen-dich",
  "title": "Danh sách phiếu truyền dịch",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "danh sach phieu truyen dich.*noi tru",
   "noi tru.*danh sach phieu truyen dich"
  ],
  "examples": [
   "Danh sách phiếu truyền dịch nội trú",
   "noi tru danh sach phieu truyen dich"
  ],
  "task": "xem danh sách phiếu truyền dịch",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin truyền dịch.",
   "Chọn phiếu trong danh sách phiếu truyền dịch."
  ]
 },
 {
  "id": "195-tom-tat-benh-an",
  "title": "Tóm tắt bệnh án điều trị ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "tom tat benh an.*dieu tri ngoai tru",
   "dieu tri ngoai tru.*tom tat benh an"
  ],
  "examples": [
   "tóm tắt bệnh án điều trị ngoại trú",
   "dieu tri ngoai tru nhap tom tat benh an"
  ],
  "task": "nhập tóm tắt bệnh án",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Tóm tắt bệnh án.",
   "Nhập thông tin tóm tắt bệnh án.",
   "Tóm tắt kết quả CLS: bấm ... để lấy các CLS bệnh nhân đã thực hiện.",
   "Nhấn Lưu.",
   "Cần bản in thì nhấn In phiếu."
  ]
 },
 {
  "id": "195-phieu-tra-thuoc",
  "title": "Phiếu trả thuốc của bệnh nhân",
  "patterns": [
   "phieu tra thuoc.*dieu tri ngoai tru",
   "dieu tri ngoai tru.*phieu tra thuoc"
  ],
  "examples": [
   "phiếu trả thuốc điều trị ngoại trú",
   "dieu tri ngoai tru tao phieu tra thuoc"
  ],
  "task": "tạo phiếu trả thuốc",
  "steps": [
   "Mở Danh sách dịch vụ đã chỉ định của bệnh nhân.",
   "Chọn tab Thuốc.",
   "Bấm 3 chấm tại đơn thuốc cần trả, chọn Tạo phiếu trả thuốc, vật tư.",
   "Điều chỉnh số lượng, ghi chú nếu muốn.",
   "Nhấn Lưu để thêm mới phiếu trả."
  ]
 },
 {
  "id": "195-vp-so-phieu-thu",
  "title": "Quản lý số phiếu thu, hoá đơn",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý số phiếu thu, hoá đơn"
  ],
  "patterns": [
   "quan ly so phieu thu",
   "(them|tao).*(quyen so|so phieu thu)"
  ],
  "examples": [
   "Quản lý số phiếu thu, hóa đơn",
   "thêm quyển sổ phiếu thu"
  ],
  "task": "thêm quyển sổ phiếu thu, hóa đơn",
  "steps": [
   "Vào Viện phí và bảo hiểm → Quản lý số phiếu thu, hoá đơn.",
   "Bấm Thêm mới (F2).",
   "Nhập Mã sổ, Loại sổ, Loại TT và Tổng số phiếu.",
   "Nhập Mã phiếu từ/đến, Mẫu số, Ký hiệu nếu có.",
   "Bấm Lưu.",
   "Tìm lại theo Mã sổ ở Danh sách sổ."
  ],
  "note": "Chỉ xóa quyển sổ khi sổ chưa được sử dụng."
 },
 {
  "id": "195-nha-thuoc-don-ban-hang",
  "title": "Quản lý đơn bán hàng",
  "menuPath": [
   "Dược",
   "Quản lý nhà thuốc",
   "Quản lý đơn bán hàng"
  ],
  "patterns": [
   "quan ly don ban hang",
   "tao (don|phieu) ban thuoc nha thuoc"
  ],
  "examples": [
   "Quản lý đơn bán hàng",
   "tạo phiếu bán thuốc nhà thuốc"
  ],
  "task": "tạo đơn bán hàng nhà thuốc",
  "steps": [
   "Vào Dược → Quản lý nhà thuốc → Quản lý đơn bán hàng.",
   "Ở màn hình Bán thuốc, chọn Khách lẻ hoặc Bệnh nhân.",
   "Nhập thông tin khách và thêm thuốc vào danh sách.",
   "Kiểm tra Tổng tiền và Cần thanh toán.",
   "Lưu phiếu, hoặc Bán thuốc để gửi viện phí.",
   "Sau thanh toán, bấm Duyệt phát."
  ]
 },
 {
  "id": "195-nt-ds-phieu-truyen-mau",
  "title": "Danh sách phiếu truyền máu",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "danh sach phieu truyen mau.*noi tru",
   "noi tru.*danh sach phieu truyen mau"
  ],
  "examples": [
   "Danh sách phiếu truyền máu nội trú",
   "noi tru danh sach phieu truyen mau"
  ],
  "task": "xem danh sách phiếu truyền máu",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Tạo phiếu truyền máu.",
   "Chọn phiếu trong danh sách phiếu truyền máu."
  ]
 },
 {
  "id": "195-nt-benh-an-noi-tru-nhi-y-hoc-co-truyen",
  "title": "Bệnh án Nội trú Nhi Y học cổ truyền",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an noi tru nhi y hoc co truyen"
  ],
  "examples": [
   "Nhập bệnh án Nội trú Nhi Y học cổ truyền",
   "nhap benh an noi tru nhi y hoc co truyen"
  ],
  "task": "nhập bệnh án Nội trú Nhi Y học cổ truyền",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Nội trú Nhi Y học cổ truyền.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-tao-phieu-hoi-chan",
  "title": "Tạo phiếu hội chẩn điều trị ngoại trú",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "tao phieu hoi chan",
   "phieu hoi chan.*dieu tri ngoai tru"
  ],
  "examples": [
   "tạo phiếu hội chẩn",
   "phieu hoi chan dieu tri ngoai tru"
  ],
  "task": "tạo phiếu hội chẩn",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu hội chẩn.",
   "Làm mới form nhập.",
   "Nhập thông tin phiếu hội chẩn.",
   "Cần dữ liệu CLS: chọn bệnh án, nhấn ... để chọn các CLS theo bệnh án.",
   "Nhấn Lưu để phiếu vào DS phiếu chỉ định / Hội chẩn."
  ]
 },
 {
  "id": "195-nt-phieu-cham-soc-cap-2-3",
  "title": "Tạo phiếu chăm sóc cấp II, III",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu cham soc cap (ii|2).*noi tru",
   "noi tru.*phieu cham soc cap (ii|2)",
   "pcsii.*noi tru"
  ],
  "examples": [
   "Tạo phiếu chăm sóc cấp II, III nội trú",
   "noi tru tao phieu cham soc cap ii iii"
  ],
  "task": "tạo phiếu chăm sóc cấp II, III",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu chăm sóc cấp II, III.",
   "Nhấn “Tạo mới PCSII”.",
   "Nhập thông tin phiếu chăm sóc cấp II, III (phiếu chung).",
   "Lưu phiếu, hoặc nhấn “Lưu & tạo PCSII CT” để tạo tiếp phiếu chi tiết."
  ]
 },
 {
  "id": "195-benh-an-rang-ham-mat",
  "title": "Bệnh án ngoại trú Răng Hàm Mặt",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "benh an (ngoai tru )?rang ham mat"
  ],
  "examples": [
   "bệnh án ngoại trú răng hàm mặt",
   "benh an rang ham mat o dau"
  ],
  "task": "nhập bệnh án răng hàm mặt",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Bệnh án chi tiết.",
   "Nhập thông tin các tab Hỏi khám bệnh.",
   "Nhập thông tin tổng kết bệnh án.",
   "Nhấn Lưu để lưu toàn bộ thông tin bệnh án."
  ]
 },
 {
  "id": "195-phieu-khai-thac-tien-su-di-ung",
  "title": "Phiếu khai thác tiền sử dị ứng",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "(phieu )?khai thac tien su di ung"
  ],
  "examples": [
   "phiếu khai thác tiền sử dị ứng",
   "khai thac tien su di ung o dau"
  ],
  "task": "tạo phiếu khai thác tiền sử dị ứng",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu khai thác tiền sử dị ứng.",
   "Tạo phiếu mới.",
   "Nhập thông tin tiền sử dị ứng.",
   "Nhấn Lưu để phiếu hiện xuống lưới danh sách phiếu."
  ]
 },
 {
  "id": "195-cls-nhap-khang-rmp-xpert",
  "title": "Nhập kết quả Kháng RMP Xpert",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq) khang rmp xpert"
  ],
  "examples": [
   "Nhập kết quả Kháng RMP Xpert",
   "nhap kq khang rmp xpert"
  ],
  "task": "nhập kết quả Kháng RMP Xpert",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả Kháng RMP Xpert.",
   "Nhập/chọn các trường kết quả Xpert trên form.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-nha-thuoc-nhap-xuat-nha-thuoc-khac",
  "title": "Nhập xuất thuốc từ nhà thuốc khác",
  "menuPath": [
   "Dược",
   "Điều chuyển giữa các kho",
   "Nhập xuất từ kho khác"
  ],
  "patterns": [
   "nhap xuat thuoc tu nha thuoc khac",
   "du tru thuoc tu nha thuoc khac"
  ],
  "examples": [
   "Nhập xuất thuốc từ nhà thuốc khác",
   "dự trù thuốc từ nhà thuốc khác"
  ],
  "task": "dự trù thuốc từ nhà thuốc khác",
  "steps": [
   "Vào Dược → Điều chuyển giữa các kho → Nhập xuất từ kho khác.",
   "Chọn kho nhà thuốc, khoảng ngày, bấm Tìm kiếm (F3).",
   "Chọn Tạo phiếu dự trù.",
   "Nhập Kho lập, Kho xuất, Ngày lập.",
   "Thêm thuốc ở ô Mã thuốc, nhập Số lượng.",
   "Bấm Lưu phiếu hoặc Gửi yêu cầu."
  ]
 },
 {
  "id": "195-nha-thuoc-tra-cuu-thuoc-ban-theo-ngay",
  "title": "Tra cứu thuốc bán theo ngày",
  "menuPath": [
   "Dược",
   "Quản lý nhà thuốc",
   "Tra cứu thuốc bán theo ngày"
  ],
  "patterns": [
   "tra cuu thuoc ban theo ngay",
   "xem thuoc ban (hom nay|theo ngay)",
   "thuoc ban hom nay"
  ],
  "examples": [
   "Tra cứu thuốc bán theo ngày",
   "xem thuốc bán hôm nay"
  ],
  "task": "tra cứu thuốc bán theo ngày",
  "steps": [
   "Vào Dược → Quản lý nhà thuốc → Tra cứu thuốc bán theo ngày.",
   "Chọn thời gian cần xem.",
   "Chọn kho.",
   "Bấm Tìm kiếm.",
   "Xem thuốc, Số lượng bán, Đơn giá, Thành tiền."
  ]
 },
 {
  "id": "195-nt-ds-phieu-cham-soc",
  "title": "Danh sách phiếu chăm sóc nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "danh sach phieu cham soc.*noi tru",
   "noi tru.*danh sach phieu cham soc"
  ],
  "examples": [
   "Danh sách phiếu chăm sóc nội trú",
   "noi tru danh sach phieu cham soc cua benh nhan"
  ],
  "task": "xem danh sách phiếu chăm sóc",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu chăm sóc cấp II, III.",
   "Chọn Danh sách phiếu."
  ]
 },
 {
  "id": "195-nt-tra-cuu-chuyen-khoa-noi-vien",
  "title": "Tra cứu khám chuyên khoa nội viện",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tra cuu kham chuyen khoa noi vien"
  ],
  "examples": [
   "Tra cứu khám chuyên khoa nội viện",
   "tra cuu kham chuyen khoa noi vien theo khoa"
  ],
  "task": "tra cứu khám chuyên khoa nội viện",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị.",
   "Nhấn Chuyên khoa, rồi Tra cứu khám chuyên khoa nội viện.",
   "Chọn Khoa để xem danh sách dịch vụ theo khoa."
  ]
 },
 {
  "id": "195-xem-thong-tin-trinh-ky",
  "title": "Xem thông tin trình ký",
  "patterns": [
   "xem thong tin trinh ky",
   "danh sach phieu cho phe duyet.*ky",
   "ky so hang loat.*phieu in cho"
  ],
  "examples": [
   "Xem thông tin trình ký",
   "xem thong tin trinh ky phieu in"
  ],
  "task": "xem và ký phiếu chờ phê duyệt",
  "steps": [
   "Mở màn hình Xem thông tin ký lãnh đạo các mẫu phiếu in.",
   "Kiểm tra danh sách phiếu chờ phê duyệt.",
   "Xem chi tiết một phiếu bằng nút Xem ở cột Thao tác.",
   "Ký một phiếu bằng nút Ký ở cột Thao tác.",
   "Ký nhiều phiếu thì tích các phiếu cần ký.",
   "Nhấn Ký số hàng loạt.",
   "Kiểm tra thông báo và trạng thái phiếu."
  ]
 },
 {
  "id": "195-phieu-tra-vat-tu",
  "title": "Phiếu trả vật tư của bệnh nhân",
  "patterns": [
   "phieu tra vat tu",
   "tra vat tu.*(phieu|dieu tri|don)"
  ],
  "examples": [
   "phiếu trả vật tư",
   "tao phieu tra vat tu"
  ],
  "task": "tạo phiếu trả vật tư",
  "steps": [
   "Mở Danh sách dịch vụ đã chỉ định của bệnh nhân.",
   "Chọn tab Vật tư.",
   "Bấm 3 chấm tại vật tư cần trả, chọn Tạo phiếu trả thuốc, vật tư.",
   "Điều chỉnh số lượng, ghi chú nếu muốn.",
   "Nhấn Lưu để thêm mới phiếu trả."
  ]
 },
 {
  "id": "195-duoc-duyet-hoan-tra-benh-nhan",
  "title": "Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân"
  ],
  "patterns": [
   "duyet.*hoan tra thuoc.*benh nhan"
  ],
  "examples": [
   "Duyệt yêu cầu, hoàn trả thuốc, vật tư bệnh nhân",
   "duyệt hoàn trả thuốc bệnh nhân"
  ],
  "task": "duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân",
  "steps": [
   "Vào Dược → Duyệt thuốc - VT → Duyệt yêu cầu, hoàn trả thuốc vật tư bệnh nhân.",
   "Chọn Tên kho, khoảng ngày, Loại phiếu, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn phiếu cần duyệt, kiểm tra thuốc và số lượng.",
   "Bấm Duyệt phiếu.",
   "Bấm Chấp nhận để duyệt."
  ]
 },
 {
  "id": "195-duoc-duyet-du-tru-tieu-hao",
  "title": "Duyệt phiếu dự trù tiêu hao",
  "menuPath": [
   "Dược",
   "Duyệt thuốc - VT",
   "Duyệt phiếu dự trù tiêu hao"
  ],
  "patterns": [
   "duyet.*du tru( vat tu)? tieu hao"
  ],
  "examples": [
   "Duyệt dự trù vật tư tiêu hao",
   "duyet phieu du tru tieu hao"
  ],
  "task": "duyệt phiếu dự trù tiêu hao",
  "steps": [
   "Vào Dược → Duyệt thuốc - VT → Duyệt phiếu dự trù tiêu hao.",
   "Chọn Tên kho, khoảng ngày, Loại phiếu, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn phiếu cần duyệt, kiểm tra thuốc và số lượng.",
   "Bấm Duyệt phiếu.",
   "Bấm Chấp nhận để duyệt."
  ],
  "note": "Phiếu đã Từ chối không hủy được trạng thái từ chối."
 },
 {
  "id": "195-xem-lich-su-dieu-tri",
  "title": "Xem lịch sử điều trị",
  "menuPath": [
   "Ngoại trú",
   "Khám bệnh"
  ],
  "patterns": [
   "xem lich su dieu tri",
   "xem lich su benh an",
   "lich su phieu benh an.*benh nhan"
  ],
  "examples": [
   "Xem lịch sử điều trị",
   "xem lich su dieu tri cua benh nhan"
  ],
  "task": "xem lịch sử điều trị",
  "steps": [
   "Vào Ngoại trú → Khám bệnh.",
   "Chọn đúng bệnh nhân.",
   "Nhấn Xem lịch sử bệnh án.",
   "Lọc DANH SÁCH PHIẾU theo Nhóm loại phiếu, Nhóm theo ngày hoặc Đã ký.",
   "Chọn phiếu cần xem.",
   "Xem chi tiết ở tab PHIẾU IN."
  ]
 },
 {
  "id": "195-ban-giao-hsba-ngoai-tru",
  "title": "Bàn giao hồ sơ bệnh án ngoại trú",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "EMR - Bàn giao"
  ],
  "patterns": [
   "ban giao ho so benh an ngoai tru",
   "ban giao hsba ngoai tru",
   "tong hop.*ban giao.*benh an"
  ],
  "examples": [
   "Bàn giao hồ sơ bệnh án ngoại trú",
   "ban giao hsba ngoai tru"
  ],
  "task": "bàn giao hồ sơ bệnh án ngoại trú",
  "steps": [
   "Vào Hồ Sơ Bệnh Án → EMR - Bàn giao.",
   "Chọn tiêu chí lọc trên màn hình.",
   "Kiểm tra danh sách hồ sơ hiển thị.",
   "Tích các hồ sơ cần bàn giao.",
   "Nhấn Tổng hợp.",
   "Hoàn tất ký số trên màn hình xác nhận.",
   "Kiểm tra thông báo Ký số bàn giao thành công."
  ],
  "note": "Hồ sơ đã được nhận hoặc duyệt lưu trữ có thể không hủy bàn giao được."
 },
 {
  "id": "195-vp-giay-ksk-lai-xe",
  "title": "Quản lý giấy KSK lái xe đẩy cổng",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý giấy KSK lái xe đẩy cổng"
  ],
  "patterns": [
   "giay ksk lai xe",
   "day.*kham suc khoe lai xe.*cong"
  ],
  "examples": [
   "Quản lý, đẩy giấy KSK lái xe lên cổng BHXH",
   "day giay ksk lai xe"
  ],
  "task": "đẩy giấy KSK lái xe lên cổng",
  "steps": [
   "Vào Viện phí và bảo hiểm → Quản lý giấy KSK lái xe đẩy cổng.",
   "Chọn Ngày khám và Trạng thái đẩy cổng.",
   "Bấm Tìm kiếm (F3).",
   "Tích chọn hồ sơ cần đẩy.",
   "Bấm Đẩy cổng.",
   "Kiểm tra Trạng thái đẩy cổng."
  ],
  "note": "Phải ký số trước khi gửi theo HDSD."
 },
 {
  "id": "195-duoc-tra-cuu-ton-kho",
  "title": "Tra cứu tồn kho",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu tồn kho"
  ],
  "patterns": [
   "tra cuu.*ton kho(?! lien thong)",
   "xem ton kho thuoc"
  ],
  "examples": [
   "Tra cứu thuốc vật tư tồn kho, kho trực, tủ trực",
   "xem tồn kho thuốc"
  ],
  "task": "tra cứu tồn kho thuốc vật tư",
  "steps": [
   "Vào Dược → Tra cứu → Tra cứu tồn kho.",
   "Chọn Tên kho và Loại thuốc/vật tư.",
   "Nhập mã, tên thuốc/vật tư hoặc hoạt chất.",
   "Bấm Tìm kiếm (F3).",
   "Xem Số lô, HSD và Tồn kho."
  ]
 },
 {
  "id": "195-nt-chung-nhan-pttt",
  "title": "Chứng nhận phẫu thuật thủ thuật",
  "patterns": [
   "chung nhan phau thuat thu thuat"
  ],
  "examples": [
   "Chứng nhận phẫu thuật thủ thuật",
   "chung nhan phau thuat thu thuat"
  ],
  "task": "nhập chứng nhận phẫu thuật thủ thuật",
  "steps": [
   "Tại Chỉ định PTTT, chọn phiếu.",
   "Nhấn “Khác”, chọn “Chứng nhận phẫu thuật thủ thuật”.",
   "Nhập các thông tin còn thiếu.",
   "Nhấn “Thêm mới”."
  ]
 },
 {
  "id": "195-nt-benh-an-noi-tru-y-hoc-co-truyen",
  "title": "Bệnh án Nội trú Y học cổ truyền",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an noi tru y hoc co truyen"
  ],
  "examples": [
   "Nhập bệnh án Nội trú Y học cổ truyền",
   "nhap benh an noi tru y hoc co truyen"
  ],
  "task": "nhập bệnh án Nội trú Y học cổ truyền",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Nội trú Y học cổ truyền.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-vp-khoa-so-lieu-bao-hiem",
  "title": "Khóa số liệu duyệt bảo hiểm",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Khóa số liệu duyệt bảo hiểm"
  ],
  "patterns": [
   "khoa so lieu( duyet)? bao hiem",
   "khoa so lieu bhyt"
  ],
  "examples": [
   "Khóa số liệu duyệt bảo hiểm",
   "khoa so lieu bhyt"
  ],
  "task": "khóa số liệu duyệt bảo hiểm",
  "steps": [
   "Vào Viện phí và bảo hiểm → Khóa số liệu duyệt bảo hiểm.",
   "Chọn Tháng quyết toán và Trạng thái khóa.",
   "Bấm Tìm kiếm.",
   "Chọn tháng cần khóa.",
   "Bấm Khóa số liệu.",
   "Kiểm tra Trạng thái trên danh sách."
  ]
 },
 {
  "id": "195-nt-ds-phieu-phan-ung-thuoc",
  "title": "Danh sách phiếu phản ứng thuốc",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "danh sach phieu phan ung thuoc"
  ],
  "examples": [
   "Danh sách phiếu phản ứng thuốc",
   "danh sach phieu phan ung thuoc"
  ],
  "task": "xem danh sách phiếu phản ứng thuốc",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn Điều trị, rồi chọn Tạo phiếu thử phản ứng thuốc.",
   "Xem danh sách phiếu phản ứng thuốc.",
   "Sửa/in/xóa: ở cột Thao tác, click ba chấm (...) rồi chọn thao tác."
  ],
  "note": "Phiếu đã ký số không sửa hoặc xóa được."
 },
 {
  "id": "195-nt-benh-an-chi-tiet-hoi-kham",
  "title": "Bệnh án chi tiết — Hỏi khám bệnh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an chi tiet hoi kham benh"
  ],
  "examples": [
   "Bệnh án chi tiết hỏi khám bệnh",
   "benh an chi tiet hoi kham benh"
  ],
  "task": "nhập hỏi khám bệnh bệnh án chi tiết",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Điền thông tin vào tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-phuc-hoi-chuc-nang-nhi",
  "title": "Bệnh án phục hồi chức năng nhi",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an phuc hoi chuc nang nhi"
  ],
  "examples": [
   "Nhập bệnh án phục hồi chức năng nhi",
   "nhap benh an phuc hoi chuc nang nhi"
  ],
  "task": "nhập bệnh án phục hồi chức năng nhi",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án phục hồi chức năng nhi.",
   "Điền tab Khám bệnh, đủ Lý do vào viện.",
   "Điền tab Tổng kết hồ sơ bệnh án.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-thuoc-da-map-lien-thong",
  "title": "Thuốc đã map liên thông",
  "menuPath": [
   "Dược",
   "Liên thông dược",
   "Thuốc đã map liên thông"
  ],
  "patterns": [
   "thuoc da map lien thong",
   "danh muc map thuoc.*lien thong",
   "xem thuoc map lien thong"
  ],
  "examples": [
   "Thuốc đã map liên thông",
   "danh muc map thuoc vt lien thong"
  ],
  "task": "xem thuốc đã map liên thông",
  "steps": [
   "Vào Dược → Liên thông dược → Thuốc đã map liên thông."
  ],
  "note": "HDSD chưa có bước form đã xác minh cho màn hình này."
 },
 {
  "id": "195-vp-thu-vien-phi-nha-thuoc",
  "title": "Thu viện phí nhà thuốc",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu viện phí nhà thuốc"
  ],
  "patterns": [
   "thu tien ban thuoc",
   "thu vien phi nha thuoc",
   "thu tien.*don thuoc nha thuoc"
  ],
  "examples": [
   "Thu tiền bán thuốc",
   "thu viện phí nhà thuốc"
  ],
  "task": "thu tiền bán thuốc nhà thuốc",
  "steps": [
   "Vào Viện phí và bảo hiểm → Thu viện phí nhà thuốc.",
   "Quét hoặc nhập số phiếu để tìm kiếm.",
   "Kiểm tra Danh sách thuốc và Cần thanh toán.",
   "Bấm Thêm.",
   "Chọn Loại phiếu, Mã sổ, HTTT; kiểm tra Thực thu.",
   "Bấm Lưu.",
   "Bấm In để in phiếu thu."
  ]
 },
 {
  "id": "195-vp-sua-thong-tin-file-xml",
  "title": "Sửa thông tin file XML",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Sửa thông tin file XML"
  ],
  "patterns": [
   "sua thong tin file xml",
   "sua file xml (bhyt|bao hiem)"
  ],
  "examples": [
   "Sửa thông tin file XML",
   "sua file xml bhyt"
  ],
  "task": "sửa thông tin file XML",
  "steps": [
   "Vào Viện phí và bảo hiểm → Sửa thông tin file XML.",
   "Chọn tab XML1 đến XML15 cần sửa.",
   "Chọn Tháng quyết toán, nhập mã bệnh án hoặc tên.",
   "Bấm Tìm kiếm (F3).",
   "Chỉnh sửa thông tin cần sửa.",
   "Bấm Lưu."
  ],
  "note": "Chỉ sửa khi chưa gửi BHXH."
 },
 {
  "id": "195-nt-chi-dinh-cls",
  "title": "Chỉ định dịch vụ CLS nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "chi dinh dich vu cls noi tru"
  ],
  "examples": [
   "Chỉ định dịch vụ CLS nội trú",
   "chi dinh dich vu cls noi tru"
  ],
  "task": "chỉ định dịch vụ CLS nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân trong danh sách, mở Chỉ định dịch vụ CLS.",
   "Điền thông tin còn thiếu trong phiếu.",
   "Chọn loại dịch vụ, rồi chọn dịch vụ trong danh sách CLS.",
   "Chỉnh số lượng, loại mẫu bệnh phẩm, phòng thực hiện, ghi chú nếu cần.",
   "Lưu phiếu chỉ định dịch vụ."
  ]
 },
 {
  "id": "195-nt-tao-phieu-van-chuyen",
  "title": "Tạo phiếu vận chuyển nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tao phieu van chuyen noi tru"
  ],
  "examples": [
   "Tạo phiếu vận chuyển nội trú",
   "tao phieu van chuyen noi tru"
  ],
  "task": "tạo phiếu vận chuyển",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Chỉ định dịch vụ khác.",
   "Chọn Loại dịch vụ = Vận chuyển.",
   "Nhập thông tin vận chuyển.",
   "Lưu để đưa vào danh sách dịch vụ đã chỉ định."
  ]
 },
 {
  "id": "195-nt-tao-phieu-tra-thuoc",
  "title": "Tạo phiếu trả thuốc, vật tư",
  "patterns": [
   "tao phieu tra thuoc.*noi tru",
   "noi tru.*tao phieu tra thuoc"
  ],
  "examples": [
   "Tạo phiếu trả thuốc, vật tư nội trú",
   "noi tru tao phieu tra thuoc vat tu"
  ],
  "task": "tạo phiếu trả thuốc, vật tư",
  "steps": [
   "Trong form khám bệnh, chọn tab Tạo phiếu trả thuốc, vật tư.",
   "Chọn thời gian điều trị từ ngày đến ngày.",
   "Chọn phiếu điều trị, rồi chọn đơn thuốc cần trả.",
   "Điều chỉnh số lượng, ghi chú nếu cần.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-nt-bang-kiem-an-toan-pttt",
  "title": "Bảng kiểm an toàn phẫu thuật thủ thuật",
  "patterns": [
   "bang kiem an toan phau thuat"
  ],
  "examples": [
   "Bảng kiểm an toàn phẫu thuật thủ thuật",
   "bang kiem an toan phau thuat thu thuat"
  ],
  "task": "nhập bảng kiểm an toàn phẫu thuật thủ thuật",
  "steps": [
   "Tại Chỉ định PTTT, chọn phiếu.",
   "Nhấn “Khác”, chọn “Bảng kiểm an toàn phẫu thuật thủ thuật”.",
   "Nhập các thông tin còn thiếu.",
   "Nhấn “Thêm mới”."
  ]
 },
 {
  "id": "195-nt-benh-an-huyet-hoc-truyen-mau",
  "title": "Bệnh án Huyết học-Truyền máu",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an huyet hoc truyen mau"
  ],
  "examples": [
   "Nhập bệnh án Huyết học Truyền máu",
   "nhap benh an huyet hoc truyen mau"
  ],
  "task": "nhập bệnh án Huyết học-Truyền máu",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Huyết học-Truyền máu.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-duoc-duyet-dieu-chinh-kho",
  "title": "Duyệt yêu cầu, điều chỉnh kho thuốc vật tư",
  "menuPath": [
   "Dược",
   "Duyệt yêu cầu",
   "Duyệt yêu cầu, điều chỉnh kho thuốc vật tư"
  ],
  "patterns": [
   "duyet.*dieu chinh kho thuoc",
   "huy gui duyet.*dieu chinh",
   "duyet phieu (nhap|xuat) kho.*dieu chinh"
  ],
  "examples": [
   "Duyệt yêu cầu điều chỉnh kho thuốc, vật tư",
   "duyet dieu chinh kho thuoc"
  ],
  "task": "duyệt điều chỉnh kho thuốc vật tư",
  "steps": [
   "Vào Dược → Duyệt yêu cầu → Duyệt yêu cầu, điều chỉnh kho thuốc vật tư.",
   "Chọn Tên kho, khoảng ngày, Loại phiếu, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn phiếu cần duyệt, kiểm tra thuốc và số lượng.",
   "Bấm Duyệt phiếu, kiểm tra thông tin trên phiếu.",
   "Bấm Chấp nhận để duyệt phiếu nhập/xuất kho, hoặc Từ chối để từ chối duyệt.",
   "Hủy gửi duyệt: chọn phiếu, bấm Hủy gửi duyệt và đồng ý xác nhận; phiếu về trạng thái tạo mới và không còn ở danh sách cần duyệt.",
   "In phiếu: chọn phiếu rồi chọn mẫu in trên menu In phiếu."
  ],
  "note": "Phiếu đã Từ chối không hủy được trạng thái từ chối."
 },
 {
  "id": "195-nt-danh-sach-benh-nhan",
  "title": "Danh sách bệnh nhân nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "danh sach benh nhan noi tru"
  ],
  "examples": [
   "Danh sách bệnh nhân nội trú ở đâu",
   "danh sach benh nhan noi tru o dau"
  ],
  "task": "xem danh sách bệnh nhân nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn trạng thái: Chờ nhập khoa, Đang điều trị hoặc Kết thúc điều trị.",
   "Nhập mã hoặc tên bệnh nhân, khoảng ngày vào nếu cần.",
   "Nhấn Tìm kiếm."
  ]
 },
 {
  "id": "195-nt-kham-chuyen-khoa-phong-kham",
  "title": "Khám chuyên khoa phòng khám nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "kham chuyen khoa phong kham"
  ],
  "examples": [
   "Khám chuyên khoa phòng khám",
   "xem phieu kham chuyen khoa phong kham"
  ],
  "task": "xem phiếu khám chuyên khoa phòng khám",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị.",
   "Nhấn Chuyên khoa, rồi Khám chuyên khoa phòng khám.",
   "Xem danh sách phiếu chuyển khám chuyên khoa phòng khám."
  ]
 },
 {
  "id": "195-nt-quan-ly-giuong",
  "title": "Quản lý giường",
  "menuPath": [
   "Nội trú",
   "Quản lý hành chính nội trú",
   "Quản lý giường"
  ],
  "patterns": [
   "quan ly giuong|so do giuong"
  ],
  "examples": [
   "Quản lý giường",
   "xem so do giuong trong khoa"
  ],
  "task": "xem giường trong khoa",
  "steps": [
   "Vào Nội trú → Quản lý hành chính nội trú → Quản lý giường.",
   "Chọn tab Sơ đồ giường hoặc Danh sách giường.",
   "Lọc Phòng, Trạng thái giường, rồi nhấn Tìm kiếm F3."
  ]
 },
 {
  "id": "195-phieu-theo-doi-loc-mau",
  "title": "Phiếu theo dõi lọc máu",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "phieu theo doi loc mau",
   "theo doi benh nhan loc mau"
  ],
  "examples": [
   "phiếu theo dõi lọc máu",
   "theo doi benh nhan loc mau"
  ],
  "task": "tạo phiếu theo dõi lọc máu",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu theo dõi lọc máu.",
   "Tạo phiếu mới.",
   "Nhập thông tin phiếu theo dõi lọc máu.",
   "Nhấn Lưu để phiếu hiện xuống lưới danh sách phiếu lần lọc."
  ]
 },
 {
  "id": "195-duoc-nhap-khac",
  "title": "Nhập khác",
  "menuPath": [
   "Dược",
   "Nhập kho",
   "Nhập khác"
  ],
  "patterns": [
   "nhap khac( thuoc| vat tu| vt)?",
   "tao phieu nhap khac",
   "(sao chep|tao ban sao|huy|xoa|in) phieu nhap khac"
  ],
  "examples": [
   "Nhập khác thuốc, vật tư",
   "tạo phiếu nhập khác"
  ],
  "task": "tạo phiếu nhập khác thuốc, vật tư",
  "steps": [
   "Vào Dược → Nhập kho → Nhập khác.",
   "Chọn Tên kho, khoảng ngày, Trạng thái, bấm Tìm kiếm (F3).",
   "Chọn Tạo phiếu nhập khác.",
   "Nhập Kho lập, Ngày lập, Số chứng từ, Nhà cung cấp; Lý do nhập, ô Ngoài thầu nếu thuộc diện đó.",
   "Gõ mã/tên ở ô Mã thuốc, nhập Số lô, Hạn dùng, Số lượng, Đơn giá; xóa dòng bằng nút Xóa.",
   "Bấm Lưu phiếu (F4), hoặc Gửi yêu cầu để lưu và gửi yêu cầu duyệt lên khoa dược.",
   "Thao tác tùy trạng thái: Sửa phiếu, Ký số, Tạo bản sao, Hủy phiếu (phiếu tạo mới); in ở nút In phiếu."
  ]
 },
 {
  "id": "195-cls-nhap-xn-xpert",
  "title": "Nhập KQ XN Xpert",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq) xn xpert",
   "nhap kq xpert xet nghiem"
  ],
  "examples": [
   "Nhập KQ XN Xpert",
   "nhap kq xpert xet nghiem"
  ],
  "task": "nhập kết quả xét nghiệm Xpert",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả Xpert.",
   "Nhập/chọn các trường kết quả Xpert trên form.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-ky-so-file-dinh-kem",
  "title": "Ký số file đính kèm",
  "patterns": [
   "ky so file dinh kem",
   "ky.*phieu da dinh kem",
   "them chu ky.*file dinh kem"
  ],
  "examples": [
   "Ký số file đính kèm",
   "ky so file dinh kem cua phieu"
  ],
  "task": "ký số file đính kèm",
  "steps": [
   "Chọn đúng bệnh nhân.",
   "Mở tab Danh phiếu đã chỉ định.",
   "Mở Danh sách phiếu đã đính kèm.",
   "Chọn phiếu cần ký số.",
   "Kiểm tra vị trí ký gợi ý trên file.",
   "Cần thêm chữ ký thì nhấn Thêm chữ ký.",
   "Kéo chữ ký đến đúng vị trí.",
   "Nhấn Hoàn tất ký.",
   "Kiểm tra thông báo Ký số thành công."
  ],
  "note": "Phiếu đã ký số không được phép xóa file đính kèm."
 },
 {
  "id": "195-xem-hsba-emr",
  "title": "Xem HSBA trên EMR",
  "patterns": [
   "xem hsba tren emr",
   "xem ho so benh an.*emr",
   "chi tiet ho so benh an emr"
  ],
  "examples": [
   "Xem HSBA trên EMR",
   "xem hsba tren emr"
  ],
  "task": "xem hồ sơ bệnh án trên EMR",
  "steps": [
   "Chọn bệnh nhân đã đồng bộ lên EMR.",
   "Nhấn Xem HSBA trên EMR.",
   "Lọc DANH SÁCH PHIẾU theo Nhóm loại phiếu, Nhóm theo ngày hoặc Đã ký.",
   "Cần tìm phiếu thì nhập từ khóa vào ô Tìm kiếm.",
   "Chọn phiếu cần xem.",
   "Xem nội dung ở tab PHIẾU IN."
  ]
 },
 {
  "id": "195-vp-xuat-file-bao-hiem",
  "title": "Xuất file bảo hiểm",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Xuất file bảo hiểm"
  ],
  "patterns": [
   "xuat file bao hiem",
   "xuat (xml|excel) bao hiem"
  ],
  "examples": [
   "Xuất file bảo hiểm",
   "xuat xml bao hiem"
  ],
  "task": "xuất file bảo hiểm",
  "steps": [
   "Vào Viện phí và bảo hiểm → Xuất file bảo hiểm.",
   "Chọn Tháng quyết toán, Loại KCB, Đối tượng, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Tích chọn hồ sơ cần xuất.",
   "Bấm Xuất XML hoặc Xuất Excel."
  ]
 },
 {
  "id": "195-cls-nhap-soi-dom",
  "title": "Nhập kết quả soi đờm",
  "menuPath": [
   "Cận lâm sàng & Module khác",
   "Xét nghiệm"
  ],
  "patterns": [
   "nhap (ket qua|kq) soi dom"
  ],
  "examples": [
   "Nhập kết quả soi đờm",
   "nhap kq soi dom"
  ],
  "task": "nhập kết quả soi đờm",
  "steps": [
   "Vào Cận lâm sàng & Module khác → Xét nghiệm.",
   "Chọn bệnh nhân cần nhập kết quả.",
   "Bấm biểu tượng Tùy chọn (…).",
   "Chọn Nhập Kết quả soi đờm.",
   "Nhập Ngày nhận mẫu, Trạng thái mẫu và kết quả.",
   "Bấm Lưu."
  ]
 },
 {
  "id": "195-nt-phieu-cham-soc-cap-1",
  "title": "Tạo phiếu chăm sóc cấp I",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu cham soc cap i(?!i)"
  ],
  "examples": [
   "Tạo phiếu chăm sóc cấp I",
   "tao phieu cham soc cap i"
  ],
  "task": "tạo phiếu chăm sóc cấp I",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu chăm sóc cấp I.",
   "Nhấn “Tạo mới PCSI”.",
   "Nhập thông tin phiếu chăm sóc cấp I (phiếu chung).",
   "Lưu phiếu, hoặc nhấn “Lưu & tạo PCSI CT” để tạo tiếp phiếu chi tiết."
  ]
 },
 {
  "id": "195-phieu-thu-phan-ung-thuoc",
  "title": "Phiếu thử phản ứng thuốc",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "phieu thu phan ung thuoc"
  ],
  "examples": [
   "phiếu thử phản ứng thuốc",
   "tao phieu thu phan ung thuoc"
  ],
  "task": "tạo phiếu thử phản ứng thuốc",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Điều trị.",
   "Nhấn Tạo phiếu thử phản ứng thuốc.",
   "Làm mới form nhập.",
   "Nhập thông tin phiếu thử phản ứng thuốc.",
   "Nhấn Lưu để phiếu vào DS phiếu thử phản ứng thuốc."
  ]
 },
 {
  "id": "195-nt-truyen-mau-hoa-hop",
  "title": "Tạo phiếu truyền máu hòa hợp",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu truyen mau hoa hop"
  ],
  "examples": [
   "Tạo phiếu truyền máu hòa hợp",
   "tao phieu truyen mau hoa hop"
  ],
  "task": "tạo phiếu truyền máu hòa hợp",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Tạo phiếu truyền máu hòa hợp.",
   "Nhập thông tin phiếu truyền máu hòa hợp chi tiết.",
   "Lưu phiếu; bản ghi hiện trong danh sách phiếu truyền máu hòa hợp."
  ]
 },
 {
  "id": "195-nt-them-sua-giuong",
  "title": "Thêm mới, sửa giường",
  "menuPath": [
   "Nội trú",
   "Quản lý hành chính nội trú",
   "Quản lý giường"
  ],
  "patterns": [
   "(them|sua) (moi )?giuong"
  ],
  "examples": [
   "Thêm mới giường",
   "sua giuong trong khoa"
  ],
  "task": "thêm hoặc sửa giường",
  "steps": [
   "Vào Nội trú → Quản lý hành chính nội trú → Quản lý giường.",
   "Thêm: nhấn Thêm giường. Sửa: chọn giường rồi nhấn Sửa.",
   "Nhập thông tin giường.",
   "Nhấn Lưu."
  ]
 },
 {
  "id": "195-ky-lanh-dao-phieu-in",
  "title": "Ký lãnh đạo các mẫu phiếu in",
  "patterns": [
   "ky lanh dao.*phieu in",
   "lanh dao ky so hang loat",
   "huy ky da chon.*lanh dao"
  ],
  "examples": [
   "Ký lãnh đạo các mẫu phiếu in",
   "lanh dao ky so hang loat phieu in"
  ],
  "task": "lãnh đạo ký mẫu phiếu in",
  "steps": [
   "Mở Ký lãnh đạo các mẫu phiếu in.",
   "Xem danh sách Phiếu chờ phê duyệt.",
   "Cần xem một phiếu thì nhấn Xem & Ký.",
   "Tích các phiếu cần ký.",
   "Nhấn Ký số hàng loạt.",
   "Kiểm tra thông báo và trạng thái phiếu."
  ],
  "note": "Hủy ký: tích phiếu Đã ký rồi nhấn Hủy ký đã chọn."
 },
 {
  "id": "195-duyet-nhan-hsba",
  "title": "Duyệt nhận hồ sơ bệnh án",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "EMR - Duyệt nhận"
  ],
  "patterns": [
   "duyet nhan ho so benh an",
   "ky phe duyet.*hsba",
   "duyet nhan hsba"
  ],
  "examples": [
   "Duyệt nhận hồ sơ bệnh án",
   "duyet nhan hsba hang loat"
  ],
  "task": "duyệt nhận hồ sơ bệnh án",
  "steps": [
   "Vào Hồ Sơ Bệnh Án → EMR - Duyệt nhận.",
   "Chọn Khoa điều trị, Từ ngày, Đến ngày.",
   "Nhấn LỌC.",
   "Tích các hồ sơ cần duyệt trong Danh sách tổng hợp HSBA.",
   "Nhấn KÝ PHÊ DUYỆT.",
   "Hoàn tất ký số theo màn hình ký.",
   "Kiểm tra thông báo Ký số duyệt nhận thành công."
  ],
  "note": "Không chia sẻ PIN/mật khẩu ký số trong chat."
 },
 {
  "id": "195-benh-an-ngoai-tru-chung",
  "title": "Bệnh án ngoại trú chung",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "benh an ngoai tru chung"
  ],
  "examples": [
   "bệnh án ngoại trú chung",
   "nhap benh an ngoai tru chung"
  ],
  "task": "nhập bệnh án ngoại trú chung",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị, nhấn Điều trị hoặc nhấp đúp vào bệnh nhân.",
   "Nhấn menu Bệnh án.",
   "Nhấn Bệnh án chi tiết.",
   "Nhập thông tin các tab Hỏi khám bệnh.",
   "Nhập thông tin tổng kết bệnh án.",
   "Nhấn Lưu để lưu toàn bộ thông tin bệnh án."
  ]
 },
 {
  "id": "195-duoc-khoa-lo",
  "title": "Khóa lô thuốc vật tư",
  "menuPath": [
   "Dược",
   "Kiểm kê",
   "Khóa lô thuốc vật tư"
  ],
  "patterns": [
   "(khoa|mo khoa) lo( thuoc| vt| vat tu)?",
   "khoa lo.*kho"
  ],
  "examples": [
   "Khóa lô thuốc, vật tư",
   "mở khóa lô thuốc"
  ],
  "task": "khóa hoặc mở khóa lô thuốc",
  "steps": [
   "Vào Dược → Kiểm kê → Khóa lô thuốc vật tư.",
   "Nhập kho lập, thuốc vật tư, khoảng ngày, chọn Trạng thái lô.",
   "Bấm Tìm kiếm (F3) để hiện danh sách lô.",
   "Tích chọn các lô cần cập nhật.",
   "Bấm Khóa lô hoặc Mở khóa để đảo trạng thái: lô đang Khóa thành Mở và ngược lại."
  ]
 },
 {
  "id": "195-duoc-tra-cuu-phieu-nhap-xuat",
  "title": "Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh"
  ],
  "patterns": [
   "tra cuu phieu nhap xuat",
   "tra cuu phieu linh"
  ],
  "examples": [
   "Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh",
   "tra cuu phieu linh duoc"
  ],
  "task": "tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh",
  "steps": [
   "Vào Dược → Tra cứu → Tra cứu phiếu nhập xuất, đơn thuốc, phiếu lĩnh.",
   "Nhập kho lập, loại phiếu, hình thức, trạng thái, khoảng ngày.",
   "Bấm Tìm kiếm (F3).",
   "Xem danh sách các phiếu thuốc chiếm kho trả về."
  ]
 },
 {
  "id": "195-nt-theo-doi-chuc-nang-song",
  "title": "Theo dõi chức năng sống",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "theo doi chuc nang song"
  ],
  "examples": [
   "Theo dõi chức năng sống của bệnh nhân",
   "theo doi chuc nang song cua benh nhan"
  ],
  "task": "nhập theo dõi chức năng sống",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Theo dõi chức năng sống.",
   "Nhập thông tin chức năng sống.",
   "Lưu; bản ghi hiện trong danh sách sinh tồn."
  ]
 },
 {
  "id": "195-nt-benh-an-chung-kham-benh",
  "title": "Bệnh án chung — Khám bệnh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an chung kham benh"
  ],
  "examples": [
   "Bệnh án chung khám bệnh",
   "benh an chung kham benh"
  ],
  "task": "nhập khám bệnh bệnh án chung",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân điều trị, chọn Bệnh án chung.",
   "Điền thông tin vào tab Khám bệnh.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-tao-phieu-phu-thu-pttt",
  "title": "Tạo phiếu phụ thu PTTT",
  "patterns": [
   "tao phieu phu thu pttt"
  ],
  "examples": [
   "Tạo phiếu phụ thu PTTT",
   "tao phieu phu thu pttt"
  ],
  "task": "tạo phiếu phụ thu PTTT",
  "steps": [
   "Tại Chỉ định PTTT, chọn phiếu.",
   "Chọn dịch vụ, mở thao tác trên dịch vụ.",
   "Nhấn “Tạo phiếu phụ thu”.",
   "Nhập thông tin còn thiếu, chọn dịch vụ phụ thu.",
   "Nhấn “Lưu”, hoặc “Lưu và in”."
  ]
 },
 {
  "id": "195-nt-phieu-hoi-chan-noi-tru",
  "title": "Danh sách và tạo phiếu hội chẩn nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu hoi chan noi tru"
  ],
  "examples": [
   "Danh sách phiếu hội chẩn nội trú",
   "danh sach phieu hoi chan noi tru"
  ],
  "task": "tạo phiếu hội chẩn nội trú",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Chọn menu Điều trị.",
   "Chọn Tạo phiếu hội chẩn.",
   "Nhấn (+) ở đầu khoa để mở các phiếu hội chẩn, click phiếu để xem chi tiết.",
   "Tạo mới: nhập thông tin vào form phiếu hội chẩn.",
   "Lưu phiếu hội chẩn."
  ]
 },
 {
  "id": "195-nt-benh-an-chung-hoi-benh",
  "title": "Bệnh án chung — Hỏi bệnh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an chung hoi benh"
  ],
  "examples": [
   "Bệnh án chung hỏi bệnh",
   "benh an chung hoi benh"
  ],
  "task": "nhập hỏi bệnh bệnh án chung",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân điều trị, chọn Bệnh án chung.",
   "Điền thông tin vào tab Hỏi bệnh, đủ Lý do vào viện.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-tong-ket-hsba",
  "title": "Tổng kết hồ sơ bệnh án nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "tong ket ho so benh an"
  ],
  "examples": [
   "Tổng kết hồ sơ bệnh án nội trú",
   "nhap tong ket ho so benh an"
  ],
  "task": "nhập tổng kết hồ sơ bệnh án",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi Bệnh án chi tiết.",
   "Chọn tab Tổng kết hồ sơ bệnh án.",
   "Nhập thông tin tổng kết.",
   "Lưu thông tin bệnh án."
  ]
 },
 {
  "id": "195-nt-phieu-linh-bu-tu-truc",
  "title": "Phiếu lĩnh thuốc, vật tư bù tủ trực",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực"
  ],
  "patterns": [
   "phieu linh.*bu tu truc"
  ],
  "examples": [
   "Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực",
   "tong hop phieu linh bu tu truc"
  ],
  "task": "tổng hợp phiếu lĩnh bù tủ trực",
  "steps": [
   "Vào Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu lĩnh thuốc, vật tư bù tủ trực.",
   "Nhập Kho lập, Bác sĩ, Ngày lập, Loại bệnh nhân.",
   "Chọn loại tổng hợp, phòng, loại phiếu, rồi tìm kiếm.",
   "Tick các phiếu thuốc vật tư của bệnh nhân cần tổng hợp.",
   "Nhấn Tạo phiếu hoặc Tạo phiếu theo mã BA.",
   "Sang Tab Danh sách phiếu lĩnh để xem phiếu đã tổng hợp."
  ]
 },
 {
  "id": "195-ket-xuat-hsba",
  "title": "Kết xuất hồ sơ bệnh án",
  "menuPath": [
   "Hồ Sơ Bệnh Án",
   "Kết xuất"
  ],
  "patterns": [
   "ket xuat ho so benh an",
   "ket xuat hsba",
   "tai zip.*ho so benh an"
  ],
  "examples": [
   "Kết xuất hồ sơ bệnh án",
   "ket xuat hsba da luu tru"
  ],
  "task": "kết xuất hồ sơ bệnh án đã lưu trữ",
  "steps": [
   "Vào Hồ Sơ Bệnh Án → Kết xuất.",
   "Kiểm tra danh sách hồ sơ đã ký và lưu trữ.",
   "Tích các hồ sơ cần kết xuất.",
   "Nhấn Kết xuất hồ sơ bệnh án.",
   "Kiểm tra thông báo Kết xuất thành công và tệp ZIP tải về."
  ]
 },
 {
  "id": "195-vp-danh-sach-hoa-don-gop",
  "title": "Danh sách hoá đơn (gộp)",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Danh sách hoá đơn (gộp)"
  ],
  "patterns": [
   "danh sach hoa don gop",
   "(tim|xem) hoa don gop",
   "gui hoa don gop"
  ],
  "examples": [
   "Danh sách hóa đơn gộp",
   "tìm hóa đơn gộp"
  ],
  "task": "tìm và gửi hóa đơn gộp",
  "steps": [
   "Vào Viện phí và bảo hiểm → Danh sách hoá đơn (gộp).",
   "Chọn Từ–Đến ngày HĐ, Loại HĐ, Đối tượng, Trạng thái.",
   "Bấm Tìm kiếm (F3).",
   "Chọn dòng hóa đơn cần gửi.",
   "Bấm Gửi hóa đơn.",
   "Kiểm tra trạng thái Đã gửi."
  ]
 },
 {
  "id": "195-vp-thu-tien-cong-no",
  "title": "Thu tiền công nợ",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Thu tiền công nợ"
  ],
  "patterns": [
   "thu tien cong no",
   "thu cong no benh nhan"
  ],
  "examples": [
   "Thu tiền công nợ",
   "thu công nợ bệnh nhân"
  ],
  "task": "thu tiền công nợ",
  "steps": [
   "Vào Viện phí và bảo hiểm → Thu tiền công nợ.",
   "Chọn Ngày phát sinh và Trạng thái công nợ.",
   "Nhập mã hoặc tên, bấm Tìm kiếm (F3).",
   "Tích chọn khoản còn nợ cần thu.",
   "Bấm Thu tiền.",
   "Chọn Ngân quỹ, nhập Nội dung.",
   "Bấm Lưu hoặc Lưu & in."
  ]
 },
 {
  "id": "195-nt-chuyen-phong-dieu-tri",
  "title": "Chuyển phòng điều trị cho bệnh nhân",
  "menuPath": [
   "Điều trị ngoại trú",
   "Điều trị ngoại trú"
  ],
  "patterns": [
   "chuyen phong dieu tri"
  ],
  "examples": [
   "Chuyển phòng điều trị cho bệnh nhân",
   "chuyen phong dieu tri cho benh nhan"
  ],
  "task": "chuyển phòng điều trị",
  "steps": [
   "Vào Điều trị ngoại trú → Điều trị ngoại trú.",
   "Chọn bệnh nhân đang điều trị trong danh sách.",
   "Nhấn nút Khác, chọn Chuyển phòng điều trị.",
   "Tìm và chọn Phòng, bác sĩ.",
   "Nhấn Lưu (hoặc F4)."
  ]
 },
 {
  "id": "195-nt-so-tre-6-tuoi",
  "title": "Sổ trẻ em đến 6 tuổi (BMTE)",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so tre em den 6 tuoi"
  ],
  "examples": [
   "Sổ trẻ em đến 6 tuổi BMTE",
   "so tre em den 6 tuoi bmte"
  ],
  "task": "tạo sổ trẻ em đến 6 tuổi",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin trẻ đến 6 tuổi.",
   "Nhập thông tin phiếu thông tin trẻ đến 6 tuổi.",
   "Lưu phiếu."
  ]
 },
 {
  "id": "195-nt-phieu-gay-me-hoi-suc",
  "title": "Phiếu gây mê hồi sức",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "phieu gay me hoi suc"
  ],
  "examples": [
   "Mở phiếu gây mê hồi sức",
   "mo phieu gay me hoi suc"
  ],
  "task": "mở phiếu gây mê hồi sức",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab chức năng bên trái, chọn DS phiếu đã chỉ định.",
   "Chọn tab PTTT.",
   "Chọn thao tác trong danh sách phiếu PTTT.",
   "Chọn phiếu gây mê hồi sức."
  ]
 },
 {
  "id": "195-nt-benh-an-truyen-nhiem",
  "title": "Bệnh án Truyền nhiễm",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an truyen nhiem"
  ],
  "examples": [
   "Nhập bệnh án Truyền nhiễm",
   "nhap benh an truyen nhiem"
  ],
  "task": "nhập bệnh án Truyền nhiễm",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Truyền nhiễm.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-tai-mui-hong",
  "title": "Bệnh án Tai Mũi Họng",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an tai mui hong"
  ],
  "examples": [
   "Nhập bệnh án Tai Mũi Họng",
   "nhap benh an tai mui hong"
  ],
  "task": "nhập bệnh án Tai Mũi Họng",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Tai Mũi Họng.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-cap-giay-chung-sinh",
  "title": "Cấp giấy chứng sinh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "cap giay chung sinh",
   "giay chung sinh"
  ],
  "examples": [
   "Cấp giấy chứng sinh",
   "cap giay chung sinh"
  ],
  "task": "cấp giấy chứng sinh",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, nhấn “Điều trị”.",
   "Chọn menu Khác.",
   "Chọn Giấy chứng sinh.",
   "Nhập thông tin giấy chứng sinh.",
   "Nhấn “Lưu”."
  ]
 },
 {
  "id": "195-nt-benh-an-ngoai-khoa",
  "title": "Bệnh án Ngoại khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an ngoai khoa"
  ],
  "examples": [
   "Nhập bệnh án Ngoại khoa",
   "nhap benh an ngoai khoa"
  ],
  "task": "nhập bệnh án Ngoại khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Ngoại khoa.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-mat-tre-em",
  "title": "Bệnh án Mắt trẻ em",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an mat tre em"
  ],
  "examples": [
   "Nhập bệnh án Mắt trẻ em",
   "nhap benh an mat tre em"
  ],
  "task": "nhập bệnh án Mắt trẻ em",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Mắt trẻ em.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-tong-hop-phieu-tra-tu-truc",
  "title": "Tổng hợp phiếu trả thuốc, vật tư tủ trực",
  "menuPath": [
   "Nội trú",
   "Quản lý thuốc, vật tư",
   "Quản lý phiếu trả thuốc, vật tư bù tủ trực"
  ],
  "patterns": [
   "phieu tra.*tu truc"
  ],
  "examples": [
   "Tổng hợp phiếu trả thuốc, vật tư tủ trực",
   "tong hop phieu tra bu tu truc"
  ],
  "task": "tổng hợp phiếu trả tủ trực",
  "steps": [
   "Vào Nội trú → Quản lý thuốc, vật tư → Quản lý phiếu trả thuốc, vật tư bù tủ trực.",
   "Nhập Kho lập, Bác sĩ, Ngày lập, Loại bệnh nhân.",
   "Chọn loại tổng hợp, phòng, loại phiếu, rồi tìm kiếm.",
   "Tick các phiếu thuốc vật tư của bệnh nhân cần tổng hợp.",
   "Nhấn Tạo phiếu hoặc Tạo phiếu theo mã BA.",
   "Sang Tab Danh sách phiếu trả để xem phiếu đã tổng hợp."
  ]
 },
 {
  "id": "195-nt-benh-an-than-kinh",
  "title": "Bệnh án Thần kinh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an than kinh"
  ],
  "examples": [
   "Nhập bệnh án Thần kinh",
   "nhap benh an than kinh"
  ],
  "task": "nhập bệnh án Thần kinh",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Thần kinh.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-so-kham-phu-khoa",
  "title": "Sổ khám phụ khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so kham phu khoa"
  ],
  "examples": [
   "Tạo phiếu khám sinh sản sổ khám phụ khoa",
   "tao phieu kham sinh san so kham phu khoa"
  ],
  "task": "tạo sổ khám phụ khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin khám phụ khoa.",
   "Nhập thông tin khám phụ khoa, sàng lọc ung thư CTC.",
   "Lưu; bản ghi hiện trong danh sách lịch sử khám."
  ]
 },
 {
  "id": "195-nt-chuyen-hang-pttt",
  "title": "Chuyển hạng PTTT",
  "patterns": [
   "chuyen hang pttt"
  ],
  "examples": [
   "Chuyển hạng PTTT của dịch vụ",
   "chuyen hang pttt cua dich vu"
  ],
  "task": "chuyển hạng PTTT",
  "steps": [
   "Tại Chỉ định PTTT, chọn phiếu.",
   "Chọn dịch vụ, mở thao tác trên dịch vụ.",
   "Nhấn “Chuyển hạng PTTT”.",
   "Nhấn vào hạng muốn chuyển."
  ]
 },
 {
  "id": "195-nt-benh-an-noi-khoa",
  "title": "Bệnh án Nội khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an noi khoa"
  ],
  "examples": [
   "Nhập bệnh án Nội khoa",
   "nhap benh an noi khoa"
  ],
  "task": "nhập bệnh án Nội khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Nội khoa.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-nhi-khoa",
  "title": "Bệnh án Nhi khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an nhi khoa"
  ],
  "examples": [
   "Nhập bệnh án Nhi khoa",
   "nhap benh an nhi khoa"
  ],
  "task": "nhập bệnh án Nhi khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Nhi khoa.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-phu-khoa",
  "title": "Bệnh án Phụ khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an phu khoa"
  ],
  "examples": [
   "Nhập bệnh án Phụ khoa",
   "nhap benh an phu khoa"
  ],
  "task": "nhập bệnh án Phụ khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Phụ khoa.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-san-khoa",
  "title": "Bệnh án Sản khoa",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an san khoa"
  ],
  "examples": [
   "Nhập bệnh án Sản khoa",
   "nhap benh an san khoa"
  ],
  "task": "nhập bệnh án Sản khoa",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Sản khoa.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-tam-than",
  "title": "Bệnh án Tâm thần",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an tam than"
  ],
  "examples": [
   "Nhập bệnh án Tâm thần",
   "nhap benh an tam than"
  ],
  "task": "nhập bệnh án Tâm thần",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Tâm thần.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-duoc-tra-cuu-the-kho",
  "title": "Tra cứu thẻ kho dược",
  "menuPath": [
   "Dược",
   "Tra cứu",
   "Tra cứu thẻ kho dược"
  ],
  "patterns": [
   "tra cuu the kho"
  ],
  "examples": [
   "Tra cứu thẻ kho",
   "tra cuu the kho duoc"
  ],
  "task": "tra cứu thẻ kho dược",
  "steps": [
   "Vào Dược → Tra cứu → Tra cứu thẻ kho dược.",
   "Nhập kho lập, loại, nhóm, nguồn CT, mã thuốc, tên thuốc, trạng thái, khoảng ngày.",
   "Bấm Tìm kiếm (F3); danh sách thuốc trong kho hiện ở lưới số 1.",
   "Chọn một thuốc trên danh sách, chi tiết thẻ kho hiện ở lưới số 2."
  ]
 },
 {
  "id": "195-nt-so-nao-pha-thai",
  "title": "Sổ nạo phá thai",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so nao pha thai"
  ],
  "examples": [
   "Tạo phiếu khám sinh sản sổ nạo phá thai",
   "tao phieu kham sinh san so nao pha thai"
  ],
  "task": "tạo sổ nạo phá thai",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin nạo phá thai.",
   "Nhập thông tin phiếu khám nạo, phá thai.",
   "Lưu phiếu; bản ghi hiện trong danh sách lịch sử nạo phá thai."
  ]
 },
 {
  "id": "195-nt-lien-thong-bmte",
  "title": "Quản lý liên thông BMTE",
  "menuPath": [
   "Viện phí và bảo hiểm",
   "Quản lý liên thông BMTE"
  ],
  "patterns": [
   "lien thong bmte"
  ],
  "examples": [
   "Quản lý liên thông BMTE",
   "quan ly lien thong bmte"
  ],
  "task": "gửi liên thông BMTE",
  "steps": [
   "Vào Viện phí và bảo hiểm → Quản lý liên thông BMTE.",
   "Chọn Ngày gửi, Trạng thái hoặc nhập nội dung tìm kiếm.",
   "Nhấn Tìm kiếm.",
   "Chọn các bản ghi cần gửi trong danh sách.",
   "Nhấn Gửi liên thông."
  ]
 },
 {
  "id": "195-nt-benh-an-so-sinh",
  "title": "Bệnh án Sơ sinh",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an so sinh"
  ],
  "examples": [
   "Nhập bệnh án Sơ sinh",
   "nhap benh an so sinh"
  ],
  "task": "nhập bệnh án Sơ sinh",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Sơ sinh.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-benh-an-da-lieu",
  "title": "Bệnh án Da liễu",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "benh an da lieu"
  ],
  "examples": [
   "Nhập bệnh án Da liễu",
   "nhap benh an da lieu"
  ],
  "task": "nhập bệnh án Da liễu",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Click đúp vào bệnh nhân trong danh sách.",
   "Ở tab bên trái chọn Bệnh án, rồi chọn Bệnh án chi tiết.",
   "Nếu chưa đúng loại, đổi về bệnh án Da liễu.",
   "Điền tab Hỏi khám bệnh, đủ Lý do vào viện.",
   "Chọn B. Tổng kết hồ sơ bệnh án, điền thông tin.",
   "Lưu bệnh án."
  ]
 },
 {
  "id": "195-nt-nghi-duong-thai",
  "title": "Nghỉ dưỡng thai",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "nghi duong thai"
  ],
  "examples": [
   "Nghỉ dưỡng thai",
   "tao phieu nghi duong thai"
  ],
  "task": "tạo phiếu nghỉ dưỡng thai",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân trong danh sách điều trị.",
   "Mở Danh sách phiếu, chọn Nghỉ dưỡng thai.",
   "Nhập Ngày chứng từ và Nghỉ từ ngày-đến ngày.",
   "Nhập Tuần tuổi thai, Tên ĐVCT.",
   "Chọn Bác sĩ chỉ định và Thủ trưởng đơn vị.",
   "Nhấn Lưu (F4)."
  ]
 },
 {
  "id": "195-nt-ke-ngay-giuong",
  "title": "Kê ngày giường",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "ke ngay giuong"
  ],
  "examples": [
   "Kê ngày giường cho bệnh nhân",
   "ke ngay giuong cho benh nhan"
  ],
  "task": "kê ngày giường",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Chỉ định dịch vụ khác.",
   "Chọn Loại dịch vụ = Ngày giường.",
   "Nhập thông tin giường.",
   "Lưu để thêm vào danh sách dịch vụ đã chỉ định."
  ]
 },
 {
  "id": "195-nt-dien-bien-benh",
  "title": "Diễn biến bệnh nội trú",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "dien bien benh"
  ],
  "examples": [
   "Diễn biến bệnh nội trú",
   "ghi dien bien benh"
  ],
  "task": "ghi diễn biến bệnh",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân, vào Diễn biến bệnh.",
   "Nhấn Thêm mới.",
   "Nhập Thời gian và Nội dung diễn biến.",
   "Nhấn Lưu (F4)."
  ]
 },
 {
  "id": "195-nt-so-de",
  "title": "Sổ đẻ",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so de noi tru"
  ],
  "examples": [
   "Tạo sổ đẻ nội trú",
   "tao so de noi tru"
  ],
  "task": "tạo sổ đẻ",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin sinh đẻ.",
   "Nhập thông tin sinh đẻ.",
   "Lưu phiếu; bản ghi hiện trong danh sách lịch sử sinh đẻ."
  ]
 },
 {
  "id": "195-nt-dem-gac-dung-cu",
  "title": "Phiếu đếm gạc, dụng cụ",
  "patterns": [
   "phieu dem gac"
  ],
  "examples": [
   "Phiếu đếm gạc, dụng cụ",
   "phieu dem gac, dung cu"
  ],
  "task": "nhập phiếu đếm gạc, dụng cụ",
  "steps": [
   "Tại Chỉ định PTTT, chọn phiếu.",
   "Nhấn “Khác”, chọn “Phiếu đếm gạc, dụng cụ”.",
   "Nhập các thông tin còn thiếu.",
   "Nhấn “Thêm mới”."
  ]
 },
 {
  "id": "195-nt-dinh-chi-thai",
  "title": "Phiếu đình chỉ thai",
  "patterns": [
   "dinh chi thai"
  ],
  "examples": [
   "Tạo phiếu đình chỉ thai",
   "nhap dinh chi thai"
  ],
  "task": "nhập phiếu đình chỉ thai",
  "steps": [
   "Mở hồ sơ bệnh nhân, ở menu trái chọn Khác, rồi Đình chỉ thai.",
   "Xác nhận tiếp tục khi hệ thống hỏi.",
   "Nhập Thời gian đình chỉ thai và Tuần tuổi thai.",
   "Nhập Lý do đình chỉ thai, chọn Người xác nhận.",
   "Nhấn Lưu (F4)."
  ]
 },
 {
  "id": "195-nt-so-kham-thai",
  "title": "Sổ khám thai",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so kham thai"
  ],
  "examples": [
   "Tạo phiếu khám sinh sản sổ khám thai",
   "tao phieu kham sinh san so kham thai"
  ],
  "task": "tạo sổ khám thai",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin khám thai.",
   "Nhập thông tin khám thai.",
   "Lưu; bản ghi hiện trong lịch sử khám."
  ]
 },
 {
  "id": "195-nt-chot-suat-an",
  "title": "Chốt suất ăn",
  "menuPath": [
   "Nội trú",
   "Quản lý suất ăn",
   "Chốt suất ăn"
  ],
  "patterns": [
   "chot suat an"
  ],
  "examples": [
   "Nhà ăn chốt suất ăn",
   "chot suat an theo khoa"
  ],
  "task": "chốt suất ăn",
  "steps": [
   "Vào Nội trú → Quản lý suất ăn → Chốt suất ăn.",
   "Lọc Ngày chốt, Khoa, Bữa ăn, Trạng thái, rồi nhấn Tìm kiếm F3.",
   "Chọn danh sách suất ăn cần chốt.",
   "Nhấn Chốt suất ăn."
  ]
 },
 {
  "id": "195-nt-so-dat-vong",
  "title": "Sổ đặt vòng",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so dat vong"
  ],
  "examples": [
   "Tạo phiếu khám sinh sản sổ đặt vòng",
   "tao phieu kham sinh san so dat vong"
  ],
  "task": "tạo sổ đặt vòng",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin BP tránh thai.",
   "Nhập thông tin biện pháp tránh thai.",
   "Lưu phiếu; bản ghi hiện trong danh sách lịch sử tránh thai."
  ]
 },
 {
  "id": "195-nt-so-cs-skss",
  "title": "Sổ CS SKSS",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so cs skss"
  ],
  "examples": [
   "Tạo phiếu khám sinh sản sổ CS SKSS",
   "tao phieu kham sinh san so cs skss"
  ],
  "task": "tạo sổ CS SKSS",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu khám chăm sóc SKSS.",
   "Nhập thông tin khám chăm sóc SKSS.",
   "Lưu; bản ghi hiện trong danh sách chăm sóc sức khỏe sinh sản."
  ]
 },
 {
  "id": "195-nt-so-so-sinh-bmte",
  "title": "Sổ sơ sinh (BMTE)",
  "menuPath": [
   "Nội trú",
   "Điều trị nội trú"
  ],
  "patterns": [
   "so so sinh"
  ],
  "examples": [
   "Sổ sơ sinh BMTE",
   "so so sinh bmte"
  ],
  "task": "tạo sổ sơ sinh",
  "steps": [
   "Vào Nội trú → Điều trị nội trú.",
   "Chọn bệnh nhân đang điều trị, nhấn “Điều trị” hoặc click đúp vào bệnh nhân.",
   "Chọn menu Điều trị.",
   "Chọn Phiếu thông tin sơ sinh.",
   "Nhập thông tin phiếu thông tin trẻ sơ sinh.",
   "Lưu phiếu; bản ghi hiện trong danh sách thông tin trẻ sơ sinh."
  ]
 }
];
const SCENARIOS_195_ADMIN = [
 {
  "id": "195-quan-ly-form-dong",
  "title": "Thêm mới, chỉnh sửa cấu hình form động",
  "menuPath": [
   "Danh mục",
   "Cấu hình hệ thống",
   "Cấu hình form động"
  ],
  "patterns": [
   "^(huong dan )?quan ly form dong( o dau)?$",
   "(them moi|them|tao|nhap) quan ly form dong(?![a-z0-9]|( vat tu| kem dich vu| quy doi| qd 824| chi tiet| co dieu kien))",
   "quan ly form dong o dau",
   "(them moi|them|tao) form dong( moi)?$"
  ],
  "examples": [
   "Quản lý form động",
   "them moi quan ly form dong"
  ],
  "task": "thêm mới, chỉnh sửa cấu hình form động",
  "steps": [
   "Vào Danh mục → Cấu hình hệ thống → Cấu hình form động.",
   "Tìm cấu hình theo trạng thái, mã cấu hình hoặc tên cấu hình.",
   "Nhấn Thêm mới, hoặc chọn cấu hình cần chỉnh sửa.",
   "Chọn tab Form động, JSON cấu hình hoặc Giá trị mặc định.",
   "Nhấn Lưu."
  ]
 }
];
// Đặt trước ý định cũ generic để câu đúng chức năng không bị pattern rộng cũ nuốt.
STEP_INTENTS.unshift(...SCENARIOS_195);
ADMIN_INTENTS.unshift(...SCENARIOS_195_ADMIN);
