// Kiến thức đã duyệt từ Sheet (1.9.12): addon hỏi relay GET /knowledge
// khi mở panel + mỗi 15 phút, lưu cache chrome.storage, chatbot gộp vào
// kho trả lời trước Smart Menu/AI. Admin chỉ cần điền cột Hướng dẫn +
// đổi Duyệt học=Duyệt trong Sheet; tối đa 15 phút hoặc mở lại panel là
// bot trả lời được, không cài lại addon. Yêu cầu không chứa dữ liệu
// người dùng/câu hỏi; SHEET_SECRET chỉ ở relay. Fetch lỗi giữ cache cũ,
// không chặn chat.
(function () {
  'use strict';

  const APPROVED_KEY = 'hisApprovedKnowledgeV1';
  const APPROVED_URL = 'https://his-ai-support-relay.vinhdh-bdg.workers.dev/knowledge';
  const APPROVED_INTERVAL_MS = 15 * 60 * 1000;
  const MAX_APPROVED = 200;
  const POLICY = globalThis.HisSensitivePolicy;

  let items = [];
  let timer = null;
  let syncing = null;

  function cleanItem(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const item = {
      id: String(raw.id || '').slice(0, 64),
      question: String(raw.question || '').trim().slice(0, 500),
      keywords: String(raw.keywords || '').trim().slice(0, 500),
      guide: String(raw.guide || '').trim().slice(0, 5000),
      menu: String(raw.menu || '').trim().slice(0, 200),
      version: String(raw.version || '').trim().slice(0, 64),
    };
    if (!item.id || !item.question || !item.guide) return null;
    // Lớp lọc cuối trên máy: mục nghi nhạy cảm không vào kho trả lời.
    if (POLICY && [item.question, item.keywords, item.guide, item.menu]
      .some((text) => text && POLICY.assessSensitive(text).blocked)) return null;
    return item;
  }

  function sanitizeApproved(rawItems) {
    const seen = new Set();
    const out = [];
    for (const raw of Array.isArray(rawItems) ? rawItems : []) {
      if (out.length >= MAX_APPROVED) break;
      const item = cleanItem(raw);
      if (!item || seen.has(item.id)) continue;
      seen.add(item.id);
      out.push(item);
    }
    return out;
  }

  function storageLocal() {
    try { return globalThis.chrome?.storage?.local || null; } catch (e) { return null; }
  }

  async function loadApprovedCache() {
    const storage = storageLocal();
    if (!storage) return items;
    try {
      const data = await storage.get(APPROVED_KEY);
      items = sanitizeApproved(data?.[APPROVED_KEY]?.items);
    } catch (e) { /* giữ bản trong bộ nhớ */ }
    return items;
  }

  // fetchFn/storage tiêm được cho test giả; mặc định fetch + chrome.storage.
  async function syncApprovedKnowledge(options = {}) {
    if (syncing && !options.fetchFn) return syncing;
    const run = (async () => {
      const fetchFn = options.fetchFn || globalThis.fetch;
      if (typeof fetchFn !== 'function') return { ok: false, reason: 'no-fetch', items };
      try {
        const response = await fetchFn(options.url || APPROVED_URL, { method: 'GET' });
        if (!response || response.status !== 200) {
          return { ok: false, reason: 'http', status: response?.status, items };
        }
        const data = await response.json();
        if (!data || data.ok !== true || !Array.isArray(data.items)) {
          return { ok: false, reason: 'bad-response', items };
        }
        items = sanitizeApproved(data.items);
        const storage = options.storage || storageLocal();
        if (storage) {
          try {
            await storage.set({ [APPROVED_KEY]: {
              items, updatedAt: data.updatedAt || new Date().toISOString(),
            } });
          } catch (e) { /* cache đĩa lỗi vẫn dùng bản bộ nhớ */ }
        }
        return { ok: true, reason: 'synced', items };
      } catch (error) {
        return { ok: false, reason: 'network', items };
      }
    })();
    if (!options.fetchFn) {
      syncing = run;
      run.finally(() => { if (syncing === run) syncing = null; });
    }
    return run;
  }

  function startApprovedSync() {
    loadApprovedCache().then(() => syncApprovedKnowledge());
    if (timer) return timer;
    timer = setInterval(() => { syncApprovedKnowledge(); }, APPROVED_INTERVAL_MS);
    return timer;
  }

  globalThis.HisApprovedKnowledge = {
    APPROVED_KEY, APPROVED_URL, APPROVED_INTERVAL_MS, MAX_APPROVED,
    sanitizeApproved, loadApprovedCache, syncApprovedKnowledge, startApprovedSync,
    getItems: () => items,
    setItemsForTest: (rawItems) => { items = sanitizeApproved(rawItems); return items; },
  };

  // Mở panel là đồng bộ ngay + hẹn 15 phút; trang test giả không có
  // chrome.storage thì bỏ qua, không chặn chat.
  // Chỉ panel addon thật (chrome-extension:) mới tự gọi relay; web giả
  // lập/test không gọi mạng ngoài.
  if (storageLocal() && typeof document !== 'undefined'
      && globalThis.location?.protocol === 'chrome-extension:') {
    startApprovedSync();
  }
})();
