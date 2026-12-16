// Test độc lập cho extension/menu-suggestions.js (Smart Menu Suggestions V1).
// Chạy: node tests/test-menu-suggestions.js
// Chỉ dữ liệu menu GIẢ nhỏ tự khai trong file này (vài tên giống kiểu menu
// thật để thử đồng nghĩa đã xác minh, không phải bản đồ HIS và không chứng
// minh gì trên HIS thật). Không nạp chatbot.js/harness, không mạng, không
// Chrome: deps chuẩn hóa được tiêm vào như hợp đồng module.
'use strict';
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const HisMenuSuggestions = require('../extension/menu-suggestions.js');

// Deps tiêm: bản rút gọn cùng quy ước chatbot.js (bỏ dấu, đ->d, bỏ từ đệm
// câu hỏi, từ > 1 ký tự, khử trùng giữ thứ tự). Không mở viết tắt.
const STOPWORDS = new Set(
  'cach lam sao nhu nao gi toi minh ban xin giup hoi muon la va cua trong tren khi voi mot cac nhung nay'.split(' '));
const noAccent = (value) => String(value ?? '').replace(/\s+/g, ' ').trim()
  .toLocaleLowerCase('vi-VN').normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const words = (text) => [...new Set(noAccent(text).split(/[^a-z0-9]+/)
  .filter((word) => word.length > 1 && !STOPWORDS.has(word)))];
const deps = {
  noAccent,
  words,
  synonyms: [
    ['tiep nhan', 'Tiếp nhận khám bệnh'],
    ['thu vien phi', 'Thu viện phí bệnh nhân'],
    ['thu tien', 'Thu viện phí bệnh nhân'],
  ],
};

const entry = (title, menuPath, extra = {}) => ({ title, menuPath, ...extra });
// Danh sách giả: cố ý để quản/lý/bệnh/nhân/duyệt/thuốc/vật/tư thành từ phổ
// biến (>= 4 tên) và xét/nghiệm/bảo/hiểm thành từ hiếm.
const ENTRIES = [
  entry('Trang chủ', ['Trang chủ'], { route: '/gia/trang-chu' }),
  entry('Tiếp nhận khám bệnh', ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'],
    { route: '/gia/tiep-nhan', answer: 'Đáp án giả tiếp nhận.' }),
  entry('Khám bệnh', ['Ngoại trú', 'Khám bệnh'], { route: '/gia/kham-benh' }),
  entry('Xét nghiệm', ['Cận lâm sàng', 'Xét nghiệm'], { route: '/gia/xet-nghiem' }),
  entry('Duyệt bảo hiểm', ['Viện phí và bảo hiểm', 'Duyệt bảo hiểm'],
    { route: '/gia/duyet-bao-hiem', answer: 'Đáp án giả duyệt bảo hiểm.' }),
  // Trùng đường với mục trên (route khác) để thử khử trùng tất định.
  entry('Duyệt bảo hiểm', ['Viện phí và bảo hiểm', 'Duyệt bảo hiểm'], { route: '/gia/zz-trung' }),
  entry('Thu viện phí bệnh nhân', ['Viện phí và bảo hiểm', 'Thu viện phí bệnh nhân'],
    { route: '/gia/thu-vien-phi' }),
  entry('Quản lý thuốc', ['Dược', 'Quản lý thuốc']),
  entry('Quản lý kho', ['Dược', 'Quản lý kho']),
  entry('Quản lý phiếu nhập', ['Dược', 'Quản lý phiếu nhập']),
  entry('Quản lý vật tư', ['Dược', 'Quản lý vật tư']),
  entry('Quản lý bệnh nhân nội trú', ['Nội trú', 'Quản lý bệnh nhân nội trú']),
  entry('Duyệt thuốc vật tư', ['Dược', 'Duyệt thuốc vật tư']),
  entry('Duyệt thuốc cho bệnh nhân', ['Dược', 'Duyệt thuốc cho bệnh nhân']),
  entry('Duyệt vật tư bệnh nhân', ['Dược', 'Duyệt vật tư bệnh nhân']),
  entry('Tra cứu thuốc bệnh nhân', ['Dược', 'Tra cứu thuốc bệnh nhân']),
  entry('Nhập thuốc vật tư', ['Dược', 'Nhập thuốc vật tư']),
  entry('Bệnh án điện tử', ['Hồ sơ', 'Bệnh án điện tử']),
  entry('Hồ sơ bệnh án', ['Hồ sơ', 'Hồ sơ bệnh án']),
  entry('EMR duyệt con dấu', ['Hồ sơ', 'EMR duyệt con dấu']),
  entry('Tra cứu thẻ kho', ['Dược', 'Tra cứu thẻ kho']),
  entry('Chốt tồn kho dược', ['Dược', 'Chốt tồn kho dược']),
  // Chỉ tên, không đường / đường rỗng: không bao giờ được gợi ý.
  { title: 'Duyệt bảo hiểm đặc biệt' },
  { title: 'Xét nghiệm đặc biệt', menuPath: [] },
  { title: 'Mục hỏng', menuPath: ['Dược', ''] },
  null,
  'không phải mục menu',
];

const suggest = (question, extra = {}) =>
  HisMenuSuggestions.suggest({ question, entries: ENTRIES, deps, ...extra });
const titles = (list) => list.map((item) => item.title);

let passed = 0;
const failures = [];
function test(name, fn) {
  try { fn(); passed++; } catch (error) { failures.push(`${name}: ${error.message}`); }
}

test('đúng tên menu đứng đầu, kèm đường/route/answer và lý do bằng chứng', () => {
  const [top] = suggest('Tôi muốn duyệt bảo hiểm cho người bệnh mà không biết ở đâu');
  assert.strictEqual(top.title, 'Duyệt bảo hiểm');
  assert.deepStrictEqual(top.menuPath, ['Viện phí và bảo hiểm', 'Duyệt bảo hiểm']);
  assert.strictEqual(top.route, '/gia/duyet-bao-hiem');
  assert.strictEqual(top.answer, 'Đáp án giả duyệt bảo hiểm.');
  assert.match(top.reason, /Duyệt bảo hiểm/);
  assert.ok(!top.reason.includes('%'), 'reason không được có phần trăm');
  assert.strictEqual(typeof top.score, 'number');
});

test('không dấu vẫn khớp, tên dài thắng tên ngắn nằm trong nó', () => {
  assert.strictEqual(suggest('duyet bao hiem o dau')[0].title, 'Duyệt bảo hiểm');
  assert.strictEqual(suggest('tiếp nhận khám bệnh')[0].title, 'Tiếp nhận khám bệnh');
});

test('đồng nghĩa đã xác minh: thu tiền -> Thu viện phí bệnh nhân', () => {
  const result = suggest('thu tiền ở đâu vậy');
  assert.strictEqual(result[0].title, 'Thu viện phí bệnh nhân');
  assert.match(result[0].reason, /đồng nghĩa đã xác minh “thu tiền”/);
});

test('đồng nghĩa không tự tạo menu ngoài entries được truyền', () => {
  const without = ENTRIES.filter((item) => !item || item.title !== 'Thu viện phí bệnh nhân');
  assert.deepStrictEqual(
    HisMenuSuggestions.suggest({ question: 'thu tiền ở đâu', entries: without, deps }), []);
});

test('sai chính tả nhẹ một ký tự ở từ dài, có từ đúng neo', () => {
  const result = suggest('xét nghien ở đâu');
  assert.strictEqual(result[0].title, 'Xét nghiệm');
  assert.match(result[0].reason, /gần đúng “nghiệm”/);
});

test('sai chính tả một mình không tự tạo gợi ý', () => {
  assert.deepStrictEqual(suggest('nghien'), []);
});

test('câu tự nhiên nhiều menu gần nhau: có gợi ý nhưng tối đa 5', () => {
  const result = suggest('duyệt thuốc vật tư cho bệnh nhân ở đâu');
  assert.ok(result.length >= 3 && result.length <= 5, `nhận ${result.length} gợi ý`);
  assert.ok(titles(result).includes('Duyệt thuốc vật tư'));
  assert.strictEqual(suggest('duyệt thuốc vật tư cho bệnh nhân', { limit: 99 }).length <= 5, true);
  assert.strictEqual(suggest('duyệt thuốc vật tư cho bệnh nhân', { limit: 2 }).length, 2);
  assert.deepStrictEqual(suggest('duyệt thuốc vật tư cho bệnh nhân', { limit: 0 }), []);
});

test('câu vô nghĩa / ngoài HIS trả []', () => {
  assert.deepStrictEqual(suggest('xyz abc qwerty'), []);
  assert.deepStrictEqual(suggest('thời tiết hôm nay ăn gì'), []);
  assert.deepStrictEqual(suggest(''), []);
  assert.deepStrictEqual(suggest('   '), []);
});

test('từ phổ biến một mình không gợi ý ẩu', () => {
  assert.deepStrictEqual(suggest('bệnh'), []);
  assert.deepStrictEqual(suggest('quản lý'), []);
  assert.deepStrictEqual(suggest('bệnh nhân'), []);
  assert.deepStrictEqual(suggest('thuốc'), []);
});

test('một từ hiếm khớp đúng thì gợi ý được', () => {
  assert.deepStrictEqual(titles(suggest('nghiệm')), ['Xét nghiệm']);
});

test('menu chỉ tên / đường rỗng / đường hỏng bị loại', () => {
  const all = [
    ...suggest('duyệt bảo hiểm đặc biệt'),
    ...suggest('xét nghiệm đặc biệt'),
    ...suggest('mục hỏng'),
  ];
  assert.ok(all.every((item) => Array.isArray(item.menuPath) && item.menuPath.length > 0));
  assert.ok(!titles(all).includes('Duyệt bảo hiểm đặc biệt'));
  assert.ok(!titles(all).includes('Xét nghiệm đặc biệt'));
  assert.ok(!titles(all).includes('Mục hỏng'));
});

test('khử trùng theo đường menu', () => {
  const result = suggest('duyệt bảo hiểm');
  const paths = result.map((item) => item.menuPath.join('→'));
  assert.strictEqual(new Set(paths).size, paths.length);
  assert.strictEqual(paths.filter((path) => path.endsWith('Duyệt bảo hiểm')).length, 1);
});

test('screenGroup không tự tạo gợi ý khi không có khớp từ', () => {
  assert.deepStrictEqual(suggest('xyz abc', { screenGroup: 'Dược' }), []);
  assert.deepStrictEqual(suggest('quản lý', { screenGroup: 'Dược' }), []);
});

test('screenGroup chỉ cộng nhẹ: cùng nhóm màn hình lên trước khi hòa', () => {
  const two = [
    entry('Duyệt phiếu', ['Dược', 'Duyệt phiếu']),
    entry('Duyệt phiếu', ['Nội trú', 'Duyệt phiếu']),
  ];
  const plain = HisMenuSuggestions.suggest({ question: 'duyệt phiếu', entries: two, deps });
  const grouped = HisMenuSuggestions.suggest(
    { question: 'duyệt phiếu', entries: two, deps, screenGroup: 'Nội trú' });
  assert.strictEqual(plain.length, 2);
  assert.deepStrictEqual(grouped[0].menuPath, ['Nội trú', 'Duyệt phiếu']);
  assert.ok(grouped[0].score > grouped[1].score);
});

test('tất định: chạy lại và xáo trộn entries cho cùng kết quả', () => {
  const question = 'duyệt thuốc vật tư cho bệnh nhân ở đâu';
  assert.deepStrictEqual(suggest(question), suggest(question));
  assert.deepStrictEqual(
    HisMenuSuggestions.suggest({ question, entries: [...ENTRIES].reverse(), deps }),
    suggest(question));
});

test('chỉ gợi ý từ entries được truyền, không thêm tên minh họa', () => {
  const allowed = new Set(ENTRIES.filter((item) => item && item.menuPath && item.menuPath.length)
    .map((item) => item.menuPath.join('→')));
  for (const question of ['xem bệnh nhân chưa được khám', 'khám bệnh', 'duyệt thuốc vật tư',
    'hồ sơ bệnh án điện tử', 'tiếp nhận']) {
    for (const item of suggest(question)) {
      assert.ok(allowed.has(item.menuPath.join('→')), `${question} -> ${item.title} ngoài entries`);
    }
  }
});

test('create(deps) gắn deps mặc định, deps từng lần gọi ghi đè được', () => {
  const bound = HisMenuSuggestions.create(deps);
  assert.strictEqual(
    bound.suggest({ question: 'thu tiền', entries: ENTRIES })[0].title, 'Thu viện phí bệnh nhân');
  assert.deepStrictEqual(
    bound.suggest({ question: 'thu tiền', entries: ENTRIES, deps: { synonyms: [] } })
      .filter((item) => /đồng nghĩa/.test(item.reason)), []);
});

test('không deps vẫn chạy độc lập bằng chuẩn hóa dự phòng', () => {
  const result = HisMenuSuggestions.suggest({ question: 'duyệt bảo hiểm', entries: ENTRIES });
  assert.strictEqual(result[0].title, 'Duyệt bảo hiểm');
});

test('va chạm bỏ dấu: ở đâu/chưa được không kéo menu con dấu/dược', () => {
  assert.ok(!titles(suggest('duyệt bảo hiểm ở đâu')).includes('EMR duyệt con dấu'));
  assert.ok(!titles(suggest('xem bệnh nhân chưa được khám')).includes('Chốt tồn kho dược'));
  assert.deepStrictEqual(suggest('ở đâu'), []);
  // Cụm thật vẫn tìm được chính các menu đó.
  assert.strictEqual(suggest('con dấu')[0].title, 'EMR duyệt con dấu');
  assert.strictEqual(suggest('thẻ kho')[0].title, 'Tra cứu thẻ kho');
  assert.strictEqual(suggest('chốt tồn kho dược')[0].title, 'Chốt tồn kho dược');
});

test('nạp sau chatbot.js: tự dùng const noAccent/chatbotWords/đồng nghĩa toàn cục', () => {
  // Giả lập hai thẻ script cổ điển: const không nằm trên globalThis nhưng
  // script nạp sau vẫn thấy qua phạm vi từ vựng toàn cục.
  const ctx = { console };
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(`
    const noAccent = (v) => String(v ?? '').toLocaleLowerCase('vi-VN').normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/\bbn\b/g, 'benh nhan');
    function chatbotWords(t) {
      return [...new Set(noAccent(t).split(/[^a-z0-9]+/).filter((w) => w.length > 1))];
    }
    const VERIFIED_MENU_SYNONYMS = [['thu tien', 'Thu viện phí bệnh nhân']];
  `, ctx);
  vm.runInContext(
    fs.readFileSync(path.join(__dirname, '..', 'extension', 'menu-suggestions.js'), 'utf8'), ctx);
  assert.strictEqual(typeof ctx.HisMenuSuggestions.suggest, 'function');
  assert.strictEqual(typeof ctx.HisMenuSuggestions.create, 'function');
  const result = ctx.HisMenuSuggestions.suggest({ question: 'thu tiền BN', entries: ENTRIES });
  assert.strictEqual(result[0].title, 'Thu viện phí bệnh nhân');
  assert.match(result[0].reason, /đồng nghĩa đã xác minh/);
});

test('đầu vào hỏng không văng lỗi', () => {
  assert.deepStrictEqual(HisMenuSuggestions.suggest(), []);
  assert.deepStrictEqual(HisMenuSuggestions.suggest({ question: 'khám bệnh' }), []);
  assert.deepStrictEqual(HisMenuSuggestions.suggest({ question: 42, entries: ENTRIES, deps }), []);
  assert.deepStrictEqual(
    HisMenuSuggestions.suggest({ question: 'khám bệnh', entries: 'hỏng', deps }), []);
});

if (failures.length) {
  console.error(`menu-suggestions: ${passed} đạt, ${failures.length} fail`);
  failures.forEach((line) => console.error('  FAIL', line));
  process.exit(1);
}
console.log(`menu-suggestions: ${passed} đạt, 0 fail (dữ liệu menu giả, không phải HIS thật)`);
