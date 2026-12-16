'use strict';

// Bản mới được kiểm tra tự động từ kho công khai của dự án. Không có mục
// Cập nhật trong Cài đặt (1.8.9); link mặc định chỉ nằm trong code này.
const UPDATE_MANIFEST_URL = 'https://raw.githubusercontent.com/Vinhdo5885/his-chatbot/main/version.json';

if (typeof window !== 'undefined') window.UPDATE_MANIFEST_URL = UPDATE_MANIFEST_URL;
if (typeof module !== 'undefined' && module.exports) module.exports = { UPDATE_MANIFEST_URL };
