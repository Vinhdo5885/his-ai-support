// Gộp relay một file để dán Cloudflare: sensitive-policy + worker,
// nhúng danh sách mã đơn vị từ relay/unit-directory.json (mã 5 số -> tên).
// Chạy: node scripts/gop-relay-bundle.js
'use strict';
const fs = require('fs'); const path = require('path');
const ROOT = path.join(__dirname, '..');
const directory = JSON.parse(fs.readFileSync(path.join(ROOT, 'relay/unit-directory.json'), 'utf8'));
for (const [code, name] of Object.entries(directory)) {
  if (!/^(74|79|72)[0-9]{3}$/.test(code) || typeof name !== 'string' || !name.trim()) {
    throw new Error(`Danh sách đơn vị sai định dạng: ${code}`);
  }
}
const header = '// HIS AI Support relay — BẢN GỘP MỘT FILE để dán vào Cloudflare Worker editor.\n'
  + '// Gồm sensitive-policy.js (đầu file) + worker.js; không sửa tay bản gộp,\n'
  + '// sửa file gốc rồi gộp lại bằng scripts/gop-relay-bundle.js.\n';
const policy = fs.readFileSync(path.join(ROOT, 'relay/sensitive-policy.js'), 'utf8');
const worker = fs.readFileSync(path.join(ROOT, 'relay/worker.js'), 'utf8')
  .replace('import "./sensitive-policy.js";\n', '')
  .replace('/*UNIT_DIRECTORY*/ {}', `/*UNIT_DIRECTORY*/ ${JSON.stringify(directory)}`);
fs.writeFileSync(path.join(ROOT, 'relay/relay-bundle.js'), header + policy + '\n' + worker);
console.log(`Đã gộp relay-bundle.js, ${Object.keys(directory).length} đơn vị trong danh sách.`);
