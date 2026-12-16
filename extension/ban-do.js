"use strict";
// Bản đồ cho người dùng thường: ẩn nguyên Phần G (Danh mục, gồm Cấu hình
// hệ thống) và Phần H (Quản trị hệ thống) — cả khi xem lẫn khi tải.
// Cấu trúc file cho phép lọc chắc chắn: mỗi phần bắt đầu bằng tiêu đề
// cấp 1 "# PHẦN X." và kết thúc ngay trước tiêu đề "# PHẦN " kế tiếp.
// Lưu ý: đây chỉ là lớp che giao diện; file BAN-DO-MENU-HIS.md đầy đủ
// vẫn nằm trong gói addon và ai mở thư mục addon cũng đọc được. Các câu
// nhắc tên "Danh mục/Quản trị" rải trong Tiến độ/Phần J (mục trộn nhiều
// phân hệ) không bị cắt bừa.
const HIDDEN_SECTIONS = new Set(["G", "H"]);

function filterMenuMap(text) {
  const lines = String(text || "").split("\n");
  const out = [];
  let hidden = false;
  for (const line of lines) {
    const heading = line.match(/^# PHẦN ([A-Z])\./);
    if (heading) {
      hidden = HIDDEN_SECTIONS.has(heading[1]);
      if (hidden) {
        out.push("# PHẦN " + heading[1] + ". (đã ẩn trong bản đồ người dùng thường — phần cấu hình/quản trị, chỉ mở trong phiên Admin)");
        out.push("");
        continue;
      }
    }
    if (!hidden) out.push(line);
  }
  return out.join("\n");
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { filterMenuMap };
}

(async () => {
  if (typeof document === "undefined") return;
  const el = document.getElementById("map");
  const download = document.getElementById("download-map");
  try {
    const url = (typeof chrome !== "undefined" && chrome.runtime?.getURL)
      ? chrome.runtime.getURL("BAN-DO-MENU-HIS.md")
      : "BAN-DO-MENU-HIS.md";
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP " + response.status);
    const filtered = filterMenuMap(await response.text());
    el.textContent = filtered;
    if (download) {
      // Tải đúng bản đã lọc, không trỏ thẳng vào file gốc đầy đủ.
      download.href = URL.createObjectURL(new Blob([filtered], { type: "text/markdown;charset=utf-8" }));
      download.removeAttribute("aria-disabled");
    }
  } catch (error) {
    el.textContent = "Không mở được file bản đồ trong addon. Hãy kiểm tra thư mục addon còn file BAN-DO-MENU-HIS.md rồi tải lại addon.";
  }
})();
