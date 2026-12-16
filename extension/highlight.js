// His 4.0 Chatbot — step-by-step menu highlight on VNPT HIS pages.
// Highlights menu labels with a warning-triangle overlay. Auto-open
// (only when the user explicitly selects it) clicks navigation items
// only. It never reads form values, cookies, passwords or tokens.
(() => {
  if (window.__hisChatbotHighlightInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotHighlightInstalled = '1.8.6-test-connect';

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
  let badgeTimer = null;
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

  function clearBadgeTimer() {
    if (badgeTimer) { clearTimeout(badgeTimer); badgeTimer = null; }
  }

  // Chi thanh thanh cong moi truyen autoDismissMs. Thanh loi/dang dieu
  // huong khong co hen gio, va moi lan hien thanh moi deu huy hen gio cu
  // de khong tat nham thong bao cua luot sau.
  function showBadge(html, autoDismissMs = 0) {
    clearBadgeTimer();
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
    if (autoDismissMs > 0) {
      badgeTimer = setTimeout(() => {
        badgeTimer = null;
        if (document.getElementById(BADGE_ID) === badge) badge.remove();
      }, autoDismissMs);
    }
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
    clearBadgeTimer();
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
  const MATERIAL_MENU_ICONS = /(arrow_drop_down|arrow_drop_up|expand_more|expand_less|keyboard_arrow_down|keyboard_arrow_right|chevron_right|chevron_left)/gi;
  const cleanLabel = (value) => normalize(String(value || '').replace(/[▸▾›»>⌄⌵▼▶]/g, ' ').replace(MATERIAL_MENU_ICONS, ' '));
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
      || /[▸›»▶▼▾⌄]/.test(el.textContent || '')
      || /(arrow_drop_down|expand_more|keyboard_arrow_down|keyboard_arrow_right|chevron_right)/i.test(el.textContent || '')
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
  // Cả Tự mở lẫn Highlight thủ công chỉ tìm trong NAV_SCOPE/đúng
  // container cha (1.9.4 P0-006 + hòa giải vòng 3): không fallback quét
  // toàn trang, nút nghiệp vụ trùng nhãn ngoài vùng điều hướng không
  // bao giờ là ứng viên. strict = đường Tự mở siết thêm: nhãn khớp
  // chính xác, một ứng viên, sai route/mơ hồ là dừng. Highlight thủ
  // công giữ phần nới cũ TRONG vùng điều hướng (nhãn gần đúng, ưu tiên
  // route) vì người dùng tự bấm mục sáng.
  function menuCandidates(root, label, topLevel = false, strict = false) {
    const wanted = cleanLabel(label);
    const byItem = new Map();
    for (const el of root.querySelectorAll('a, button, li, span, div, [role="menuitem"], [role="button"], [role="treeitem"]')) {
      if (el.closest(`#${BADGE_ID}, #${ICON_ID}, #his-chatbot-float-panel, #his-chatbot-bubble, [role="tablist"], [role="tab"], table, [role="grid"]`)) continue;
      if (!el.closest(NAV_SCOPE)) continue;
      if (!isVisible(el)) continue;
      const own = cleanLabel(ownText(el)); const full = cleanLabel(el.textContent);
      let score = 0;
      if (own === wanted) score = 100;
      else if (full === wanted) score = 90;
      else if (!strict && own.includes(wanted) && own.length <= wanted.length + 24) score = 60;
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

  // 'match' | 'mismatch' | 'unknown' (không có href dùng được, vd menu
  // Angular chỉ có click handler): Tự mở chỉ chặn khi CHỨNG MINH sai route.
  function routeState(el, route) {
    if (!route) return 'unknown';
    const href = el.getAttribute?.('href') || el.querySelector?.('a[href]')?.getAttribute('href') || '';
    if (!href || href === '#' || /^javascript:/i.test(href)) return 'unknown';
    let pathname = '';
    if (href.startsWith('#/')) pathname = href.slice(1).split('?')[0];
    else {
      try {
        const url = new URL(href, window.location.href);
        pathname = url.hash.startsWith('#/') ? url.hash.slice(1).split('?')[0] : url.pathname;
      } catch (error) { return 'unknown'; }
    }
    const a = pathname.replace(/\/$/, ''), b = String(route).replace(/\/$/, '');
    // HIS có thể khác tiền tố (/his/... so với /new/his/...): chỉ nhận khi
    // một bên là hậu tố nguyên segment của bên kia và phần chung đủ dài.
    const shorter = a.length <= b.length ? a : b;
    const suffixOk = a === b || (shorter.split('/').filter(Boolean).length >= 3
      && a.endsWith(shorter) && b.endsWith(shorter));
    return suffixOk ? 'match' : 'mismatch';
  }
  function chooseCandidate(candidates, path, index, route, strict = false) {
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
        if (strict) {
          // Lá có href sai route bị loại hẳn; còn ứng viên khớp route thì
          // chỉ giữ ứng viên khớp.
          list = list.filter((c) => routeState(c.el, route) !== 'mismatch');
          const byRoute = list.filter((c) => routeState(c.el, route) === 'match');
          if (byRoute.length) list = byRoute;
          if (!list.length) return null;
        } else {
          const byRoute = list.filter((c) => routeState(c.el, route) === 'match');
          if (byRoute.length) list = byRoute;
        }
      }
    }
    if (list.length === 1) return list[0].el;
    if (index === 0 && !strict) { // Highlight: menu cấp 1 lấy mục trên cùng, trái nhất; Tự mở mơ hồ là dừng
      const sorted = [...list].sort((a,b)=>{const ra=a.el.getBoundingClientRect(),rb=b.el.getBoundingClientRect();return (ra.top-rb.top)||(ra.left-rb.left);});
      if (sorted[0].el.getBoundingClientRect().top < 200) return sorted[0].el;
    }
    return null; // còn mơ hồ thì dừng tại cấp này
  }
  function findSubmenu(parent, snapshot, label, strict = false) {
    const dom = submenuDom(parent);
    if (dom && dom.closest(NAV_SCOPE)) return dom;
    if (dom) return null; // container của cha ngoài NAV_SCOPE: không đoán overlay khác (cả Tự mở lẫn thủ công)
    // Menu con tách rời (overlay): chỉ nhận container MỚI hiện sau khi
    // mở đúng menu cha này, không chứa menu cha và chứa mục cần tìm.
    const fresh = visibleContainers().filter((c) => !(snapshot && snapshot.has(c))
      && !c.contains(parent) && menuCandidates(c, label, false, strict).length);
    return fresh.length === 1 ? fresh[0] : null;
  }
  async function resolveStep(ctx, index, token, timeoutMs = 4000) {
    const cached = ctx.resolved[index];
    if (cached?.isConnected && isVisible(cached) && cached.closest(NAV_SCOPE)) return cached;
    const strict = Boolean(ctx.strictAuto);
    const started = Date.now(); let lastHover = 0;
    while (!token?.cancelled) {
      let el = null;
      if (index === 0) {
        el = chooseCandidate(menuCandidates(document, ctx.path[0], true, strict), ctx.path, 0, ctx.route, strict);
      } else {
        const parent = ctx.resolved[index - 1];
        if (!parent?.isConnected) return null;
        if (Date.now() - lastHover > 450) { hoverElement(parent); lastHover = Date.now(); }
        let container = ctx.containers[index];
        if (!container?.isConnected) container = findSubmenu(parent, ctx.snapshots[index - 1], ctx.path[index], strict);
        if (container && isVisible(container)) {
          ctx.containers[index] = container;
          el = chooseCandidate(menuCandidates(container, ctx.path[index], false, strict), ctx.path, index, ctx.route, strict);
        }
      }
      // P0-006 + hòa giải vòng 3: không đường nào có fallback quét
      // toàn trang. Không thấy trong NAV_SCOPE/container cha thì hết
      // thời gian chờ là dừng và nói rõ ở showStep/openByMenu.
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
      showBadge('<b>Đã tới chức năng cần mở.</b><button type="button">Đóng</button>', 2000);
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
  // Kiểm lại ngay trước .click() (P0-006): DOM có thể đã đổi trong lúc
  // chờ nhịp/hover. Phần tử phải còn trong NAV_SCOPE, đúng container cha,
  // nhãn chính xác, là ứng viên duy nhất khi tìm lại, và lá không sai route.
  function safeToClick(ctx, index, el) {
    if (!el?.isConnected || !isVisible(el) || !el.closest(NAV_SCOPE)) return false;
    if (el.closest(`#${BADGE_ID}, #${ICON_ID}, #his-chatbot-float-panel, #his-chatbot-bubble, [role="tablist"], [role="tab"], table, [role="grid"]`)) return false;
    const wanted = cleanLabel(ctx.path[index]);
    if (cleanLabel(ownText(el)) !== wanted && cleanLabel(el.textContent) !== wanted) return false;
    let root = document;
    if (index > 0) {
      root = ctx.containers[index];
      if (!root?.isConnected || !root.contains(el)) return false;
    } else if (el.closest(SUBMENU_LIKE)) return false;
    if (index === ctx.path.length - 1 && routeState(el, ctx.route) === 'mismatch') return false;
    return chooseCandidate(
      menuCandidates(root, ctx.path[index], index === 0, true),
      ctx.path, index, ctx.route, true) === el;
  }
  async function openByMenu(path, speed, navId, route) {
    activeNav = { navId, path, index: 0, finished: false };
    const pace = NAV_PACE[speed] || NAV_PACE.normal;
    const token = { cancelled: false };
    autoNav = token;
    const ctx = { path, route, resolved: [], containers: [], snapshots: [], strictAuto: true };
    try {
      for (let index = 0; index < path.length; index += 1) {
        let el = await resolveStep(ctx, index, token, index === 0 ? 600 : 4000);
        if (!el && index === 0 && !token.cancelled) {
          const overflows = [...document.querySelectorAll('button, [role="button"]')]
            .filter((item) => isVisible(item) && item.closest(NAV_SCOPE)
              && ['⋮', '…', '...'].includes((item.textContent || '').trim()));
          // Chỉ bấm nút thu gọn khi duy nhất trong vùng điều hướng.
          if (overflows.length === 1) { overflows[0].click(); el = await resolveStep(ctx, index, token); }
        }
        if (token.cancelled) return { ok: false, stopped: true };
        if (!el) {
          reportProgress(index, 'error');
          clearHighlight();
          showBadge(`<b>Bước ${index + 1}/${path.length}:</b> chưa thấy chắc chắn “${escapeHtml(displayLabel(path, index))}”`
            + '. Tôi dừng tại đây, không bấm đoán.<button type="button">Đóng</button>');
          return { ok: false, failedStep: index + 1, label: path[index] };
        }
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
        const failClick = () => {
          reportProgress(index, 'error');
          clearHighlight();
          showBadge(`<b>Bước ${index + 1}/${path.length}:</b> chưa thấy chắc chắn “${escapeHtml(displayLabel(path, index))}”`
            + '. Tôi dừng tại đây, không bấm đoán.<button type="button">Đóng</button>');
          return { ok: false, failedStep: index + 1, label: path[index] };
        };
        if (index < path.length - 1) {
          // Menu cha thường mở menu con bằng hover; chỉ bấm khi hover
          // chưa làm menu con hiện (bấm menu cha có thể đóng/điều hướng).
          const opened = await resolveStep(ctx, index + 1, token, 800);
          const containerOpen = ctx.containers[index + 1]?.isConnected
            && isVisible(ctx.containers[index + 1]);
          if (!opened && !containerOpen && !token.cancelled) {
            if (!safeToClick(ctx, index, el)) return failClick();
            el.click();
          }
          // Container đã mở nhưng cấp sau mơ hồ/sai route: không bấm cha,
          // vòng cấp sau sẽ dừng an toàn khi hết thời gian chờ.
        } else {
          if (!safeToClick(ctx, index, el)) return failClick();
          el.click();
        }
        await wait(pace.settleMs);
        if (token.cancelled) return { ok: false, stopped: true };
      }
      if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; }
      reportProgress(path.length, 'done');
      clearHighlight();
      showBadge('<b>Đã tới chức năng cần mở.</b><button type="button">Đóng</button>', 2000);
      closeMenus(ctx.resolved);
      setTimeout(() => window.dispatchEvent(new CustomEvent('his-chatbot-highlight-form-now')), 700);
      return { ok: true, steps: path.length, pace };
    } finally { if (autoNav === token) autoNav = null; if (navKeepTimer) { clearInterval(navKeepTimer); navKeepTimer = null; } }
  }

  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-ping') return false;
    let version = '';
    try { const m = chrome.runtime.getManifest(); version = m.version_name || m.version || ''; } catch (error) { /* ngoài extension */ }
    sendResponse({ ok: true, version });
    return false;
  });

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
    stop(); // huy auto-nav/timer cua phien truoc, tranh hai vong dieu huong chong nhau
    activeNav = { navId: message.navId, path, index: 0, finished: false };
    state = { path, route: message.route, index: 0, waitingFor: null, resolved: [], containers: [], snapshots: [] };
    showStep().then((found) => sendResponse({ ok: true, found, label: path[0], steps: path.length }))
      .catch(() => sendResponse({ ok: false }));
    return true;
  });
})();

// ---- Popup watcher: error / warning popups on VNPT HIS ----
// DEFAULT ON when no choice is saved; an explicit false in Settings is
// respected. It watches only a narrow popup/alert/toast/validation
// allowlist, scrubs obvious identifiers, and forwards the text to the
// Side Panel locally. It never calls AI or stores popup text.
(() => {
  if (window.__hisChatbotPopupWatcherInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotPopupWatcherInstalled = '1.8.6-test-connect';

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
      setEnabled(!items || items.hisChatbotWatchPopups !== false);
    });
    chrome.storage?.onChanged.addListener((changes) => {
      if (changes.hisChatbotWatchPopups) setEnabled(changes.hisChatbotWatchPopups.newValue !== false);
    });
  } catch (error) { /* storage unavailable; panel can retry on next open */ }

  const SELECTORS = [
    '[role="dialog"]', '[role="alertdialog"]', '[role="alert"]',
    'mat-dialog-container', '.cdk-overlay-pane', '.swal2-popup',
    '.ant-modal', '.ant-notification', '.ant-message',
    // Khong dung [class*="dialog"/"modal"/"popup"]: qua rong, de vot
    // ca khung noi dung nghiep vu. Chi role/component da biet + toast.
    '[class*="toast"]', '[class*="notification"]', '[class*="snackbar"]',
    'mat-error', '.ant-form-item-explain-error', '[class*="error-message"]',
    '[class*="validation-error"]', '[class*="invalid-feedback"]',
  ].join(',');
  const seen = new Map();

  const localScrub = (text) => String(text || '')
    .replace(/\s+/g, ' ').trim()
    .replace(/\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|(?:api[_ -]?key|access[_ -]?token|token|mật khẩu|mat khau|password)\s*[:=]\s*\S+)/gi, '[đã ẩn bí mật]')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]')
    .replace(/(họ\s*(?:và\s*)?tên|tên bệnh nhân|bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận|điều trị)\s*[:\-]\s*[^,;|\n]+/gi, '$1: [đã ẩn]')
    .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/g, '[ngày đã ẩn]')
    .replace(/\b\d[\d .-]{6,}\d\b/g, '[số đã ẩn]')
    .replace(/\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]')
    .slice(0, 600);
  // 1.9.4 P1-005: popup qua cổng nhạy cảm dùng chung khi policy đã nạp
  // (manifest/tiêm lại đều nạp sensitive-policy.js trước file này).
  const scrub = (text) => globalThis.HisSensitivePolicy
    ? globalThis.HisSensitivePolicy.scrubQuestion(text).text.slice(0, 600)
    : localScrub(text);

  const classify = (text) => {
    const t = text.toLocaleLowerCase('vi-VN')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
    // Không spam thành công/xác nhận/thông tin thường. Chỉ lỗi/cảnh báo
    // rõ ràng mới vào chat; MSG... vẫn được giữ để đối chiếu kho tại máy.
    if (/(thanh cong|da luu|da gui|hoan thanh|xac nhan|ban co muon|ban co chac|dong y khong)/.test(t)
        && !/(loi|that bai|error|failed|exception)/.test(t)) return null;
    if (/(loi|that bai|khong the|khong duoc|khong [a-z ]{0,20}duoc|mat ket noi|bi chan|trung|het han|khong hop le|thieu|bat buoc|error|failed|exception|\bmsg\d+\b)/.test(t)) return 'error';
    if (/(canh bao|chu y|warning|luu y)/.test(t)) return 'warning';
    return null;
  };

  function visible(el) {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 20 && rect.height > 8
      && style.display !== 'none' && style.visibility !== 'hidden'
      && Number(style.opacity || 1) > 0;
  }

  function scan() {
    if (!enabled || !document.body) return;
    const now = Date.now();
    for (const el of document.querySelectorAll(SELECTORS)) {
      if (el.closest('#his-chatbot-highlight-badge, table, [role="grid"]')) continue;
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
  if (window.__hisChatbotBubbleInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotBubbleInstalled = '1.8.6-test-connect';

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

// ---- Screen Intelligence: route + screen name by default ----
// v1.8.0-test (audit fix): the panel calls analyze-screen for ordinary
// guidance questions too, so by DEFAULT this returns only the cleaned
// route and the screen name from an allowlist of navigation selectors.
// It never reads body text, row text, field values or
// patient record content. Structure counts run only with
// message.structure === true; patient-status counts only with
// message.status === true (an explicit status question), and then only
// icons whose title/aria-label EXACTLY matches the allowlist below are
// counted by selector -- no colour guessing, no text of any row/cell is
// read. If no allowlisted icon is found the result says unverified
// instead of inventing numbers.
(() => {
  if (window.__hisChatbotScreenIntelInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotScreenIntelInstalled = '1.8.6-test-connect';
  const isVisibleEl = (el) => {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  };
  const visibleCount = (selector) => [...document.querySelectorAll(selector)].filter(isVisibleEl).length;
  // Ten man hinh: chi cac selector dieu huong trong allowlist nay,
  // khong quet [class*="active"] toan trang, khong lay document.title
  // (co the chua ten/ma ho so). Tu choi chuoi dai hoac chua day so dai.
  const SCREEN_NAME_SELECTORS = '[aria-current="page"], [class*="breadcrumb"] li:last-child, '
    + 'nav [aria-current="true"], [role="navigation"] [aria-current="true"]';
  const moduleName = () => {
    for (const el of document.querySelectorAll(SCREEN_NAME_SELECTORS)) {
      const raw = (el.textContent || '').replace(/\s+/g, ' ').trim();
      // Breadcrumb có thể chứa tên/mã: nghi nhạy cảm thì bỏ, không trả thô.
      if (globalThis.HisSensitivePolicy?.assessSensitive(raw).blocked) continue;
      const text = globalThis.HisSensitivePolicy
        ? globalThis.HisSensitivePolicy.scrubQuestion(raw).text : raw;
      if (text && text.length <= 80 && !/\d{6,}/.test(text)) return text;
    }
    return '';
  };
  const cleanRoute = (pathname) => pathname.split('/').map((seg) =>
    (/^\d+$/.test(seg) || (seg.length >= 12 && /\d/.test(seg))) ? ':id' : seg).join('/');

  // Nhan dieu huong dang chon, allowlist cung: chi tra ve nhan khop dung
  // danh sach menu cap 1 / tab Tiep nhan da khao sat. Khong doc than
  // trang, bang, dong, gia tri o, ho so, ten co so hay tai khoan; nhan
  // ngoai danh sach bi bo ngay trong content script.
  const TOP_MENUS = ['Trang chủ', 'Ngoại trú', 'Viện phí và bảo hiểm',
    'Cận lâm sàng & Module khác', 'Nội trú', 'Điều trị ngoại trú', 'Dược',
    'Báo cáo và tra cứu', 'Danh mục', 'Quản trị hệ thống', 'Hồ Sơ Bệnh Án'];
  const KNOWN_TABS = ['Tiếp nhận bệnh nhân', 'Danh sách bệnh nhân tiếp nhận',
    'Danh sách bệnh nhân hẹn khám', 'Danh sách phiếu đã chỉ định', 'Danh sách khám bệnh'];
  // Muc trai cua luot kham (anh that 16/12/2026, chi nhan dieu huong):
  // chi khop dung nguyen van trong vung dieu huong, khong bang/form/ho so.
  const EXAM_SECTIONS = ['Kết quả khám tổng hợp', 'DS phiếu đã chỉ định', 'Khám lâm sàng',
    'Chỉ định dịch vụ CLS', 'Chỉ định dịch vụ khác', 'Chỉ định thuốc, vật tư',
    'Xử trí khám bệnh', 'Danh sách phiếu', 'CSSK Bà mẹ & Trẻ em', 'In ấn',
    'Bệnh án chi tiết', 'Khám sức khỏe'];
  const navLabel = (el) => (el.textContent || '').replace(/[▼▾⌄▸›»]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  const pickLabel = (selectors, allowed) => {
    for (const selector of selectors) {
      for (const el of document.querySelectorAll(selector)) {
        if (!isVisibleEl(el)) continue;
        const label = navLabel(el);
        if (allowed.includes(label)) return label;
      }
    }
    return '';
  };
  const examLabels = () => {
    const scopes = document.querySelectorAll('aside, nav, [role="navigation"], [role="menu"], '
      + '[role="tablist"], [role="tree"], [class*="sidebar" i], [class*="side-menu" i], '
      + '[class*="vertical-tab" i], [class*="tab-list" i]');
    const found = new Map();
    for (const scope of scopes) {
      for (const el of scope.querySelectorAll('a, button, li, span, div, [role="tab"], [role="menuitem"], [role="treeitem"]')) {
        if (!isVisibleEl(el) || el.closest('table, [role="grid"], form')) continue;
        const label = navLabel(el);
        if (!EXAM_SECTIONS.includes(label)) continue;
        const item = el.closest('a, button, li, [role="tab"], [role="menuitem"], [role="treeitem"]') || el;
        const active = item.getAttribute('aria-selected') === 'true'
          || ['page', 'true'].includes(item.getAttribute('aria-current') || '')
          || /(^|[-_ ])(active|selected)([-_ ]|$)/i.test(String(item.className || ''));
        if (!found.has(label) || active) found.set(label, active);
      }
    }
    return { examSections: [...found.keys()],
      examSection: [...found].find(([, active]) => active)?.[0] || '' };
  };
  const navLabels = () => ({
    topMenu: pickLabel(['nav [aria-current="page"]', 'nav [aria-current="true"]',
      '[role="menubar"] [aria-current="page"]', '[role="navigation"] [aria-current="true"]',
      'nav .active', 'header nav .active', 'header .active',
      '[class*="menu"] [class*="active"]', '[class*="Menu"] [class*="active"]'], TOP_MENUS),
    tab: pickLabel(['[role="tab"][aria-selected="true"]', '.mat-mdc-tab.mdc-tab--active',
      '.mat-tab-label-active', '.ant-tabs-tab-active', '.nav-tabs .nav-link.active',
      '[class*="tab"][class*="active"]', '[class*="Tab"][class*="active"]'], KNOWN_TABS),
    ...examLabels(),
    // Tieu de form: chi dung mot nhan allowlist, khong tra chu tu do.
    formTitle: pickLabel(['h1','h2','h3','h4','[class*="form-title" i]','[class*="page-title" i]','[class*="card-title" i]'], ['Chỉ định dịch vụ CLS']),
  });

  // Nhan trang thai duy nhat duoc dem. Dem bang selector khop dung
  // title/aria-label ben trong dong bang; code khong doc chu cua dong,
  // o, hay bat ky thuoc tinh nao khac, va khong doan theo mau bieu tuong
  // (cach cu dem ca icon khac va doc innerText tung dong benh nhan).
  const STATUS_LABELS = {
    choKham: 'Chờ khám', dangKham: 'Đang khám', ketThucKham: 'Kết thúc khám',
    chuaCls: 'Chưa thực hiện CLS', dangCls: 'Đang thực hiện CLS', daCls: 'Đã thực hiện CLS',
    uuTien: 'BN ưu tiên', capCuu: 'BN cấp cứu',
  };
  const patientStatuses = () => {
    const counts = {};
    let total = 0;
    for (const [key, label] of Object.entries(STATUS_LABELS)) {
      const esc = label.replace(/["\\]/g, '\\$&');
      const found = new Set(document.querySelectorAll(
        `table tbody [title="${esc}"], table tbody [aria-label="${esc}"], `
        + `[role="row"] [title="${esc}"], [role="row"] [aria-label="${esc}"]`));
      counts[key] = [...found].filter(isVisibleEl).length;
      total += counts[key];
    }
    // Khong thay bieu tuong allowlist nao = CHUA XAC MINH duoc cach HIS
    // danh dau trang thai tren man hinh nay; khong tra so doan.
    return { verified: total > 0, counts };
  };
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (!message || message.type !== 'his-chatbot-analyze-screen') return false;
    const started = performance.now();
    const url = new URL(location.href);
    const hashRoute = url.hash.startsWith('#/') ? url.hash.slice(1).split('?')[0] : '';
    const route = cleanRoute(hashRoute.split('/').filter(Boolean).length >= 2 ? hashRoute : url.pathname);
    const data = {
      module: moduleName(),
      navLabels: navLabels(),
      route,
      title: '', // khong doc document.title (co the chua dinh danh)
      url: url.origin + route, // query/hash/ID segments stripped
      forms: null, inputs: null, buttons: null, tables: null,
      patientStatuses: null,
      elapsedMs: 0,
      at: new Date().toLocaleTimeString('vi-VN'),
    };
    if (message.structure === true) {
      data.forms = visibleCount('form');
      data.inputs = visibleCount('input, select, textarea, [contenteditable="true"]');
      data.buttons = visibleCount('button, [role="button"], input[type="button"], input[type="submit"]');
      data.tables = visibleCount('table, [role="table"], [role="grid"]');
    }
    if (message.status === true) data.patientStatuses = patientStatuses();
    data.elapsedMs = Math.round(performance.now() - started);
    sendResponse({ ok: true, data });
    return false;
  });
})();

// ---- Form field guide: labels only, never values ----
// Lists visible field labels (with required markers) and button labels
// so the chatbox can guide data entry on the current form.
(() => {
  if (window.__hisChatbotFormScanInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotFormScanInstalled = '1.8.6-test-connect';
  const visible = (el) => {
    const rect = el.getBoundingClientRect();
    const style = window.getComputedStyle(el);
    return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden';
  };
  // P1-005: nhãn/nút qua cổng chung (aria-label có thể chứa tên/mã).
  const cleanText = (value) => (globalThis.HisSensitivePolicy
    ? globalThis.HisSensitivePolicy.scrubQuestion(value).text
    : String(value || '').replace(/\s+/g, ' ').trim()).slice(0, 80);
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
        // Route sạch như mọi đường khác; không đọc document.title
        // (có thể chứa tên/mã hồ sơ) — panel không dùng title này.
        route: location.pathname.split('/').map((seg) =>
          (/^\d+$/.test(seg) || (seg.length >= 12 && /\d/.test(seg))) ? ':id' : seg).join('/'),
        title: '',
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
  if (window.__hisChatbotErrorContextInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotErrorContextInstalled = '1.8.6-test-connect';
  const visible = (el) => {
    const r = el.getBoundingClientRect(); const st = window.getComputedStyle(el);
    return r.width > 0 && r.height > 0 && st.display !== 'none' && st.visibility !== 'hidden';
  };
  const noAccent = (v) => String(v || '').toLocaleLowerCase('vi-VN')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const localScrub = (input) => String(input || '').replace(/\s+/g, ' ').trim()
    .replace(/\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|(?:api[_ -]?key|access[_ -]?token|token|mật khẩu|mat khau|password)\s*[:=]\s*\S+)/gi, '[đã ẩn bí mật]')
    .replace(/[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]')
    .replace(/(họ\s*(?:và\s*)?tên|tên bệnh nhân|bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận|điều trị)\s*[:\-]\s*[^,;|\n]+/gi, '$1: [đã ẩn]')
    .replace(/\b\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}\b/g, '[ngày đã ẩn]')
    .replace(/\b\d[\d .-]{6,}\d\b/g, '[số đã ẩn]')
    .replace(/\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]')
    .slice(0, 400);
  const scrub = (text) => globalThis.HisSensitivePolicy
    ? globalThis.HisSensitivePolicy.scrubQuestion(text).text.slice(0, 400)
    : localScrub(text);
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

// ---- Form highlight (no "!"): required empty fields, DEFAULT OFF ----
// v1.8.0-test (audit fix): this used to read every field value on every
// keystroke with no switch. Now it runs ONLY when the user has opted in
// via chrome.storage.local 'hisFormHighlightEnabled' === true (default
// false; cong tac trong Cài đặt của panel), or a message carries
// explicit === true for this page session. The automatic
// 'his-chatbot-highlight-form' the panel sends after navigation, and
// the in-page form-now event, do NOT enable it. Even when enabled it
// only checks emptiness locally: values are never stored, returned or
// sent; password/hidden and other non-entry types are skipped.
(() => {
  if (window.__hisChatbotFormHighlightInstalled === '1.8.6-test-connect') return;
  window.__hisChatbotFormHighlightInstalled = '1.8.6-test-connect';
  const style = document.createElement('style');
  style.textContent = `.his-form-highlight{outline:3px solid #f5c400!important;outline-offset:1px!important;box-shadow:0 0 0 5px rgba(245,196,0,.35)!important;background:rgba(255,235,150,.35)!important;border-radius:6px!important}
  .his-form-next{outline:3px solid #f5c400!important;outline-offset:0!important;box-shadow:0 0 0 4px rgba(245,196,0,.35)!important;border-radius:6px!important}`;
  document.documentElement.appendChild(style);
  let optIn = false;        // storage hisFormHighlightEnabled, mac dinh tat
  let sessionExplicit = false; // nguoi dung chu dong yeu cau trong phien trang nay
  const enabled = () => optIn || sessionExplicit;
  const visible=(el)=>{const r=el.getBoundingClientRect(),st=getComputedStyle(el);return r.width>0&&r.height>0&&st.display!=='none'&&st.visibility!=='hidden';};
  // Chi chu cua nhan (label/mat-label/[class*=label]) hoac aria-label;
  // khong doc innerText cua khung bao (co the chua lua chon dropdown).
  const labelText=(l)=>{ // chu nhan, bo noi dung o nhap/dropdown nam trong nhan
    if (!l) return '';
    let t=''; const walk=(n)=>{ for (const c of n.childNodes) {
      if (c.nodeType===3) t+=c.textContent;
      else if (c.nodeType===1 && !['INPUT','SELECT','TEXTAREA','OPTION'].includes(c.tagName)) walk(c); } };
    walk(l); return t;
  };
  const labelOf=(el)=>{
    if (el.id) { const l=document.querySelector(`label[for="${CSS.escape(el.id)}"]`); if (l) return labelText(l); }
    const w=el.closest('label,.form-group,[class*="form-item"],[class*="field"],oh-form-item,mat-form-field');
    const l=w && (w.tagName==='LABEL' ? w : w.querySelector('label, mat-label, [class*="label"]'));
    return (labelText(l)||el.getAttribute('aria-label')||'');
  };
  const isRequired=(el)=> el.required||el.getAttribute('aria-required')==='true'||labelOf(el).includes('*');
  // Chi kiem tra rong/khong rong tai cho; gia tri khong duoc luu/gui/tra ve.
  const isEmpty=(el)=> !String(el.value||'').trim();
  const SKIP_TYPES=['hidden','button','submit','file','checkbox','radio','password','image','reset'];
  function showSaveWarning(btn){
    let icon=document.getElementById('his-save-warning');
    if(!icon){icon=document.createElement('div');icon.id='his-save-warning';icon.innerHTML='<svg viewBox="0 0 48 44" width="36" height="33"><path d="M24 4.5 44 39.5H4Z" fill="#ffc400" stroke="#111" stroke-width="4.5" stroke-linejoin="round"/><path d="M21.4 15h5.2l-.7 13h-3.8Z" fill="#111"/><circle cx="24" cy="33.6" r="2.7" fill="#111"/></svg>';icon.style.cssText='position:fixed;z-index:2147483647;pointer-events:none;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))';document.body.appendChild(icon);}
    const r=btn.getBoundingClientRect(); icon.style.left=Math.round(r.right-26)+'px'; icon.style.top=Math.round(Math.max(4,r.top-28))+'px';
  }
  function clearFormHighlight(){
    document.querySelectorAll('.his-form-highlight,.his-form-next')
      .forEach((el)=>el.classList.remove('his-form-highlight','his-form-next'));
    document.getElementById('his-save-warning')?.remove();
  }
  function refresh(){
    if (!enabled()) return 0; // tat: khong cham vao bat ky o nao
    let remaining=0;
    document.querySelectorAll('input,select,textarea').forEach((el)=>{
      if(SKIP_TYPES.includes((el.type||'').toLowerCase()))return;
      const need=visible(el)&&isRequired(el)&&isEmpty(el);
      el.classList.toggle('his-form-highlight',need);
      if(need)remaining++;
    });
    let saveShown=false;
    document.querySelectorAll('button,[role="button"]').forEach((b)=>{
      const t=(b.textContent||'').trim();
      const isSave = /^(Lưu|Luu)(\s|\(|$)/.test(t) && visible(b);
      b.classList.toggle('his-form-next', isSave);
      if (isSave) { showSaveWarning(b); saveShown=true; }
    });
    if (!saveShown) document.getElementById('his-save-warning')?.remove();
    return remaining;
  }
  try {
    chrome.storage?.local.get('hisFormHighlightEnabled', (items) => {
      optIn = Boolean(items && items.hisFormHighlightEnabled === true);
    });
    chrome.storage?.onChanged.addListener((changes) => {
      if (!changes.hisFormHighlightEnabled) return;
      optIn = changes.hisFormHighlightEnabled.newValue === true;
      if (enabled()) refresh(); else clearFormHighlight();
    });
  } catch (error) { /* storage unavailable; panel can retry on next open */ }
  document.addEventListener('input',()=>{ if (enabled()) setTimeout(refresh,50); },true);
  document.addEventListener('change',()=>{ if (enabled()) setTimeout(refresh,50); },true);
  window.addEventListener('his-chatbot-highlight-form-now',()=>{ if (enabled()) setTimeout(refresh,300); });
  chrome.runtime.onMessage.addListener((message,_sender,sendResponse)=>{
    if(!message||message.type!=='his-chatbot-highlight-form')return false;
    if (message.explicit === true) sessionExplicit = true;
    if (!enabled()) { sendResponse({ok:true, enabled:false, remaining:null}); return false; }
    setTimeout(()=>sendResponse({ok:true, enabled:true, remaining:refresh()}),600);
    return true;
  });
})();
