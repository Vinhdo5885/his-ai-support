// His 4.0 Chatbot — step-by-step menu highlight on VNPT HIS pages.
// Highlights menu labels with a warning-triangle overlay. Auto-open
// (only when the user explicitly selects it) clicks navigation items
// only. It never reads form values, cookies, passwords or tokens.
(() => {
  if (window.__hisChatbotHighlightInstalled) return;
  window.__hisChatbotHighlightInstalled = true;

  const STYLE_ID = 'his-chatbot-highlight-style';
  const BADGE_ID = 'his-chatbot-highlight-badge';
  const ICON_ID = 'his-chatbot-highlight-icon';
  let state = null;
  let autoNav = null; // {cancelled} token for auto-open
  let activeNav = null; // {navId, path, index, finished} for the panel timeline
  function reportProgress(index, status) {
    if (!activeNav) return;
    activeNav.index = index;
    if (status === 'done' || status === 'error') activeNav.finished = true;
    try {
      chrome.runtime.sendMessage({ type: 'his-chatbot-nav-progress', navId: activeNav.navId,
        path: activeNav.path, index, total: activeNav.path.length, status });
    } catch (error) { /* panel may be closed */ }
  }
  let iconFrame = null;
  let navKeepTimer = null;
  let syntheticHoverAt = 0;
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const escapeHtml = (value) => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const normalize = (value) => String(value ?? '')
    .replace(/\s+/g, ' ').trim().toLocaleLowerCase('vi-VN')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');

  function ensureStyle() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = `
      .his-chatbot-highlight-target {
        outline: 3px solid #f5c400 !important;
        outline-offset: 0 !important;
        box-shadow: 0 0 0 4px rgba(245, 196, 0, .35) !important;
        border-radius: 6px !important;
        position: relative !important;
        z-index: 2147483646 !important;
        animation: his-chatbot-pulse 1s ease-in-out infinite alternate;
      }
      @keyframes his-chatbot-pulse {
        from { box-shadow: 0 0 0 3px rgba(232, 89, 12, .35); }
        to { box-shadow: 0 0 0 9px rgba(232, 89, 12, .12); }
      }
      #${BADGE_ID} {
        position: fixed; left: 16px; bottom: 16px; z-index: 2147483647;
        background: #17202a; color: #fff; font: 14px/1.45 Arial, sans-serif;
        padding: 10px 14px; border-radius: 10px; max-width: 360px;
        box-shadow: 0 8px 24px rgba(0,0,0,.3);
      }
      #${BADGE_ID} b { color: #ffa94d; }
      #${ICON_ID} {
        position: fixed; z-index: 2147483647; width: 36px; height: 33px;
        pointer-events: none; line-height: 0;
        filter: drop-shadow(0 2px 3px rgba(0,0,0,.35));
        animation: his-chatbot-icon-bounce .7s ease-in-out infinite alternate;
      }
      #${ICON_ID} svg { width: 100%; height: 100%; display: block; }
      @keyframes his-chatbot-icon-bounce {
        from { transform: translateY(0); }
        to { transform: translateY(-4px); }
      }
      @media (prefers-reduced-motion: reduce) {
        .his-chatbot-highlight-target, #${ICON_ID} { animation: none !important; }
      }
      #${BADGE_ID} button {
        margin-left: 10px; border: 0; border-radius: 6px; padding: 3px 9px;
        background: #e8590c; color: #fff; cursor: pointer; font-weight: 700;
      }`;
    document.documentElement.appendChild(style);
  }

  function showBadge(html) {
    ensureStyle();
    let badge = document.getElementById(BADGE_ID);
    if (!badge) {
      badge = document.createElement('div');
      badge.id = BADGE_ID;
      document.body.appendChild(badge);
    }
    badge.innerHTML = html;
    const close = badge.querySelector('button');
    if (close) close.addEventListener('click', stop);
  }

  function clearHighlight() {
    if (iconFrame !== null) { cancelAnimationFrame(iconFrame); iconFrame = null; }
    document.getElementById(ICON_ID)?.remove();
    document.querySelectorAll('.his-chatbot-highlight-target')
      .forEach((el) => el.classList.remove('his-chatbot-highlight-target'));
  }

  // Self-drawn SVG: rounded yellow triangle, thick black border, black "!".
  const WARNING_SVG = '<svg viewBox="0 0 48 44" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
    + '<path d="M24 4.5 44 39.5H4Z" fill="#ffc400" stroke="#111" stroke-width="4.5" stroke-linejoin="round"/>'
    + '<path d="M21.4 15h5.2l-.7 13h-3.8Z" fill="#111"/><circle cx="24" cy="33.6" r="2.7" fill="#111"/></svg>';

  function placeIcon(icon, el) {
    const rect = el.getBoundingClientRect();
    const w = 36; const h = 33; const margin = 4;
    // Prefer the top-right corner; flip to the left / below the top edge
    // near viewport edges, then clamp so the icon is never off-screen.
    let left = rect.right - w + 10;
    if (left + w > window.innerWidth - margin) left = rect.left - 10;
    let top = rect.top - h + 12;
    if (top < margin) top = rect.top + 4;
    left = Math.min(Math.max(left, margin), Math.max(margin, window.innerWidth - w - margin));
    top = Math.min(Math.max(top, margin), Math.max(margin, window.innerHeight - h - margin));
    icon.style.left = `${Math.round(left)}px`;
    icon.style.top = `${Math.round(top)}px`;
  }

  function showIcon(el) {
    ensureStyle();
    document.getElementById(ICON_ID)?.remove();
    const icon = document.createElement('div');
    icon.id = ICON_ID;
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = WARNING_SVG;
    document.body.appendChild(icon);
    placeIcon(icon, el);
    // Follow scroll / resize / layout changes while this step is active.
    const tick = () => {
      if (!icon.isConnected || !el.isConnected) { iconFrame = null; return; }
      placeIcon(icon, el);
      iconFrame = requestAnimationFrame(tick);
    };
    iconFrame = requestAnimationFrame(tick);
  }

  function stop() {
    if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; }
    if (activeNav && !activeNav.finished) reportProgress(activeNav.index || 0, 'stopped');
    if (autoNav) autoNav.cancelled = true;
    state = null;
    clearHighlight();
    document.getElementById(BADGE_ID)?.remove();
  }

  function isVisible(el) {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 0 && rect.height > 0
      && style.display !== 'none' && style.visibility !== 'hidden';
  }

  function ownText(el) {
    let text = '';
    for (const node of el.childNodes) {
      if (node.nodeType === Node.TEXT_NODE) text += node.textContent;
    }
    return text.replace(/\s+/g, ' ').trim();
  }

  // Vùng menu/điều hướng duy nhất addon được chạm vào.
  const NAV_SCOPE = 'nav, header, aside, [role="navigation"], [role="menu"], [role="menubar"], '
    + '[role="tree"], [class*="menu" i], [class*="sidebar" i], [class*="navigation" i], '
    + '[class*="topbar" i], [class*="header" i], [class*="dropdown" i], .cdk-overlay-pane';
  // ---- Menu cha -> menu con (tên có thể lặp lại) ----
  // Video kiểm tra thật 14/12/2026: "Ngoại trú" mở dropdown; trong đó
  // "Tiếp nhận khám bệnh" là menu CHA có mũi tên, di chuột vào mới hiện
  // menu con bên phải chứa mục lá cũng tên "Tiếp nhận khám bệnh".
  // Vì vậy cấp sau CHỈ được tìm bên trong đúng menu con mà cấp trước
  // mở ra — không tìm lại toàn trang theo tên, không lấy phần tử đầu
  // tiên trùng chữ, không lấy tab/nội dung trang trùng tên.
  const MENU_CONTAINER = '[role="menu"], [class*="submenu" i], [class*="sub-menu" i], '
    + '[class*="dropdown-menu" i], .cdk-overlay-pane, ul';
  const SUBMENU_LIKE = '[role="menu"], [class*="submenu" i], [class*="sub-menu" i], '
    + '[class*="dropdown-menu" i], .cdk-overlay-pane';
  function displayLabel(path, index) {
    const label = path[index];
    if (path.filter((item) => normalize(item) === normalize(label)).length < 2) return label;
    return index < path.length - 1 ? `${label} ▸` : `${label} (menu con)`;
  }
  const cleanLabel = (value) => normalize(String(value || '').replace(/[▸▾›»>⌄⌵▼▶]/g, ' '));
  function visibleContainers() {
    return [...document.querySelectorAll(MENU_CONTAINER)]
      .filter((el) => isVisible(el) && (el.closest(NAV_SCOPE) || el.matches('.cdk-overlay-pane'))
        && !el.closest(`#${BADGE_ID}, table, [role="grid"], [role="tablist"]`));
  }
  function submenuDom(el) {
    for (const attr of ['aria-controls', 'aria-owns']) {
      const id = el.getAttribute(attr);
      const target = id && document.getElementById(id.split(/\s+/)[0]);
      if (target) return target;
    }
    const roots = [el, el.closest('li')].filter(Boolean);
    for (const root of roots) {
      const found = [...root.querySelectorAll(MENU_CONTAINER)]
        .find((c) => c !== el && !c.contains(el) && !c.closest('table, [role="tablist"]'));
      if (found) return found;
    }
    const sibling = [...(el.parentElement?.children || [])]
      .find((c) => c !== el && c.matches?.(MENU_CONTAINER));
    return sibling || null;
  }
  function hasSubmenu(el) {
    if (!el) return false;
    const li = el.closest('li');
    return Boolean(submenuDom(el)
      || ['true', 'menu', 'listbox'].includes(el.getAttribute('aria-haspopup') || '')
      || el.hasAttribute('aria-expanded') || el.hasAttribute('aria-controls')
      || li?.hasAttribute('aria-expanded')
      || /has-children|has-submenu|dropdown-submenu|menu-item-has-children/i.test(`${el.className} ${li?.className || ''}`)
      || /[▸›»▶]/.test(el.textContent || '')
      || el.querySelector('[class*="arrow" i], [class*="caret" i], [class*="chevron" i], [class*="expand" i], [class*="submenu-icon" i]'));
  }
  function hoverElement(el) {
    if (!el?.isConnected) return;
    syntheticHoverAt = Date.now();
    try { el.focus({ preventScroll: true }); } catch (error) { /* không focus được vẫn hover */ }
    const rect = el.getBoundingClientRect();
    const opts = { bubbles: true, cancelable: true, view: window,
      clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2 };
    for (const type of ['pointerover', 'pointerenter', 'mouseover', 'mouseenter', 'mousemove']) {
      const Ctor = type.startsWith('pointer') && window.PointerEvent ? PointerEvent : MouseEvent;
      try { el.dispatchEvent(new Ctor(type, opts)); } catch (error) { /* bỏ qua loại sự kiện không hỗ trợ */ }
    }
  }
  function menuCandidates(root, label, topLevel = false) {
    const wanted = cleanLabel(label);
    const byItem = new Map();
    for (const el of root.querySelectorAll('a, button, li, span, div, [role="menuitem"], [role="button"], [role="treeitem"]')) {
      if (el.closest(`#${BADGE_ID}, #${ICON_ID}, #his-chatbot-float-panel, #his-chatbot-bubble, [role="tablist"], [role="tab"], table, [role="grid"]`)) continue;
      if (root === document && !el.closest(NAV_SCOPE) && !el.matches('[role="menuitem"], [role="treeitem"]') && !(topLevel && el.getBoundingClientRect().top < 200)) continue;
      if (!isVisible(el)) continue;
      const own = cleanLabel(ownText(el)); const full = cleanLabel(el.textContent);
      let score = 0;
      if (own === wanted) score = 100;
      else if (full === wanted) score = 90;
      else if (own.includes(wanted) && own.length <= wanted.length + 24) score = 60;
      if (!score) continue;
      const item = el.closest('a, button, [role="menuitem"], [role="treeitem"], li, [role="button"]') || el;
      if (!isVisible(item) || (root !== document && !root.contains(item))) continue;
      if (topLevel && item.closest(SUBMENU_LIKE)) continue; // cấp 1 không nằm trong dropdown/menu con
      // Trong một menu con chỉ lấy mục của đúng cấp đó, không lấy mục
      // nằm sâu trong menu con lồng bên trong.
      if (root !== document && item.parentElement?.closest(MENU_CONTAINER) !== root) continue;
      if (!byItem.has(item) || score > byItem.get(item)) byItem.set(item, score);
    }
    // li bọc a cùng nhãn là một mục, không phải hai ứng viên mơ hồ.
    const items = [...byItem].map(([el, score]) => ({ el, score }));
    const list = items.filter((c) => !items.some((o) => o !== c && c.el.contains(o.el)));
    const exact = list.filter((c) => c.score >= 90);
    return exact.length ? exact : list;
  }

  function topMenuFallback(label) {
    const wanted = cleanLabel(label);
    const found = [];
    document.querySelectorAll('a, button, li, span, div, [role="menuitem"], [role="button"]').forEach((el) => {
      if (el.closest(`#${BADGE_ID}, #his-chatbot-float-panel, #his-chatbot-bubble, table, [role="tablist"]`)) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 0 || rect.top > 220 || !rect.width || !rect.height) return;
      const text = cleanLabel(el.textContent);
      if (text === wanted || (text.startsWith(wanted) && text.length <= wanted.length + 4)) found.push({ el, area: rect.width * rect.height, top: rect.top, left: rect.left });
    });
    found.sort((a,b)=>(a.top-b.top)||(a.area-b.area)||(a.left-b.left));
    return found[0]?.el || null;
  }

  function submenuFallback(label, wantParent) {
    const wanted = cleanLabel(label); const found = [];
    document.querySelectorAll('a, button, li, span, div, [role="menuitem"], [role="button"]').forEach((el) => {
      if (el.closest(`#${BADGE_ID}, #his-chatbot-float-panel, #his-chatbot-bubble, table, [role="tablist"]`)) return;
      if (!isVisible(el)) return;
      const text = cleanLabel(el.textContent);
      if (text !== wanted && !(text.startsWith(wanted) && text.length <= wanted.length + 4)) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < 60 || rect.width > 420) return;
      found.push({ el, parent: hasSubmenu(el), area: rect.width*rect.height, left: rect.left, top: rect.top });
    });
    const filtered = found.filter((c)=> wantParent ? c.parent : !c.parent);
    const list = filtered.length ? filtered : found;
    list.sort((a,b)=>(a.left-b.left)||(a.area-b.area)||(a.top-b.top));
    return list[0]?.el || null;
  }
  function chooseCandidate(candidates, path, index, route) {
    let list = candidates;
    if (!list.length) return null;
    const duplicate = path.filter((i) => normalize(i) === normalize(path[index])).length > 1;
    if (index < path.length - 1) {
      const parents = list.filter((c) => hasSubmenu(c.el));
      if (parents.length) list = parents;
      else if (duplicate || list.length > 1) return null; // không chắc là menu cha: dừng, không đoán
    } else {
      const leaves = list.filter((c) => !hasSubmenu(c.el));
      if (leaves.length) list = leaves;
      else if (duplicate) return null;
      if (route) {
        const byRoute = list.filter((c) => {
          const href = c.el.getAttribute?.('href') || c.el.querySelector?.('a[href]')?.getAttribute('href') || '';
          try { return new URL(href, window.location.href).pathname.replace(/\/$/, '') === route.replace(/\/$/, ''); }
          catch (error) { return false; }
        });
        if (byRoute.length) list = byRoute;
      }
    }
    if (list.length === 1) return list[0].el;
    if (index === 0) { // menu cấp 1 trên thanh ngang: lấy mục trên cùng, trái nhất
      const sorted = [...list].sort((a,b)=>{const ra=a.el.getBoundingClientRect(),rb=b.el.getBoundingClientRect();return (ra.top-rb.top)||(ra.left-rb.left);});
      if (sorted[0].el.getBoundingClientRect().top < 200) return sorted[0].el;
    }
    return null; // còn mơ hồ thì dừng tại cấp này
  }
  function findSubmenu(parent, snapshot, label) {
    const dom = submenuDom(parent);
    if (dom) return dom;
    // Menu con tách rời (overlay): chỉ nhận container MỚI hiện sau khi
    // mở đúng menu cha này, không chứa menu cha và chứa mục cần tìm.
    const fresh = visibleContainers().filter((c) => !(snapshot && snapshot.has(c))
      && !c.contains(parent) && menuCandidates(c, label).length);
    return fresh.length === 1 ? fresh[0] : null;
  }
  async function resolveStep(ctx, index, token, timeoutMs = 4000) {
    const cached = ctx.resolved[index];
    if (cached?.isConnected && isVisible(cached)) return cached;
    const started = Date.now(); let lastHover = 0;
    while (!token?.cancelled) {
      let el = null;
      if (index === 0) {
        el = chooseCandidate(menuCandidates(document, ctx.path[0], true), ctx.path, 0, ctx.route) || topMenuFallback(ctx.path[0]);
      } else {
        const parent = ctx.resolved[index - 1];
        if (!parent?.isConnected) return null;
        if (Date.now() - lastHover > 450) { hoverElement(parent); lastHover = Date.now(); }
        let container = ctx.containers[index];
        if (!container?.isConnected) container = findSubmenu(parent, ctx.snapshots[index - 1], ctx.path[index]);
        if (container && isVisible(container)) {
          ctx.containers[index] = container;
          el = chooseCandidate(menuCandidates(container, ctx.path[index]), ctx.path, index, ctx.route);
        }
      }
      if (!el && index > 0) el = submenuFallback(ctx.path[index], index < ctx.path.length - 1);
      if (el) { ctx.resolved[index] = el; return el; }
      if (Date.now() - started >= timeoutMs) return null;
      await wait(100);
    }
    return null;
  }
  function keepMenuOpen(ctx, index) {
    if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; }
    if (index < 1) return;
    // Giữ chuỗi menu cha mở trong lúc chỉ/bấm menu con.
    navKeepTimer = setInterval(() => ctx.resolved.slice(0, index).forEach(hoverElement), 500);
  }


  // Đóng cây menu sau khi tới form: dừng vòng hover giữ menu mở,
  // nhả hover/focus khỏi các menu cha và bấm ra vùng trống của trang.
  // Không bấm vào nút nghiệp vụ nào.
  function closeMenus(resolved) {
    if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; }
    const leave = (el) => {
      if (!el?.isConnected) return;
      const rect = el.getBoundingClientRect();
      const opts = { bubbles: true, cancelable: true, view: window,
        clientX: rect.left + rect.width / 2, clientY: Math.max(5, rect.top - 5) };
      for (const type of ['pointerout', 'pointerleave', 'mouseout', 'mouseleave']) {
        const Ctor = type.startsWith('pointer') && window.PointerEvent ? PointerEvent : MouseEvent;
        try { el.dispatchEvent(new Ctor(type, opts)); } catch (error) { /* bỏ qua */ }
      }
      try { el.blur?.(); } catch (error) { /* bỏ qua */ }
    };
    (resolved || []).slice().reverse().forEach(leave);
    try { document.activeElement?.blur?.(); } catch (error) { /* bỏ qua */ }
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    document.dispatchEvent(new KeyboardEvent('keyup', { key: 'Escape', bubbles: true }));
    const x = Math.max(5, window.innerWidth - 30);
    for (const type of ['pointerdown', 'mousedown', 'pointerup', 'mouseup']) {
      const Ctor = type.startsWith('pointer') && window.PointerEvent ? PointerEvent : MouseEvent;
      document.body.dispatchEvent(new Ctor(type, { bubbles: true, cancelable: true, view: window, clientX: x, clientY: 5 }));
    }
    // Nhắc lại sau khi form ổn định, phòng menu mở lại do hover còn sót.
    setTimeout(() => {
      (resolved || []).slice().reverse().forEach(leave);
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    }, 600);
  }

  async function showStep() {
    if (!state) return;
    const { path, index } = state;
    if (index >= path.length) {
      reportProgress(path.length, 'done');
      clearHighlight();
      showBadge('<b>Đã tới chức năng cần mở.</b>'); setTimeout(() => document.getElementById(BADGE_ID)?.remove(), 1500);
      closeMenus(state.resolved);
      setTimeout(() => window.dispatchEvent(new CustomEvent('his-chatbot-highlight-form-now')), 700);
      state.waitingFor = null;
      return;
    }
    const label = path[index];
    const el = await resolveStep(state, index, null, index === 0 ? 600 : 2500);
    clearHighlight();
    if (!el) {
      reportProgress(index, 'error');
      showBadge(`<b>Bước ${index + 1}/${path.length}:</b> chưa thấy chắc chắn “${escapeHtml(displayLabel(path, index))}”`
        + (index ? ' trong menu con vừa mở. Tôi dừng tại đây, không bấm đoán.' : ' trên thanh menu. Có thể menu đang thu gọn hoặc tài khoản chưa được cấp quyền.')
        + '<button type="button">Đóng</button>');
      state.waitingFor = null;
      return false;
    }
    el.classList.add('his-chatbot-highlight-target');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
    showIcon(el);
    state.waitingFor = el;
    state.snapshots[index] = new Set(visibleContainers());
    keepMenuOpen(state, index);
    reportProgress(index, 'current');
    const last = index === path.length - 1;
    showBadge(`<b>Bước ${index + 1}/${path.length}:</b> ${last || index === 0 ? 'bấm' : 'đưa chuột vào'} “${escapeHtml(displayLabel(path, index))}” đang sáng`
      + `${last ? (index ? ' trong menu con để mở chức năng.' : ' để mở chức năng.') : (index === 0 ? ' để mở menu.' : ' để mở menu con bên phải.')}`
      + '<button type="button">Dừng chỉ đường</button>');
    return true;
  }

  document.addEventListener('click', (event) => {
    if (!state || !state.waitingFor) return;
    if (event.target.closest(`#${BADGE_ID}`)) return;
    if (state.waitingFor.contains(event.target) || event.target === state.waitingFor) {
      state.index += 1;
      state.waitingFor = null;
      // Let the menu expand / page navigate before looking for the next label.
      setTimeout(showStep, 500);
    }
  }, true);
  // Menu cha mở bằng hover: người dùng đưa chuột vào mục đang sáng
  // thì sang cấp menu con, không bắt phải bấm menu cha.
  let hoverAdvanceTimer = null;
  document.addEventListener('mouseover', (event) => {
    if (!state?.waitingFor || state.index < 1 || state.index >= state.path.length - 1) return;
    const target = state.waitingFor;
    if (!(target.contains(event.target) || event.target === target) || !hasSubmenu(target)) return;
    clearTimeout(hoverAdvanceTimer);
    hoverAdvanceTimer = setTimeout(() => {
      if (!state || state.waitingFor !== target) return;
      state.index += 1; state.waitingFor = null; showStep();
    }, 400);
  }, true);


  // Tự mở chức năng bằng cách click lần lượt từng cấp menu trong cùng
  // phiên (mở thẳng route bằng URL thường bị HIS báo không cấp quyền).
  // Nhịp Tự mở: hiện Highlight + tam giác trước khi bấm để người dùng
  // kịp thấy, bấm, rồi chờ menu ổn định. Vừa = 450 + 200 ms/cấp
  // (người dùng thử v1.3.0 thấy 750 + 400 ms còn chậm).
  const NAV_PACE = {
    slow: { showMs: 750, settleMs: 400 },
    normal: { showMs: 450, settleMs: 200 },
    fast: { showMs: 250, settleMs: 120 },
  };
  async function openByMenu(path, speed, navId, route) {
    activeNav = { navId, path, index: 0, finished: false };
    const pace = NAV_PACE[speed] || NAV_PACE.normal;
    const token = { cancelled: false };
    autoNav = token;
    const ctx = { path, route, resolved: [], containers: [], snapshots: [] };
    try {
      for (let index = 0; index < path.length; index += 1) {
        let el = await resolveStep(ctx, index, token, index === 0 ? 600 : 4000);
        if (!el && index === 0 && !token.cancelled) {
          const overflow = [...document.querySelectorAll('button, [role="button"]')]
            .find((item) => isVisible(item) && item.closest(NAV_SCOPE)
              && ['⋮', '…', '...'].includes((item.textContent || '').trim()));
          if (overflow) { overflow.click(); el = await resolveStep(ctx, index, token); }
        }
        if (token.cancelled) return { ok: false, stopped: true };
        if (!el) { reportProgress(index, 'error'); clearHighlight(); return { ok: false, failedStep: index + 1, label: path[index] }; }
        clearHighlight();
        el.classList.add('his-chatbot-highlight-target');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ block: 'center', behavior: reduced ? 'auto' : 'smooth' });
        showIcon(el);
        reportProgress(index, 'current');
        ctx.snapshots[index] = new Set(visibleContainers());
        keepMenuOpen(ctx, index);
        showBadge(`<b>Bước ${index + 1}/${path.length}:</b> sắp ${index < path.length - 1 ? 'mở' : 'bấm'} “${escapeHtml(displayLabel(path, index))}”`
          + '<button type="button">Dừng điều hướng</button>');
        await wait(pace.showMs);
        if (token.cancelled) return { ok: false, stopped: true };
        hoverElement(el);
        if (index < path.length - 1) {
          // Menu cha thường mở menu con bằng hover; chỉ bấm khi hover
          // chưa làm menu con hiện (bấm menu cha có thể đóng/điều hướng).
          const opened = await resolveStep(ctx, index + 1, token, 800);
          if (!opened && !token.cancelled) el.click();
        } else el.click();
        await wait(pace.settleMs);
        if (token.cancelled) return { ok: false, stopped: true };
      }
      if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; }
      reportProgress(path.length, 'done');
      clearHighlight();
      showBadge('<b>Đã tới chức năng cần mở.</b>'); setTimeout(() => document.getElementById(BADGE_ID)?.remove(), 1500);
      closeMenus(ctx.resolved);
      setTimeout(() => window.dispatchEvent(new CustomEvent('his-chatbot-highlight-form-now')), 700);
      return { ok: true, steps: path.length, pace };
    } finally { if (autoNav === token) autoNav = null; if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; } }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-open-menu') return false;
    const path = Array.isArray(message.path)
      ? message.path.map((item) => String(item).trim()).filter(Boolean)
      : [];
    if (!path.length) { sendResponse({ ok: false, error: 'empty-path' }); return false; }
    stop();
    openByMenu(path, message.speed, message.navId, message.route).then(sendResponse).catch(() => sendResponse({ ok: false }));
    return true; // async response
  });

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-highlight') return false;
    const path = Array.isArray(message.path)
      ? message.path.map((item) => String(item).trim()).filter(Boolean)
      : [];
    if (!path.length) {
      sendResponse({ ok: false, error: 'empty-path' });
      return false;
    }
    activeNav = { navId: message.navId, path, index: 0, finished: false };
    state = { path, route: message.route, index: 0, waitingFor: null, resolved: [], containers: [], snapshots: [] };
    showStep().then((found) => sendResponse({ ok: true, found, label: path[0], steps: path.length }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  });
})();

// ---- Popup watcher: error / notification popups on VNPT HIS ----
// DEFAULT OFF. Only after the user turns it on does it watch for
// popups, scrub obvious identifiers, and forward the text to the Side
// Panel locally. It never calls AI; the panel requires a manual
// preview + confirmation before any AI request.
(() => {
  if (window.__hisChatbotPopupWatcherInstalled) return;
  window.__hisChatbotPopupWatcherInstalled = true;

  let enabled = false;
  let observer = null;
  const setEnabled = (value) => {
    enabled = value === true;
    if (enabled && document.body && !observer) {
      observer = new MutationObserver(schedule);
      observer.observe(document.body, { childList: true, subtree: true });
      schedule();
    } else if (!enabled && observer) {
      observer.disconnect(); observer = null; seen.clear();
    }
  };
  try {
    chrome.storage?.local.get('hisChatbotWatchPopups', (items) => {
      setEnabled(Boolean(items && items.hisChatbotWatchPopups === true));
    });
    chrome.storage?.onChanged.addListener((changes) => {
      if (changes.hisChatbotWatchPopups) setEnabled(changes.hisChatbotWatchPopups.newValue === true);
    });
  } catch (error) { /* stays off */ }

  const SELECTORS = [
    '[role="dialog"]', '[role="alertdialog"]', '[role="alert"]',
    'mat-dialog-container', '.cdk-overlay-pane', '.swal2-popup',
    '.ant-modal', '.ant-notification', '.ant-message',
    '[class*="dialog"]', '[class*="modal"]', '[class*="popup"]',
    '[class*="toast"]', '[class*="notification"]', '[class*="snackbar"]',
  ].join(',');
  const seen = new Map();

  const scrub = (text) => String(text || '')
    .replace(/\s+/g, ' ').trim()
    .replace(/\b\d[\d .-]{7,}\d\b/g, '[số đã ẩn]')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]')
    .slice(0, 600);

  const classify = (text) => {
    const t = text.toLocaleLowerCase('vi-VN')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    if (/(loi|that bai|khong the|khong duoc|error|failed|exception)/.test(t)) return 'error';
    if (/(canh bao|chu y|warning|luu y)/.test(t)) return 'warning';
    if (/(xac nhan|ban co muon|ban co chac|dong y khong)/.test(t)) return 'confirm';
    if (/(thanh cong|da luu|da gui|hoan thanh)/.test(t)) return 'success';
    if (/(thong bao|thong tin)/.test(t)) return 'info';
    return null;
  };

  function visible(el) {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 40 && rect.height > 20
      && style.display !== 'none' && style.visibility !== 'hidden'
      && Number(style.opacity || 1) > 0;
  }

  function scan() {
    if (!enabled || !document.body) return;
    const now = Date.now();
    for (const el of document.querySelectorAll(SELECTORS)) {
      if (el.closest('#his-chatbot-highlight-badge')) continue;
      if (!visible(el)) continue;
      const text = scrub(el.innerText || el.textContent || '');
      if (text.length < 8 || text.length > 600) continue;
      const kind = classify(text);
      if (!kind) continue;
      // Prefer the smallest matching element to avoid duplicate parents.
      if ([...el.querySelectorAll(SELECTORS)].some((child) => visible(child)
        && scrub(child.innerText || child.textContent || '').length >= 8)) continue;
      const last = seen.get(text) || 0;
      if (now - last < 30000) continue;
      seen.set(text, now);
      try {
        // No route/title/username attached: popup text only.
        chrome.runtime.sendMessage({ type: 'his-chatbot-popup', kind, text });
      } catch (error) { /* side panel may be closed */ }
    }
    for (const [text, at] of seen) if (now - at > 120000) seen.delete(text);
  }

  let timer = null;
  const schedule = () => { clearTimeout(timer); timer = setTimeout(scan, 600); };
  chrome.runtime.onMessage.addListener((message) => {
    if (message && message.type === 'his-chatbot-scan-popups' && enabled) {
      seen.clear();
      scan();
    }
    return false;
  });
})();

// ---- Floating chat bubble on the HIS page ----
// Bottom-right robot button; clicking toggles the chatbot panel
// (same sidepanel.html in an iframe) over the page. Side Panel via
// the toolbar icon keeps working as before.
(() => {
  if (window.__hisChatbotBubbleInstalled) return;
  window.__hisChatbotBubbleInstalled = true;

  function install() {
    if (!document.body || document.getElementById('his-chatbot-bubble')) return;
    const bubble = document.createElement('button');
    bubble.id = 'his-chatbot-bubble';
    bubble.type = 'button';
    bubble.title = 'His 4.0 Chatbot — hướng dẫn sử dụng VNPT HIS';
    bubble.setAttribute('aria-label', 'Mở His 4.0 Chatbot');
    bubble.innerHTML = `<img src="${chrome.runtime.getURL('icon128.png')}" alt="" width="128" height="128">`;
    bubble.style.cssText = [
      'position:fixed', 'right:14px', 'bottom:14px', 'width:46px', 'height:46px',
      'border-radius:50%', 'border:2px solid #0b5cad', 'background:#fff',
      'box-shadow:0 6px 18px rgba(0,0,0,.28)', 'cursor:pointer', 'padding:4px',
      'z-index:2147483645',
    ].join(';');
    const img = bubble.querySelector('img');
    img.style.cssText = 'width:100%;height:100%;object-fit:contain;border-radius:50%;pointer-events:none';

    const panel = document.createElement('div');
    panel.id = 'his-chatbot-float-panel';
    panel.style.cssText = [
      'position:fixed', 'right:14px', 'bottom:68px', 'width:min(340px,90vw)',
      'height:min(500px,72vh)', 'background:#fff', 'border:1px solid #b9c6d3',
      'border-radius:14px', 'box-shadow:0 12px 36px rgba(0,0,0,.32)',
      'z-index:2147483645', 'display:none', 'overflow:hidden',
    ].join(';');
    const frame = document.createElement('iframe');
    frame.src = chrome.runtime.getURL('sidepanel.html?embed=1');
    frame.style.cssText = 'width:100%;height:100%;border:0';
    frame.title = 'His 4.0 Chatbot';
    panel.appendChild(frame);

    // Compact + auto-hide: the bubble shrinks/fades when idle or when
    // the user is operating the HIS page, and the panel closes itself
    // as soon as the user clicks/types on the HIS function area.
    bubble.style.transition = 'width .25s ease, height .25s ease, opacity .25s ease, right .25s ease';
    panel.style.transition = 'opacity .2s ease';
    let idleTimer = null;
    const setMini = (mini) => {
      bubble.style.width = mini ? '34px' : '46px';
      bubble.style.height = mini ? '34px' : '46px';
      bubble.style.opacity = mini ? '0.55' : '1';
      bubble.style.right = mini ? '6px' : '14px';
    };
    const scheduleMini = () => {
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => { if (panel.style.display === 'none') setMini(true); }, 3500);
    };
    bubble.addEventListener('mouseenter', () => { clearTimeout(idleTimer); setMini(false); });
    bubble.addEventListener('mouseleave', scheduleMini);
    const closePanel = () => { panel.style.display = 'none'; scheduleMini(); };
    document.addEventListener('mousedown', (event) => {
      if (panel.style.display !== 'none'
          && !panel.contains(event.target) && !bubble.contains(event.target)) closePanel();
      if (!bubble.contains(event.target)) setMini(true);
    }, true);
    document.addEventListener('focusin', (event) => {
      if (panel.style.display !== 'none' && !panel.contains(event.target)) closePanel();
    }, true);
    bubble.addEventListener('click', () => {
      const open = panel.style.display !== 'none';
      panel.style.display = open ? 'none' : 'block';
      setMini(false);
      if (!open) {
        try {
          chrome.runtime.sendMessage({ type: 'his-chatbot-float-opened' });
        } catch (error) { /* ignore */ }
      } else scheduleMini();
    });
    scheduleMini();
    document.body.appendChild(panel);
    document.body.appendChild(bubble);
  }
  if (document.body) install();
  else document.addEventListener('DOMContentLoaded', install);
})();

// ---- Screen Intelligence: structure counts only ----
// Counts forms/inputs/buttons/tables and reports module + scrubbed
// URL. Never reads field values or patient record content.
(() => {
  if (window.__hisChatbotScreenIntelInstalled) return;
  window.__hisChatbotScreenIntelInstalled = true;
  const visibleCount = (selector) => [...document.querySelectorAll(selector)]
    .filter((el) => {
      const rect = el.getBoundingClientRect();
      const style = window.getComputedStyle(el);
      return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
    }).length;
  const moduleName = () => {
    const active = document.querySelector(
      '[class*="active"] > a, a[class*="active"], [aria-current="page"], .mat-mdc-tab.mdc-tab--active, [class*="breadcrumb"] li:last-child');
    const text = (active?.innerText || active?.textContent || '').replace(/\s+/g, ' ').trim();
    if (text && text.length <= 80) return text;
    return (document.title || '').replace(/\s+/g, ' ').trim().slice(0, 80) || 'Chưa nhận diện';
  };

  // Patient status icons: count colored dots/flags only, no patient data.
  const patientStatuses = () => {
    const counts = { choKham: 0, dangKham: 0, ketThucKham: 0, chuaCls: 0, dangCls: 0, daCls: 0, uuTien: 0, capCuu: 0 };
    const legend = /Chờ khám|Đang khám|Kết thúc khám|Chưa thực hiện CLS|Đang thực hiện CLS|Đã thực hiện CLS/.test(document.body.innerText || '');
    const rows = document.querySelectorAll('table tbody tr, [role="row"]');
    rows.forEach((row) => {
      const text = row.innerText || '';
      if (/BN ưu tiên/i.test(text)) counts.uuTien += 1;
      if (/BN cấp cứu/i.test(text)) counts.capCuu += 1;
      row.querySelectorAll('span, i, svg, [class*="icon"], [class*="flag"], [class*="dot"], [class*="status"]').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (!rect.width || rect.width > 28 || !rect.height || rect.height > 28) return;
        const st = window.getComputedStyle(el);
        const color = (st.color + ' ' + st.backgroundColor + ' ' + (el.getAttribute('fill') || '')).toLowerCase();
        const cls = (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').toLowerCase();
        const title = (el.getAttribute('title') || '').toLowerCase();
        const isFlag = /flag|cls/.test(cls + title);
        const rgb = color.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        let kind = '';
        if (/red|#f00|#ff0000/.test(color)) kind = 'red';
        else if (/orange|#fa8c16|#ff7a00|#f5a623/.test(color)) kind = 'orange';
        else if (/green|#52c41a|#00a651/.test(color)) kind = 'green';
        else if (rgb) { const [r,g,b]=rgb.slice(1).map(Number); if (r>180&&g<110&&b<110) kind='red'; else if (r>200&&g>90&&g<190&&b<110) kind='orange'; else if (g>130&&r<170&&b<170) kind='green'; }
        if (!kind) return;
        if (isFlag) counts[kind==='red'?'chuaCls':kind==='orange'?'dangCls':'daCls'] += 1;
        else counts[kind==='red'?'choKham':kind==='orange'?'dangKham':'ketThucKham'] += 1;
      });
    });
    return { legend, counts };
  };
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-analyze-screen') return false;
    const started = performance.now();
    const url = new URL(location.href);
    const data = {
      module: moduleName(),
      route: url.pathname,
      title: (document.title || '').replace(/\s+/g, ' ').trim().slice(0, 100),
      url: url.origin + url.pathname, // query/hash stripped (may hold IDs)
      forms: visibleCount('form'),
      inputs: visibleCount('input, select, textarea, [contenteditable="true"]'),
      buttons: visibleCount('button, [role="button"], input[type="button"], input[type="submit"]'),
      tables: visibleCount('table, [role="table"], [role="grid"]'),
      patientStatuses: patientStatuses(),
      elapsedMs: Math.round(performance.now() - started),
      at: new Date().toLocaleTimeString('vi-VN'),
    };
    sendResponse({ ok: true, data });
    return false;
  });
})();

// ---- Form field guide: labels only, never values ----
// Lists visible field labels (with required markers) and button labels
// so the chatbox can guide data entry on the current form.
(() => {
  if (window.__hisChatbotFormScanInstalled) return;
  window.__hisChatbotFormScanInstalled = true;
  const visible = (el) => {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  };
  const cleanText = (value) => String(value || '').replace(/\s+/g, ' ').trim().slice(0, 80);
  function fieldLabel(el) {
    if (el.id) {
      const label = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (label && cleanText(label.textContent)) return cleanText(label.textContent);
    }
    const aria = cleanText(el.getAttribute('aria-label'));
    if (aria) return aria;
    const wrap = el.closest('label, .mat-mdc-form-field, mat-form-field, .form-group, [class*="form-item"], [class*="field"]');
    if (wrap) {
      const labelEl = wrap.querySelector('label, mat-label, .mat-mdc-floating-label, [class*="label"]');
      if (labelEl && cleanText(labelEl.textContent)) return cleanText(labelEl.textContent);
    }
    const placeholder = cleanText(el.getAttribute('placeholder'));
    if (placeholder) return placeholder;
    return '';
  }
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-scan-form') return false;
    const fields = [];
    const seen = new Set();
    document.querySelectorAll('input, select, textarea, [contenteditable="true"]').forEach((el) => {
      if (!visible(el)) return;
      const type = (el.getAttribute('type') || '').toLowerCase();
      if (['hidden', 'button', 'submit', 'file', 'checkbox', 'radio', 'password'].includes(type)) return;
      const label = fieldLabel(el);
      if (!label || seen.has(label)) return;
      seen.add(label);
      const required = el.required || el.getAttribute('aria-required') === 'true' || label.includes('*');
      fields.push({ label: label.replace(/\*+$/, '').trim(), required: Boolean(required) });
    });
    const buttons = [];
    document.querySelectorAll('button, [role="button"], input[type="button"], input[type="submit"]').forEach((el) => {
      if (!visible(el)) return;
      const text = cleanText(el.textContent || el.value);
      if (text && text.length <= 40 && !buttons.includes(text)) buttons.push(text);
    });
    sendResponse({
      ok: true,
      data: {
        route: location.pathname,
        title: cleanText(document.title),
        fields: fields.slice(0, 40),
        buttons: buttons.slice(0, 20),
      },
    });
    return false;
  });
})();

// ---- On-demand error context (narrow allowlist) ----
// Runs ONLY when the user sends an error-classified chat message.
// Reads visible popup/alert/toast text, visible validation messages
// and invalid field LABELS, plus module and a cleaned route. A focusin
// listener keeps only the scrubbed LABEL of the last input field in page
// memory (clicking the side panel can drop focus); never its value or
// caret position. Never reads form values, table rows, cookies, storage
// or tokens.
(() => {
  if (window.__hisChatbotErrorContextInstalled) return;
  window.__hisChatbotErrorContextInstalled = true;
  const visible = (el) => {
    const r = el.getBoundingClientRect(); const st = window.getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden';
  };
  const noAccent = (v) => String(v || '').toLocaleLowerCase('vi-VN')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const scrub = (input) => String(input || '').replace(/\s+/g, ' ').trim()
    .replace(/\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|(?:api[_ -]?key|access[_ -]?token|token|mật khẩu|mat khau|password)\s*[:=]\s*\S+)/gi, '[đã ẩn bí mật]')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]')
    .replace(/(họ\s*(?:và\s*)?tên|tên bệnh nhân|bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận|điều trị)\s*[:\-]\s*[^,;|\n]+/gi, '$1: [đã ẩn]')
    .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/g, '[ngày đã ẩn]')
    .replace(/\b\d[\d .-]{6,}\d\b/g, '[số đã ẩn]')
    .replace(/\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]')
    .slice(0, 400);
  const isErrorText = (t) => /(loi|canh bao|that bai|khong the|khong duoc|khong [a-z ]{0,20}duoc|mat ket noi|bi chan|trung|het han|khong hop le|thieu|bat buoc|error|failed|exception|warning)/.test(noAccent(t));
  const POPUPS = '[role="alertdialog"],[role="alert"],mat-dialog-container,.swal2-popup,.ant-modal,.ant-notification,.ant-message,[class*="toast"],[class*="notification"],[class*="snackbar"]';
  const VALIDATION = 'mat-error,.ant-form-item-explain-error,[class*="error-message"],[class*="validation-error"],[class*="invalid-feedback"]';
  function labelFor(el) {
    if (el.id) {
      const l = document.querySelector(`label[for="${CSS.escape(el.id)}"]`);
      if (l) return scrub(l.textContent).slice(0, 80);
    }
    const aria = el.getAttribute('aria-label');
    if (aria) return scrub(aria).slice(0, 80);
    const wrap = el.closest('label, mat-form-field, .form-group, [class*="form-item"], [class*="field"]');
    const l = wrap?.querySelector('label, mat-label, [class*="label"]');
    return l ? scrub(l.textContent).slice(0, 80) : '';
  }
  function fieldInfo(el) {
    if (!el || !el.tagName) return null;
    const tag = el.tagName.toLowerCase();
    const type = (el.getAttribute?.('type') || '').toLowerCase();
    const editable = el.isContentEditable || el.getAttribute?.('contenteditable') === 'true';
    if (!['input', 'select', 'textarea'].includes(tag) && !editable) return null;
    if (['password', 'hidden', 'button', 'submit', 'file', 'checkbox', 'radio', 'image', 'reset'].includes(type)) return null;
    const rawLabel = labelFor(el);
    const label = rawLabel.replace(/\*+$/, '').trim();
    if (!label) return null;
    return {
      label,
      required: Boolean(el.required || el.getAttribute?.('aria-required') === 'true' || rawLabel.includes('*')),
      kind: tag === 'select' ? 'ô chọn' : tag === 'textarea' ? 'ô văn bản dài' : 'ô nhập',
    };
  }
  let lastFocusedField = null;
  document.addEventListener('focusin', (event) => {
    const field = fieldInfo(event.target);
    if (field) lastFocusedField = field;
  }, true);
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-read-error-context') return false;
    const popups = [];
    document.querySelectorAll(POPUPS).forEach((el) => {
      if (!visible(el) || el.closest('#his-chatbot-highlight-badge, table, [role="grid"]')) return;
      if ([...el.querySelectorAll(POPUPS)].some((c) => visible(c))) return;
      const text = scrub(el.innerText || el.textContent || '');
      if (text.length >= 8 && isErrorText(text) && !popups.includes(text)) popups.push(text);
    });
    const validation = [];
    document.querySelectorAll(VALIDATION).forEach((el) => {
      if (!visible(el)) return;
      const text = scrub(el.innerText || el.textContent || '');
      if (text && text.length <= 200 && !validation.includes(text)) validation.push(text);
    });
    const invalidLabels = [];
    document.querySelectorAll('[aria-invalid="true"], input.ng-invalid.ng-touched, select.ng-invalid.ng-touched, textarea.ng-invalid.ng-touched').forEach((el) => {
      if (!visible(el)) return;
      const label = labelFor(el);
      if (label && !invalidLabels.includes(label)) invalidLabels.push(label);
    });
    const active = document.querySelector('[aria-current="page"], [class*="breadcrumb"] li:last-child');
    const module = scrub(active?.textContent || '').slice(0, 80);
    const route = location.pathname.split('/').map((seg) =>
      (/^\d+$/.test(seg) || (seg.length >= 12 && /\d/.test(seg))) ? ':id' : seg).join('/');
    const currentField = fieldInfo(document.activeElement);
    const focusedField = currentField ? { ...currentField, current: true }
      : lastFocusedField ? { ...lastFocusedField, current: false } : null;
    sendResponse({ ok: true, data: { popups: popups.slice(0, 3), validation: validation.slice(0, 5),
      invalidLabels: invalidLabels.slice(0, 8), module, route, focusedField } });
    return false;
  });
})();

// ---- Form highlight (no "!"): required empty fields, clears when filled ----
(() => {
  if (window.__hisChatbotFormHighlightInstalled) return;
  window.__hisChatbotFormHighlightInstalled = true;
  const style = document.createElement('style');
  style.textContent = `.his-form-highlight{outline:3px solid #f5c400!important;outline-offset:1px!important;box-shadow:0 0 0 5px rgba(245,196,0,.35)!important;background:rgba(255,235,150,.35)!important;border-radius:6px!important}
  .his-form-next{outline:3px solid #f5c400!important;outline-offset:0!important;box-shadow:0 0 0 4px rgba(245,196,0,.35)!important;border-radius:6px!important}`;
  document.documentElement.appendChild(style);
  const visible=(el)=>{const r=el.getBoundingClientRect(),st=getComputedStyle(el);return r.width>0&&r.height>0&&st.display!=='none'&&st.visibility!=='hidden';};
  const labelOf=(el)=>{const w=el.closest('label,.form-group,[class*="form-item"],[class*="field"],oh-form-item');return (w?.innerText||el.getAttribute('aria-label')||el.placeholder||'');};
  const isRequired=(el)=> el.required||el.getAttribute('aria-required')==='true'||labelOf(el).includes('*');
  const isEmpty=(el)=> !String(el.value||'').trim();
  function showSaveWarning(btn){
    let icon=document.getElementById('his-save-warning');
    if(!icon){icon=document.createElement('div');icon.id='his-save-warning';icon.innerHTML='<svg viewBox="0 0 48 44" width="36" height="33"><path d="M24 4.5 44 39.5H4Z" fill="#ffc400" stroke="#111" stroke-width="4.5" stroke-linejoin="round"/><path d="M21.4 15h5.2l-.7 13h-3.8Z" fill="#111"/><circle cx="24" cy="33.6" r="2.7" fill="#111"/></svg>';icon.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))';document.body.appendChild(icon);}
    const r=btn.getBoundingClientRect(); icon.style.left=Math.round(r.right-26)+'px'; icon.style.top=Math.round(Math.max(4,r.top-28))+'px';
  }
  function refresh(){
    let remaining=0;
    document.querySelectorAll('input,select,textarea').forEach((el)=>{
      if(['hidden','button','submit','file','checkbox','radio','password'].includes((el.type||'').toLowerCase()))return;
      const need=visible(el)&&isRequired(el)&&isEmpty(el);
      el.classList.toggle('his-form-highlight',need);
      if(need)remaining++;
    });
    document.querySelectorAll('button,[role="button"]').forEach((b)=>{
      const t=(b.innerText||b.textContent||'').trim();
      const isSave = /^(Lưu|Luu)(\s|\(|$)/.test(t) && visible(b);
      b.classList.toggle('his-form-next', isSave);
      if (isSave) showSaveWarning(b);
    });
    return remaining;
  }
  document.addEventListener('input',()=>setTimeout(refresh,50),true);
  document.addEventListener('change',()=>setTimeout(refresh,50),true);
  window.addEventListener('his-chatbot-highlight-form-now',()=>setTimeout(refresh,300));
  chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{
    if(!message||message.type!=='his-chatbot-highlight-form')return false;
    setTimeout(()=>sendResponse({ok:true,remaining:refresh()}),600);
    return true;
  });
})();
