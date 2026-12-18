// HIS AI Support — relay Sheet + Telegram (Cloudflare Worker).
//
// 1.9.14: bốn luồng người dùng gửi qua endpoint công khai, không cần
// Admin/SYNC_CODE/GITHUB_TOKEN trên máy người dùng: Nhờ admin hỗ trợ
// ({support}), lỗi/câu chưa có ({items}), phản hồi ({feedback}). Relay
// validate chặt schema, lọc nhạy cảm phía máy chủ, giới hạn tần suất,
// khử trùng bằng hash/mã ghi nhận trong Google Sheet và chỉ báo Telegram
// cho dòng mới (hoặc dòng cũ có cờ notifyRetry sau lỗi Telegram rõ ràng).
// Kiến thức Admin dạy ({knowledge}) vẫn cần SYNC_CODE; relay không biết
// phiên Admin của addon nên mã này chỉ đặt trên máy Admin. Sheet là nơi
// lưu chính của các luồng trên, không ghi GitHub.
//
// Secrets phía máy chủ (Cloudflare, KHÔNG dán vào file/addon):
//   SHEET_WEBHOOK_URL + SHEET_SECRET — Apps Script ghi Sheet.
//   TELEGRAM_BOT_TOKEN + TELEGRAM_CHAT_ID — báo Admin.
//   SYNC_CODE — chỉ cho kiến thức Admin dạy.
// Thiếu/lỗi kênh nào thì kênh đó not-configured/error; không báo ok giả.
// Không log nội dung, mã đồng bộ hay token. Không mở CORS: addon dùng
// host_permissions cho đúng origin relay.
import "./sensitive-policy.js";
const POLICY = globalThis.HisSensitivePolicy;

const MAX_BODY_BYTES = 64 * 1024;
const MAX_ITEMS = 20;
const MAX_FEEDBACK = 20;
const MAX_KNOWLEDGE = 20;
const RATE_LIMIT_REQUESTS = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_GITHUB_ATTEMPTS = 3;

const DEFAULTS = {
  GITHUB_OWNER: "Vinhdo5885",
  GITHUB_REPO: "his-ai-support-private",
  GITHUB_PATH: "FAQ-CHUA-TRA-LOI.md",
  GITHUB_FEEDBACK_PATH: "PHAN-HOI-NGUOI-DUNG.md",
  GITHUB_BRANCH: "main",
};

// Danh sách mã đơn vị 5 số -> tên đơn vị. CHƯA có danh sách thật: để
// trống, không bịa tên. Khi chủ dự án gửi file danh sách, nạp vào
// relay/unit-directory.json rồi chạy scripts/gop-relay-bundle.js để
// nhúng vào bản gộp dán Cloudflare.
const UNIT_DIRECTORY = /*UNIT_DIRECTORY*/ {};
export function lookupUnitName(code, directory = UNIT_DIRECTORY) {
  const name = directory?.[String(code || '')];
  return typeof name === 'string' && name.trim() ? name.trim().slice(0, 120) : '';
}
export function formatUnit(code, directory = UNIT_DIRECTORY) {
  if (!code) return 'chưa khai';
  const name = lookupUnitName(code, directory);
  return name ? `${code} — ${name}` : `${code} — chưa rõ tên`;
}
// 1.9.23 chốt 13:01: Telegram/Sheet hiện [mã đơn vị] - [tên tài khoản],
// KHÔNG hiện tên đơn vị. Danh sách 764 vẫn giữ trong relay cho nơi khác
// cần tra cứu, nhưng không đưa vào thông báo/dòng ghi nhận.
export function cleanAccountName(value) {
  if (value === undefined || value === null || value === '') return { ok: true, value: '' };
  if (typeof value !== 'string' || CONTROL_RE.test(value)) return { ok: false };
  const text = value.replace(/\s+/g, ' ').trim();
  if (!text) return { ok: true, value: '' };
  if (containsSensitive(text)) return { ok: false, sensitive: true };
  if (text.length > 80 || text.includes('@')) return { ok: false };
  if (!/^[\p{L}\p{M}0-9][\p{L}\p{M}0-9 ._-]*$/u.test(text)) return { ok: false };
  if (!/[\p{L}]/u.test(text) || /\d{6,}/.test(text)) return { ok: false };
  return { ok: true, value: text };
}
export function formatUnitAccount(unitCode, accountName) {
  const code = /^(74|79|72)[0-9]{3}$/.test(String(unitCode || '')) ? String(unitCode) : '';
  const account = cleanAccountName(accountName).value || '';
  if (code && account) return `${code} - ${account}`;
  if (code) return `${code} - chưa rõ tên tài khoản`;
  if (account) return `chưa khai mã đơn vị - ${account}`;
  return 'chưa khai mã đơn vị - chưa rõ tên tài khoản';
}

const ITEM_FIELDS = new Set([
  "id", "question", "kind", "menu", "field", "msgCode",
  "appVersion", "unitCode", "accountName", "support", "notifyRetry", "firstAt", "lastAt", "count",
]);

const KNOWLEDGE_FIELDS = new Set([
  "id", "question", "guide", "status", "stage", "appVersion", "unitCode", "accountName",
  "createdAt", "updatedAt", "revision", "notify", "notifyRetry",
]);

const FEEDBACK_FIELDS = new Set([
  "feedback_id", "request_id", "created_at", "addon_version", "feedback_type",
  "user_question", "ai_answer", "user_comment", "related_menu",
  "knowledge_reference", "processing_status", "admin_note", "resolution", "notifyRetry", "unitCode", "accountName",
]);

export const FEEDBACK_TYPE_LABELS = {
  useful: "Hữu ích",
  wrong: "Sai",
  incomplete: "Chưa đầy đủ",
  "not-found": "Không tìm thấy nội dung",
  "wrong-menu": "Gợi ý menu không đúng",
  other: "Khác",
};

// ---------------------------------------------------------------- tiện ích

function jsonResponse(status, body, extraHeaders) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      ...(extraHeaders || {}),
    },
  });
}

function stripDiacritics(text) {
  return String(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

// Chuẩn hóa câu hỏi để khử trùng: không dấu, chữ thường, bỏ dấu câu,
// gộp khoảng trắng. "Cách nhập CCCD?" và "cach nhap cccd" thành một.
export function normalizeQuestion(text) {
  return stripDiacritics(String(text).toLowerCase())
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

async function sha256Bytes(text) {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(text),
  );
  return new Uint8Array(digest);
}

async function sha256Hex(text) {
  const bytes = await sha256Bytes(text);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function dedupHash(question, kind) {
  return sha256Hex(normalizeQuestion(question) + "|" + kind);
}

// Phản hồi idempotent theo feedback_id (addon tính ổn định từ loại + nội
// dung đã che, request_id chính là mã này): gửi lại cùng mã không thêm
// dòng, kể cả khi nội dung kèm theo khác đi. Marker trong file là hash của
// mã, cùng cơ chế với câu chưa trả lời.
export async function feedbackDedupHash(item) {
  // P1-007: máy chủ tự tính từ nội dung đã validate, không tin
  // feedback_id của client cho việc khử trùng (id chỉ để trả kết quả).
  return sha256Hex(["feedback", item.feedback_type,
    normalizeQuestion(item.user_question), normalizeQuestion(item.ai_answer || ""),
    normalizeQuestion(item.user_comment || "")].join("|"));
}
// So sánh hằng-thời-gian: băm SHA-256 cả hai phía rồi so từng byte không
// dừng sớm, nên thời gian trả lời không lộ mã đúng tới đâu.
async function timingSafeEqualText(a, b) {
  const [ha, hb] = await Promise.all([sha256Bytes(a), sha256Bytes(b)]);
  let diff = 0;
  for (let i = 0; i < ha.length; i++) diff |= ha[i] ^ hb[i];
  return diff === 0;
}

export function base64EncodeUtf8(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

export function base64DecodeUtf8(base64) {
  const binary = atob(String(base64).replace(/\s+/g, ""));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new TextDecoder().decode(bytes);
}

// Escape để câu hỏi/menu/ô không phá Markdown, HTML hay giả được marker
// khử trùng (<!-- his-faq:... --> trong câu sẽ thành &lt;!-- ...).
export function escapeMarkdown(text) {
  return String(text)
    .replace(/\s+/g, " ")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]|~])/g, "\\$1");
}

// ------------------------------------------------- lọc nhạy cảm phía máy chủ
//
// Addon đã không gửi câu nghi nhạy cảm; đây là lớp kiểm lại độc lập.
// Nguyên tắc: TỪ CHỐI nguyên mục (reason "sensitive"), không tự sửa âm thầm.
// Câu HIS bình thường phải qua được: nhắc "bệnh nhân", "BHYT", "CCCD" không
// kèm giá trị, số ngắn, MSG493, "4.0", số phiên bản, mã màn hình H004001.
// Giới hạn thật: tên người viết trơn không kèm nhãn (vd chỉ một họ tên trong
// câu) máy không nhận diện chắc được — vì vậy addon dặn không gõ dữ liệu
// bệnh nhân và Admin vẫn phải duyệt file riêng tư trước khi dùng.

export function containsSensitive(rawText) {
  if (rawText == null || rawText === "") return false;
  return POLICY.assessSensitive(rawText).blocked;
}

// ------------------------------------------------------------------ schema

const ID_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/;
const MSG_RE = /^MSG\d{1,6}$/;
const APP_VERSION_RE = /^[A-Za-z0-9][A-Za-z0-9._+-]{0,31}$/;
const ISO_RE =
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:?\d{2})$/;
const CONTROL_RE = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/;

function charLength(text) {
  return [...text].length;
}

function parseTimestamp(value, now) {
  if (typeof value !== "string" || !ISO_RE.test(value)) return null;
  const time = Date.parse(value);
  if (!Number.isFinite(time)) return null;
  // Hợp lý: từ 2020 tới tối đa 7 ngày sau hiện tại (chấp lệch đồng hồ máy).
  if (time < Date.UTC(2020, 0, 1) || time > now + 7 * 24 * 3600 * 1000) return null;
  return time;
}

function optionalText(value, maxLength) {
  if (value === undefined || value === null) return { ok: true, value: null };
  if (typeof value !== "string" || CONTROL_RE.test(value)) return { ok: false };
  const trimmed = value.trim();
  if (charLength(trimmed) > maxLength) return { ok: false };
  return { ok: true, value: trimmed === "" ? null : trimmed };
}

// Trả { item } nếu hợp lệ, hoặc { reason } ("invalid" | "sensitive").
export function validateItem(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { reason: "invalid" };
  }
  for (const key of Object.keys(raw)) {
    if (!ITEM_FIELDS.has(key)) return { reason: "invalid" }; // trường lạ
  }
  if (typeof raw.id !== "string" || !ID_RE.test(raw.id)) return { reason: "invalid" };
  if (typeof raw.question !== "string" || CONTROL_RE.test(raw.question)) {
    return { reason: "invalid" };
  }
  const question = raw.question.trim();
  if (charLength(question) < 8 || charLength(question) > 500) return { reason: "invalid" };
  if (raw.kind !== "guide" && raw.kind !== "error") return { reason: "invalid" };

  const menu = optionalText(raw.menu, 200);
  const field = optionalText(raw.field, 120);
  if (!menu.ok || !field.ok) return { reason: "invalid" };

  let msgCode = null;
  if (raw.msgCode !== undefined && raw.msgCode !== null && raw.msgCode !== "") {
    if (typeof raw.msgCode !== "string" || !MSG_RE.test(raw.msgCode)) {
      return { reason: "invalid" };
    }
    msgCode = raw.msgCode;
  }
  if (typeof raw.appVersion !== "string" || !APP_VERSION_RE.test(raw.appVersion)) {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode.toUpperCase();
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  if (raw.support !== undefined && typeof raw.support !== "boolean") return { reason: "invalid" };
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") return { reason: "invalid" };
  const firstAt = parseTimestamp(raw.firstAt, now);
  const lastAt = parseTimestamp(raw.lastAt, now);
  if (firstAt === null || lastAt === null || firstAt > lastAt) return { reason: "invalid" };
  if (!Number.isInteger(raw.count) || raw.count < 1 || raw.count > 10000) {
    return { reason: "invalid" };
  }

  if (
    containsSensitive(question) ||
    containsSensitive(menu.value) ||
    containsSensitive(field.value)
  ) {
    return { reason: "sensitive" };
  }

  return {
    item: {
      id: raw.id,
      question,
      kind: raw.kind,
      menu: menu.value,
      field: field.value,
      msgCode,
      appVersion: raw.appVersion,
      firstAt: new Date(firstAt).toISOString(),
      lastAt: new Date(lastAt).toISOString(),
      count: raw.count, unitCode, accountName: account.value, support: raw.support === true,
      notifyRetry: raw.notifyRetry === true,
    },
  };
}

function textField(value, maxLength, required = false) {
  if (typeof value !== "string" || CONTROL_RE.test(value)) return { ok: false };
  const trimmed = value.trim();
  if (charLength(trimmed) > maxLength || (required && trimmed === "")) return { ok: false };
  return { ok: true, value: trimmed };
}

// Phản hồi người dùng: schema chặt như câu chưa trả lời (trường lạ từ chối),
// kiểm lại nhạy cảm trên mọi trường chữ tự do. Addon chỉ được gửi bản ghi
// NEW với ghi chú/kết quả Admin để trống — trạng thái xử lý là việc của
// Admin trong kho riêng, không phải của máy gửi. Trả { feedback } hoặc
// { reason } ("invalid" | "sensitive").
export function validateFeedback(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) {
    return { reason: "invalid" };
  }
  for (const key of Object.keys(raw)) {
    if (!FEEDBACK_FIELDS.has(key)) return { reason: "invalid" }; // trường lạ
  }
  if (typeof raw.feedback_id !== "string" || !ID_RE.test(raw.feedback_id)) {
    return { reason: "invalid" };
  }
  if (raw.request_id !== raw.feedback_id) return { reason: "invalid" };
  const createdAt = parseTimestamp(raw.created_at, now);
  if (createdAt === null) return { reason: "invalid" };
  if (typeof raw.addon_version !== "string" || !APP_VERSION_RE.test(raw.addon_version)) {
    return { reason: "invalid" };
  }
  if (!Object.hasOwn(FEEDBACK_TYPE_LABELS, raw.feedback_type)) return { reason: "invalid" };
  if (raw.processing_status !== "NEW" || raw.admin_note !== "" || raw.resolution !== "") {
    return { reason: "invalid" };
  }
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode.toUpperCase();
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  const question = textField(raw.user_question, 500, true);
  const answer = textField(raw.ai_answer, 2000);
  const comment = textField(raw.user_comment, 1000);
  const menu = textField(raw.related_menu, 200);
  const reference = textField(raw.knowledge_reference, 120);
  if (!question.ok || !answer.ok || !comment.ok || !menu.ok || !reference.ok) {
    return { reason: "invalid" };
  }
  if ([question, answer, comment, menu, reference]
    .some((field) => containsSensitive(field.value))) {
    return { reason: "sensitive" };
  }
  return {
    feedback: {
      feedback_id: raw.feedback_id,
      request_id: raw.feedback_id,
      created_at: new Date(createdAt).toISOString(),
      addon_version: raw.addon_version,
      feedback_type: raw.feedback_type,
      user_question: question.value,
      ai_answer: answer.value,
      user_comment: comment.value,
      related_menu: menu.value,
      knowledge_reference: reference.value,
      processing_status: "NEW",
      admin_note: "",
      resolution: "", unitCode, accountName: account.value,
      notifyRetry: raw.notifyRetry === true,
    },
  };
}

// Kiến thức Admin dạy: addon chỉ gửi sau phiên Admin; relay kiểm lại
// schema + nhạy cảm. Cùng id qua các giai đoạn để Apps Script upsert một
// dòng duy nhất. Trạng thái/duyệt do relay chốt, client không tự duyệt.
export function validateKnowledge(raw, now = Date.now()) {
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return { reason: "invalid" };
  for (const key of Object.keys(raw)) if (!KNOWLEDGE_FIELDS.has(key)) return { reason: "invalid" };
  if (typeof raw.id !== "string" || !ID_RE.test(raw.id)) return { reason: "invalid" };
  const question = textField(raw.question, 500, true);
  const guide = textField(raw.guide, 5000);
  if (!question.ok || !guide.ok) return { reason: "invalid" };
  const expected = { question: "Đang xử lý", guide: "Đã bổ sung hướng dẫn", cancel: "Không xử lý" };
  if (!Object.hasOwn(expected, raw.stage) || raw.status !== expected[raw.stage]) {
    return { reason: "invalid" };
  }
  if (raw.stage === "guide" && !guide.value) return { reason: "invalid" };
  if (raw.notify !== (raw.stage === "guide")) return { reason: "invalid" };
  if (raw.notifyRetry !== undefined && typeof raw.notifyRetry !== "boolean") {
    return { reason: "invalid" };
  }
  if (typeof raw.appVersion !== "string" || !APP_VERSION_RE.test(raw.appVersion)) {
    return { reason: "invalid" };
  }
  const createdAt = parseTimestamp(raw.createdAt, now);
  const updatedAt = parseTimestamp(raw.updatedAt, now);
  if (createdAt === null || updatedAt === null || createdAt > updatedAt) return { reason: "invalid" };
  if (!Number.isInteger(raw.revision) || raw.revision < 1 || raw.revision > 10000) {
    return { reason: "invalid" };
  }
  let unitCode = "";
  if (raw.unitCode !== undefined && raw.unitCode !== null && raw.unitCode !== "") {
    if (typeof raw.unitCode !== "string" || !/^(74|79|72)[0-9]{3}$/.test(raw.unitCode)) return { reason: "invalid" };
    unitCode = raw.unitCode;
  }
  const account = cleanAccountName(raw.accountName);
  if (!account.ok) return { reason: account.sensitive ? "sensitive" : "invalid" };
  if (containsSensitive(question.value) || containsSensitive(guide.value)) {
    return { reason: "sensitive" };
  }
  return { knowledge: {
    id: raw.id, question: question.value, guide: guide.value,
    status: raw.status, stage: raw.stage, appVersion: raw.appVersion,
    createdAt: new Date(createdAt).toISOString(),
    updatedAt: new Date(updatedAt).toISOString(),
    revision: raw.revision, notify: raw.notify, notifyRetry: raw.notifyRetry === true,
    unitCode, accountName: account.value,
  } };
}

// ------------------------------------------------------------ giới hạn tần suất
//
// Bộ nhớ của riêng một isolate, theo IP: 10 yêu cầu / 10 phút. Cloudflare có
// thể chạy nhiều isolate nên đây chỉ là lớp chặn lạm dụng cơ bản, KHÔNG bảo
// đảm giới hạn toàn cục (muốn chắc phải dùng KV/Durable Objects/rate limiting
// của Cloudflare). Nhiều máy cùng một IP mạng bệnh viện cũng dùng chung hạn mức.

const rateBuckets = new Map();

export function resetRateLimitForTest() {
  rateBuckets.clear();
}

function isRateLimited(ip, now) {
  const key = ip || "unknown";
  if (rateBuckets.size > 10000) {
    for (const [k, times] of rateBuckets) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) rateBuckets.delete(k);
    }
  }
  const recent = (rateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= RATE_LIMIT_REQUESTS) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  return false;
}

// ------------------------------------------------------------ file FAQ

const FILE_HEADER = `# FAQ chưa trả lời — HIS AI Support

> Danh sách câu hỏi addon chưa trả lời được, chờ Admin duyệt và bổ sung đáp án.
> Đây KHÔNG phải tri thức chính thức: chưa được kiểm chứng, không đưa thẳng vào
> chatbot. Câu nghi chứa dữ liệu nhạy cảm đã bị chặn ở addon và kiểm lại ở máy
> chủ, nhưng Admin vẫn phải rà trước khi dùng và không điền dữ liệu bệnh nhân
> thật vào file này. Câu trùng (cùng nội dung chuẩn hóa và loại) không được
> thêm lại và số lần hỏi không tự cập nhật, để gửi lại nhiều lần vẫn an toàn.

`;

export function existingHashes(content) {
  const hashes = new Set();
  for (const m of String(content).matchAll(/<!--\s*his-faq:([0-9a-f]{64})\s*-->/g)) {
    hashes.add(m[1]);
  }
  return hashes;
}

export function renderItem(item, hash) {
  const kindLabel = item.kind === "error" ? "Xử lý lỗi" : "Hướng dẫn thao tác";
  const orNone = (v) => (v ? escapeMarkdown(v) : "(không có)");
  return [
    `<!-- his-faq:${hash} -->`,
    `### Câu hỏi: ${escapeMarkdown(item.question)}`,
    "",
    `- **Loại:** ${kindLabel}`,
    `- **Menu:** ${orNone(item.menu)}`,
    `- **Ô đang nhập:** ${orNone(item.field)}`,
    `- **Mã MSG:** ${item.msgCode || "(không có)"}`,
    `- **Phiên bản addon:** ${escapeMarkdown(item.appVersion)}`,
    `- **Số lần hỏi:** ${item.count}`,
    `- **Lần đầu:** ${item.firstAt}`,
    `- **Lần cuối:** ${item.lastAt}`,
    `- **Trạng thái:** Chờ bổ sung`,
    "",
    "**Đáp án (Admin điền):**",
    "",
    "---",
    "",
  ].join("\n");
}

const FEEDBACK_FILE_HEADER = `# Phản hồi người dùng — HIS AI Support

> Phản hồi về câu trả lời của addon, chờ Admin duyệt. Đây KHÔNG phải tri thức
> chính thức: nội dung người dùng mô tả chưa được kiểm chứng, không đưa thẳng
> vào chatbot. Câu/đáp án/mô tả nghi chứa dữ liệu nhạy cảm đã bị chặn ở addon
> và kiểm lại ở máy chủ, nhưng Admin vẫn phải rà trước khi dùng và không điền
> dữ liệu bệnh nhân thật vào file này. Gửi lại cùng mã phản hồi không thêm
> dòng mới, để thử lại sau lỗi mạng vẫn an toàn.

`;

export function existingFeedbackHashes(content) {
  const hashes = new Set();
  for (const m of String(content).matchAll(/<!--\s*his-feedback:([0-9a-f]{64})\s*-->/g)) {
    hashes.add(m[1]);
  }
  return hashes;
}

export function renderFeedback(item, hash) {
  const orNone = (v) => (v ? escapeMarkdown(v) : "(không có)");
  return [
    `<!-- his-feedback:${hash} -->`,
    `### Phản hồi: ${FEEDBACK_TYPE_LABELS[item.feedback_type]} — ${escapeMarkdown(item.user_question)}`,
    "",
    `- **Mã phản hồi:** \`${item.feedback_id}\``,
    `- **Loại:** ${FEEDBACK_TYPE_LABELS[item.feedback_type]} (${item.feedback_type})`,
    `- **Menu liên quan:** ${orNone(item.related_menu)}`,
    `- **Tham chiếu tri thức:** ${orNone(item.knowledge_reference)}`,
    `- **Phiên bản addon:** ${escapeMarkdown(item.addon_version)}`,
    `- **Thời điểm:** ${item.created_at}`,
    `- **Trạng thái:** NEW`,
    "",
    `**Đáp án của addon:** ${orNone(item.ai_answer)}`,
    "",
    `**Mô tả của người dùng:** ${orNone(item.user_comment)}`,
    "",
    "**Ghi chú Admin:**",
    "",
    "**Kết quả xử lý:**",
    "",
    "---",
    "",
  ].join("\n");
}

// ------------------------------------------------------------ GitHub API

function githubConfig(env, pathKey = "GITHUB_PATH") {
  // Khóa cứng đích: env chỉ còn secret, không đổi được owner/repo/file.
  const cfg = { ...DEFAULTS };
  const path = cfg[pathKey].split("/").map(encodeURIComponent).join("/");
  cfg.repoUrl = `https://api.github.com/repos/${encodeURIComponent(cfg.GITHUB_OWNER)}`
    + `/${encodeURIComponent(cfg.GITHUB_REPO)}`;
  cfg.url = `${cfg.repoUrl}/contents/${path}`;
  return cfg;
}

async function verifyPrivateRepo(env, cfg) {
  const res = await fetch(cfg.repoUrl, { headers: githubHeaders(env) });
  if (res.status !== 200) throw new Error("github_repo_check_failed");
  const data = await res.json();
  if (data?.private !== true) throw new Error("github_repo_not_private");
}
function githubHeaders(env) {
  return {
    Authorization: `Bearer ${env.GITHUB_TOKEN}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "his-ai-support-relay",
  };
}

// null = file chưa có; ném lỗi chung cho mọi trường hợp hỏng khác.
async function readFaqFile(env, cfg) {
  const res = await fetch(
    `${cfg.url}?ref=${encodeURIComponent(cfg.GITHUB_BRANCH)}`,
    { headers: githubHeaders(env) },
  );
  if (res.status === 404) return null;
  if (res.status !== 200) throw new Error("github_read_failed");
  const data = await res.json();
  if (typeof data.content !== "string" || typeof data.sha !== "string") {
    throw new Error("github_read_failed");
  }
  return { content: base64DecodeUtf8(data.content), sha: data.sha };
}

async function writeFaqFile(env, cfg, content, sha,
  message = "Thêm câu hỏi chờ duyệt từ HIS AI Support") {
  const body = {
    message,
    content: base64EncodeUtf8(content),
    branch: cfg.GITHUB_BRANCH,
  };
  if (sha) body.sha = sha;
  const res = await fetch(cfg.url, {
    method: "PUT",
    headers: { ...githubHeaders(env), "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (res.status === 200 || res.status === 201) return "ok";
  if (res.status === 409 || res.status === 422) return "conflict";
  throw new Error("github_write_failed");
}

// ------------------------------------------------- Telegram + Google Sheet

export function sheetRow(entry, isFeedback) {
  const item = entry.item;
  if (entry.type === 'knowledge') {
    return { hash: item.id, type: 'knowledge', at: item.updatedAt,
      kind: 'Kiến thức Admin dạy', unitCode: item.unitCode || '', accountName: item.accountName || '',
      question: `[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.question}`,
      guide: item.guide, keywords: item.question, menu: '', msgCode: '',
      appVersion: item.appVersion, count: 1, status: item.status,
      stage: item.stage, revision: item.revision };
  }
  return isFeedback
    ? { hash: entry.hash, type: 'feedback', at: item.created_at,
        kind: item.feedback_type, unitCode: item.unitCode || '', accountName: item.accountName || '',
        question: [`[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.user_question}`,
          item.user_comment ? `Góp ý: ${item.user_comment}` : '',
          `Loại phản hồi: ${FEEDBACK_TYPE_LABELS[item.feedback_type] || item.feedback_type}`]
          .filter(Boolean).join(' — ').slice(0, 500),
        menu: item.related_menu || '', msgCode: '', appVersion: item.addon_version,
        count: 1, status: 'NEW' }
    : { hash: entry.hash, type: 'question', at: item.lastAt, kind: item.support ? 'Nhờ admin hỗ trợ' : item.kind,
        question: `[${formatUnitAccount(item.unitCode, item.accountName)}] — ${item.question}`, unitCode: item.unitCode || '', accountName: item.accountName || '', menu: item.menu || '', msgCode: item.msgCode || '',
        appVersion: item.appVersion, count: item.count, status: 'NEW' };
}

// 1.9.12: tin Telegram có biểu tượng theo loại, dễ đọc trên điện thoại;
// mã ghi nhận chỉ hiện 8 ký tự đầu, mã đầy đủ giữ trong Sheet để khử
// trùng/tra cứu (không đổi khóa khử trùng).
export function shortRecordCode(code) {
  return String(code || '').slice(0, 8);
}

// 1.9.16: mỗi mục một tin Telegram riêng, không gộp nhiều mục một tin.
export function telegramTexts(entries, isFeedback) {
  const blocks = [];
  for (const entry of entries) {
    const row = sheetRow(entry, isFeedback);
    const code = shortRecordCode(entry.hash || row.hash || '');
    const unitLine = `🏥 ${formatUnitAccount(row.unitCode, row.accountName)}`;
    const plainQuestion = row.question.replace(/^\[[^\]]+\] —\s*/, '')
      .replace(/^Mã đơn vị: \d{5}(?: — [^—]+)? —\s*/, '').replace(/^Mã đơn vị: [^—]+—\s*/, '');
    if (isFeedback) {
      blocks.push([`💬 Phản hồi`, unitLine,
        `❓ ${plainQuestion.slice(0, 300)}`,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `🔖 ${code}`].join('\n'));
    } else if (row.kind === 'Nhờ admin hỗ trợ') {
      const question = plainQuestion.slice(0, 300);
      blocks.push([`🚑 Nhờ admin hỗ trợ`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${question}${row.msgCode ? ` (${row.msgCode})` : ''}`,
        `🔖 ${code}`].join('\n'));
    } else if (row.kind === 'error' || row.kind === 'Lỗi') {
      blocks.push([`⚠️ Lỗi chưa có hướng dẫn`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${plainQuestion.slice(0, 300)}${row.msgCode ? ` (${row.msgCode})` : ''}`,
        `🔖 ${code}`].join('\n'));
    } else {
      blocks.push([`❓ Câu chưa có trong kho`, unitLine,
        ...(row.menu ? [`🖥️ Màn hình: ${row.menu}`] : []),
        `❓ ${plainQuestion.slice(0, 300)}`,
        `🔖 ${code}`].join('\n'));
    }
  }
  return blocks.map((block) => block.slice(0, 3500));
}
export function telegramText(entries, isFeedback) {
  return telegramTexts(entries.slice(0, 1), isFeedback)[0] || '';
}

export function knowledgeTelegramTexts(entries) {
  const blocks = entries.map((entry) => [
    `📚 Kiến thức Admin dạy chờ duyệt`,
    `🏥 ${formatUnitAccount(entry.item.unitCode, entry.item.accountName)}`,
    `❓ ${entry.item.question.slice(0, 300)}`,
    `🔖 ${shortRecordCode(entry.item.id)}`,
  ].join('\n'));
  return blocks.map((block) => block.slice(0, 3500));
}
export function knowledgeTelegramText(entries) {
  return knowledgeTelegramTexts(entries.slice(0, 1))[0] || '';
}

// Gửi từng tin riêng; tin nào lỗi ghi đúng id mục đó, không báo ok giả.
async function sendTelegramEach(env, entries, texts) {
  const failed = [];
  for (let i = 0; i < entries.length; i++) {
    try {
      const res = await fetch(
        `https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: 'POST', headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID,
            text: texts[i], disable_web_page_preview: true }),
        });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok !== true) failed.push(entries[i].id);
    } catch { failed.push(entries[i].id); }
  }
  return failed;
}

// Apps Script trả action theo hash của sheetRow (khóa khử trùng), không
// nhất thiết trùng id client. Chỉ coi Sheet ok khi mọi mục đều có kết quả
// added/updated/existing; thiếu kết quả (vd Apps Script cũ loại mã support)
// là error để addon giữ hàng chờ, không báo ok giả.
function sheetActions(valid, results) {
  const actionByHash = new Map((results || []).map((r) => [r.hash, r.action]));
  const complete = valid.every((entry) =>
    ['added', 'updated', 'existing'].includes(actionByHash.get(entry.hash)));
  const accepted = valid.filter((entry) =>
    ['added', 'updated'].includes(actionByHash.get(entry.hash))).map((entry) => entry.id);
  const existing = valid.filter((entry) =>
    actionByHash.get(entry.hash) === 'existing').map((entry) => entry.id);
  return { complete, accepted, existing };
}

async function notifyKnowledge(env, valid) {
  let telegramFailed = [];
  const channels = { github: 'not-configured', sheet: 'not-configured', telegram: 'not-configured' };
  let results = []; let sheetAttempted = false;
  if (typeof env?.SHEET_WEBHOOK_URL === 'string' && env.SHEET_WEBHOOK_URL
      && typeof env?.SHEET_SECRET === 'string' && env.SHEET_SECRET) {
    sheetAttempted = true;
    try {
      const res = await fetch(env.SHEET_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: env.SHEET_SECRET,
          rows: valid.map((entry) => sheetRow(entry, false)) }),
      });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok === true && Array.isArray(data.results)) results = data.results;
      else channels.sheet = 'error';
    } catch { channels.sheet = 'error'; }
  }
  const { complete, accepted, existing } = sheetActions(valid, results);
  if (sheetAttempted && channels.sheet !== 'error') channels.sheet = complete ? 'ok' : 'error';
  if (typeof env?.TELEGRAM_BOT_TOKEN === 'string' && env.TELEGRAM_BOT_TOKEN
      && typeof env?.TELEGRAM_CHAT_ID === 'string' && env.TELEGRAM_CHAT_ID) {
    const toNotify = channels.sheet === 'ok'
      ? valid.filter((entry) => entry.item.notify && (accepted.includes(entry.id)
        || (existing.includes(entry.id) && entry.item.notifyRetry))) : [];
    if (!toNotify.length) channels.telegram = channels.sheet === 'ok' ? 'ok' : 'error';
    else {
      telegramFailed = await sendTelegramEach(env, toNotify, knowledgeTelegramTexts(toNotify));
      channels.telegram = telegramFailed.length ? 'error' : 'ok';
    }
  }
  return { channels, accepted, existing, telegramFailed };
}

// Sheet trước để biết dòng mới/trùng; Telegram chỉ báo dòng mới hoặc
// dòng cũ có notifyRetry (lần trước relay đã trả rõ Telegram lỗi/chưa cấu
// hình). Thiếu results, Sheet lỗi hoặc Telegram lỗi đều không báo ok giả.
async function notifySheetTelegram(env, valid, isFeedback) {
  let telegramFailed = [];
  const channels = { sheet: 'not-configured', telegram: 'not-configured' };
  let results = []; let sheetAttempted = false;
  if (typeof env?.SHEET_WEBHOOK_URL === 'string' && env.SHEET_WEBHOOK_URL
      && typeof env?.SHEET_SECRET === 'string' && env.SHEET_SECRET) {
    sheetAttempted = true;
    try {
      const res = await fetch(env.SHEET_WEBHOOK_URL, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ secret: env.SHEET_SECRET,
          rows: valid.map((entry) => sheetRow(entry, isFeedback)) }),
      });
      const data = res.status === 200 ? await res.json().catch(() => null) : null;
      if (data?.ok === true && Array.isArray(data.results)) results = data.results;
      else channels.sheet = 'error';
    } catch { channels.sheet = 'error'; }
  }
  const actions = sheetActions(valid, results);
  if (sheetAttempted && channels.sheet !== 'error') {
    channels.sheet = actions.complete ? 'ok' : 'error';
  }
  const accepted = channels.sheet === 'ok' ? actions.accepted : [];
  const existing = channels.sheet === 'ok' ? actions.existing : [];
  if (typeof env?.TELEGRAM_BOT_TOKEN === 'string' && env.TELEGRAM_BOT_TOKEN
      && typeof env?.TELEGRAM_CHAT_ID === 'string' && env.TELEGRAM_CHAT_ID) {
    const toNotify = channels.sheet === 'ok'
      ? valid.filter((entry) => accepted.includes(entry.id)
        || (existing.includes(entry.id) && entry.item.notifyRetry === true))
      : [];
    if (!toNotify.length) {
      channels.telegram = channels.sheet === 'ok'
        && existing.length === valid.length ? 'ok' : 'error';
    } else {
      telegramFailed = await sendTelegramEach(env, toNotify, telegramTexts(toNotify, isFeedback));
      channels.telegram = telegramFailed.length ? 'error' : 'ok';
    }
  }
  return { channels, accepted, existing, telegramFailed };
}

// Endpoint công khai 1.9.14 cho máy người dùng: support/items/feedback.
// Không SYNC_CODE/GITHUB_TOKEN; chống lạm dụng bằng schema chặt, lọc nhạy
// cảm, giới hạn lô/body/tần suất và khử trùng Sheet. Knowledge không đi
// đường này.
async function handlePublicBatch(payload, env, now, ip) {
  const keys = Object.keys(payload);
  const kind = keys.includes('support') ? 'support'
    : keys.includes('items') ? 'items' : 'feedback';
  if (isRateLimited(ip, now)) {
    return jsonResponse(429, { error: 'too_many_requests' });
  }
  const batch = payload[kind];
  const max = kind === 'support' ? 10 : kind === 'feedback' ? MAX_FEEDBACK : MAX_ITEMS;
  if (payload.version !== 1 || !Array.isArray(batch)
      || batch.length < 1 || batch.length > max) {
    return jsonResponse(400, { error: 'bad_request' });
  }
  const valid = []; const rejected = []; const seenIds = new Set();
  for (const raw of batch) {
    const rawId = raw && typeof raw === 'object'
      ? (kind === 'feedback' ? raw.feedback_id : raw.id) : null;
    const safeId = typeof rawId === 'string' && ID_RE.test(rawId) ? rawId : null;
    const result = kind === 'feedback' ? validateFeedback(raw, now) : validateItem(raw, now);
    const item = kind === 'feedback' ? result.feedback : result.item;
    const shapeOk = item && (kind === 'feedback'
      || (kind === 'support' ? item.support === true && item.unitCode
        : item.support !== true));
    if (!shapeOk) {
      rejected.push({ id: safeId, reason: result.reason || 'invalid' });
      continue;
    }
    const id = kind === 'feedback' ? item.feedback_id : item.id;
    if (seenIds.has(id)) {
      rejected.push({ id, reason: 'invalid' });
      continue;
    }
    seenIds.add(id);
    valid.push({
      id, item,
      type: kind === 'feedback' ? 'feedback' : 'question',
      hash: kind === 'support' ? item.id
        : kind === 'feedback' ? await feedbackDedupHash(item)
          : await dedupHash(item.question, item.kind),
    });
  }
  if (!valid.length) {
    return jsonResponse(200, { accepted: [], existing: [], rejected,
      channels: { sheet: 'not-configured', telegram: 'not-configured' } });
  }
  const outcome = await notifySheetTelegram(env, valid, kind === 'feedback');
  return jsonResponse(200, { ...outcome, rejected });
}

// ------------------------------------------------- kiến thức đã duyệt 1.9.12
// GET /knowledge công khai chỉ đọc: addon mở panel + mỗi 15 phút hỏi relay,
// relay dùng SHEET_SECRET phía server lấy dòng Duyệt học=Duyệt từ Sheet.
// Không SYNC_CODE, không dữ liệu người dùng trong yêu cầu. Cache isolate
// 5 phút để nhiều máy không dội Apps Script; lỗi Sheet trả lỗi rõ để addon
// giữ cache cũ. Chỉ nội dung đã duyệt + qua lọc nhạy cảm mới ra ngoài.
const KNOWLEDGE_CACHE_MS = 5 * 60 * 1000;
const KNOWLEDGE_RATE_LIMIT = 60;
let knowledgeCache = null;
const knowledgeRateBuckets = new Map();

export function resetKnowledgeCacheForTest() {
  knowledgeCache = null;
  knowledgeRateBuckets.clear();
}

function isKnowledgeRateLimited(ip, now) {
  const key = ip || "unknown";
  const recent = (knowledgeRateBuckets.get(key) || []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS,
  );
  if (recent.length >= KNOWLEDGE_RATE_LIMIT) {
    knowledgeRateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  knowledgeRateBuckets.set(key, recent);
  return false;
}

export function sanitizeApprovedItems(rawItems) {
  const seen = new Set();
  const items = [];
  for (const raw of Array.isArray(rawItems) ? rawItems : []) {
    if (items.length >= 200 || !raw || typeof raw !== "object") continue;
    const item = {
      id: String(raw.id || "").slice(0, 64),
      question: String(raw.question || "").trim().replace(/^\[(?:\d{5}|chưa khai mã đơn vị) - [^\]]+\] —\s*/, "").slice(0, 500),
      keywords: String(raw.keywords || "").trim().slice(0, 500),
      guide: String(raw.guide || "").trim().slice(0, 5000),
      menu: String(raw.menu || "").trim().slice(0, 200),
      version: String(raw.version || "").trim().slice(0, 64),
    };
    if (!item.id || seen.has(item.id) || !item.question || !item.guide) continue;
    if ([item.question, item.keywords, item.guide, item.menu]
      .some((text) => text && containsSensitive(text))) continue;
    seen.add(item.id);
    items.push(item);
  }
  return items;
}

export async function handleKnowledge(request, env, now = Date.now(), fetchFn = fetch) {
  if (isKnowledgeRateLimited(request.headers.get("cf-connecting-ip"), now)) {
    return jsonResponse(429, { ok: false, error: "too_many_requests", items: [] });
  }
  if (knowledgeCache && now - knowledgeCache.at < KNOWLEDGE_CACHE_MS) {
    return jsonResponse(200, knowledgeCache.body,
      { "Cache-Control": "public, max-age=300" });
  }
  if (typeof env?.SHEET_WEBHOOK_URL !== "string" || !env.SHEET_WEBHOOK_URL
      || typeof env?.SHEET_SECRET !== "string" || !env.SHEET_SECRET) {
    return jsonResponse(503, { ok: false, error: "sheet_not_configured", items: [] });
  }
  try {
    const res = await fetchFn(env.SHEET_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret: env.SHEET_SECRET, action: "listApproved" }),
    });
    const data = res.status === 200 ? await res.json().catch(() => null) : null;
    if (!data || data.ok !== true || !Array.isArray(data.items)) {
      return jsonResponse(502, { ok: false, error: "sheet_unavailable", items: [] });
    }
    const body = { ok: true, version: 1,
      items: sanitizeApprovedItems(data.items),
      updatedAt: new Date(now).toISOString() };
    knowledgeCache = { at: now, body };
    return jsonResponse(200, body, { "Cache-Control": "public, max-age=300" });
  } catch {
    return jsonResponse(502, { ok: false, error: "sheet_unavailable", items: [] });
  }
}

// ------------------------------------------------------------------ chính

export async function handleRequest(request, env) {
  const pathname = new URL(request.url).pathname;
  if (pathname === "/knowledge") {
    if (request.method !== "GET") {
      return jsonResponse(405, { ok: false, error: "method_not_allowed", items: [] });
    }
    return handleKnowledge(request, env);
  }
  if (request.method !== "POST") return jsonResponse(405, { error: "method_not_allowed" });

  const contentType = (request.headers.get("Content-Type") || "").toLowerCase();
  if (!contentType.startsWith("application/json")) {
    return jsonResponse(415, { error: "unsupported_media_type" });
  }
  const declaredLength = Number(request.headers.get("Content-Length"));
  if (Number.isFinite(declaredLength) && declaredLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: "payload_too_large" });
  }
  const rawBody = await request.arrayBuffer();
  if (rawBody.byteLength > MAX_BODY_BYTES) {
    return jsonResponse(413, { error: "payload_too_large" });
  }
  let payload;
  try {
    payload = JSON.parse(new TextDecoder().decode(rawBody));
  } catch {
    return jsonResponse(400, { error: "bad_request" });
  }
  const payloadKeys = payload && typeof payload === "object" && !Array.isArray(payload)
    ? Object.keys(payload) : [];
  const batchKeys = ["support", "items", "feedback", "knowledge"]
    .filter((key) => payloadKeys.includes(key));
  if (payloadKeys.length !== 2 || !payloadKeys.includes("version")
      || batchKeys.length !== 1) {
    return jsonResponse(400, { error: "bad_request" });
  }

  const now = Date.now();
  const ip = request.headers.get("cf-connecting-ip");
  if (batchKeys[0] !== "knowledge") {
    return handlePublicBatch(payload, env, now, ip);
  }

  // Kiến thức Admin dạy: giữ SYNC_CODE, không nhúng secret vào addon và
  // không mở endpoint công khai cho nội dung có thể thành tri thức.
  if (typeof env?.SYNC_CODE !== "string" || env.SYNC_CODE === "") {
    return jsonResponse(500, { error: "server_not_configured" });
  }
  const auth = request.headers.get("Authorization") || "";
  const bearer = /^Bearer\s+(.+)$/i.exec(auth.trim());
  if (!bearer || !(await timingSafeEqualText(bearer[1].trim(), env.SYNC_CODE))) {
    return jsonResponse(401, { error: "unauthorized" });
  }
  if (isRateLimited(ip, now)) {
    return jsonResponse(429, { error: "too_many_requests" });
  }
  const batch = payload.knowledge;
  if (payload.version !== 1 || !Array.isArray(batch)
      || batch.length < 1 || batch.length > MAX_KNOWLEDGE) {
    return jsonResponse(400, { error: "bad_request" });
  }
  const rejected = []; const valid = []; const seenIds = new Set();
  for (const raw of batch) {
    const rawId = raw && typeof raw === "object" ? raw.id : null;
    const safeId = typeof rawId === "string" && ID_RE.test(rawId) ? rawId : null;
    const result = validateKnowledge(raw, now);
    if (!result.knowledge) {
      rejected.push({ id: safeId, reason: result.reason });
      continue;
    }
    const item = result.knowledge;
    if (seenIds.has(item.id)) {
      rejected.push({ id: item.id, reason: "invalid" });
      continue;
    }
    seenIds.add(item.id);
    valid.push({ id: item.id, item, type: "knowledge", hash: item.id });
  }
  if (!valid.length) {
    return jsonResponse(200, { accepted: [], existing: [], rejected,
      channels: { github: 'not-configured', sheet: 'not-configured', telegram: 'not-configured' } });
  }
  const outcome = await notifyKnowledge(env, valid);
  return jsonResponse(200, { ...outcome, rejected });
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
