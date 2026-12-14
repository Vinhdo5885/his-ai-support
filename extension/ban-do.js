"use strict";
(async () => {
  const el = document.getElementById("map");
  try {
    const url = (typeof chrome !== "undefined" && chrome.runtime?.getURL)
      ? chrome.runtime.getURL("BAN-DO-MENU-HIS.md")
      : "BAN-DO-MENU-HIS.md";
    const response = await fetch(url);
    if (!response.ok) throw new Error("HTTP " + response.status);
    el.textContent = await response.text();
  } catch (error) {
    el.textContent = "Không mở được file bản đồ trong addon. Hãy bấm “Tải file bản đồ” ở phía trên, hoặc kiểm tra thư mục addon còn file BAN-DO-MENU-HIS.md rồi tải lại addon.";
  }
})();
