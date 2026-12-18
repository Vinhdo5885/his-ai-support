// Test nhan dien man hinh + dieu huong Highlight/Tu mo (dot 1.9.5) —
// chay: node tests/test-screen-nav-1.9.5.js
// Mock/DOM stub trong bo nho, du lieu gia, khong mang. DOM stub chay
// code extension/highlight.js that (cung stub voi test-safety-1.9.4.js,
// them version dong de thu tiem lai). KHONG chung minh Chrome/HIS that,
// selector VNPT that hay menu that mo bang cach nao.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..'), EXT = path.join(ROOT, 'extension');
const { load, MANIFEST } = require('./harness.js');
let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 400)); }
}

function splitTop(text, sep) {
  const out = []; let cur = '', depth = 0, quote = false;
  for (const ch of String(text)) {
    if (ch === '"') quote = !quote;
    if (!quote && ch === '[') depth++;
    if (!quote && ch === ']') depth--;
    if (!quote && !depth && (sep === ',' ? ch === ',' : /\s/.test(ch))) {
      if (cur.trim()) out.push(cur.trim()); cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function matchesSimple(el, simple) {
  let rest = simple;
  const tag = rest.match(/^[a-zA-Z][\w-]*/);
  if (tag) { if (el.tagName !== tag[0].toUpperCase()) return false; rest = rest.slice(tag[0].length); }
  while (rest) {
    let m;
    if ((m = rest.match(/^#([\w-]+)/))) { if (el.id !== m[1]) return false; }
    else if ((m = rest.match(/^\.([\w-]+)/))) { if (!el.classList.contains(m[1])) return false; }
    else if ((m = rest.match(/^\[([^\]=*]+)(?:(\*?=)"([^"]*)"(\s+i)?)?\]/))) {
      const actual = m[1] === 'class' ? el.className : el.getAttribute(m[1]);
      if (actual == null || actual === '') return false;
      if (m[2]) {
        const a = m[4] ? String(actual).toLowerCase() : String(actual);
        const b = m[4] ? m[3].toLowerCase() : m[3];
        if (m[2] === '*=' ? !a.includes(b) : a !== b) return false;
      }
    } else if ((m = rest.match(/^:last-child/))) {
      if (!el.parentNode || el.parentNode.children.at(-1) !== el) return false;
    } else return false;
    rest = rest.slice(m[0].length);
  }
  return true;
}
function matchesSelector(el, selector) {
  return splitTop(selector, ',').some((group) => {
    const parts = splitTop(group, ' ');
    if (!matchesSimple(el, parts.at(-1))) return false;
    let node = el.parentNode;
    for (let i = parts.length - 2; i >= 0; i--) {
      while (node && !(node.tagName && matchesSimple(node, parts[i]))) node = node.parentNode;
      if (!node) return false;
      node = node.parentNode;
    }
    return true;
  });
}
class DomEl {
  constructor(tag) {
    this.tagName = String(tag).toUpperCase(); this.nodeType = 1; this.attrs = {}; this.childNodes = [];
    this.shadowRoot = null; this._host = null;
    this.parentNode = null; this.dataset = {}; this.listeners = {};
    this.className = ''; this.clicks = 0; this.rect = { top: 10, left: 10, width: 160, height: 24 };
    this._html = '';
    this.style = { setProperty(k, v) { this[k] = v; }, removeProperty(k) { delete this[k]; } };
    const self = this;
    this.classList = {
      _set: () => new Set(self.className.split(/\s+/).filter(Boolean)),
      add(...c) { const s = this._set(); c.forEach((x) => s.add(x)); self.className = [...s].join(' '); },
      remove(...c) { const s = this._set(); c.forEach((x) => s.delete(x)); self.className = [...s].join(' '); },
      toggle(c, f) { const on = f === undefined ? !this.contains(c) : !!f; on ? this.add(c) : this.remove(c); return on; },
      contains(c) { return this._set().has(c); },
    };
  }
  get id() { return this.attrs.id || ''; } set id(v) { this.attrs.id = v; }
  get children() { return this.childNodes.filter((n) => n instanceof DomEl); }
  get parentElement() { return this.parentNode instanceof DomEl && !this.parentNode._host ? this.parentNode : null; }
  attachShadow() {
    const root = new DomEl('#shadow-root'); root.host = this; root._host = this;
    root.parentNode = null; this.shadowRoot = root; return root;
  }
  getRootNode() {
    let n = this;
    while (n.parentNode instanceof DomEl) n = n.parentNode;
    return n._host ? n : (n._root ? n : this);
  }
  get isConnected() { let n = this; while (n) { if (n._root) return true; n = n.parentNode || n._host; } return false; }
  get textContent() { return this.childNodes.map((n) => n.textContent).join(''); }
  set textContent(v) { this.childNodes = v ? [{ nodeType: 3, textContent: String(v) }] : []; }
  get innerText() { return this.textContent; }
  get innerHTML() { return this._html; }
  set innerHTML(v) {
    this._html = String(v); this.childNodes = [];
    if (/<img\b/.test(v)) this.appendChild(new DomEl('img'));
    if (/<button\b/.test(v)) this.appendChild(new DomEl('button'));
    const text = String(v).replace(/<[^>]*>/g, '');
    if (text) this.childNodes.unshift({ nodeType: 3, textContent: text });
  }
  appendChild(c) { c.remove?.(); c.parentNode = this; this.childNodes.push(c); return c; }
  append(...c) { c.forEach((x) => this.appendChild(x)); }
  remove() { if (this.parentNode) this.parentNode.childNodes = this.parentNode.childNodes.filter((x) => x !== this); this.parentNode = null; }
  contains(n) { while (n) { if (n === this) return true; n = n.parentNode || n._host; } return false; }
  closest(sel) { let n = this; while (n instanceof DomEl) { if (matchesSelector(n, sel)) return n; n = n.parentNode; } return null; }
  matches(sel) { return matchesSelector(this, sel); }
  descendants() { return this.children.flatMap((c) => [c, ...c.descendants()]); }
  querySelectorAll(sel) { return this.descendants().filter((e) => matchesSelector(e, sel)); }
  querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  hasAttribute(k) { return k in this.attrs; }
  addEventListener(type, fn) { (this.listeners[type] ??= []).push(fn); }
  removeEventListener() {}
  dispatchEvent(e) { this.onEvent?.(e.type, e); (this.listeners[e.type] || []).forEach((f) => f(e)); return true; }
  click() { this.clicks++; this.onClick?.(); (this.listeners.click || []).forEach((f) => f({ stopPropagation() {} })); }
  focus() {} blur() {} scrollIntoView() {}
  getBoundingClientRect() { const r = this.rect; return { ...r, right: r.left + r.width, bottom: r.top + r.height }; }
}
function h(tag, attrs = {}, kids = []) {
  const el = new DomEl(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') el.className = v;
    else if (k === 'rect') Object.assign(el.rect, v);
    else if (k === 'display') el.style.display = v;
    else if (['onEvent', 'onClick', 'shadow'].includes(k)) el[k] = v;
    else el.attrs[k] = String(v);
  }
  for (const kid of [].concat(kids)) {
    if (typeof kid === 'string') el.childNodes.push({ nodeType: 3, textContent: kid });
    else el.appendChild(kid);
  }
  if (attrs.shadow) {
    const root = el.attachShadow({ mode: 'open' });
    for (const kid of [].concat(attrs.shadow)) {
      if (typeof kid === 'string') root.childNodes.push({ nodeType: 3, textContent: kid });
      else root.appendChild(kid);
    }
  }
  return el;
}
function loadHighlight(bodyKids, pathname = '/new/his/trang-chu/', opts = {}) {
  const versionState = { version: opts.version || MANIFEST.version_name };
  const documentElement = new DomEl('html'); documentElement._root = true;
  const body = new DomEl('body'); documentElement.appendChild(body);
  bodyKids.forEach((k) => body.appendChild(k));
  const location = { href: `https://gia-lap.vnpthis.vn${pathname}`, pathname, hash: '' };
  const listeners = [], sent = [], docListeners = {};
  const document = {
    body, documentElement, title: 'Hồ sơ Nguyễn Văn Mẫu 12345678', activeElement: null,
    createElement: (tag) => new DomEl(tag),
    getElementById: (id) => documentElement.descendants().find((e) => e.id === id) || null,
    querySelectorAll: (sel) => documentElement.querySelectorAll(sel),
    querySelector: (sel) => documentElement.querySelector(sel),
    addEventListener(type, fn) { (docListeners[type] ??= []).push(fn); },
    dispatchEvent() { return true; },
  };
  class Ev { constructor(type, opts) { this.type = type; Object.assign(this, opts); } }
  const getComputedStyle = (el) => ({ display: el.style.display || 'block', visibility: 'visible', opacity: '1' });
  const winListeners = {};
  const windowObj = {
    innerWidth: 1200, innerHeight: 800, location, getComputedStyle,
    matchMedia: () => ({ matches: true }),
    addEventListener(type, fn) { (winListeners[type] ??= []).push(fn); },
    dispatchEvent(event) { (winListeners[event.type] || []).forEach((fn) => fn(event)); return true; },
    PointerEvent: Ev,
  };
  const ctx = {
    console, document, window: windowObj, location, getComputedStyle,
    Node: { TEXT_NODE: 3 }, URL, TextEncoder, performance,
    setTimeout, clearTimeout, setInterval, clearInterval,
    requestAnimationFrame: () => 1, cancelAnimationFrame() {},
    KeyboardEvent: Ev, MouseEvent: Ev, PointerEvent: Ev, CustomEvent: Ev,
    CSS: { escape: (s) => String(s) },
    MutationObserver: class { observe() {} disconnect() {} },
    chrome: {
      runtime: {
        onMessage: { addListener: (fn) => listeners.push(fn) },
        sendMessage: (m) => sent.push(m), getURL: (x) => x,
        getManifest: () => ({ version: MANIFEST.version, version_name: versionState.version }),
      },
      storage: { local: { get: (k, cb) => cb({ ...(opts.store || {}) }) },
        onChanged: { addListener() {} } },
    },
  };
  ctx.globalThis = ctx; windowObj.__ctx = ctx;
  vm.createContext(ctx);
  for (const f of ['sensitive-policy.js', 'highlight.js']) {
    vm.runInContext(fs.readFileSync(path.join(EXT, f), 'utf8'), ctx, { filename: f });
  }
  const send = (message) => new Promise((resolve) => {
    let done = false;
    for (const fn of listeners) fn(message, {}, (r) => { if (!done) { done = true; resolve(r); } });
    setTimeout(() => { if (!done) resolve(null); }, 30000);
  });
  // Người dùng bấm thật trong stub: phần tử nhận click của nó, rồi sự
  // kiện nổi tới handler click của document như trình duyệt.
  const userClick = (el) => {
    el.click();
    (docListeners.click || []).forEach((fn) => fn({ type: 'click', target: el, composedPath: () => [el] }));
  };
  const reinject = (version) => { if (version) versionState.version = version;
    vm.runInContext(fs.readFileSync(path.join(EXT, 'highlight.js'), 'utf8'), ctx, { filename: 'highlight.js' }); };
  const fireDoc = (type, target) => (docListeners[type] || [])
    .forEach((fn) => fn({ type, target, composedPath: () => [target] }));
  return { send, sent, body, document, userClick, ctx, listeners, reinject, fireDoc, window: windowObj, location };
}
async function waitFor(fn, timeoutMs = 6000) {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (fn()) return true;
    await new Promise((r) => setTimeout(r, 50));
  }
  return fn();
}
const ROUTE = '/new/his/ngoaitru/tnkb/tiepnhan';
const PATH3 = ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'];
const HIS = 'https://gia-lap.vnpthis.vn';

// Menu cha-con trung ten kieu Angular: icon chu + span nhan + mui ten,
// dropdown-menu boc ul, badge so dem, nut nghiep vu trung nhan ngoai nav,
// la trung nhan trong menu khac. hoverDelay = menu con mo cham.
function iconMenuDom({ hoverDelay = 0, leaves = 1 } = {}) {
  const leafEls = Array.from({ length: leaves }, () => h('li', {}, [
    h('a', { href: '/ngoaitru/tnkb/tiepnhan' },
      [h('mat-icon', {}, 'person_add'), h('span', {}, ' Tiếp nhận khám bệnh ')] )]));
  const sub2 = h('div', { class: 'submenu', display: 'none' }, [h('ul', {}, leafEls)]);
  let hoverTimer = null;
  const parent = h('a', {
    onEvent: (type) => { if (type === 'mouseover' && !hoverTimer) {
      hoverTimer = setTimeout(() => { sub2.style.display = 'block'; }, hoverDelay); } },
    onClick: () => { sub2.style.display = 'block'; } },
    [h('mat-icon', {}, 'how_to_reg'), h('span', {}, 'Tiếp nhận khám bệnh'),
     h('span', { class: 'badge' }, '3'), h('span', { class: 'menu-arrow' }, 'chevron_right')]);
  const sub1 = h('div', { class: 'dropdown-menu', display: 'none' },
    [h('ul', {}, [h('li', {}, [parent, sub2])])]);
  const top = h('a', { onEvent: (type) => { if (type === 'mouseover') sub1.style.display = 'block'; },
    onClick: () => { sub1.style.display = 'block'; } },
    [h('mat-icon', {}, 'people'), h('span', {}, 'Ngoại trú'),
     h('span', { class: 'menu-arrow' }, 'expand_more')]);
  const decoyLeaf = h('a', { href: '/ngoaitru/tnkb/tiepnhan' }, 'Tiếp nhận khám bệnh');
  const business = h('button', {}, 'Tiếp nhận khám bệnh');
  const body = [h('header', {}, [h('nav', {}, [h('ul', {}, [
      h('li', {}, [top, sub1]),
      h('li', {}, [h('a', {}, 'Menu khác'),
        h('div', { class: 'dropdown-menu' }, [h('ul', {}, [h('li', {}, [decoyLeaf])])])]),
    ])])]), h('main', {}, [business])];
  return { body, top, parent, leaves: leafEls.map((li) => li.children[0]), decoyLeaf, business, sub1, sub2 };
}

(async () => {
  const x = load(), a = x.api;
  const extra = vm.runInContext('({screenMenuEntries, screenLockedEntries, renderScreenDiagnostic})', x.ctx);

  /* ---- Nhan dien: toan bo ban do ---- */
  const doc = fs.readFileSync(path.join(ROOT, 'docs/BAN-DO-MENU-HIS.md'), 'utf8');
  const docRoutes = [...new Set([...doc.matchAll(/`(\/new\/his\/[^`\s]*)`/g)]
    .map((m) => '/' + m[1].split('?')[0].split('/').filter(Boolean).join('/')))];
  const PREFIX_ONLY = '/new/his/danhmuc/dm-chung/dm-khang-sinh-do'; // ban do ghi tien to, khong phai man hinh
  const unknown = docRoutes.filter((r) => { const v = a.recognizeHisRoute(r); return !v.entry && !v.system; });
  t('1.9.5 moi route sach trong ban do nhan dien duoc (147 route, chi tien to khang sinh do khong phai man hinh)',
    docRoutes.length === 147 && unknown.length === 1 && unknown[0] === PREFIX_ONLY,
    [docRoutes.length, unknown]);
  const named = [
    ['/new/his/vien-phi/lien-thong-dl-ksk', 'Quản lý kết nối liên thông dữ liệu khám sức khỏe'],
    ['/new/his/vien-phi/ds-benh-nhan-checkin', 'Job gửi checkin cổng BHXH'],
    ['/new/his/vien-phi/lien-thong-dl-ncd', 'Quản lý liên thông cổng bệnh không lây'],
    ['/new/his/vien-phi/cau-hinh-rule-xml', 'Danh mục quy tắc check XML'],
    ['/new/his/cls-module-khac/xet-nghiem', 'Xét nghiệm'],
    ['/new/his/cls-module-khac/cdha-va-tdcn/thong-ke-benh-nhan', 'Thực hiện CĐHA và TDCN'],
    ['/new/his/ngoaitru/ksk-theo-doan', 'Khám sức khỏe theo đoàn'],
    ['/new/his/ngoaitru/ksk-theo-doan/hop-dong-ksk', 'Hợp đồng khám sức khỏe'],
    ['/new/his/ngoaitru/ksk-theo-doan/dm-congty', 'DM công ty'],
    ['/new/his/ngoaitru/ksk-theo-doan/thanh-toan/thanh-toan-vp', 'Thanh toán viện phí'],
    ['/new/his/duoc/duyet-phat-thuoc-ngoai-tru/ls-duyet-phat-thuoc', 'Duyệt phát thuốc ngoại trú'],
    ['/new/his/duoc/import-du-lieu/import-dm-tvt/import-danh-muc-tvt-bhxh', 'Import danh mục thuốc vât tư'],
    ['/new/his/duoc/import-du-lieu/import-sl-ton-kho', 'Import số lượng tồn kho'],
    ['/new/his/duoc/lienthong/map-dm-lt-his4', 'Map danh mục liên thông His 4.0 - His 4.0'],
    ['/new/his/duoc/tool-duoc/tool-kt-lech-bc-duoc', 'Tool kiểm tra lệch với báo cáo 19, 20'],
    ['/new/his/bao-cao/tra-cuu', 'Tra cứu'],
    ['/new/his/emr/duyet-lanh-dao', 'EMR - Duyệt lãnh đạo'],
    ['/new/his/emr/theo-doi-luu-tru', 'Theo dõi lưu trữ'],
    ['/new/his/emr/ket-xuat', 'Kết xuất'],
    ['/new/his/emr/tra-cuu-logs/logs-kyso', 'Theo dõi lịch sử ký số'],
  ];
  t('1.9.5 route/tab bo sung dung ten ban do, chi o du lieu man hinh khong vao kho tra loi',
    named.every(([r, title]) => a.recognizeHisRoute(r).entry?.title === title)
    && !a.MENU_MAP_ENTRIES.some((e) => e.route === '/new/his/emr/ket-xuat')
    && extra.screenMenuEntries().some((e) => e.screenOnly && e.route === '/new/his/emr/ket-xuat'),
    named.filter(([r, title]) => a.recognizeHisRoute(r).entry?.title !== title));
  t('1.9.5 slug co so le his4/mau09/tt22 khong bi che :id, hai man His 4.0 phan biet; ma dai/UUID van che',
    a.cleanHisRouteFromUrl(HIS + '/new/his/duoc/lienthong/dt-ht-lt-his4/12345678') === '/new/his/duoc/lienthong/dt-ht-lt-his4/:id'
    && a.recognizeHisRoute('/new/his/duoc/lienthong/dt-ht-lt-his4').entry?.title !== a.recognizeHisRoute('/new/his/duoc/lienthong/duyet-dt-ht-lt-his4').entry?.title
    && Boolean(a.recognizeHisRoute('/new/his/duoc/lienthong/dt-ht-lt-his4').entry)
    && Boolean(a.recognizeHisRoute('/new/his/duoc/lienthong/duyet-dt-ht-lt-his4').entry)
    && a.cleanHisRouteFromUrl(HIS + '/new/his/x/ma-gia-12345678/aaaaaaaa-1111-2222-3333-444444444444') === '/new/his/x/:id/:id',
    a.cleanHisRouteFromUrl(HIS + '/new/his/duoc/lienthong/dt-ht-lt-his4/12345678'));
  t('1.9.5 tien to khac + hash mot doan/#! + man con :id; loi route nam giua route la khong nhan',
    ['/his/ngoaitru/tnkb/tiepnhan', '/ngoaitru/tnkb/tiepnhan', '/his40/new/his/ngoaitru/tnkb/tiepnhan',
     '/ung-dung/ngoaitru/tnkb/tiepnhan', '/new/his/ngoaitru/tnkb/tiepnhan/:id']
      .every((r) => a.recognizeHisRoute(r).entry?.title === 'Tiếp nhận khám bệnh')
    && a.cleanHisRouteFromUrl(HIS + '/new/his/#/trang-chu') === '/trang-chu'
    && a.recognizeHisRoute(a.cleanHisRouteFromUrl(HIS + '/new/his/#/trang-chu')).entry?.title === 'Trang chủ'
    && a.recognizeHisRoute(a.cleanHisRouteFromUrl(HIS + '/#!/ngoaitru/kb/ds-khambenh?ma=123456')).entry?.title === 'Khám bệnh'
    && !a.recognizeHisRoute('/new/his/route-la/ngoaitru/tnkb/tiepnhan').entry
    && !a.recognizeHisRoute('/new/his/ngoaitru/man-la-hoan-toan').entry);
  {
    const adm = load({ admin: true }).api;
    t('1.9.5 HL7/Cau hinh lien thong duoc: nguoi thuong man hinh he thong khong ten, Admin thay ten',
      ['/new/his/cls-module-khac/hl7-fhir-config/test-ket-noi', '/new/his/cls-module-khac/hl7-fhir-config/message-log',
       '/new/his/duoc/lienthong/cauhinh-lt']
        .every((r) => a.recognizeHisRoute(r).system && !a.recognizeHisRoute(r).entry && adm.recognizeHisRoute(r).entry));
  }
  const exam = { tab: 'Danh sách khám bệnh', examSection: 'Chỉ định dịch vụ CLS',
    examSections: ['Kết quả khám tổng hợp', 'Khám lâm sàng', 'Chỉ định dịch vụ CLS'] };
  t('1.9.5 du phong nhan: Kham/CLS thieu menu cap 1 van du chat, nhan yeu/menu khac khong doan, nhanh tnkb kem tab',
    a.screenDisplayName(a.recognizeHisRoute('/route-chi-tiet-la', exam)) === 'Khám bệnh • Chỉ định dịch vụ CLS'
    && a.recognizeHisRoute('/route-la', { topMenu: 'Ngoại trú', ...exam }).entry?.title === 'Khám bệnh'
    && !a.recognizeHisRoute('/route-la', { tab: 'Danh sách khám bệnh', examSections: [] }).entry
    && !a.recognizeHisRoute('/route-la', { topMenu: 'Dược', ...exam }).entry
    && !a.recognizeHisRoute('/route-la', { examSections: ['In ấn'], examSection: 'In ấn' }).entry
    && a.recognizeHisRoute('/new/his/ngoaitru/tnkb/chi-tiet-la', { tab: 'Tiếp nhận bệnh nhân' }).entry?.title === 'Tiếp nhận khám bệnh'
    && !a.recognizeHisRoute('/new/his/ngoaitru/tnkb/chi-tiet-la').entry);

  /* ---- SPA/panel + tab cu ---- */
  {
    const v = load({ tabs: [{ id: 7, active: true, url: HIS + '/new/his/trang-chu/' }] });
    await v.api.refreshHisStatus(); const first = v.els['his-status'].textContent;
    v.state.tabs = [{ id: 7, active: true, url: HIS + '/new/his/#/ngoaitru/kb/ds-khambenh' }];
    await v.api.refreshHisStatus();
    const code = fs.readFileSync(path.join(EXT, 'chatbot.js'), 'utf8');
    t('1.9.5 SPA doi URL/hash khong tai lai thi panel doi man hinh; poll theo URL + thu lai chua nhan dien co gioi han',
      /Trang chủ/.test(first) && /Khám bệnh/.test(v.els['his-status'].textContent)
      && /onUpdated/.test(code) && /unrecognizedRetries < 3/.test(code) && /lastUrlKey/.test(code),
      [first, v.els['his-status'].textContent]);
  }
  {
    const tab = { id: 7, active: true, url: HIS + '/new/his/trang-chu/' };
    const v = load({ tabs: [tab], contentScript: false });
    const all = await Promise.all([v.api.ensureHisContentScript(tab),
      v.api.ensureHisContentScript(tab), v.api.ensureHisContentScript(tab)]);
    const stale = load({ tabs: [tab], contentVersion: '1.8.9-test' });
    t('1.9.5 tab mo truoc cai: ba loi goi dong thoi tiem dung mot lan; script cu con phan hoi khac version thi khong tiem chong',
      all.every(Boolean) && v.state.injections.length === 1
      && await stale.api.refreshHisStatus() === 'stale' && stale.state.injections.length === 0,
      [all, v.state.injections.length, stale.state.injections.length]);
  }
  {
    const page = loadHighlight([h('header', {}, [h('nav', {}, [h('a', {}, 'Trang chủ')])])],
      '/new/his/trang-chu/', { version: '1.8.9-test' });
    const before = page.listeners.length;
    page.reinject('1.8.9-test'); const sameVersion = page.listeners.length;
    page.reinject(MANIFEST.version_name); const upgraded = page.listeners.length;
    page.reinject(MANIFEST.version_name);
    const ping = await page.send({ type: 'his-chatbot-ping' });
    t('1.9.5 content script: tiem lai cung version no-op, khac version cai the he moi, khong chong bong, ping dung version',
      sameVersion === before && upgraded > before && page.listeners.length === upgraded
      && page.document.querySelectorAll('#his-chatbot-bubble').length === 1
      && ping.version === MANIFEST.version_name,
      [before, sameVersion, upgraded, page.listeners.length, ping]);
  }

  /* ---- Dieu huong DOM stub ---- */
  {
    const d = iconMenuDom(); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'normal', navId: 11, path: PATH3, route: ROUTE });
    const progress = page.sent.filter((m) => m.type === 'his-chatbot-nav-progress');
    const diag = (await page.send({ type: 'his-chatbot-analyze-screen', diagnostic: true })).data.diagnostic;
    t('1.9.5 Tu mo icon/span/badge/mui ten + dropdown boc ul + cha-con trung ten: dung la trong container cha, nhip Vua 450+200, timeline 1/3-3/3',
      r.ok === true && r.pace.showMs === 450 && r.pace.settleMs === 200
      && d.leaves[0].clicks === 1 && d.decoyLeaf.clicks === 0 && d.business.clicks === 0
      && [0, 1, 2].every((i) => progress.some((m) => m.index === i && m.status === 'current' && m.total === 3))
      && progress.some((m) => m.status === 'done' && m.index === 3)
      && diag.lastNav.steps.length === 3 && diag.lastNav.steps.every((s) => s.candidates >= 1)
      && diag.navMenuLabels.includes('Ngoại trú'),
      [r, d.leaves[0].clicks, d.decoyLeaf.clicks, progress, diag]);
  }
  {
    const d = iconMenuDom({ hoverDelay: 900 }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 12, path: PATH3, route: ROUTE });
    t('1.9.5 Tu mo hover mo cham 900ms: cho du, khong bam menu cha, van toi la',
      r.ok === true && d.parent.clicks === 0 && d.leaves[0].clicks === 1 && d.business.clicks === 0,
      [r, d.parent.clicks, d.leaves[0].clicks]);
  }
  {
    // Cha khong aria/mui ten/container trong DOM; overlay tach roi long 3 lop
    const leaf = h('a', { href: '/ngoaitru/kb/ds-khambenh' }, 'Khám bệnh');
    const pane = h('div', { class: 'cdk-overlay-pane', display: 'none' },
      [h('div', { role: 'menu' }, [h('ul', {}, [h('li', {}, [leaf])])])]);
    const top = h('a', { onEvent: (type) => { if (type === 'mouseover') pane.style.display = 'block'; } }, 'Ngoại trú');
    const biz = h('button', {}, 'Khám bệnh');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [h('ul', {}, [h('li', {}, [top])])])]),
      h('main', {}, [biz]), pane]);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 13,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    t('1.9.5 Tu mo cha duy nhat khong dau mui ten + overlay pane/menu/ul long nhau khong bi coi mo ho',
      r.ok === true && leaf.clicks === 1 && biz.clicks === 0, [r, leaf.clicks]);
  }
  {
    const leaf = h('a', { href: '/emr/duyet-lanh-dao' }, 'EMR - Duyệt lãnh đạo');
    const sub = h('ul', { class: 'submenu', display: 'none' }, [h('li', {}, [leaf])]);
    const hsba = h('a', { onEvent: (type) => { if (type === 'mouseover') sub.style.display = 'block'; } }, 'Hồ Sơ Bệnh Án');
    const pane = h('div', { class: 'cdk-overlay-pane', display: 'none' },
      [h('div', { class: 'dropdown-menu' }, [h('ul', {}, [h('li', {}, [hsba, sub])])])]);
    const overflow = h('button', { onClick: () => { pane.style.display = 'block'; } },
      [h('mat-icon', {}, 'more_vert')]);
    const gridDots = h('button', {}, '⋮');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [h('a', {}, 'Trang chủ'), overflow])]),
      h('main', {}, [h('table', {}, [gridDots])]), pane]);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 14,
      path: ['Hồ Sơ Bệnh Án', 'EMR - Duyệt lãnh đạo'], route: '/new/his/emr/duyet-lanh-dao' });
    t('1.9.5 menu ⋮ thanh dieu huong (icon more_vert): mo overlay roi dung cap, ⋮ luoi 0 click, href ngan khac tien to van dung',
      r.ok === true && overflow.clicks === 1 && leaf.clicks === 1 && gridDots.clicks === 0,
      [r, overflow.clicks, leaf.clicks, gridDots.clicks]);
  }
  {
    const home = h('a', { href: '/trang-chu' }, [h('mat-icon', {}, 'home'), h('span', {}, 'Trang chủ')]);
    const page = loadHighlight([h('header', {}, [h('nav', {}, [home])])]);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 15,
      path: ['Trang chủ'], route: '/new/his/trang-chu/' });
    t('1.9.5 href mot doan /trang-chu khong bi coi sai route', r.ok === true && home.clicks === 1, r);
  }
  {
    const d = iconMenuDom({ leaves: 2 }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 16, path: PATH3, route: ROUTE });
    t('1.9.5 P0-006 giu nguyen: hai la trung nhan trong dung container thi dung, 0 click moi phan tu ke ca nut nghiep vu',
      r.ok === false && d.top.clicks + d.parent.clicks + d.business.clicks + d.decoyLeaf.clicks
        + d.leaves.reduce((n, e) => n + e.clicks, 0) === 0,
      [r, d.leaves.map((e) => e.clicks)]);
  }
  {
    const biz = h('button', {}, 'Ngoại trú');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [])]), h('main', {}, [biz])]);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 17,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    t('1.9.5 P0-006 giu nguyen: chi nut nghiep vu trung nhan ngoai nav thi dung 0 click',
      r.ok === false && biz.clicks === 0, [r, biz.clicks]);
  }
  {
    // Chot 1.9.22: hover khong tu sang cap, phai bam dung muc dang sang
    const d = iconMenuDom(); let timer = null;
    d.top.onEvent = (type) => { if (type === 'mouseover' && !timer) timer = setTimeout(() => { d.sub1.style.display = 'block'; }, 700); };
    const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 18, path: PATH3, route: ROUTE });
    d.top.onEvent('mouseover'); page.fireDoc('mouseover', d.top);
    await new Promise((res) => setTimeout(res, 1000));
    const hoverOnlyLit = d.parent.classList.contains('his-chatbot-highlight-target');
    page.userClick(d.top);
    const parentLit = await waitFor(() => d.parent.classList.contains('his-chatbot-highlight-target'), 5000);
    t('1.9.22 Highlight: hover mở menu nhưng không tự sang cấp; bấm đúng mục sáng mới sang cấp 2',
      r.found === true && !hoverOnlyLit && parentLit && d.business.clicks === 0,
      [r, hoverOnlyLit, parentLit]);
  }
  {
    const d = iconMenuDom(); const page = loadHighlight(d.body);
    const pending = page.send({ type: 'his-chatbot-open-menu', speed: 'normal', navId: 19, path: PATH3, route: ROUTE });
    const badgeReady = await waitFor(() => page.document.getElementById('his-chatbot-highlight-badge')?.querySelector('button'), 3000);
    page.document.getElementById('his-chatbot-highlight-badge').querySelector('button').click();
    const r = await pending;
    await new Promise((res) => setTimeout(res, 700));
    t('1.9.5 huy Tu mo giua chung: stopped, khong click la/cha sau khi huy, khong con Highlight',
      badgeReady && r.ok === false && r.stopped === true && d.leaves[0].clicks === 0
      && d.parent.clicks === 0 && d.business.clicks === 0
      && page.document.querySelectorAll('.his-chatbot-highlight-target').length === 0,
      [badgeReady, r, d.leaves[0].clicks]);
  }

  /* ---- Nhan dieu huong + chan doan Admin ---- */
  {
    const sections = ['Kết quả khám tổng hợp', 'Khám lâm sàng', 'Chỉ định dịch vụ CLS'].map((label, i) =>
      h('li', { class: i === 2 ? 'active' : '' }, [h('a', {}, [h('mat-icon', {}, 'science'), h('span', {}, label)])]));
    const page = loadHighlight([
      h('header', {}, [h('nav', {}, [
        h('a', { class: 'active' }, [h('mat-icon', {}, 'people'), h('span', {}, 'Ngoại trú'),
          h('span', { class: 'menu-arrow' }, 'expand_more')]),
        h('div', { class: 'user-menu' }, [h('a', {}, 'Tai khoan gia lap')]),
      ])]),
      h('div', { role: 'tablist' }, [h('button', { role: 'tab', 'aria-selected': 'true' }, 'Danh sách khám bệnh')]),
      h('aside', { class: 'sidebar' }, [h('ul', {}, sections)]),
      h('main', {}, [h('table', {}, [h('button', {}, 'Dong bang gia')])]),
    ], '/new/his/ngoaitru/kb/chi-tiet-la/12345678');
    const plain = (await page.send({ type: 'his-chatbot-analyze-screen' })).data;
    const diag = (await page.send({ type: 'his-chatbot-analyze-screen', diagnostic: true })).data;
    t('1.9.5 content script nhan allowlist bo icon: Ngoai tru/tab DSKB/muc CLS dang chon, route che :id; chan doan chi khi duoc xin, khong tai khoan/bang',
      plain.navLabels.topMenu === 'Ngoại trú' && plain.navLabels.tab === 'Danh sách khám bệnh'
      && plain.navLabels.examSection === 'Chỉ định dịch vụ CLS'
      && plain.route === '/new/his/ngoaitru/kb/chi-tiet-la/:id' && !plain.diagnostic
      && diag.diagnostic.navMenuLabels.includes('Ngoại trú')
      && !JSON.stringify(diag.diagnostic).includes('Tai khoan')
      && !JSON.stringify(diag.diagnostic).includes('Dong bang'),
      [plain.navLabels, plain.route, diag.diagnostic]);
    t('1.9.5 nhan content script that + route la nhan dien Kham benh CLS o panel',
      a.screenDisplayName(a.recognizeHisRoute(plain.route, plain.navLabels)) === 'Khám bệnh • Chỉ định dịch vụ CLS',
      plain.navLabels);
  }
  {
    const screen = { route: '/new/his/la/:id', matchedBy: 'route-branch', entry: null,
      navLabels: { topMenu: 'Ngoại trú', tab: 'Danh sách khám bệnh' },
      diagnostic: { navMenuLabels: ['Ngoại trú', 'Khám bệnh'],
        lastNav: { mode: 'Tự mở', path: PATH3, outcome: 'dừng ở cấp 2', overflow: '1 nút thu gọn trong vùng điều hướng',
          steps: [{ index: 0, label: 'Ngoại trú', candidates: 1, container: true },
            { index: 1, label: 'Tiếp nhận khám bệnh', candidates: 0, container: false }] } } };
    extra.renderScreenDiagnostic(screen);
    const normalHtml = x.els['screen-url'].innerHTML;
    const adm = load({ admin: true });
    vm.runInContext('renderScreenDiagnostic', adm.ctx)(screen);
    const admHtml = adm.els['screen-url'].innerHTML;
    t('1.9.5 chan doan Admin: route che + ung vien tung cap + ⋮ + nhan menu; nguoi thuong khong co ky thuat trong DOM',
      /khớp nhánh route/.test(normalHtml) && !/ứng viên|Nhãn menu/.test(normalHtml)
      && /\/new\/his\/la\/:id/.test(admHtml) && /cấp 1/.test(admHtml) && /cấp 2/.test(admHtml)
      && /không container/.test(admHtml) && /Nhãn menu vùng điều hướng \(2\)/.test(admHtml),
      [normalHtml, admHtml]);
  }


  /* ---- 1.9.8: thanh ngang tuy bien + popup nham menu (anh HIS that) ---- */
  function topBarDom({ duplicate = false } = {}) {
    const leaf = h('a', { href: '/ngoaitru/tnkb/tiepnhan', rect: { top: 150, left: 220, width: 190, height: 30 } },
      'Tiếp nhận khám bệnh');
    const panel2 = h('div', { class: 'panel-xyz', display: 'none', rect: { top: 140, left: 210, width: 220, height: 90 } },
      [h('ul', {}, [h('li', {}, [leaf])])]);
    const parent = h('a', { rect: { top: 104, left: 200, width: 200, height: 30 },
      onEvent: (type) => { if (type === 'mouseover') panel2.style.display = 'block'; },
      onClick: () => { panel2.style.display = 'block'; } },
      [h('span', {}, 'Tiếp nhận khám bệnh'), h('span', { class: 'chev' }, '▸')]);
    const panel1 = h('div', { class: 'cdk-overlay-pane', display: 'none', rect: { top: 96, left: 190, width: 230, height: 180 } },
      [h('div', { role: 'menu' }, [h('ul', {}, [
        h('li', {}, [parent, panel2]),
        h('li', {}, [h('a', { rect: { top: 140, left: 200, width: 200, height: 30 } }, 'Khám bệnh')]),
        h('li', {}, [h('a', { rect: { top: 176, left: 200, width: 200, height: 30 } }, 'Thống kê người giới thiệu')]),
      ])])]);
    const topItem = (label, left, extra = {}) => h('div', { class: 'item-xyz', rect: { top: 48, left, width: 120, height: 34 } },
      [h('a', { rect: { top: 48, left, width: 120, height: 34 }, ...extra },
        [h('span', {}, label), h('span', { class: 'chev' }, '▾')])]);
    const ngoaiTru = topItem('Ngoại trú', 190, {
      onEvent: (type) => { if (type === 'mouseover') panel1.style.display = 'block'; },
      onClick: () => { panel1.style.display = 'block'; } });
    const bar = h('div', { class: 'layout-xyz', rect: { top: 40, left: 0, width: 1100, height: 52 } }, [
      topItem('Trang chủ', 20), ngoaiTru, topItem('Viện phí và bảo hiểm', 330),
      topItem('Nội trú', 470), topItem('Điều trị ngoại trú', 590), topItem('Dược', 740),
      h('button', { rect: { top: 48, left: 860, width: 36, height: 34 } }, '⋮'),
      ...(duplicate ? [topItem('Ngoại trú', 920)] : []),
    ]);
    const business = h('button', { rect: { top: 320, left: 40, width: 160, height: 36 } }, 'Ngoại trú');
    const body = [bar, h('main', { rect: { top: 120, left: 0, width: 1100, height: 500 } }, [business]), panel1];
    return { body, top: ngoaiTru.children[0], parent, leaf, business, panel1, panel2 };
  }
  {
    const d = topBarDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 21, path: PATH3, route: ROUTE });
    t('1.9.8 Tu mo thanh ngang class tuy bien ngoai NAV_SCOPE: Ngoai tru du bang chung hang menu, dropdown overlay + cha-con trung ten toi la, nut nghiep vu 0 click',
      r.ok === true && d.leaf.clicks === 1 && d.business.clicks === 0,
      [r, d.leaf.clicks, d.business.clicks]);
    // Mo dropdown menu chuc nang khong duoc thanh bong bong popup Loi
    d.panel1.style.display = 'block';
    await new Promise((res) => setTimeout(res, 900));
    const manual = await page.send({ type: 'his-chatbot-read-popups' });
    const ctx = await page.send({ type: 'his-chatbot-read-error-context' });
    t('1.9.8 mo menu khong tu doc/tu gui bong bong loi; bam doc thu cong cung loai menu dropdown (ke ca Thong ke nguoi gioi thieu)',
      !page.sent.some((m) => m.type === 'his-chatbot-popup') && !(manual?.popups || []).length
      && !(ctx?.data?.popups || []).length,
      [page.sent, manual, ctx]);
  }
  {
    const d = topBarDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 22, path: PATH3, route: ROUTE });
    const topLit = d.top.classList.contains('his-chatbot-highlight-target');
    page.userClick(d.top);
    const parentLit = await waitFor(() => d.parent.classList.contains('his-chatbot-highlight-target'), 5000);
    page.userClick(d.parent);
    const leafLit = await waitFor(() => d.leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    t('1.9.8 Highlight thanh ngang tuy bien 3 cap: sang Ngoai tru -> cha -> la, addon khong tu bam nghiep vu',
      r.found === true && topLit && parentLit && leafLit && d.business.clicks === 0,
      [r, topLit, parentLit, leafLit]);
  }
  {
    const d = topBarDom({ duplicate: true }); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 23, path: PATH3, route: ROUTE });
    t('1.9.8 P0-006 hai Ngoai tru cung hang thanh ngang: mo ho dung, 0 click ke ca la/nghiep vu',
      r.ok === false && d.leaf.clicks === 0 && d.business.clicks === 0, [r, d.leaf.clicks]);
  }
  {
    const toast = h('div', { role: 'alert', class: 'toast', rect: { top: 90, left: 800, width: 300, height: 54 } },
      'Lỗi: thiếu thông tin bắt buộc, vui lòng kiểm tra lại');
    const menu = h('div', { class: 'cdk-overlay-pane', rect: { top: 96, left: 190, width: 260, height: 150 } },
      [h('div', { role: 'menu' }, [h('ul', {}, [
        h('li', {}, [h('a', {}, 'Tiếp nhận khám bệnh')]),
        h('li', {}, [h('a', {}, 'Thống kê người giới thiệu')]),
        h('li', {}, [h('a', {}, 'Truyền thông bệnh nhân')]),
      ])])]);
    const page = loadHighlight([menu, toast], '/new/his/trang-chu/');
    await new Promise((res) => setTimeout(res, 900));
    const manual = await page.send({ type: 'his-chatbot-read-popups' });
    const popups = manual?.popups || [];
    const ctx = await page.send({ type: 'his-chatbot-read-error-context' });
    t('1.9.8 khong bam thi khong doc du toast loi dang hien; bam doc moi tra dung toast, menu overlay khong lan vao',
      page.sent.length === 0 && popups.length === 1 && /thiếu thông tin/.test(popups[0].text)
      && (ctx?.data?.popups || []).length === 1 && /thiếu thông tin/.test(ctx.data.popups[0]),
      [page.sent, popups, ctx]);
  }

  /* ---- 1.9.9: DOM sat anh Chrome/HIS that 1.9.7 ---- */
  function photoTopBarDom() {
    const leaf = h('div', { class: 'muc-con-xyz', rect: { top: 150, left: 150, width: 210, height: 32 } },
      [h('span', { class: 'nhan-xyz' }, 'Khám bệnh')]);
    const dropdown = h('div', { class: 'cdk-overlay-pane', display: 'none',
      rect: { top: 138, left: 140, width: 240, height: 150 } },
      [h('div', { role: 'menu' }, [
        h('div', { class: 'muc-con-xyz', rect: { top: 150, left: 150, width: 210, height: 32 } },
          [h('span', {}, 'Tiếp nhận khám bệnh'), h('span', { class: 'mui-ten-xyz' }, '▸')]),
        leaf,
        h('div', { class: 'muc-con-xyz', rect: { top: 186, left: 150, width: 210, height: 32 } },
          [h('span', {}, 'Thống kê người giới thiệu')]),
      ])]);
    const item = (label, left, width, extra = {}) => h('div',
      { class: `muc-xyz${extra.active ? ' dang-chon-xyz' : ''}`,
        rect: { top: 92, left, width, height: 38 },
        onEvent: extra.onEvent, onClick: extra.onClick },
      [h('span', { class: 'nhan-xyz' }, label),
       ...(label === 'Trang chủ' ? [h('span', { class: 'gach-duoi-xyz' }, '')]
         : [h('span', { class: 'mui-ten-xyz' }, '▼')])]);
    const ngoaiTru = item('Ngoại trú', 140, 110, {
      onEvent: (type) => { if (type === 'mouseover') dropdown.style.display = 'block'; },
      onClick: () => { dropdown.style.display = 'block'; } });
    const bar = h('div', { class: 'thanh-xyz', rect: { top: 86, left: 0, width: 1200, height: 50 } }, [
      item('Trang chủ', 16, 112, { active: true }), ngoaiTru,
      item('Viện phí và bảo hiểm', 262, 190), item('Cận lâm sàng & Module khác', 464, 230),
      item('Nội trú', 706, 96), item('Điều trị ngoại trú', 814, 170),
      item('Dược', 996, 82),
      h('div', { class: 'muc-xyz', rect: { top: 92, left: 1090, width: 38, height: 38 } }, '⋮'),
    ]);
    // Panel che mép phải như ảnh: lớp phủ riêng, không phải menu HIS.
    const sidePanelCover = h('div', { class: 'panel-che-xyz',
      rect: { top: 0, left: 900, width: 300, height: 800 } }, 'Panel giả');
    const business = h('button', { rect: { top: 300, left: 40, width: 160, height: 36 } }, 'Ngoại trú');
    return { body: [bar, h('main', { rect: { top: 150, left: 0, width: 900, height: 500 } }, [business]),
      dropdown, sidePanelCover], ngoaiTru, leaf, business, dropdown };
  }
  {
    const d = photoTopBarDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 1991,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const firstLit = d.ngoaiTru.classList.contains('his-chatbot-highlight-target');
    const firstProgress = page.sent.filter(m => m.type === 'his-chatbot-nav-progress').at(-1);
    page.userClick(d.ngoaiTru);
    const leafLit = await waitFor(() => d.leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    const secondProgress = page.sent.filter(m => m.type === 'his-chatbot-nav-progress').at(-1);
    t('1.9.9 Highlight DOM sat anh that: Trang chu active, nhan/mui ten tach, div cha tuy bien, panel che mep phai; Ngoai tru 1/2 -> Kham benh 2/2',
      r.found === true && firstLit && leafLit && d.business.clicks === 0
      && firstProgress?.index === 0 && firstProgress?.total === 2
      && secondProgress?.index === 1 && secondProgress?.total === 2,
      [r, firstLit, leafLit, firstProgress, secondProgress]);
  }
  {
    const d = photoTopBarDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 1992,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const progress = page.sent.filter(m => m.type === 'his-chatbot-nav-progress');
    t('1.9.9 Tu mo DOM sat anh that: Ngoai tru -> Kham benh qua 1/2, 2/2, done; nut nghiep vu 0 click',
      r.ok === true && d.leaf.clicks === 1 && d.business.clicks === 0
      && progress.some(m => m.index === 0 && m.total === 2 && m.status === 'current')
      && progress.some(m => m.index === 1 && m.total === 2 && m.status === 'current')
      && progress.at(-1)?.index === 2 && progress.at(-1)?.status === 'done',
      [r, d.leaf.clicks, progress]);
  }

  /* ---- 1.9.9: cau truc la, hinh hoc cung hang, chan doan Admin ---- */
  function weirdTopDom({ duplicate = false } = {}) {
    const leaf = h('p', { class: 'la-xyz', rect: { top: 190, left: 150, width: 180, height: 30 } },
      [h('strong', {}, 'Khám bệnh')]);
    const dropdown = h('div', { class: 'cdk-overlay-pane', display: 'none',
      rect: { top: 178, left: 140, width: 230, height: 90 } },
      [h('div', { role: 'menu' }, [leaf])]);
    const open = { onEvent: (type) => { if (type === 'mouseover') dropdown.style.display = 'block'; },
      onClick: () => { dropdown.style.display = 'block'; } };
    // Khong wrapper thanh menu: muc nam truc tiep body, the/class la,
    // nhan/icon/mui ten tach node, Trang chu active + gach duoi.
    const trangChu = h('li', { class: 'dang-chon-xyz', rect: { top: 104, left: 10, width: 110, height: 38 } },
      [h('span', { class: 'bieu-tuong-xyz' }, 'home'), h('span', {}, 'Trang chủ'),
       h('span', { class: 'gach-xyz' }, '')]);
    const ngoaiTru = h('div', { class: 'o-xyz', rect: { top: 104, left: 132, width: 120, height: 38 }, ...open },
      [h('span', { class: 'bieu-tuong-xyz' }, 'people'),
       h('span', {}, 'Ngoại '), h('b', {}, 'trú'),
       h('i', { class: 'mui-xyz' }, 'expand_more')]);
    const items = [trangChu, ngoaiTru,
      h('a', { rect: { top: 104, left: 264, width: 190, height: 38 } },
        [h('small', {}, 'Viện phí và bảo hiểm'), h('span', {}, '▼')]),
      h('button', { rect: { top: 104, left: 466, width: 230, height: 38 } },
        [h('label', {}, 'Cận lâm sàng & Module khác'), h('span', {}, '▼')]),
      h('span', { rect: { top: 104, left: 708, width: 90, height: 38 } }, 'Nội trú ▼'),
      h('div', { rect: { top: 104, left: 810, width: 170, height: 38 } },
        [h('p', {}, 'Điều trị ngoại trú'), h('span', {}, '▼')]),
      h('div', { rect: { top: 104, left: 992, width: 80, height: 38 } },
        [h('strong', {}, 'Dược'), h('span', {}, '▼')]),
      h('div', { rect: { top: 104, left: 1084, width: 38, height: 38 } }, '⋮'),
      ...(duplicate ? [h('div', { class: 'o-xyz', rect: { top: 104, left: 1130, width: 110, height: 38 } },
        [h('span', {}, 'Ngoại trú'), h('span', {}, '▼')])] : []),
    ];
    const business = h('button', { rect: { top: 104, left: 40, width: 140, height: 38 } }, 'Ngoại trú');
    const below = h('button', { rect: { top: 360, left: 40, width: 140, height: 38 } }, 'Ngoại trú');
    const cover = h('div', { class: 'panel-che-xyz', rect: { top: 0, left: 900, width: 300, height: 800 } }, 'Panel giả');
    return { body: [...items, h('main', { rect: { top: 160, left: 0, width: 900, height: 500 } }, [business, below]),
      dropdown, cover], ngoaiTru, leaf, business, below, dropdown };
  }
  {
    const d = weirdTopDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 1993,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const diag = await page.send({ type: 'his-chatbot-analyze-screen', diagnostic: true });
    const top = diag?.data?.diagnostic?.topMenu;
    t('1.9.9 Tu mo cau truc la khong wrapper/class nav: hinh hoc cung hang >=3 nhan, leo cha bam duoc, nut main/duoi dai 0 click',
      r.ok === true && d.leaf.clicks === 1 && d.business.clicks === 0 && d.below.clicks === 0,
      [r, d.leaf.clicks]);
    t('1.9.9 chan doan Admin an toan: nhan cap 1/tag/class loc/rect/ly do/version, khong noi dung trang',
      top?.contentScriptVersion === MANIFEST.version_name
      && top.topLabels.includes('Trang chủ') && top.topLabels.includes('Ngoại trú')
      && top.candidates.some(c => c.reason === 'accepted' && c.itemTag === 'div' && c.rect.top === 104)
      && top.candidates.some(c => c.reason === 'in-main-or-form')
      && !JSON.stringify(top).includes('Panel giả')
      && !JSON.stringify(top).includes('/new/his/'),
      top);
  }
  {
    const d = weirdTopDom({ duplicate: true }); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 1994,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const diag = await page.send({ type: 'his-chatbot-analyze-screen', diagnostic: true });
    const top = diag?.data?.diagnostic?.topMenu;
    t('1.9.9 hai Ngoai tru cung hang du bang chung: dung mo ho 0 click, chan doan duplicate-ambiguous',
      r.ok === false && d.leaf.clicks === 0 && d.business.clicks === 0
      && top.candidates.filter(c => c.reason === 'duplicate-ambiguous').length === 2,
      [r, top]);
  }


  /* ---- 1.9.17: Dược active trên thanh ngang thật (ảnh 18/12/2026) ---- */
  function activeDuocDom({ wrapper = 'main', duplicateInactive = false } = {}) {
    const leaf = h('div', { class: 'muc-con-xyz', rect: { top: 150, left: 760, width: 230, height: 32 } },
      [h('span', {}, 'Duyệt phát thuốc ngoại trú')]);
    const dropdown = h('div', { class: 'cdk-overlay-pane', display: 'none',
      rect: { top: 138, left: 750, width: 250, height: 90 } },
      [h('div', { role: 'menu' }, [leaf])]);
    const labels = ['Trang chủ', 'Ngoại trú', 'Viện phí và bảo hiểm',
      'Cận lâm sàng & Module khác', 'Nội trú', 'Điều trị ngoại trú', 'Dược',
      'Báo cáo và tra cứu'];
    let duoc = null;
    const items = labels.map((label, i) => {
      const active = label === 'Dược';
      const item = h('div', {
        class: `muc-xyz${active ? ' active' : ''}`,
        ...(active ? { 'aria-current': 'page', 'aria-haspopup': 'true', 'aria-expanded': 'false' } : {}),
        rect: { top: 64, left: 16 + i * 132, width: label === 'Dược' ? 76 : 124, height: 38 },
        ...(active ? {
          onEvent: (type) => { if (type === 'mouseover') dropdown.style.display = 'block'; },
          onClick: () => { dropdown.style.display = 'block'; },
        } : {}),
      }, [h('span', { class: 'nhan-xyz' }, label),
          ...(label === 'Trang chủ' ? [] : [h('span', { class: 'mui-ten-xyz' }, '▼')])]);
      if (active) duoc = item;
      return item;
    });
    const bar = wrapper === 'dropdown'
      ? h('ul', { class: 'dropdown-menu thanh-ngang-xyz', rect: { top: 58, left: 0, width: 1100, height: 50 } },
          items.map((item) => h('li', { rect: item.rect }, [item])))
      : h('div', { class: 'thanh-xyz', rect: { top: 58, left: 0, width: 1100, height: 50 } }, items);
    const formDuoc = h('button', { rect: { top: 64, left: 1020, width: 76, height: 38 } }, 'Dược');
    const form = h('form', { rect: { top: 58, left: 1000, width: 180, height: 200 } },
      [h('label', { rect: { top: 64, left: 1020, width: 76, height: 20 } }, 'Dược'), formDuoc]);
    const inactive = duplicateInactive
      ? h('header', {}, [h('nav', {}, [h('a', { rect: { top: 64, left: 1130, width: 76, height: 38 } }, 'Dược')])])
      : null;
    const content = wrapper === 'main'
      ? h('main', { rect: { top: 0, left: 0, width: 1200, height: 700 } }, [bar, form])
      : h('div', { rect: { top: 0, left: 0, width: 1200, height: 700 } }, [bar, form]);
    return { body: [content, ...(inactive ? [inactive] : []), dropdown],
      duoc, leaf, formDuoc, inactive: inactive?.children[0]?.children[0] };
  }
  {
    const d = activeDuocDom(); const page = loadHighlight(d.body, '/new/his/duoc/duyet-phat/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19171,
      path: ['Dược', 'Duyệt phát thuốc ngoại trú'], route: '/new/his/duoc/duyet-phat' });
    const firstLit = d.duoc.classList.contains('his-chatbot-highlight-target');
    page.userClick(d.duoc);
    const leafLit = await waitFor(() => d.leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    t('1.9.17 Highlight Dược active trong main bao toàn app, mũi tên tách node: sáng Dược 1/2 -> Duyệt phát 2/2, nút Dược trong form không sáng/không bấm',
      r.found === true && firstLit && leafLit && d.formDuoc.clicks === 0
      && !d.formDuoc.classList.contains('his-chatbot-highlight-target'),
      [r, firstLit, leafLit, d.formDuoc.clicks]);
  }
  {
    const d = activeDuocDom({ wrapper: 'dropdown' }); const page = loadHighlight(d.body, '/new/his/duoc/duyet-phat/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 19172,
      path: ['Dược', 'Duyệt phát thuốc ngoại trú'], route: '/new/his/duoc/duyet-phat' });
    t('1.9.17 Tự mở Dược active trong wrapper ngang class dropdown-menu: tới lá, form trùng nhãn 0 click',
      r.ok === true && d.leaf.clicks === 1 && d.formDuoc.clicks === 0,
      [r, d.leaf.clicks, d.formDuoc.clicks]);
  }
  {
    const d = activeDuocDom({ duplicateInactive: true }); const page = loadHighlight(d.body, '/new/his/duoc/duyet-phat/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19173,
      path: ['Dược', 'Duyệt phát thuốc ngoại trú'], route: '/new/his/duoc/duyet-phat' });
    t('1.9.17 hai Dược trùng nhãn: đúng một active/aria-current thì sáng mục active, mục inactive không sáng',
      r.found === true && d.duoc.classList.contains('his-chatbot-highlight-target')
      && !d.inactive.classList.contains('his-chatbot-highlight-target'),
      [r, d.duoc.className, d.inactive.className]);
  }
  {
    // Mọi nhãn cấp 1 trên cùng thanh active đều tìm được, không chỉ Dược.
    const labels = ['Trang chủ', 'Ngoại trú', 'Viện phí và bảo hiểm',
      'Cận lâm sàng & Module khác', 'Nội trú', 'Điều trị ngoại trú', 'Dược',
      'Báo cáo và tra cứu'];
    let allLit = true;
    for (const [i, label] of labels.entries()) {
      const d = activeDuocDom(); const page = loadHighlight(d.body, '/new/his/duoc/duyet-phat/');
      const r = await page.send({ type: 'his-chatbot-highlight', navId: 19180 + i,
        path: [label, 'Duyệt phát thuốc ngoại trú'], route: '/new/his/duoc/duyet-phat' });
      allLit = allLit && r.found === true
        && page.document.querySelectorAll('.his-chatbot-highlight-target').length === 1;
    }
    t('1.9.17 Highlight từng nhãn cấp 1 trên thanh ngang trong main đều sáng đúng một mục',
      allLit, labels);
  }


  /* ---- 1.9.17: danh tính header local ở đầu panel ---- */
  {
    const header = h('header', { rect: { top: 0, left: 0, width: 1200, height: 56 } }, [
      h('div', { class: 'brand-xyz', rect: { top: 6, left: 40, width: 320, height: 44 } }, [
        h('div', { rect: { top: 6, left: 40, width: 320, height: 22 } }, 'TRẠM Y TẾ PHƯỜNG MẪU'),
        h('div', { rect: { top: 28, left: 40, width: 320, height: 18 } }, 'Phần mềm quản lý thông tin bệnh viện'),
      ]),
      h('div', { class: 'user-profile-xyz', rect: { top: 6, left: 980, width: 180, height: 44 } }, [
        h('div', { rect: { top: 6, left: 980, width: 180, height: 22 } }, 'VNPT_Mau'),
        h('div', { rect: { top: 28, left: 980, width: 180, height: 18 } }, 'Quản trị hệ thống'),
      ]),
    ]);
    const formFake = h('main', { rect: { top: 120, left: 0, width: 900, height: 400 } }, [
      h('form', {}, [h('label', { rect: { top: 130, left: 980, width: 180, height: 20 } }, 'NguoiBenhMau')]),
    ]);
    const page = loadHighlight([header, formFake], '/new/his/duoc/duyet-phat/');
    const data = (await page.send({ type: 'his-chatbot-analyze-screen' })).data;
    const x = load({ tabs: [] });
    const shown = await x.api.renderHeaderIdentity({ headerIdentity: data.headerIdentity });
    const hidden = await x.api.renderHeaderIdentity({ headerIdentity: { facilityName: '', loginName: '' } });
    t('1.9.20 header identity: chỉ mã đơn vị - tên đăng nhập, bỏ tên đơn vị dài, vai trò/form không lẫn',
      data.headerIdentity.facilityName === 'TRẠM Y TẾ PHƯỜNG MẪU'
      && data.headerIdentity.loginName === 'VNPT_Mau'
      && shown === '74001 - VNPT_Mau'
      && hidden === '74001'
      && x.els['his-identity'].hidden === false,
      [data.headerIdentity, shown, hidden]);
    const noCode = load({ tabs: [], noUnitCode: true });
    const facilityOnly = await noCode.api.renderHeaderIdentity(
      { headerIdentity: { facilityName: 'TRẠM Y TẾ PHƯỜNG MẪU', loginName: 'VNPT_Mau' } });
    const unknownCode = load({ tabs: [], store: { hisUnitCodeV1: '74999' } });
    const unknownShown = await unknownCode.api.renderHeaderIdentity(
      { headerIdentity: { facilityName: '', loginName: 'VNPT_Mau' } });
    t('1.9.20 chưa khai mã chỉ hiện tên đăng nhập; có mã chỉ hiện mã - tên đăng nhập',
      facilityOnly === 'VNPT_Mau'
      && unknownShown === '74999 - VNPT_Mau',
      [facilityOnly, unknownShown]);
    const chatbotSrc = fs.readFileSync(path.join(EXT, 'chatbot.js'), 'utf8');
    t('1.9.23 tên đăng nhập chỉ vào thông báo hỗ trợ Admin, không payload AI/chẩn đoán',
      (chatbotSrc.match(/lastHeaderIdentity\?\.loginName/g) || []).length === 6
      && chatbotSrc.includes('setAccountName')
      && !/askAi\([^)]*(headerIdentity|loginName)/.test(chatbotSrc));
  }


  /* ---- 1.9.19: custom element + shadow DOM mo (anh HIS that 18/12) ---- */
  function customShadowTopDom({ duplicate = false } = {}) {
    const leaf = h('his-menu-leaf', { class: 'muc-con-xyz',
      rect: { top: 150, left: 150, width: 210, height: 32 } },
      [], );
    leaf.shadowRoot = null;
    const leafRoot = leaf.attachShadow({ mode: 'open' });
    leafRoot.appendChild(h('span', {}, 'Khám bệnh'));
    const dropdown = h('his-dropdown-panel', { class: 'dropdown-menu-xyz', display: 'none',
      rect: { top: 138, left: 140, width: 240, height: 90 } });
    const dropRoot = dropdown.attachShadow({ mode: 'open' });
    dropRoot.appendChild(h('div', { role: 'menu', rect: { top: 138, left: 140, width: 240, height: 90 } }, [leaf]));
    const item = (label, left, width, extra = {}) => {
      const host = h('his-top-menu-item', {
        class: `muc-xyz${extra.active ? ' active' : ''}`,
        rect: { top: 64, left, width, height: 38 },
        onEvent: extra.onEvent, onClick: extra.onClick });
      const root = host.attachShadow({ mode: 'open' });
      // Nhan tach node trong shadow: "Ngoai " + "tru" + mui ten.
      const parts = label === 'Ngoại trú' ? ['Ngoại ', 'trú'] : [label];
      root.appendChild(h('span', { class: 'nhan-xyz', rect: { top: 64, left, width: width - 20, height: 38 } },
        parts.map((part) => h('span', {}, part))));
      if (label !== 'Trang chủ') root.appendChild(h('span', { class: 'mui-ten-xyz' }, '▼'));
      return host;
    };
    const ngoaiTru = item('Ngoại trú', 140, 120, {
      onEvent: (type) => { if (type === 'mouseover') dropdown.style.display = 'block'; },
      onClick: () => { dropdown.style.display = 'block'; } });
    const bar = h('his-topbar', { rect: { top: 58, left: 0, width: 1100, height: 50 } }, [
      item('Trang chủ', 16, 112, { active: true }), ngoaiTru,
      item('Viện phí và bảo hiểm', 272, 190), item('Nội trú', 474, 96),
      item('Điều trị ngoại trú', 582, 170), item('Dược', 764, 82),
      ...(duplicate ? [item('Ngoại trú', 860, 120)] : []),
    ]);
    const formFake = h('form', { rect: { top: 58, left: 980, width: 180, height: 200 } }, [
      h('button', { rect: { top: 64, left: 1000, width: 120, height: 38 } }, 'Ngoại trú')]);
    return { body: [bar, formFake, dropdown], ngoaiTru, leaf, dropdown,
      formButton: formFake.children[0] };
  }
  {
    const d = customShadowTopDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19191,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const firstLit = d.ngoaiTru.classList.contains('his-chatbot-highlight-target');
    page.userClick(d.ngoaiTru);
    const leafLit = await waitFor(() => d.leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    t('1.9.19 Highlight custom element + shadow DOM: nhan tach node Ngoai tru 1/2 -> Kham benh trong shadow dropdown 2/2, form trung nhan khong sang',
      r.found === true && firstLit && leafLit
      && !d.formButton.classList.contains('his-chatbot-highlight-target'),
      [r, firstLit, leafLit]);
  }
  {
    const d = customShadowTopDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 19192,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    t('1.9.19 Tu mo custom element + shadow DOM toi la, nut form trung nhan 0 click',
      r.ok === true && d.leaf.clicks === 1 && d.formButton.clicks === 0,
      [r, d.leaf.clicks, d.formButton.clicks]);
  }
  {
    const d = customShadowTopDom({ duplicate: true }); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 19193,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const diag = await page.send({ type: 'his-chatbot-analyze-screen', diagnostic: true });
    const top = diag?.data?.diagnostic?.topMenu;
    t('1.9.19 hai Ngoai tru custom/shadow trung nhau: dung mo ho 0 click, chan doan duplicate-ambiguous + shadow/custom/rowLabels',
      r.ok === false && d.leaf.clicks === 0 && d.formButton.clicks === 0
      && top.ambiguous === true
      && top.candidates.filter(c => c.reason === 'duplicate-ambiguous').length === 2
      && top.candidates.some(c => c.item.custom && c.leaf.inShadow
        && c.rowLabels.includes('Trang chủ') && c.ancestors.length >= 1)
      && top.candidates.some(c => c.reason === 'in-form')
      && !JSON.stringify(top).includes('VNPT')
      && !JSON.stringify(top).includes('/new/his/'),
      [r, top]);
  }
  {
    // Identity: ten co so custom/shadow tach node + bien the ngan/dai,
    // ten dang nhap trong shadow vung user.
    const brand = h('his-brand', { rect: { top: 4, left: 30, width: 340, height: 48 } });
    const brandRoot = brand.attachShadow({ mode: 'open' });
    brandRoot.appendChild(h('div', { rect: { top: 4, left: 30, width: 340, height: 24 } },
      [h('span', {}, 'TRẠM Y TẾ '), h('span', {}, 'PHƯỜNG MẪU')]));
    brandRoot.appendChild(h('div', { rect: { top: 28, left: 30, width: 340, height: 18 } },
      'Phần mềm quản lý thông tin bệnh viện'));
    const shortBrand = h('div', { class: 'brand-short-xyz', rect: { top: 4, left: 390, width: 160, height: 24 } },
      'Trạm y tế');
    const user = h('his-user-chip', { class: 'user-profile-xyz',
      rect: { top: 4, left: 980, width: 180, height: 48 } });
    const userRoot = user.attachShadow({ mode: 'open' });
    userRoot.appendChild(h('div', { rect: { top: 4, left: 980, width: 180, height: 24 } }, 'VNPT_Mau'));
    userRoot.appendChild(h('div', { rect: { top: 28, left: 980, width: 180, height: 18 } },
      'Quản trị hệ thống'));
    const page = loadHighlight([brand, shortBrand, user], '/new/his/trang-chu/');
    const data = (await page.send({ type: 'his-chatbot-analyze-screen' })).data;
    t('1.9.19 identity custom/shadow tach node: chon ten cu the nhat trong bien the, ten dang nhap shadow local',
      data.headerIdentity.facilityName === 'TRẠM Y TẾ PHƯỜNG MẪU'
      && data.headerIdentity.loginName === 'VNPT_Mau',
      data.headerIdentity);
  }
  {
    // Hai ten co so khac nhau khong phan biet duoc: an, khong doan.
    const a = h('div', { rect: { top: 4, left: 30, width: 300, height: 24 } }, 'TRẠM Y TẾ PHƯỜNG MẪU');
    const b = h('div', { rect: { top: 28, left: 30, width: 300, height: 24 } }, 'BỆNH VIỆN ĐA KHOA MẪU');
    const page = loadHighlight([a, b], '/new/his/trang-chu/');
    const data = (await page.send({ type: 'his-chatbot-analyze-screen' })).data;
    t('1.9.19 identity nhieu ten co so khac nhau: an ten co so, khong doan',
      data.headerIdentity.facilityName === '', data.headerIdentity);
  }


  /* ---- 1.9.19: Highlight khong tu hien, tu tat, xoa khi doi man hinh ---- */
  {
    const saveBtn = h('button', { rect: { top: 300, left: 40, width: 120, height: 36 } }, 'Lưu (F4)');
    const required = h('input', { required: 'true', rect: { top: 200, left: 40, width: 200, height: 32 } });
    required.required = true; required.value = ''; required.type = 'text';
    const page = loadHighlight([h('main', {}, [required, saveBtn])], '/new/his/trang-chu/',
      { store: { hisFormHighlightEnabled: true } });
    await new Promise((r) => setTimeout(r, 60));
    page.fireDoc('input', required);
    await new Promise((r) => setTimeout(r, 120));
    const noAuto = !required.classList.contains('his-form-highlight')
      && !saveBtn.classList.contains('his-form-next')
      && !page.document.getElementById('his-save-warning');
    const plain = await page.send({ type: 'his-chatbot-highlight-form' });
    await new Promise((r) => setTimeout(r, 700));
    const stillNone = !required.classList.contains('his-form-highlight');
    const explicit = await page.send({ type: 'his-chatbot-highlight-form', explicit: true });
    const guided = required.classList.contains('his-form-highlight')
      && saveBtn.classList.contains('his-form-next')
      && Boolean(page.document.getElementById('his-save-warning'));
    await page.send({ type: 'his-chatbot-clear-highlight' });
    const cleared = !required.classList.contains('his-form-highlight')
      && !saveBtn.classList.contains('his-form-next')
      && !page.document.getElementById('his-save-warning');
    t('1.9.19 mo panel/chua huong dan khong tu Highlight form/Luu; explicit trong luot huong dan moi bat; xoa ngay khi yeu cau',
      noAuto && plain.enabled === false && stillNone
      && explicit.enabled === true && guided && cleared,
      [noAuto, plain, stillNone, explicit, guided, cleared]);
  }
  {
    const d = customShadowTopDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19194,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    page.userClick(d.ngoaiTru);
    const leafLit = await waitFor(() => d.leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    page.userClick(d.leaf);
    const doneCleared = await waitFor(() =>
      !page.document.getElementById('his-chatbot-highlight-badge')
      && !page.document.getElementById('his-chatbot-highlight-icon')
      && !d.leaf.classList.contains('his-chatbot-highlight-target'), 3000);
    t('1.9.19 Highlight hoan thanh tat ngay khung/badge/icon, khong treo cho',
      r.found === true && leafLit && doneCleared, [r, leafLit, doneCleared]);
  }
  {
    const d = customShadowTopDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    await page.send({ type: 'his-chatbot-highlight', navId: 19195,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    const lit = d.ngoaiTru.classList.contains('his-chatbot-highlight-target');
    await new Promise((r) => setTimeout(r, 1700));
    page.location.pathname = '/new/his/duoc/';
    page.location.href = 'https://gia-lap.vnpthis.vn/new/his/duoc/';
    const cleared = await waitFor(() =>
      !d.ngoaiTru.classList.contains('his-chatbot-highlight-target')
      && !page.document.getElementById('his-chatbot-highlight-badge')
      && !page.document.getElementById('his-chatbot-highlight-icon'), 3000);
    t('1.9.19 doi man hinh/route xoa highlight/badge/icon cu',
      lit && cleared, [lit, cleared]);
  }

  /* ---- 1.9.22: ten dang nhap nhieu chu + menu mo cham ---- */
  {
    const header = h('header', { rect: { top: 0, left: 0, width: 1200, height: 56 } }, [
      h('div', { class: 'brand-xyz', rect: { top: 6, left: 40, width: 320, height: 44 } }, [
        h('div', { rect: { top: 6, left: 40, width: 320, height: 22 } }, 'TRẠM Y TẾ PHƯỜNG MẪU'),
        h('div', { rect: { top: 28, left: 40, width: 320, height: 18 } }, 'Phần mềm quản lý thông tin bệnh viện'),
      ]),
      h('div', { class: 'chip-xyz', rect: { top: 6, left: 980, width: 180, height: 44 } }, [
        h('div', { rect: { top: 6, left: 980, width: 180, height: 22 } }, 'NGUYỄN VĂN MẪU'),
        h('div', { rect: { top: 28, left: 980, width: 180, height: 18 } }, 'Quản trị hệ thống'),
      ]),
    ]);
    const page = loadHighlight([header], '/new/his/trang-chu/');
    const data = (await page.send({ type: 'his-chatbot-analyze-screen' })).data;
    const x = load({ tabs: [] });
    const shown = await x.api.renderHeaderIdentity({ headerIdentity: data.headerIdentity });
    t('1.9.22 tên đăng nhập nhiều chữ + dòng vai trò: đầu panel mã - tên, không lẫn vai trò',
      data.headerIdentity.loginName === 'NGUYỄN VĂN MẪU' && shown === '74001 - NGUYỄN VĂN MẪU',
      [data.headerIdentity, shown]);
  }
  {
    // Menu con chi mo bang click va mo cham 800ms: timeline phai sang
    // cap 2 ngay khi bam cap 1, highlight la sang khi menu hien.
    const leaf = h('div', { class: 'muc-con-xyz', rect: { top: 150, left: 150, width: 210, height: 32 } },
      [h('span', {}, 'Khám bệnh')]);
    const dropdown = h('div', { class: 'cdk-overlay-pane', display: 'none',
      rect: { top: 138, left: 140, width: 240, height: 90 } },
      [h('div', { role: 'menu' }, [leaf])]);
    const item = (label, left, width, extra = {}) => h('div',
      { class: 'muc-xyz', rect: { top: 64, left, width, height: 38 }, ...extra },
      [h('span', { class: 'nhan-xyz' }, label), h('span', { class: 'mui-ten-xyz' }, '▼')]);
    const ngoaiTru = item('Ngoại trú', 140, 110, {
      onClick: () => setTimeout(() => { dropdown.style.display = 'block'; }, 800) });
    const bar = h('div', { class: 'thanh-xyz', rect: { top: 58, left: 0, width: 1100, height: 50 } }, [
      item('Trang chủ', 16, 112), ngoaiTru, item('Nội trú', 300, 96),
      item('Điều trị ngoại trú', 420, 170), item('Dược', 620, 82),
    ]);
    const page = loadHighlight([bar, dropdown], '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19221,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    page.userClick(ngoaiTru);
    await new Promise((res) => setTimeout(res, 250));
    const midProgress = page.sent.filter(m => m.type === 'his-chatbot-nav-progress').at(-1);
    const leafLit = await waitFor(() => leaf.classList.contains('his-chatbot-highlight-target'), 5000);
    const endProgress = page.sent.filter(m => m.type === 'his-chatbot-nav-progress').at(-1);
    t('1.9.22 menu mở chậm 800ms: panel sang Bước 2/2 ngay khi bấm, highlight lá sáng khi menu hiện, không kẹt bước 1',
      r.found === true && midProgress?.index === 1 && leafLit && endProgress?.index === 1,
      [r, midProgress, leafLit, endProgress]);
  }
  {
    // Bam sai muc khac: khong nhay buoc, nhac bam muc dang sang; dung
    // giua chung thi highlight tat.
    const d = photoTopBarDom(); const page = loadHighlight(d.body, '/new/his/trang-chu/');
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 19222,
      path: ['Ngoại trú', 'Khám bệnh'], route: '/new/his/ngoaitru/kb/ds-khambenh' });
    page.userClick(d.business);
    await new Promise((res) => setTimeout(res, 300));
    const prog = page.sent.filter(m => m.type === 'his-chatbot-nav-progress').at(-1);
    const badge = page.document.getElementById('his-chatbot-highlight-badge');
    const stillLit = d.ngoaiTru.classList.contains('his-chatbot-highlight-target');
    await page.send({ type: 'his-chatbot-clear-highlight' });
    const stoppedLit = d.ngoaiTru.classList.contains('his-chatbot-highlight-target');
    t('1.9.22 bấm sai mục: không nhảy bước, nhắc bấm mục đang sáng; Dừng giữa chừng tắt highlight',
      r.found === true && prog?.index === 0 && stillLit && !stoppedLit
      && /bấm mục/.test(badge?.innerHTML || ''),
      [r, prog, stillLit, stoppedLit, badge?.innerHTML]);
  }
  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0); // timer giu menu trong stub khong giu tien trinh
})().catch((e) => { console.error(e); process.exit(1); });
