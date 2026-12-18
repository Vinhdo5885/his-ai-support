// Test an toàn 1.9.4-test — chạy: node tests/test-safety-1.9.4.js
// Mock/unit/DOM stub trong bộ nhớ, dữ liệu giả, fetch giả. KHÔNG chứng
// minh Chrome/HIS thật, selector VNPT thật, API Mac thật hay relay thật.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm'), crypto = require('crypto');
const ROOT = path.join(__dirname, '..'), EXT = path.join(ROOT, 'extension');
const { load, El, MANIFEST } = require('./harness.js');
const CORPUS = require('./sensitive-corpus.js');
const POLICY = require('../extension/sensitive-policy.js');
let pass = 0; const fails = [];
function t(name, cond, extra) {
  if (cond) { pass++; console.log('PASS', name); }
  else { fails.push(name); console.log('FAIL', name, extra === undefined ? '' : JSON.stringify(extra)?.slice(0, 400)); }
}

/* ---------- DOM stub thật sự chạy extension/highlight.js ---------- */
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
    this.tagName = String(tag).toUpperCase(); this.attrs = {}; this.childNodes = [];
    this.parentNode = null; this.style = {}; this.dataset = {}; this.listeners = {};
    this.className = ''; this.clicks = 0; this.rect = { top: 10, left: 10, width: 160, height: 24 };
    this._html = '';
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
  get parentElement() { return this.parentNode instanceof DomEl ? this.parentNode : null; }
  get isConnected() { let n = this; while (n) { if (n._root) return true; n = n.parentNode; } return false; }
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
  contains(n) { while (n) { if (n === this) return true; n = n.parentNode; } return false; }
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
    else if (['onEvent', 'onClick'].includes(k)) el[k] = v;
    else el.attrs[k] = String(v);
  }
  for (const kid of [].concat(kids)) {
    if (typeof kid === 'string') el.childNodes.push({ nodeType: 3, textContent: kid });
    else el.appendChild(kid);
  }
  return el;
}
function loadHighlight(bodyKids, pathname = '/new/his/trang-chu/') {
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
  const windowObj = {
    innerWidth: 1200, innerHeight: 800, location, getComputedStyle,
    matchMedia: () => ({ matches: true }), addEventListener() {}, dispatchEvent() { return true; },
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
        getManifest: () => ({ version: MANIFEST.version, version_name: MANIFEST.version_name }),
      },
      storage: { local: { get: (k, cb) => cb({}) },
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
    (docListeners.click || []).forEach((fn) => fn({ type: 'click', target: el }));
  };
  return { send, sent, body, document, userClick };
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
function menuDom({ leafHref = ROUTE, leaves = 1, hoverOpens = true } = {}) {
  const leafEls = Array.from({ length: leaves }, () =>
    h('li', {}, [h('a', { href: leafHref, rect: { top: 90 } }, 'Tiếp nhận khám bệnh')]));
  const sub2 = h('ul', { class: 'submenu', display: 'none' }, leafEls);
  const parent = h('a', { rect: { top: 60 },
    onEvent: (type) => { if (hoverOpens && type === 'mouseover') sub2.style.display = 'block'; },
    onClick: () => { sub2.style.display = 'block'; } }, 'Tiếp nhận khám bệnh');
  const sub1 = h('ul', { class: 'dropdown-menu', display: 'none' }, [h('li', {}, [parent, sub2])]);
  const top = h('a', { onEvent: (type) => { if (type === 'mouseover') sub1.style.display = 'block'; },
    onClick: () => { sub1.style.display = 'block'; } }, 'Ngoại trú');
  const business = h('button', { rect: { top: 70 } }, 'Tiếp nhận khám bệnh');
  const body = [h('header', {}, [h('nav', {}, [h('ul', {}, [h('li', {}, [top, sub1])])])]),
    h('main', {}, [business])];
  return { body, top, parent, leaves: leafEls.map((li) => li.children[0]), business, sub1, sub2 };
}

(async () => {
  const relay = await import('../relay/worker.js');
  const mac = require('../mac-api/server.js');

  /* ---- P0-008 corpus chung ---- */
  t('1.9.4 ba bản sensitive-policy (addon/relay/Mac) khớp từng byte',
    ['relay', 'mac-api'].every((d) => fs.readFileSync(path.join(ROOT, d, 'sensitive-policy.js'))
      .equals(fs.readFileSync(path.join(EXT, 'sensitive-policy.js')))));
  t('1.9.4 corpus chung (3 ví dụ vòng 3 + câu thường): addon/relay/Mac cùng quyết định',
    CORPUS.every((c) => POLICY.assessSensitive(c.text).blocked === c.blocked
      && relay.containsSensitive(c.text) === c.blocked
      && Boolean(mac.sensitiveReason(c.text)) === c.blocked),
    CORPUS.filter((c) => POLICY.assessSensitive(c.text).blocked !== c.blocked));
  {
    const x = load(); const U = x.ctx.HisUnanswered;
    t('1.9.4 corpus qua hàng chờ: nhạy cảm suspect/đã che, câu thường pending',
      CORPUS.filter((c) => !POLICY.hasSecret(c.text)).every((c) => {
        const item = U.buildItem({ question: c.text, kind: 'guide', appVersion: MANIFEST.version });
        return (item.status === 'suspect') === c.blocked
          && (!c.blocked || !/Nguyễn Văn Mẫu|123456|1990|12345/.test(item.question));
      }));
  }

  /* ---- AI trực tiếp + tự động ---- */
  const aiStore = () => ({ hisChatbotAiSettings: { provider: 'his-mac', key: 'khoa-gia-test', endpoint: 'http://127.0.0.1:8787/v1/chat', mode: 'fallback' } });
  {
    const x = load({ store: aiStore() }); let calls = 0;
    x.ctx.fetch = async () => { calls++; return { ok: true, json: async () => ({ ok: true, answer: 'Đáp án giả.', verified: false, menuPath: null }) }; };
    await new Promise((r) => setTimeout(r, 10));
    let blocked = 0;
    for (const c of CORPUS.filter((v) => v.blocked)) {
      try { await x.api.askAi(c.text); } catch (e) { if (/sensitive-blocked/.test(e.message)) blocked++; }
    }
    const okText = await x.api.askAi('cách làm zzzqqq wwwxxx');
    t('1.9.4 askAi trực tiếp: mọi ca nhạy cảm chặn trước fetch, câu thường qua + nhãn chưa xác minh',
      blocked === CORPUS.filter((v) => v.blocked).length && calls === 1
      && /chưa xác minh/.test(okText) && /Đáp án giả/.test(okText), [blocked, calls, okText]);
  }
  {
    const x = load({ tabs: [{ id: 7, active: true, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' }], store: aiStore() });
    let calls = 0; x.ctx.fetch = async () => { calls++; throw new Error('không được gọi'); };
    await x.api.askChatbot('cách làm zzzqqq năm sinh 1990');
    const q = x.state.store.hisUnansweredQueueV1 || [];
    t('1.9.4 AI tự động: miss nghi nhạy cảm 0 fetch, hàng chờ suspect đã che',
      calls === 0 && q.length === 1 && q[0].status === 'suspect' && !q[0].question.includes('1990'),
      [calls, q]);
  }

  /* ---- P0-007 hisFeedback + dữ liệu cũ ---- */
  {
    const old = [{ type: 'wrong-answer', question: 'bệnh nhân Nguyễn Văn Mẫu mã bệnh nhân: BN12345678', kind: 'guide', at: '2026-12-15', version: '1.8.9', truong_la: 'Nguyễn Văn Mẫu' }];
    const x = load({ store: { hisFeedback: structuredClone(old) } });
    await x.api.recordFeedback({ type: 'wrong-answer', question: 'bệnh nhân Nguyễn Văn Mẫu không in được', kind: 'error', extra: 'x' });
    await x.api.recordFeedback({ type: 'wrong-answer', question: 'mật khẩu của tôi là gia-lap-123', kind: 'guide' });
    const stored = x.state.store.hisFeedback;
    const exported = x.api.scrubLegacyFeedback(stored);
    t('1.9.4 hisFeedback: ghi mới đã che+suspect, bí mật không lưu, dữ liệu cũ nguyên trong storage nhưng export đã che/bỏ trường lạ',
      stored.length === 2 && stored[0].question === old[0].question
      && stored[1].suspect === true && !JSON.stringify(stored[1]).includes('Nguyễn Văn Mẫu')
      && !JSON.stringify(exported).includes('Nguyễn Văn Mẫu')
      && !JSON.stringify(exported).includes('BN12345678') && !('truong_la' in exported[0]),
      [stored, exported]);
    // Hòa giải vòng 3: bản ghi cũ chế giấu nhạy cảm trong metadata +
    // phần nghi còn lại trong câu bị chặn đều không lọt bản xuất.
    const crafted = [
      { type: 'Nguyễn Văn Mẫu BN12345678', kind: 'guide', suspect: false,
        question: 'bệnh nhân Nguyễn Văn Mẫu mã bệnh nhân: BN12345678, khoa tim mạch phòng riêng',
        at: 'Nguyễn Văn Mẫu sinh 1990-05-17', version: 'BN12345678', truong_la: 'Nguyễn Văn Mẫu' },
      { type: 'wrong-answer', kind: 'error', question: 'cách mở màn hình tiếp nhận khám bệnh',
        at: '1990-05-17T00:00:00.000Z', version: '1.9.4-test' },
      { type: 'other', kind: 'guide', question: 'câu giả thường',
        at: '2026-12-15T10:00:00+07:00', version: '1.8.9' },
      { type: 'loai-la', kind: 'guide', question: 'câu giả thường',
        at: '2026-12-15', version: '1990.5.17' },
      { type: 'wrong-answer', kind: 'guide', question: 'câu giả thường',
        at: '2026-02-30T10:00:00.000Z', version: '1.9.4-beta-gia' },
      { type: 'wrong-answer', kind: 'guide', question: 'câu giả thường',
        at: '2099-01-01T00:00:00.000Z', version: 189 },
    ];
    const xc = load({ store: { hisFeedback: structuredClone(crafted) } });
    const out = xc.api.scrubLegacyFeedback(xc.state.store.hisFeedback);
    t('1.9.4 legacy export: type/at/version chế nhạy cảm + câu bị chặn ẩn toàn bộ không lọt, storage gốc nguyên',
      !/Nguyễn Văn Mẫu|BN12345678|tim mạch|phòng riêng|1990/.test(JSON.stringify(out))
      && out[0].type === 'unknown' && out[0].at === '' && out[0].version === ''
      && out[0].question === '[đã ẩn toàn bộ: nghi dữ liệu nhạy cảm]' && out[0].suspect === true
      && !('truong_la' in out[0])
      && JSON.stringify(xc.state.store.hisFeedback) === JSON.stringify(crafted),
      out);
    t('1.9.4 legacy export: enum/ISO/semver hợp lệ giữ (offset chuẩn hóa, ngày ISO), ISO ngày sinh/30-02/tương lai xa + version lạ bị loại',
      out[1].type === 'wrong-answer' && out[1].at === '' && out[1].version === '1.9.4-test'
      && out[1].question === 'cách mở màn hình tiếp nhận khám bệnh'
      && out[2].type === 'other' && out[2].at === '2026-12-15T03:00:00.000Z' && out[2].version === '1.8.9'
      && out[3].type === 'unknown' && out[3].at === '2026-12-15' && out[3].version === ''
      && out[4].at === '' && out[4].version === '' && out[5].at === '' && out[5].version === '',
      out);
    const mem = { hisUnansweredQueueV1: [{ id: 'cu1', question: 'bệnh nhân Nguyễn Văn Mẫu năm sinh 1990', kind: 'guide', menu: '', field: '', msgCode: '', appVersion: '1.8.9', firstAt: '2026-12-15T00:00:00.000Z', lastAt: '2026-12-15T00:00:00.000Z', count: 1, status: 'pending' }] };
    const c = x.ctx.HisUnanswered.create({ storage: { get: async (k) => mem[k], set: async (k, v) => { mem[k] = v; }, remove: async () => {} }, isAdmin: () => true });
    const items = await c.list();
    t('1.9.4 hàng chờ cũ nguyên văn: đọc/payload/export đều đã che + suspect, không xóa storage',
      items[0].status === 'suspect' && !items[0].question.includes('Nguyễn')
      && c.buildPayload(items).items.length === 0 && !c.toJson(items).includes('1990')
      && mem.hisUnansweredQueueV1[0].question.includes('Nguyễn'), items);
    // P2-002 payload hash nội dung
    const mem2 = {}; let calls = 0;
    const c2 = x.ctx.HisUnanswered.create({
      storage: { get: async (k) => mem2[k], set: async (k, v) => { mem2[k] = v; }, remove: async () => {} },
      fetch: async (url, opt) => { calls++; const body = JSON.parse(opt.body); return { status: 200, json: async () => ({ accepted: body.items.map(i => i.id), existing: [], rejected: [], channels: { sheet: 'ok', telegram: 'ok' } }) }; },
      isAdmin: () => true, appVersion: MANIFEST.version, requestPermission: async () => true });
    await c2.recordIfMiss({ result: { status: 'miss', kind: 'guide' }, question: 'thao tác giả chưa có trong kho tiếp nhận' });
    await c2.saveConfig({ url: 'https://relay.invalid/', syncCode: 'ma-gia-test' });
    const preview = await c2.previewBatch();
    const tampered = structuredClone(preview); tampered.items[0].question = 'nội dung khác hẳn bản đã xem trước';
    t('1.9.4 P2-002 payload đổi nội dung cùng ID bị từ chối, 0 fetch; bản nguyên vẹn gửi được',
      (await c2.sendBatch({ confirmed: true, payload: tampered })).reason === 'queue-changed' && calls === 0
      && (await c2.sendBatch({ confirmed: true, payload: preview })).ok === true && calls === 1);
  }

  /* ---- P1-006 handler Admin + P2-001 tab HIS ---- */
  {
    const x = load({ tabs: [{ id: 1, active: true, url: 'https://evil.example/.vnpthis.vn/' },
      { id: 7, active: false, url: 'https://gia-lap.vnpthis.vn/new/his/trang-chu/' }] });
    x.els['ai-provider'].value = 'openai'; x.els['ai-key'].value = 'khoa-gia';
    await x.els['ai-save'].listeners.click[0]();
    x.els['btn-analyze'].listeners.click[0]();
    t('1.9.4 handler cấu hình AI/phân tích tự kiểm phiên Admin; tab HIS đúng hostname HTTPS',
      !x.state.store.hisChatbotAiSettings
      && /Admin/.test(x.els['screen-status'].textContent)
      && (await x.api.findHisTab()).id === 7
      && MANIFEST.host_permissions.includes('https://raw.githubusercontent.com/Vinhdo5885/his-chatbot/*'));
  }

  /* ---- TOTP vector RFC 6238 (giả, P1-009) ---- */
  {
    // ArrayBuffer/Uint8Array/DataView phải cùng realm với crypto.webcrypto
    // của Node ngoài: vm.createContext tự tạo intrinsics riêng, và
    // SubtleCrypto của Node 22 từ chối ArrayBuffer cross-realm trong
    // hotp() (CI run 49836303582 đỏ Suite 5; Node 24 local lại chấp nhận).
    // Trong Chrome thật code và crypto cùng một realm nên không có lỗi này.
    const ctx = { console, TextEncoder, ArrayBuffer, Uint8Array, DataView,
      crypto: crypto.webcrypto, setTimeout, clearTimeout };
    ctx.globalThis = ctx; vm.createContext(ctx);
    vm.runInContext(fs.readFileSync(path.join(EXT, 'admin-auth.js'), 'utf8'), ctx);
    const secret = new TextEncoder().encode('12345678901234567890');
    t('1.9.4 TOTP admin-auth thật khớp vector RFC 6238 (t=59s)',
      await ctx.HisAdminAuth.hotp(secret, 1, 8) === '94287082'
      && await ctx.HisAdminAuth.totp(secret, 59000) === '287082');
  }

  /* ---- P0-006 Tự mở trên DOM stub (code highlight.js thật) ---- */
  {
    const d = menuDom(); const page = loadHighlight(d.body);
    const ping = await page.send({ type: 'his-chatbot-ping' });
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 1,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở đúng 3 cấp cha-con trùng tên: lá đúng route 1 click, nút nghiệp vụ trùng nhãn ngoài nav 0 click, ping từ manifest',
      ping.version === MANIFEST.version_name && r.ok === true
      && d.leaves[0].clicks === 1 && d.business.clicks === 0
      && page.sent.filter((m) => m.type === 'his-chatbot-nav-progress').length >= 3,
      [ping, r, d.leaves[0].clicks, d.business.clicks]);
  }
  {
    // Chỉ có nút nghiệp vụ trùng nhãn ngoài nav
    const biz = h('button', { rect: { top: 20 } }, 'Ngoại trú');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [])]), h('main', {}, [biz])]);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 2,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở: chỉ nút nghiệp vụ ngoài NAV_SCOPE thì dừng, 0 click',
      r.ok === false && biz.clicks === 0, [r, biz.clicks]);
  }
  {
    const d = menuDom({ leaves: 2 }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 3,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở: hai ứng viên lá trùng nhãn trong đúng container thì dừng, 0 click mọi phần tử',
      r.ok === false && d.top.clicks + d.parent.clicks + d.business.clicks
        + d.leaves.reduce((n, e) => n + e.clicks, 0) === 0,
      [r, d.top.clicks, d.parent.clicks, d.leaves.map((e) => e.clicks)]);
  }
  {
    const d = menuDom({ leafHref: '/new/his/khac/sai-route' }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 4,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở: lá sai route thì dừng, 0 click mọi phần tử',
      r.ok === false && d.top.clicks + d.parent.clicks + d.leaves[0].clicks + d.business.clicks === 0,
      [r, d.top.clicks, d.parent.clicks, d.leaves[0].clicks]);
  }
  {
    // Hover không mở: cha hợp lệ được bấm sau kiểm lại, rồi lá đúng
    const d = menuDom({ hoverOpens: false }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 5,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở: hover chưa mở menu con thì bấm cha hợp lệ đã kiểm lại rồi tới lá',
      r.ok === true && d.parent.clicks === 1 && d.leaves[0].clicks === 1 && d.business.clicks === 0,
      [r, d.parent.clicks, d.leaves[0].clicks]);
  }
  {
    const d = menuDom({ leafHref: '/his/ngoaitru/tnkb/tiepnhan' }); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-open-menu', speed: 'fast', navId: 55,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Tự mở: lá khác tiền tố nhưng đúng hậu tố route vẫn mở được',
      r.ok === true && d.leaves[0].clicks === 1 && d.business.clicks === 0, r);
  }
  {
    const d = menuDom(); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 6,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Highlight hợp lệ vẫn sáng đúng menu cấp 1, addon không tự bấm',
      r.ok === true && r.found === true && d.top.classList.contains('his-chatbot-highlight-target')
      && d.top.clicks + d.business.clicks === 0, r);
  }
  {
    // Hòa giải vòng 3: Highlight thủ công không còn fallback toàn
    // trang. Nút nghiệp vụ trùng nhãn ở đầu trang ngoài nav (đường cũ
    // vừa là ứng viên cấp 1 vừa trúng fallback) không được sáng.
    const biz = h('button', { rect: { top: 20 } }, 'Ngoại trú');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [])]), h('main', {}, [biz])]);
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 61,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh'], route: ROUTE });
    t('1.9.4 Highlight thủ công: chỉ nút trùng nhãn ngoài NAV_SCOPE thì không sáng, 0 click, dừng nói rõ',
      r.ok === true && r.found === false && biz.clicks === 0
      && page.document.querySelectorAll('.his-chatbot-highlight-target').length === 0
      && /chưa thấy chắc chắn/.test(page.document.getElementById('his-chatbot-highlight-badge')?.textContent || '')
      && page.sent.some((m) => m.type === 'his-chatbot-nav-progress' && m.status === 'error'),
      [r, biz.clicks, page.document.getElementById('his-chatbot-highlight-badge')?.textContent]);
  }
  {
    // Cấp con: menu cha trong nav nhưng không có container con, chỉ có
    // nút nghiệp vụ trùng nhãn ngoài nav (fallback menu con cũ sẽ lấy).
    const top = h('a', {}, 'Ngoại trú');
    const biz = h('button', { rect: { top: 70 } }, 'Tiếp nhận khám bệnh');
    const page = loadHighlight([h('header', {}, [h('nav', {}, [h('ul', {}, [h('li', {}, [top])])])]),
      h('main', {}, [biz])]);
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 62,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh'], route: ROUTE });
    page.userClick(top);
    const stopped = await waitFor(() => page.sent
      .some((m) => m.type === 'his-chatbot-nav-progress' && m.status === 'error' && m.index === 1));
    t('1.9.4 Highlight thủ công cấp con: không container cha thì dừng nói rõ, nút ngoài nav không sáng/không click',
      r.found === true && stopped && biz.clicks === 0
      && !biz.classList.contains('his-chatbot-highlight-target')
      && /chưa thấy chắc chắn/.test(page.document.getElementById('his-chatbot-highlight-badge')?.textContent || ''),
      [r, stopped, biz.clicks, page.document.getElementById('his-chatbot-highlight-badge')?.textContent]);
  }
  {
    // Đường đúng thủ công từng cấp: người dùng bấm menu cha trong nav,
    // addon sáng đúng cha trùng tên rồi lá đúng container; nút nghiệp
    // vụ trùng nhãn ngoài nav không bao giờ sáng hay bị bấm.
    const d = menuDom(); const page = loadHighlight(d.body);
    const r = await page.send({ type: 'his-chatbot-highlight', navId: 63,
      path: ['Ngoại trú', 'Tiếp nhận khám bệnh', 'Tiếp nhận khám bệnh'], route: ROUTE });
    page.userClick(d.top);
    const parentLit = await waitFor(() => d.parent.classList.contains('his-chatbot-highlight-target'));
    page.userClick(d.parent);
    const leafLit = await waitFor(() => d.leaves[0].classList.contains('his-chatbot-highlight-target'));
    t('1.9.4 Highlight thủ công đường đúng: sáng từng cấp trong nav tới lá đúng, nút ngoài nav 0 click',
      r.found === true && parentLit && leafLit && d.business.clicks === 0
      && !d.business.classList.contains('his-chatbot-highlight-target')
      && d.leaves[0].clicks === 0,
      [r, parentLit, leafLit, d.business.clicks]);
  }

  /* ---- P1-005 popup/form/route ---- */
  {
    const input = h('input', { 'aria-label': 'Họ tên: Nguyễn Văn Mẫu', type: 'text' });
    const popup = h('div', { role: 'alert', rect: { width: 300, height: 60 } },
      'Lỗi bệnh nhân Nguyễn Văn Mẫu năm sinh 1990 không lưu được');
    const page = loadHighlight([h('main', {}, [input, h('button', {}, 'Lưu'), popup])],
      '/new/his/ngoaitru/tnkb/tiepnhan/12345678');
    const form = await page.send({ type: 'his-chatbot-scan-form' });
    const err = await page.send({ type: 'his-chatbot-read-error-context' });
    t('1.9.4 form scan: title rỗng, route che :id, nhãn aria đã che; popup lỗi đã che tên/năm sinh',
      form.data.title === '' && form.data.route.endsWith('/:id')
      && !JSON.stringify(form.data).includes('Nguyễn Văn Mẫu')
      && !JSON.stringify(err.data).includes('Nguyễn Văn Mẫu')
      && !JSON.stringify(err.data).includes('1990'),
      [form.data, err.data]);
  }

  /* ---- P0-005/P1-010 update ---- */
  {
    const loadUpdate = ({ store = {}, fetchImpl, timers } = {}) => {
      const els = {}; let calls = [];
      const ctx = { console, URL, AbortController,
        setTimeout: timers?.setTimeout || setTimeout, clearTimeout: timers?.clearTimeout || clearTimeout,
        window: { __HIS_UPDATE_TEST__: true,
          UPDATE_MANIFEST_URL: require('../extension/update-config.js').UPDATE_MANIFEST_URL },
        document: { readyState: 'complete', getElementById: (id) => els[id] ??= new El('div', id),
          createElement: (tag) => new El(tag), addEventListener() {} },
        chrome: { runtime: { getManifest: () => ({ version: MANIFEST.version }) },
          permissions: { contains: async () => true, request: async () => true },
          storage: { local: {
            get(keys, cb) { const o = {}; keys.forEach((k) => { if (k in store) o[k] = structuredClone(store[k]); }); cb(o); },
            set(v, cb) { Object.assign(store, structuredClone(v)); if (cb) cb(); },
            remove(k, cb) { delete store[k]; if (cb) cb(); } } } },
        fetch: async (...args) => { calls.push(args); return fetchImpl(...args); } };
      vm.createContext(ctx);
      vm.runInContext(fs.readFileSync(path.join(EXT, 'update-check.js'), 'utf8'), ctx);
      return { api: ctx.window.HIS_UPDATE, els, store, calls };
    };
    const SHA = crypto.createHash('sha256').update('goi-gia-chi-trong-test').digest('hex');
    const ZIP = 'https://github.com/Vinhdo5885/his-chatbot/releases/download/v0.0.0-test-fixture/HIS-AI-test-fixture.zip';
    const u = loadUpdate({ fetchImpl: async () => { throw new Error('no'); } });
    const rejects = (data) => { try { u.api.validateManifest(data); return false; } catch (e) { return true; } };
    const base = { version: '9.9.9', zipUrl: ZIP, sha256: SHA, highlights: [] };
    t('1.9.4 update: main.zip/thiếu hash/hash sai/host khác/repo khác/latest đều từ chối, fixture Release+hash qua',
      rejects({ ...base, zipUrl: 'https://github.com/Vinhdo5885/his-chatbot/archive/refs/heads/main.zip' })
      && rejects({ ...base, sha256: '' }) && rejects({ ...base, sha256: 'abc' })
      && rejects({ ...base, zipUrl: ZIP.replace('github.com', 'evil.example') })
      && rejects({ ...base, zipUrl: ZIP.replace('his-chatbot', 'repo-khac') })
      && rejects({ ...base, zipUrl: ZIP.replace('v0.0.0-test-fixture', 'latest') })
      && !rejects(base)
      && u.api.showUpdateNotice({ ...base, zipUrl: 'https://github.com/Vinhdo5885/his-chatbot/archive/refs/heads/main.zip' }) === false);
    const frozen = JSON.parse(fs.readFileSync(path.join(ROOT, 'version.json'), 'utf8'));
    const u2 = loadUpdate({ store: { hisUpdateManifestUrl: 'https://evil.example/version.json', hisUpdateLastCheckAt: 0,
        hisUpdateKnownVersion: { version: '9.9.9', zipUrl: 'https://github.com/Vinhdo5885/his-chatbot/archive/refs/heads/main.zip', highlights: [] } },
      fetchImpl: async () => ({ ok: true, json: async () => frozen }) });
    const r2 = await u2.api.checkForUpdate({ manual: false, now: Date.now() });
    t('1.9.4 update đóng băng: override cũ bị dọn, cache main.zip bị dọn, chỉ gọi allowlist, không mời tải',
      !('hisUpdateManifestUrl' in u2.store) && !('hisUpdateKnownVersion' in u2.store)
      && u2.calls.length === 1 && u2.calls[0][0] === u2.api.MANIFEST_ALLOWLIST
      && u2.els['update-notice'].hidden !== false, [r2.state, u2.calls.map((c) => c[0])]);
    let timerFn = null, timerMs = 0;
    const u3 = loadUpdate({ store: { hisUpdateLastCheckAt: 0 },
      timers: { setTimeout: (fn, ms) => { timerFn = fn; timerMs = ms; return 1; }, clearTimeout() {} },
      fetchImpl: async (url, opt) => { timerFn(); throw Object.assign(new Error('aborted'), { name: 'AbortError', signal: opt.signal.aborted }); } });
    const r3 = await u3.api.checkForUpdate({ manual: false, now: Date.now() });
    t('1.9.4 update fetch có timeout 8 giây qua AbortController',
      timerMs === 8000 && r3.state === 'error' && r3.error.signal === true, [timerMs, r3.state]);
  }

  /* ---- Relay công khai/knowledge auth/rate ---- */
  {
    const SYNC = 'ma-dong-bo-gia-cho-test';
    const now = new Date().toISOString();
    const item = { id: 'item-gia-9', question: 'Cách mở màn hình giả lập cho khoa khám?', kind: 'guide',
      menu: '', field: '', msgCode: '', appVersion: MANIFEST.version, firstAt: now, lastAt: now, count: 1 };
    const rows = []; const hashes = new Set(); let telegram = 0;
    globalThis.fetch = async (url, opt = {}) => {
      const u = String(url);
      if (u.startsWith('https://script.google.invalid/')) {
        const body = JSON.parse(opt.body);
        return Response.json({ ok: true, results: body.rows.map((row) => {
          rows.push(row);
          const action = hashes.has(row.hash) ? 'existing' : 'added';
          hashes.add(row.hash);
          return { hash: row.hash, action };
        }) });
      }
      if (u.startsWith('https://api.telegram.org/')) { telegram++; return Response.json({ ok: true }); }
      throw new Error('fetch giả không mong đợi: ' + u);
    };
    const env = { SYNC_CODE: SYNC,
      SHEET_WEBHOOK_URL: 'https://script.google.invalid/exec', SHEET_SECRET: 'khoa-sheet-gia',
      TELEGRAM_BOT_TOKEN: 'token-telegram-gia', TELEGRAM_CHAT_ID: '123456' };
    const post = (payload, headers = {}) => relay.handleRequest(new Request('https://relay.invalid/', { method: 'POST',
      headers: { 'Content-Type': 'application/json', 'cf-connecting-ip': '10.0.0.9', ...headers },
      body: JSON.stringify(payload) }), env);
    relay.resetRateLimitForTest();
    const publicRes = await post({ version: 1, items: [item] });
    const publicData = await publicRes.json();
    t('1.9.14 relay items công khai không SYNC/GITHUB, Sheet/Telegram ok',
      publicRes.status === 200 && publicData.accepted.join() === item.id
      && publicData.channels.sheet === 'ok' && publicData.channels.telegram === 'ok'
      && rows.length === 1 && telegram === 1, publicData);
    const knowledge = { id: 'learn-gia-safety', question: 'Câu Admin dạy giả lập an toàn?',
      guide: 'Bước 1. Làm giả lập.', status: 'Đã bổ sung hướng dẫn', stage: 'guide',
      appVersion: MANIFEST.version, createdAt: now, updatedAt: now, revision: 1, notify: true };
    relay.resetRateLimitForTest();
    const noAuth = await post({ version: 1, knowledge: [knowledge] });
    relay.resetRateLimitForTest();
    const okAuth = await post({ version: 1, knowledge: [knowledge] },
      { Authorization: `Bearer ${SYNC}` });
    t('1.9.14 knowledge vẫn cần SYNC_CODE, đúng mã mới ghi Sheet/Telegram',
      noAuth.status === 401 && okAuth.status === 200 && rows.length === 2 && telegram === 2,
      [noAuth.status, okAuth.status, rows.length, telegram]);
    relay.resetRateLimitForTest();
    let lastStatus = 0;
    for (let i = 0; i < 11; i++) {
      lastStatus = (await post({ version: 1, items: [{ ...item, id: `item-rate-${i}`,
        question: `Cách mở màn hình giả lập số ${i} cho khoa khám?` }] })).status;
    }
    t('1.9.14 relay công khai rate-limit theo IP', lastStatus === 429, lastStatus);
  }

  console.log(`\n${pass} đạt, ${fails.length} fail${fails.length ? ': ' + fails.join(' | ') : ''}`);
  process.exit(fails.length ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
