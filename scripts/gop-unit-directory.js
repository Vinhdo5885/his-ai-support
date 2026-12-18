// Sinh extension/unit-directory.js tu relay/unit-directory.json (nguon
// duy nhat 764 cap ma -> ten don vi). Chay lai khi danh muc doi, roi
// chay scripts/gop-relay-bundle.js de relay va addon cung mot danh muc.
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const directory = JSON.parse(fs.readFileSync(path.join(ROOT, 'relay/unit-directory.json'), 'utf8'));
const codes = Object.keys(directory).sort();
if (codes.length !== 764 || codes.some((c) => !/^(72|74|79)[0-9]{3}$/.test(c) || !String(directory[c]).trim())) {
  throw new Error(`Danh muc don vi khong hop le: ${codes.length} muc`);
}
const sorted = Object.fromEntries(codes.map((c) => [c, directory[c]]));
const body = `// Danh muc 764 don vi (ma 5 so dau 72/74/79 -> ten), sinh tu
// relay/unit-directory.json bang scripts/gop-unit-directory.js.
// Dung local trong panel: hien ma - ten o dau panel va goi y tim kiem
// o Ma don vi. Khong gui danh muc nay di dau, khong suy ma tu ten co so
// tren header HIS.
(function () {
  'use strict';
  const DIRECTORY = ${JSON.stringify(sorted)};
  const normalize = (value) => String(value ?? '')
    .toLocaleLowerCase('vi-VN').normalize('NFD')
    .replace(/[\\u0300-\\u036f]/g, '').replace(/đ/g, 'd')
    .replace(/[^a-z0-9]+/g, ' ').trim();
  const ENTRIES = Object.entries(DIRECTORY)
    .map(([code, name]) => ({ code, name, norm: normalize(name) }));
  const nameOf = (code) => DIRECTORY[String(code || '').trim()] || '';
  // Tim theo ma (tien to/chua) hoac ten khong dau (moi tu trong truy van
  // phai nam trong ten). Xep: ma khop tien to truoc, ten bat dau bang
  // truy van, roi ten chua truy van; gioi han nho de dropdown gon.
  function search(query, limit = 8) {
    const raw = String(query || '').trim();
    const q = normalize(raw);
    if (!q) return [];
    const tokens = q.split(' ').filter(Boolean);
    const scored = [];
    for (const entry of ENTRIES) {
      let score = -1;
      if (/^[0-9]+$/.test(raw)) {
        if (entry.code === raw) score = 0;
        else if (entry.code.startsWith(raw)) score = 1;
        else if (entry.code.includes(raw)) score = 3;
      }
      if (score < 0 && tokens.every((t) => entry.norm.includes(t))) {
        score = entry.norm.startsWith(q) ? 2 : 4;
      }
      if (score >= 0) scored.push({ ...entry, score });
    }
    return scored.sort((a, b) => a.score - b.score || a.code.localeCompare(b.code))
      .slice(0, Math.max(1, limit)).map(({ code, name }) => ({ code, name }));
  }
  globalThis.HisUnitDirectory = { DIRECTORY, ENTRIES, nameOf, search, normalize };
})();
`;
fs.writeFileSync(path.join(ROOT, 'extension/unit-directory.js'), body);
console.log(`extension/unit-directory.js: ${codes.length} don vi`);
