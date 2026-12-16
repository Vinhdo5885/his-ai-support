// Hàng chờ câu chưa trả lời (ghép từ v1.4.2 local lên 1.8.0-test).
//
// Chỉ ghi câu của người dùng khi kết quả kho là miss thật (status đặt tại
// nhánh sinh kết quả trong chatbot.js). Không ghi câu đã trả lời, hỏi lại/
// mơ hồ, cấu hình/tài khoản/hệ thống (blocked), phiên Admin, bí mật/xác thực, câu
// quá ngắn/chung chung, popup nguyên văn, hay popup tự thấy không có câu
// hỏi. AI trả lời thành công hoặc người dùng hủy xem trước AI cũng không
// ghi (chatbot.js quyết định trước khi gọi vào đây).
//
// Câu được che dữ liệu nhạy cảm trước khi lưu trên máy này. Câu nghi nhạy
// cảm không bao giờ được gửi đồng bộ: chỉ xuất file hoặc xóa để Admin xử
// lý tay. Không tự xóa theo thời hạn; tối đa 200 mục, đầy thì không thêm
// mục mới và giao diện báo đầy, không xóa âm thầm mục chưa gửi.
//
// Phản hồi người dùng (feedback, 1.8.7-test) nằm ở hàng chờ RIÊNG trên máy
// này (tối đa 50), qua đúng bộ che/cổng nhạy cảm ở trên và dùng chung cấu
// hình relay. Cấu hình và gửi ra ngoài vẫn chỉ trong phiên Admin như câu
// chưa trả lời — không mở endpoint/mã đồng bộ cho mọi máy. Relay chưa triển
// khai nên chưa cấu hình thì không gọi mạng; phản hồi nghi nhạy cảm chỉ ở
// lại trên máy. Phản hồi không bao giờ tự thành tri thức.
(function () {
  'use strict';

  const QUEUE_KEY = 'hisUnansweredQueueV1';
  const RELAY_KEY = 'hisUnansweredRelayV1';
  const FEEDBACK_KEY = 'hisFeedbackQueueV1';
  const MAX_ITEMS = 200;
  const MAX_QUESTION = 500;
  const MAX_BATCH = 50;
  const MAX_FEEDBACK = 50;
  const MAX_FEEDBACK_BATCH = 20;
  const MAX_FEEDBACK_ANSWER = 2000;
  const MAX_FEEDBACK_COMMENT = 1000;
  // Relay chặn body 64 KB; lô phản hồi dừng sớm hơn để 20 mục dài không
  // kẹt hàng chờ vì lỗi 413 (mục còn lại đi lô sau).
  const MAX_FEEDBACK_BODY_BYTES = 60 * 1024;
  const FEEDBACK_TYPES = [
    { id: 'useful', label: 'Hữu ích' },
    { id: 'wrong', label: 'Sai' },
    { id: 'incomplete', label: 'Chưa đầy đủ' },
    { id: 'not-found', label: 'Không tìm thấy nội dung' },
    { id: 'wrong-menu', label: 'Gợi ý menu không đúng' },
    { id: 'other', label: 'Khác' },
  ];

  const cleanText = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
  const noAccentText = (value) => cleanText(value).toLocaleLowerCase('vi-VN')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const normalizeForDedup = (value) => noAccentText(value)
    .replace(/[^a-z0-9]+/g, ' ').replace(/\s+/g, ' ').trim();
  const msgCodeOfText = (value) => {
    const match = String(value || '').toUpperCase().match(/MSG\s?(\d+)/);
    return match ? `MSG${match[1]}` : '';
  };

  // ---- Che dữ liệu nhạy cảm ----
  // Bộ lọc regex không bảo đảm bắt hết tên/hồ sơ; vì vậy câu có dấu hiệu
  // bị đánh dấu nghi nhạy cảm và không gửi được, còn lô gửi vẫn phải qua
  // xem trước đúng payload và xác nhận của Admin.
  function scrubQuestion(input) {
    let text = cleanText(input);
    const found = [];
    // Giữ mã MSG (kể cả mã dài mà bộ lọc mã chữ-số sẽ che mất).
    const msgCodes = [];
    text = text.replace(/MSG\s?\d+/gi, (code) => {
      msgCodes.push(code.toUpperCase().replace(/\s+/g, ''));
      return `\uE000${msgCodes.length - 1}\uE001`;
    });
    // Tái dùng bộ che của chatbot.js khi có (thứ tự script: file này sau
    // chatbot.js), rồi che thêm các dạng dưới đây.
    if (typeof scrubSensitiveText === 'function') {
      const first = scrubSensitiveText(text);
      text = first.text;
      found.push(...first.found);
    }
    const apply = (label, pattern, replacement) => {
      if (pattern.test(text)) found.push(label);
      pattern.lastIndex = 0;
      text = text.replace(pattern, replacement);
    };
    apply('khóa/mật khẩu/token',
      /\b(?:bearer\s+\S+|sk-[A-Za-z0-9_-]{8,}|AIza[0-9A-Za-z_-]{10,}|ghp_[A-Za-z0-9]{10,}|github_pat_[A-Za-z0-9_]{10,}|(?:api[_ -]?key|access[_ -]?token|refresh[_ -]?token|token|secret|password|mật khẩu|mat khau|mã xác thực|ma xac thuc|otp|totp|mã đồng bộ|ma dong bo|khóa bí mật)\s*(?:là|la|:|=|-)\s*\S+)/gi,
      '[đã ẩn bí mật]');
    apply('email', /[\w.+-]+@[\w-]+\.[\w.]+/g, '[email đã ẩn]');
    apply('đường dẫn', /https?:\/\/\S+/gi, '[đường dẫn đã ẩn]');
    apply('thông tin định danh/hồ sơ theo nhãn',
      /(họ\s*(?:và\s*)?tên|tên bệnh nhân|mã bệnh nhân|mã BN|mã bệnh án|mã hồ sơ|số bệnh án|CCCD|CMND|căn cước|thẻ BHYT|số thẻ|mã thẻ|điện thoại|SĐT|địa chỉ|ngày sinh|chẩn đoán|kết luận)\s*(?:là|:|=|-)\s*[^,;|]+/gi,
      '$1: [đã ẩn]');
    apply('họ tên',
      /(?:Nguyễn|Trần|Lê|Phạm|Hoàng|Huỳnh|Phan|Vũ|Võ|Đặng|Bùi|Đỗ|Hồ|Ngô|Dương|Lý)(?:\s+[A-ZÀ-ỸĐ][\p{Ll}]+){1,3}/gu,
      '[tên đã ẩn]');
    apply('họ tên',
      /((?:bệnh nhân|ông|bà|cháu)\s+)(?:[A-ZÀ-ỸĐ][\p{Ll}]+\s+){1,3}[A-ZÀ-ỸĐ][\p{Ll}]+/gu,
      '$1[tên đã ẩn]');
    apply('ngày tháng năm',
      /\b(?:\d{1,2}[\/-]\d{1,2}[\/-](?:19|20)\d{2}|(?:19|20)\d{2}-\d{1,2}-\d{1,2}|ngày\s+\d{1,2}\s+tháng\s+\d{1,2}\s+năm\s+(?:19|20)\d{2})\b/gi,
      '[ngày đã ẩn]');
    apply('năm sinh', /(năm sinh|sinh năm)\s+(?:19|20)\d{2}\b/gi, '$1 [đã ẩn]');
    apply('dãy số dài (mã/số điện thoại/CCCD)', /\b\d(?:[ .-]?\d){7,}\b/g, '[số đã ẩn]');
    apply('mã chữ-số dài', /\b(?=[A-Za-z0-9-]*\d)(?=[A-Za-z0-9-]*[A-Za-z])[A-Za-z0-9-]{10,}\b/g, '[mã đã ẩn]');
    text = text.replace(/\uE000(\d+)\uE001/g, (all, i) => msgCodes[Number(i)] || '');
    return { text: cleanText(text), found: [...new Set(found)] };
  }

  // Dấu hiệu nghi nhạy cảm ngoài phần đã che: chỉ tính khi có giá trị đi
  // kèm, tên ô như "ngày sinh"/"địa chỉ" đứng một mình không bị nghi.
  function suspectSignals(question) {
    const q = noAccentText(question);
    const signals = [];
    if (/ngay sinh[^a-z0-9]{0,4}\d|sinh nam\s+\d/.test(q)) signals.push('ngày sinh');
    if (/dia chi[^a-z0-9]{0,4}(\d|duong|pho|thon|xa |huyen|tinh|so )/.test(q)) signals.push('địa chỉ');
    if (/chan doan\s*(la|:|=|cua benh nhan)/.test(q)) signals.push('chẩn đoán cá nhân');
    if (/(cccd|cmnd|can cuoc|the bhyt|ma the|so the|dien thoai|sdt|ma benh nhan|ma bn|ma ho so|ma benh an)[^a-z0-9]{0,4}[a-z0-9]{4,}/.test(q)) signals.push('mã định danh');
    if (/(benh nhan|ho ten)\s+[A-ZÀ-ỸĐ]/u.test(cleanText(question))) signals.push('họ tên bệnh nhân');
    return signals;
  }

  // Bí mật/xác thực không ghi hàng chờ, kể cả đã che. "Token" ký số USB
  // là nghiệp vụ thường nên chỉ chặn token khi kèm giá trị.
  function hasSecret(question) {
    const q = noAccentText(question);
    return /\b(bearer\s+\S+|sk-[a-z0-9_-]{8,}|aiza[0-9a-z_-]{10,}|ghp_|github_pat_)/.test(q)
      || /\b(mat khau|password|api[_ -]?key|secret|ma xac thuc|ma dong bo|khoa bi mat|otp|totp|authenticator)\b/.test(q)
      || /\b(access[_ -]?token|refresh[_ -]?token|token)\s*(la|:|=|-)\s*\S+/.test(q);
  }

  const GENERIC_WORDS = new Set(('toi minh ban anh chi em dang gap bi loi hong khong duoc nay do roi ro chua biet giup hoi cach lam sao nhu the nao gi khi o dau a oi can muon xin vui long cho thang').split(' '));
  const contentWords = (question) => normalizeForDedup(question).split(' ')
    .filter((word) => word.length > 1 && !GENERIC_WORDS.has(word));
  const isSpecificQuestion = (question) => Boolean(msgCodeOfText(question))
    || contentWords(question).length >= 3;
  const isRecordableQuestion = (question) => Boolean(msgCodeOfText(question))
    || (normalizeForDedup(question).length >= 8 && contentWords(question).length >= 2);

  // Hash ổn định của câu đã che + loại câu, không chứa nội dung thô.
  function cyrb53(text, seed) {
    let h1 = 0xdeadbeef ^ seed;
    let h2 = 0x41c6ce57 ^ seed;
    for (let i = 0; i < text.length; i++) {
      const ch = text.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return [h2 >>> 0, h1 >>> 0];
  }
  function stableHash(input) {
    return [...cyrb53(input, 0), ...cyrb53(input, 0x9e3779b9)]
      .map((n) => n.toString(16).padStart(8, '0')).join('');
  }
  function stableId(kind, scrubbedQuestion) {
    return stableHash(`${kind}\n${normalizeForDedup(scrubbedQuestion)}`);
  }

  function buildItem({ question, kind, menu, field, msgCode, appVersion, now }) {
    const scrubbed = scrubQuestion(question);
    const suspect = scrubbed.found.length > 0 || suspectSignals(question).length > 0;
    const at = new Date(now ?? Date.now()).toISOString();
    const safeKind = kind === 'error' ? 'error' : 'guide';
    const text = scrubbed.text.slice(0, MAX_QUESTION);
    return {
      id: stableId(safeKind, text),
      question: text,
      kind: safeKind,
      menu: scrubQuestion(menu || '').text.slice(0, 160),
      field: scrubQuestion(field || '').text.slice(0, 120),
      msgCode: msgCodeOfText(msgCode) || msgCodeOfText(text),
      appVersion: String(appVersion || ''),
      firstAt: at,
      lastAt: at,
      count: 1,
      status: suspect ? 'suspect' : 'pending',
    };
  }

  // Khử trùng theo câu đã che không dấu + loại (chính là id). Đầy 200 thì
  // không thêm mục mới, không xóa âm thầm mục chưa gửi; câu trùng vẫn
  // tăng số lần. Nghi nhạy cảm chỉ nâng lên, không bao giờ hạ xuống.
  function enqueue(items, item) {
    const list = [...items];
    const at = list.findIndex((entry) => entry.id === item.id);
    if (at >= 0) {
      const old = list[at];
      list[at] = {
        ...old,
        menu: old.menu || item.menu,
        field: old.field || item.field,
        msgCode: old.msgCode || item.msgCode,
        appVersion: item.appVersion || old.appVersion,
        lastAt: item.lastAt,
        count: (old.count || 1) + 1,
        status: old.status === 'suspect' || item.status === 'suspect' ? 'suspect' : 'pending',
      };
      return { items: list, item: list[at], duplicate: true, full: false };
    }
    if (list.length >= MAX_ITEMS) return { items: list, item: null, duplicate: false, full: true };
    list.push(item);
    return { items: list, item, duplicate: false, full: false };
  }

  // Hợp đồng với trung gian: câu nghi nhạy cảm luôn bị loại khỏi lô.
  function buildPayload(items) {
    return {
      version: 1,
      items: items.filter((item) => item.status === 'pending').slice(0, MAX_BATCH)
        .map((item) => ({
          id: item.id, question: item.question, kind: item.kind,
          menu: item.menu || '', field: item.field || '', msgCode: item.msgCode || '',
          appVersion: item.appVersion || '', firstAt: item.firstAt,
          lastAt: item.lastAt, count: item.count || 1,
        })),
    };
  }

  // ---- Phản hồi người dùng ----
  // Câu/đáp án/mô tả (và menu/tham chiếu) đều qua scrubQuestion trước khi
  // lưu; bản chưa che không bao giờ vào hàng chờ. Bí mật/xác thực bị chặn
  // hẳn (kể cả chỉ nhắc "mật khẩu" — cùng cổng hasSecret của hàng chờ câu
  // chưa trả lời). Nghi nhạy cảm ở bất cứ trường nào thì bản ghi là
  // 'suspect' và không vào payload gửi ngoài. feedback_id ổn định từ loại +
  // câu/đáp án/mô tả ĐÃ CHE (không dấu, có ranh giới trường) nên bấm lại
  // cùng phản hồi hoặc gửi lại sau lỗi mạng không sinh dòng trùng;
  // request_id chính là feedback_id.
  function buildFeedbackRecord({
    type, question, answer, comment, relatedMenu, knowledgeReference, appVersion, now,
  } = {}) {
    if (!FEEDBACK_TYPES.some((entry) => entry.id === type)) {
      return { ok: false, reason: 'invalid-type' };
    }
    const raw = {
      question: String(question ?? ''),
      answer: String(answer ?? ''),
      comment: String(comment ?? ''),
      menu: Array.isArray(relatedMenu)
        ? relatedMenu.filter(Boolean).join(' > ')
        : String(relatedMenu ?? ''),
      reference: String(knowledgeReference ?? ''),
    };
    if (Object.values(raw).some((value) => hasSecret(value))) {
      return { ok: false, reason: 'secret' };
    }
    const scrubbed = Object.fromEntries(
      Object.entries(raw).map(([key, value]) => [key, scrubQuestion(value)]));
    const userQuestion = scrubbed.question.text.slice(0, MAX_QUESTION);
    if (!userQuestion) return { ok: false, reason: 'empty-question' };
    const aiAnswer = scrubbed.answer.text.slice(0, MAX_FEEDBACK_ANSWER);
    const userComment = scrubbed.comment.text.slice(0, MAX_FEEDBACK_COMMENT);
    const suspect = Object.entries(raw).some(([key, value]) =>
      scrubbed[key].found.length > 0 || suspectSignals(value).length > 0);
    const feedbackId = stableHash(['feedback', type,
      normalizeForDedup(userQuestion), normalizeForDedup(aiAnswer),
      normalizeForDedup(userComment)].join('\n'));
    return {
      ok: true,
      record: {
        feedback_id: feedbackId,
        request_id: feedbackId,
        created_at: new Date(now ?? Date.now()).toISOString(),
        addon_version: String(appVersion || ''),
        feedback_type: type,
        user_question: userQuestion,
        ai_answer: aiAnswer,
        user_comment: userComment,
        related_menu: scrubbed.menu.text.slice(0, 200),
        knowledge_reference: scrubbed.reference.text.slice(0, 120),
        processing_status: 'NEW',
        admin_note: '',
        resolution: '',
        status: suspect ? 'suspect' : 'pending',
      },
    };
  }

  // Chỉ giữ đúng trường của hợp đồng khi đọc lại từ storage; trạng thái xử
  // lý của hàng chờ trên máy luôn là NEW, ghi chú/kết quả Admin không nằm ở
  // addon. Nghi nhạy cảm chỉ giữ nguyên, không tự hạ xuống.
  function sanitizeFeedback(value) {
    if (!Array.isArray(value)) return [];
    return value.filter((record) => record
      && typeof record.feedback_id === 'string' && record.feedback_id
      && typeof record.user_question === 'string' && record.user_question.trim()
      && FEEDBACK_TYPES.some((entry) => entry.id === record.feedback_type))
      .slice(0, MAX_FEEDBACK).map((record) => ({
        feedback_id: record.feedback_id,
        request_id: record.feedback_id,
        created_at: String(record.created_at || ''),
        addon_version: String(record.addon_version || ''),
        feedback_type: record.feedback_type,
        user_question: record.user_question.slice(0, MAX_QUESTION),
        ai_answer: String(record.ai_answer || '').slice(0, MAX_FEEDBACK_ANSWER),
        user_comment: String(record.user_comment || '').slice(0, MAX_FEEDBACK_COMMENT),
        related_menu: String(record.related_menu || '').slice(0, 200),
        knowledge_reference: String(record.knowledge_reference || '').slice(0, 120),
        processing_status: 'NEW',
        admin_note: '',
        resolution: '',
        status: record.status === 'suspect' ? 'suspect' : 'pending',
      }));
  }

  // Hợp đồng với relay: phản hồi nghi nhạy cảm luôn bị loại, trường status
  // nội bộ không gửi, tối đa 20 mục và dừng trước giới hạn body của relay
  // (luôn gửi được ít nhất mục đầu tiên).
  function buildFeedbackPayload(records) {
    const byteLength = (text) => (typeof TextEncoder !== 'undefined'
      ? new TextEncoder().encode(text).length : text.length);
    const feedback = [];
    for (const record of records.filter((entry) => entry.status === 'pending')) {
      if (feedback.length >= MAX_FEEDBACK_BATCH) break;
      const { status, ...item } = record;
      if (feedback.length
        && byteLength(JSON.stringify({ version: 1, feedback: [...feedback, item] }))
          > MAX_FEEDBACK_BODY_BYTES) break;
      feedback.push(item);
    }
    return { version: 1, feedback };
  }

  function toMarkdown(items) {
    const lines = ['# Câu chưa trả lời — HIS AI Support', '',
      'Nội dung đã che dữ liệu nhạy cảm trước khi lưu. Câu ghi "nghi nhạy cảm" không được gửi đồng bộ.', ''];
    for (const item of items) {
      lines.push(`## ${item.question}`, '',
        `- Loại: ${item.kind === 'error' ? 'lỗi' : 'hướng dẫn'}${item.status === 'suspect' ? ' · nghi nhạy cảm' : ''}`,
        ...(item.menu ? [`- Menu: ${item.menu}`] : []),
        ...(item.field ? [`- Ô đang nhập: ${item.field}`] : []),
        ...(item.msgCode ? [`- Mã MSG: ${item.msgCode}`] : []),
        `- Số lần hỏi: ${item.count || 1} · lần đầu ${item.firstAt} · lần cuối ${item.lastAt} · bản ${item.appVersion || 'không rõ'}`,
        `- ID: ${item.id}`, '');
    }
    return lines.join('\n');
  }
  const toJson = (items) => JSON.stringify({ version: 1, items }, null, 2);

  function sanitizeItems(value) {
    if (!Array.isArray(value)) return [];
    return value.filter((item) => item && typeof item.id === 'string' && typeof item.question === 'string')
      .slice(0, MAX_ITEMS).map((item) => ({
        id: item.id, question: item.question.slice(0, MAX_QUESTION),
        kind: item.kind === 'error' ? 'error' : 'guide',
        menu: String(item.menu || ''), field: String(item.field || ''),
        msgCode: String(item.msgCode || ''), appVersion: String(item.appVersion || ''),
        firstAt: String(item.firstAt || ''), lastAt: String(item.lastAt || ''),
        count: Number(item.count) || 1,
        status: item.status === 'suspect' ? 'suspect' : 'pending',
      }));
  }

  // Lưu chrome.storage.local (hỗ trợ cả promise lẫn callback của bản
  // web), không có thì bộ nhớ tạm của phiên này.
  function defaultStorage() {
    const memory = {};
    const area = () => (typeof chrome !== 'undefined' ? chrome.storage?.local : null);
    return {
      async get(key) {
        const local = area();
        if (!local) return memory[key];
        const items = await new Promise((resolve) => {
          let done = false;
          const finish = (value) => { if (!done) { done = true; resolve(value || {}); } };
          try {
            const returned = local.get(key, finish);
            if (returned && typeof returned.then === 'function') returned.then(finish, () => finish({}));
          } catch (error) { finish({}); }
        });
        return items[key];
      },
      async set(key, value) {
        memory[key] = value;
        const local = area();
        if (local) await local.set({ [key]: value });
      },
      async remove(key) {
        delete memory[key];
        const local = area();
        if (local) await local.remove(key);
      },
    };
  }

  function create(deps = {}) {
    const storage = deps.storage || defaultStorage();
    const fetchFn = deps.fetch || ((...args) => globalThis.fetch(...args));
    const now = deps.now || (() => Date.now());
    const isAdmin = deps.isAdmin
      || (() => typeof adminUnlocked === 'function' && adminUnlocked());
    const appVersion = () => {
      if (deps.appVersion !== undefined) {
        return typeof deps.appVersion === 'function' ? deps.appVersion() : deps.appVersion;
      }
      try { return chrome.runtime.getManifest().version || ''; } catch (error) { return ''; }
    };
    const requestPermission = deps.requestPermission || (async (origin) => {
      if (typeof chrome === 'undefined' || !chrome.permissions?.request) return true;
      try { return Boolean(await chrome.permissions.request({ origins: [`${origin}/*`] })); }
      catch (error) { return false; }
    });
    let chain = Promise.resolve();
    const locked = (work) => {
      const run = chain.then(work, work);
      chain = run.catch(() => {});
      return run;
    };
    const list = async () => sanitizeItems(await storage.get(QUEUE_KEY));
    const saveItems = (items) => storage.set(QUEUE_KEY, items);
    const listFeedback = async () => sanitizeFeedback(await storage.get(FEEDBACK_KEY));
    const saveFeedback = (records) => storage.set(FEEDBACK_KEY, records);
    // Không bao giờ trả mã đồng bộ ra ngoài.
    const configStatus = async () => {
      const config = await readConfig();
      return config ? { configured: true, url: config.url } : { configured: false, url: '' };
    };
    const readConfig = async () => {
      const config = await storage.get(RELAY_KEY);
      return config && config.url && config.syncCode ? config : null;
    };

    async function recordIfMiss({ result, question, admin, restricted, system, menu, field } = {}) {
      if (result?.status !== 'miss') return { recorded: false, reason: result?.status || 'no-result' };
      if (admin) return { recorded: false, reason: 'admin' };
      if (restricted) return { recorded: false, reason: 'restricted' };
      if (system) return { recorded: false, reason: 'system' };
      if (hasSecret(question)) return { recorded: false, reason: 'secret' };
      if (!isRecordableQuestion(question)) return { recorded: false, reason: 'too-short' };
      const item = buildItem({
        question, kind: result.kind, menu, field,
        msgCode: result.msgCode || result.msg?.code, appVersion: appVersion(), now: now(),
      });
      return locked(async () => {
        const outcome = enqueue(await list(), item);
        if (outcome.full) return { recorded: false, reason: 'full' };
        await saveItems(outcome.items);
        if (deps.onChange) deps.onChange();
        return { recorded: true, duplicate: outcome.duplicate, item: outcome.item };
      });
    }

    async function saveConfig({ url, syncCode } = {}) {
      if (!isAdmin()) return { ok: false, reason: 'admin-locked' };
      let parsed = null;
      try { parsed = new URL(cleanText(url)); } catch (error) { parsed = null; }
      if (!parsed || parsed.protocol !== 'https:' || parsed.username || parsed.password) {
        return { ok: false, reason: 'bad-url' };
      }
      parsed.hash = '';
      const old = await readConfig();
      const code = cleanText(syncCode)
        || (old && old.url === parsed.href ? old.syncCode : '');
      if (!code) return { ok: false, reason: 'missing-code' };
      if (!await requestPermission(parsed.origin)) return { ok: false, reason: 'permission-denied' };
      await storage.set(RELAY_KEY, { url: parsed.href, syncCode: code });
      return { ok: true, url: parsed.href };
    }

    async function sendBatch({ confirmed, payload } = {}) {
      if (!isAdmin()) return { ok: false, reason: 'admin-locked' };
      const config = await readConfig();
      if (!config) return { ok: false, reason: 'not-configured' };
      const items = await list();
      const body = payload || buildPayload(items);
      if (!body.items.length) return { ok: false, reason: 'nothing-to-send' };
      if (!confirmed) return { ok: false, reason: 'not-confirmed' };
      // Lô đã xem trước phải còn nguyên trong hàng chờ; đổi rồi thì xem
      // trước lại, không gửi khác với bản Admin đã đọc.
      const pending = new Set(items.filter((item) => item.status === 'pending').map((item) => item.id));
      if (!body.items.every((item) => pending.has(item.id))) return { ok: false, reason: 'queue-changed' };
      let response;
      try {
        response = await fetchFn(config.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.syncCode}` },
          body: JSON.stringify(body),
        });
      } catch (error) { return { ok: false, reason: 'network' }; }
      if (response.status !== 200) return { ok: false, reason: 'http', status: response.status };
      let data = null;
      try { data = await response.json(); } catch (error) { data = null; }
      if (!data || !Array.isArray(data.accepted) || !Array.isArray(data.existing)) {
        return { ok: false, reason: 'bad-response' };
      }
      const sent = new Set(body.items.map((item) => item.id));
      const remove = new Set([...data.accepted, ...data.existing].filter((id) => sent.has(id)));
      const rejected = Array.isArray(data.rejected) ? data.rejected : [];
      await locked(async () => saveItems((await list()).filter((item) => !remove.has(item.id))));
      if (deps.onChange) deps.onChange();
      return { ok: true, removed: [...remove], accepted: data.accepted, existing: data.existing, rejected };
    }

    // Hàng chờ phản hồi: trùng feedback_id không thêm dòng (kể cả khi đã
    // đầy), đầy 50 thì báo đầy, không xóa âm thầm mục chưa gửi.
    async function enqueueFeedback(record) {
      const clean = sanitizeFeedback([record])[0];
      if (!clean) return { ok: false, reason: 'invalid', duplicate: false, full: false };
      return locked(async () => {
        const records = await listFeedback();
        const existing = records.find((entry) => entry.feedback_id === clean.feedback_id);
        if (existing) return { ok: true, duplicate: true, full: false, record: existing };
        if (records.length >= MAX_FEEDBACK) {
          return { ok: false, reason: 'full', duplicate: false, full: true, record: null };
        }
        await saveFeedback([...records, clean]);
        if (deps.onChange) deps.onChange();
        return { ok: true, duplicate: false, full: false, record: clean };
      });
    }

    // Gửi phản hồi qua ĐÚNG cấu hình relay sẵn có, và giữ quy tắc hiện tại:
    // cấu hình/gửi chỉ trong phiên Admin (relay chỉ biết mã đồng bộ, nên mở
    // gửi cho mọi máy là phát mã đó cho mọi máy). Chưa cấu hình thì không
    // gọi mạng. Chỉ mục pending, sau xem trước + xác nhận; payload đã xem
    // trước được truyền lại nguyên vẹn nếu giao diện có. Lỗi mạng/HTTP/phản
    // hồi hỏng giữ nguyên hàng chờ; thành công chỉ xóa accepted/existing,
    // mục bị từ chối ở lại. Gửi lại cùng feedback_id: relay trả existing.
    async function sendFeedback({ confirmed, payload } = {}) {
      const config = await readConfig();
      if (!config) return { ok: false, reason: 'not-configured' };
      if (!isAdmin()) return { ok: false, reason: 'admin-locked' };
      const records = await listFeedback();
      const body = payload || buildFeedbackPayload(records);
      if (!Array.isArray(body.feedback) || !body.feedback.length) {
        return { ok: false, reason: 'nothing-to-send' };
      }
      if (!confirmed) return { ok: false, reason: 'not-confirmed' };
      const pending = new Set(records.filter((record) => record.status === 'pending')
        .map((record) => record.feedback_id));
      if (!body.feedback.every((item) => pending.has(item.feedback_id))) {
        return { ok: false, reason: 'queue-changed' };
      }
      let response;
      try {
        response = await fetchFn(config.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.syncCode}` },
          body: JSON.stringify(body),
        });
      } catch (error) { return { ok: false, reason: 'network' }; }
      if (response.status !== 200) return { ok: false, reason: 'http', status: response.status };
      let data = null;
      try { data = await response.json(); } catch (error) { data = null; }
      if (!data || !Array.isArray(data.accepted) || !Array.isArray(data.existing)) {
        return { ok: false, reason: 'bad-response' };
      }
      const sent = new Set(body.feedback.map((item) => item.feedback_id));
      const remove = new Set([...data.accepted, ...data.existing].filter((id) => sent.has(id)));
      const rejected = Array.isArray(data.rejected) ? data.rejected : [];
      await locked(async () => saveFeedback(
        (await listFeedback()).filter((record) => !remove.has(record.feedback_id))));
      if (deps.onChange) deps.onChange();
      return { ok: true, removed: [...remove], accepted: data.accepted, existing: data.existing, rejected };
    }

    return {
      MAX_ITEMS, MAX_QUESTION, MAX_BATCH, QUEUE_KEY, RELAY_KEY,
      FEEDBACK_TYPES, FEEDBACK_KEY, MAX_FEEDBACK, MAX_FEEDBACK_BATCH,
      buildFeedbackPayload, enqueueFeedback, listFeedback, sendFeedback,
      buildFeedback: (input = {}) => buildFeedbackRecord({
        ...input,
        appVersion: input.appVersion ?? appVersion(),
        now: input.now ?? now(),
      }),
      removeFeedback: (id) => locked(async () => {
        const records = await listFeedback();
        const kept = records.filter((record) => record.feedback_id !== id);
        await saveFeedback(kept);
        return { ok: true, removed: kept.length !== records.length };
      }),
      previewFeedback: async () => buildFeedbackPayload(await listFeedback()),
      feedbackConfigStatus: configStatus,
      scrubQuestion, suspectSignals, hasSecret, isSpecificQuestion, isRecordableQuestion,
      stableId, buildItem, enqueue, buildPayload, toMarkdown, toJson,
      list, recordIfMiss, saveConfig, sendBatch, configStatus,
      deleteConfig: async () => {
        if (!isAdmin()) return { ok: false, reason: 'admin-locked' };
        await storage.remove(RELAY_KEY);
        return { ok: true };
      },
      remove: (id) => locked(async () => saveItems((await list()).filter((item) => item.id !== id))),
      clear: () => locked(async () => saveItems([])),
      previewBatch: async () => buildPayload(await list()),
      isAdmin,
    };
  }

  const client = create({ onChange: () => renderUnanswered() });
  globalThis.HisUnanswered = { ...client, create };

  // ---- Giao diện trong Cấu hình ----
  const el = (id) => (typeof document !== 'undefined' ? document.getElementById(id) : null);
  let uiState = { items: [], configured: false, admin: null };
  const dateText = (iso) => {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat('vi-VN').format(date);
  };
  function setStatus(text) { const node = el('unanswered-status'); if (node) node.textContent = text; }

  function confirmDialog(message, confirmLabel) {
    return new Promise((resolve) => {
      const dialog = el('unanswered-confirm');
      if (!dialog || typeof dialog.showModal !== 'function') { resolve(false); return; }
      el('unanswered-confirm-text').textContent = message;
      const yes = el('unanswered-confirm-yes');
      const no = el('unanswered-confirm-no');
      yes.textContent = confirmLabel;
      const finish = (value) => {
        yes.removeEventListener('click', onYes);
        no.removeEventListener('click', onNo);
        dialog.removeEventListener('cancel', onNo);
        if (dialog.open) dialog.close();
        resolve(value);
      };
      const onYes = () => finish(true);
      const onNo = (event) => { if (event) event.preventDefault(); finish(false); };
      yes.addEventListener('click', onYes);
      no.addEventListener('click', onNo);
      dialog.addEventListener('cancel', onNo);
      dialog.showModal();
      no.focus();
    });
  }

  function download(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function renderUnanswered() {
    if (!el('unanswered-section')) return;
    const [items, config] = await Promise.all([client.list(), client.configStatus()]);
    const admin = client.isAdmin();
    uiState = { items, configured: config.configured, admin };
    const pending = items.filter((item) => item.status === 'pending').length;
    const suspect = items.length - pending;
    el('unanswered-summary').textContent = items.length
      ? `${pending} câu chờ gửi · ${suspect} câu nghi nhạy cảm · ${items.length}/${MAX_ITEMS} mục`
        + (items.length >= MAX_ITEMS ? ' — hàng chờ đã đầy, câu mới không được thêm cho tới khi gửi hoặc xóa bớt.' : '')
      : 'Chưa có câu nào trong hàng chờ.';
    const listNode = el('unanswered-list');
    listNode.replaceChildren();
    for (const item of items) {
      const row = document.createElement('div');
      row.className = 'unanswered-item';
      const body = document.createElement('div');
      body.className = 'unanswered-body';
      const question = document.createElement('p');
      question.textContent = item.question;
      const meta = document.createElement('p');
      meta.className = 'muted';
      meta.textContent = [
        item.kind === 'error' ? 'Lỗi' : 'Hướng dẫn',
        item.status === 'suspect' ? 'nghi nhạy cảm — không gửi được' : '',
        item.menu, item.field ? `ô ${item.field}` : '', item.msgCode,
        `${item.count || 1} lần`, dateText(item.lastAt),
      ].filter(Boolean).join(' · ');
      body.append(question, meta);
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'btn btn-ghost';
      remove.textContent = 'Xóa';
      remove.setAttribute('aria-label', `Xóa câu: ${item.question.slice(0, 60)}`);
      remove.addEventListener('click', async () => {
        if (!await confirmDialog(`Xóa câu này khỏi hàng chờ?\n\n${item.question}`, 'Xóa câu này')) return;
        await client.remove(item.id);
        setStatus('Đã xóa một câu khỏi hàng chờ.');
        renderUnanswered();
      });
      row.append(body, remove);
      listNode.appendChild(row);
    }
    el('unanswered-export-md').disabled = !items.length;
    el('unanswered-export-json').disabled = !items.length;
    el('unanswered-clear').disabled = !items.length;
    el('unanswered-admin').hidden = !admin;
    el('unanswered-admin-locked').hidden = admin;
    if (admin) {
      const urlNode = el('unanswered-relay-url');
      if (document.activeElement !== urlNode) urlNode.value = config.url;
      el('unanswered-config-status').textContent = config.configured
        ? 'Đã lưu trung gian và mã đồng bộ trên máy này. Mã không hiện lại; để trống ô mã thì giữ mã đã lưu cho cùng địa chỉ.'
        : 'Chưa cấu hình trung gian nên addon không gọi mạng.';
      el('unanswered-config-delete').disabled = !config.configured;
    }
    const send = el('unanswered-send');
    send.disabled = !admin || !config.configured || !pending;
    send.textContent = !admin ? 'Gửi đồng bộ (cần mở Admin)'
      : !config.configured ? 'Gửi đồng bộ (chưa cấu hình)'
        : !pending ? 'Gửi đồng bộ (không có câu gửi được)'
          : `Xem trước và gửi ${Math.min(pending, MAX_BATCH)} câu`;
  }

  async function openSendPreview() {
    const payload = await client.previewBatch();
    if (!payload.items.length) { renderUnanswered(); return; }
    const dialog = el('unanswered-send-preview');
    el('unanswered-payload').textContent = JSON.stringify(payload, null, 2);
    const check = el('unanswered-send-check');
    const yes = el('unanswered-send-yes');
    const no = el('unanswered-send-no');
    check.checked = false;
    yes.disabled = true;
    const sync = () => { yes.disabled = !check.checked; };
    const finish = () => {
      check.removeEventListener('change', sync);
      yes.removeEventListener('click', onYes);
      no.removeEventListener('click', onNo);
      dialog.removeEventListener('cancel', onNo);
      if (dialog.open) dialog.close();
    };
    const onNo = (event) => { if (event) event.preventDefault(); finish(); };
    const onYes = async () => {
      yes.disabled = true;
      const result = await client.sendBatch({ confirmed: check.checked, payload });
      finish();
      setStatus(result.ok
        ? `Đã đồng bộ: ${result.removed.length} câu rời hàng chờ`
          + (result.rejected.length ? `, ${result.rejected.length} câu bị từ chối và vẫn ở lại hàng chờ.` : '.')
        : 'Chưa gửi được, hàng chờ giữ nguyên. Kiểm tra địa chỉ trung gian, mã đồng bộ và kết nối mạng rồi thử lại.');
      renderUnanswered();
    };
    check.addEventListener('change', sync);
    yes.addEventListener('click', onYes);
    no.addEventListener('click', onNo);
    dialog.addEventListener('cancel', onNo);
    dialog.showModal();
  }

  function initUnansweredUi() {
    if (!el('unanswered-section')) return;
    el('unanswered-export-md').addEventListener('click', async () =>
      download('cau-chua-tra-loi.md', toMarkdown(await client.list()), 'text/markdown;charset=utf-8'));
    el('unanswered-export-json').addEventListener('click', async () =>
      download('cau-chua-tra-loi.json', toJson(await client.list()), 'application/json;charset=utf-8'));
    el('unanswered-clear').addEventListener('click', async () => {
      if (!await confirmDialog('Xóa tất cả câu trong hàng chờ, kể cả câu chưa gửi?', 'Xóa tất cả')) return;
      await client.clear();
      setStatus('Đã xóa tất cả câu trong hàng chờ.');
      renderUnanswered();
    });
    el('unanswered-config-save').addEventListener('click', async () => {
      const codeNode = el('unanswered-relay-code');
      const result = await client.saveConfig({
        url: el('unanswered-relay-url').value, syncCode: codeNode.value,
      });
      codeNode.value = '';
      setStatus(result.ok ? 'Đã lưu cấu hình trung gian trên máy này.'
        : result.reason === 'bad-url' ? 'Địa chỉ trung gian phải là HTTPS hợp lệ, không kèm tài khoản/mật khẩu. Chưa lưu.'
          : result.reason === 'missing-code' ? 'Nhập mã đồng bộ cho địa chỉ này. Chưa lưu.'
            : result.reason === 'permission-denied' ? 'Bạn chưa cấp quyền cho địa chỉ trung gian nên chưa lưu cấu hình.'
              : 'Chỉ lưu cấu hình trung gian trong phiên Admin đang mở.');
      renderUnanswered();
    });
    el('unanswered-config-delete').addEventListener('click', async () => {
      if (!await confirmDialog('Xóa cấu hình trung gian và mã đồng bộ đã lưu trên máy này?', 'Xóa cấu hình')) return;
      await client.deleteConfig();
      el('unanswered-relay-code').value = '';
      setStatus('Đã xóa cấu hình trung gian. Hàng chờ vẫn giữ nguyên trên máy này.');
      renderUnanswered();
    });
    el('unanswered-send').addEventListener('click', openSendPreview);
    // Phiên Admin mở/khóa ở nơi khác trong panel: cập nhật form và nút gửi.
    setInterval(() => { if (client.isAdmin() !== uiState.admin) renderUnanswered(); }, 1000);
    try {
      chrome.storage?.onChanged?.addListener((changes) => {
        if (changes[QUEUE_KEY] || changes[RELAY_KEY]) renderUnanswered();
      });
    } catch (error) { /* không phải ngữ cảnh extension */ }
    renderUnanswered();
  }
  initUnansweredUi();
})();
