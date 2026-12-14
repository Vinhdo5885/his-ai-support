'use strict';

// Bản mới được kiểm tra từ kho công khai của dự án. Người dùng vẫn có thể
// dán link version.json HTTPS khác trong Cấu hình > Cập nhật addon để ghi đè.
const UPDATE_MANIFEST_URL = 'https://raw.githubusercontent.com/Vinhdo5885/his-ai-support/main/version.json';

if (typeof window !== 'undefined') window.UPDATE_MANIFEST_URL = UPDATE_MANIFEST_URL;
if (typeof module !== 'undefined' && module.exports) module.exports = { UPDATE_MANIFEST_URL };
