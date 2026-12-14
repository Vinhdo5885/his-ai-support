'use strict';
(function () {
  const DAY_MS = 24 * 60 * 60 * 1000;
  const KEYS = {
    url: 'hisUpdateManifestUrl',
    lastCheck: 'hisUpdateLastCheckAt',
    skipped: 'hisUpdateSkippedVersion'
  };

  function parseSemver(value) {
    if (typeof value !== 'string') return null;
    const m = value.trim().match(/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?(?:\+[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?$/);
    if (!m) return null;
    return { raw: value.trim(), core: [Number(m[1]), Number(m[2]), Number(m[3])], pre: m[4] ? m[4].split('.') : null };
  }

  function compareSemver(a, b) {
    const x = parseSemver(a), y = parseSemver(b);
    if (!x || !y) return null;
    for (let i = 0; i < 3; i++) if (x.core[i] !== y.core[i]) return x.core[i] < y.core[i] ? -1 : 1;
    if (!x.pre && !y.pre) return 0;
    if (!x.pre) return 1;
    if (!y.pre) return -1;
    const len = Math.max(x.pre.length, y.pre.length);
    for (let i = 0; i < len; i++) {
      if (x.pre[i] === undefined) return -1;
      if (y.pre[i] === undefined) return 1;
      if (x.pre[i] === y.pre[i]) continue;
      const xn = /^\d+$/.test(x.pre[i]), yn = /^\d+$/.test(y.pre[i]);
      if (xn && yn) return Number(x.pre[i]) < Number(y.pre[i]) ? -1 : 1;
      if (xn !== yn) return xn ? -1 : 1;
      return x.pre[i] < y.pre[i] ? -1 : 1;
    }
    return 0;
  }

  function httpsUrl(value) {
    try {
      const u = new URL(String(value || '').trim());
      if (u.protocol !== 'https:' || u.username || u.password) return null;
      return u;
    } catch (_) { return null; }
  }

  function cleanText(value, max) {
    return String(value == null ? '' : value)
      .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ')
      .replace(/\s+/g, ' ').trim().slice(0, max);
  }

  function validateManifest(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('File version.json không đúng định dạng.');
    if (!parseSemver(data.version)) throw new Error('Số phiên bản trong version.json không đúng dạng 1.2.3.');
    const zip = httpsUrl(data.zipUrl);
    if (!zip) throw new Error('Link ZIP trong version.json phải là HTTPS.');
    let publishedAt = '';
    if (data.publishedAt) {
      const d = new Date(data.publishedAt);
      if (Number.isNaN(d.getTime())) throw new Error('Ngày phát hành trong version.json không hợp lệ.');
      publishedAt = d.toISOString();
    }
    const sha256 = data.sha256 ? String(data.sha256).trim().toLowerCase() : '';
    if (sha256 && !/^[a-f0-9]{64}$/.test(sha256)) throw new Error('Mã SHA-256 trong version.json không hợp lệ.');
    return {
      version: String(data.version).trim(),
      zipUrl: zip.href,
      notes: cleanText(data.notes, 500),
      publishedAt,
      sha256
    };
  }

  function storageGet(keys) {
    return new Promise((resolve) => chrome.storage.local.get(keys, (v) => resolve(v || {})));
  }
  function storageSet(values) {
    return new Promise((resolve) => chrome.storage.local.set(values, resolve));
  }
  function currentVersion() {
    try { return chrome.runtime.getManifest().version; } catch (_) { return '1.3.7'; }
  }
  function configuredUrl(stored) {
    const fallback = typeof window !== 'undefined' ? window.UPDATE_MANIFEST_URL : '';
    return String(stored || fallback || '').trim();
  }
  async function hasOrigin(url) {
    try { return !!(await chrome.permissions.contains({ origins: [url.origin + '/*'] })); }
    catch (_) { return false; }
  }
  async function requestOrigin(url) {
    if (await hasOrigin(url)) return true;
    try { return !!(await chrome.permissions.request({ origins: [url.origin + '/*'] })); }
    catch (_) { return false; }
  }

  function els() {
    return {
      banner: document.getElementById('update-banner'),
      title: document.getElementById('update-title'),
      notes: document.getElementById('update-notes'),
      meta: document.getElementById('update-meta'),
      download: document.getElementById('update-download'),
      later: document.getElementById('update-later'),
      input: document.getElementById('update-url'),
      save: document.getElementById('update-save'),
      check: document.getElementById('update-check-now'),
      status: document.getElementById('update-status'),
      current: document.getElementById('update-current')
    };
  }
  function setStatus(text) { const e = els(); if (e.status) e.status.textContent = text; }

  function showBanner(info) {
    const e = els();
    if (!e.banner) return;
    e.title.textContent = 'Có bản mới v' + info.version;
    e.notes.textContent = info.notes || 'Bản cập nhật mới đã sẵn sàng.';
    const parts = [];
    if (info.publishedAt) parts.push('Phát hành ' + new Intl.DateTimeFormat('vi-VN', { dateStyle: 'medium' }).format(new Date(info.publishedAt)));
    if (info.sha256) parts.push('SHA-256: ' + info.sha256);
    e.meta.textContent = parts.join(' · ');
    e.meta.hidden = !parts.length;
    e.download.href = info.zipUrl;
    e.banner.dataset.version = info.version;
    e.banner.hidden = false;
  }
  function hideBanner() { const e = els(); if (e.banner) e.banner.hidden = true; }

  async function checkForUpdate(options) {
    const manual = !!(options && options.manual);
    const now = options && Number.isFinite(options.now) ? options.now : Date.now();
    const stored = await storageGet([KEYS.url, KEYS.lastCheck, KEYS.skipped]);
    const rawUrl = configuredUrl(stored[KEYS.url]);
    if (!rawUrl) {
      hideBanner();
      setStatus('Chưa cấu hình link cập nhật. Addon không gọi mạng để kiểm tra bản mới.');
      return { state: 'unconfigured' };
    }
    const url = httpsUrl(rawUrl);
    if (!url) {
      if (manual) setStatus('Link version.json không hợp lệ. Hãy dán link HTTPS đầy đủ rồi lưu lại.');
      return { state: 'invalid-url' };
    }
    if (!manual && Number(stored[KEYS.lastCheck] || 0) > now - DAY_MS) return { state: 'throttled' };

    const permitted = manual ? await requestOrigin(url) : await hasOrigin(url);
    if (!permitted) {
      if (manual) setStatus('Chưa được cấp quyền đọc ' + url.origin + '. Hãy bấm Kiểm tra ngay và chọn Cho phép.');
      return { state: 'no-permission' };
    }

    await storageSet({ [KEYS.lastCheck]: now });
    try {
      const response = await fetch(url.href, {
        method: 'GET', credentials: 'omit', cache: 'no-store',
        headers: { Accept: 'application/json' }
      });
      if (!response.ok) throw new Error('Máy chủ cập nhật trả lỗi ' + response.status + '. Kiểm tra lại link version.json.');
      const info = validateManifest(await response.json());
      const cmp = compareSemver(info.version, currentVersion());
      if (cmp <= 0) {
        hideBanner();
        setStatus('Bạn đang dùng bản mới nhất v' + currentVersion() + '.');
        return { state: 'current', info };
      }
      const skipped = stored[KEYS.skipped];
      if (!manual && skipped && compareSemver(info.version, skipped) <= 0) {
        hideBanner();
        setStatus('Đã bỏ qua bản v' + skipped + '. Bấm Kiểm tra ngay nếu muốn xem lại.');
        return { state: 'skipped', info };
      }
      showBanner(info);
      setStatus('Có bản mới v' + info.version + '. Tải ZIP, giải nén ghi đè đúng thư mục cũ rồi bấm Reload trong chrome://extensions.');
      return { state: 'available', info };
    } catch (error) {
      if (manual) setStatus('Không kiểm tra được bản mới: ' + cleanText(error && error.message ? error.message : 'lỗi mạng', 240) + ' Hãy kiểm tra mạng và link version.json.');
      return { state: 'error', error };
    }
  }

  async function saveUrl() {
    const e = els();
    const raw = e.input.value.trim();
    if (!raw) {
      await storageSet({ [KEYS.url]: '' });
      hideBanner();
      setStatus('Chưa cấu hình link cập nhật. Addon không gọi mạng để kiểm tra bản mới.');
      return { state: 'unconfigured' };
    }
    const url = httpsUrl(raw);
    if (!url) {
      setStatus('Link version.json không hợp lệ. Hãy dán link HTTPS đầy đủ, không kèm tên đăng nhập hay mật khẩu.');
      e.input.focus();
      return { state: 'invalid-url' };
    }
    if (!(await requestOrigin(url))) {
      setStatus('Chưa được cấp quyền đọc ' + url.origin + ' nên chưa lưu link.');
      return { state: 'no-permission' };
    }
    await storageSet({ [KEYS.url]: url.href, [KEYS.lastCheck]: 0 });
    e.input.value = url.href;
    setStatus('Đã lưu link cập nhật. Đang kiểm tra…');
    return checkForUpdate({ manual: true });
  }

  async function init() {
    const e = els();
    if (!e.banner || !e.input) return;
    if (e.current) e.current.textContent = 'Bản đang dùng: v' + currentVersion() + '.';
    const stored = await storageGet([KEYS.url]);
    e.input.value = configuredUrl(stored[KEYS.url]);
    e.save.addEventListener('click', () => { saveUrl(); });
    e.check.addEventListener('click', async () => {
      e.check.disabled = true;
      try { await checkForUpdate({ manual: true }); } finally { e.check.disabled = false; }
    });
    e.later.addEventListener('click', async () => {
      const version = e.banner.dataset.version;
      if (version) await storageSet({ [KEYS.skipped]: version });
      hideBanner();
      setStatus(version ? 'Đã bỏ qua bản v' + version + '. Bấm Kiểm tra ngay nếu muốn xem lại.' : '');
    });
    await checkForUpdate({ manual: false });
  }

  const api = { KEYS, DAY_MS, parseSemver, compareSemver, httpsUrl, validateManifest, checkForUpdate, saveUrl, init };
  if (typeof window !== 'undefined') window.HIS_UPDATE = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof document !== 'undefined' && !(typeof window !== 'undefined' && window.__HIS_UPDATE_TEST__)) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }
})();
