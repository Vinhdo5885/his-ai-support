// HIS AI Support — relay nhận câu hỏi chưa trả lời (Cloudflare Worker).
//
// Nhiệm vụ duy nhất: nhận lô câu hỏi từ addon (POST JSON, kèm mã đồng bộ),
// kiểm tra lại phía máy chủ (schema + nghi dữ liệu nhạy cảm), khử trùng bằng
// hash và ghi câu mới vào FAQ-CHUA-TRA-LOI.md trong kho GitHub RIÊNG TƯ.
// Token GitHub chỉ nằm trong secret của Worker, không bao giờ có trong addon.
//
// Secrets bắt buộc (đặt trong Cloudflare, KHÔNG dán vào file này):
//   SYNC_CODE     — mã đồng bộ do Admin tự nghĩ, addon gửi kèm mỗi lần đồng bộ
//   GITHUB_TOKEN  — fine-grained token, chỉ kho riêng tư, Contents read/write
// Biến tùy chọn (không bí mật, có mặc định bên dưới):
//   GITHUB_OWNER / GITHUB_REPO / GITHUB_PATH / GITHUB_BRANCH
//
// Không log nội dung câu hỏi, mã đồng bộ hay token ở bất cứ đâu.
// Không mở CORS: addon Chrome fetch từ extension page với host_permissions
// được miễn CORS, nên Worker không cần Access-Control-Allow-Origin.

const MAX_BODY_BYTES = 64 * 1024;
const MAX_ITEMS = 50;
const RATE_LIMIT_REQUESTS = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_GITHUB_ATTEMPTS = 3;

const DEFAULTS = {
  GITHUB_OWNER: "Vinhdo5885",
  GITHUB_REPO: "his-ai-support-private",
  GITHUB_PATH: "FAQ-CHUA-TRA-LOI.md",
  GITHUB_BRANCH: "main",
};

const ITEM_FIELDS = new Set([
  "id", "question", "kind", "menu", "field", "msgCode",
  "appVersion", "firstAt", "lastAt", "count",
]);

// ---------------------------------------------------------------- tiện ích

function jsonResponse(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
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

export async function dedupHash(question, kind) {
  const bytes = await sha256Bytes(normalizeQuestion(question) + "|" + kind);
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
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

const ALL_LABELS = [
  "can cuoc cong dan", "so the bhyt", "ma dong bo", "khoa bi mat",
  "access token", "refresh token", "so dien thoai", "ten benh nhan",
  "ma benh nhan", "ma tiep nhan", "so tiep nhan", "so bao hiem",
  "ma bao hiem", "ho va ten", "mat khau", "password", "can cuoc",
  "the bhyt", "ma bhyt", "so bhyt", "dien thoai", "ngay sinh",
  "ho ten", "ma ho so", "so ho so", "dia chi", "api key",
  "passwd", "apikey", "token", "secret", "email", "cccd", "cmnd",
  "bhyt", "sdt",
];

// Nhãn mà ngay sau đó là mã/số thì coi như kèm giá trị, kể cả không có dấu ":".
const STRONG_LABELS = [
  "can cuoc cong dan", "so the bhyt", "ma dong bo", "access token",
  "refresh token", "so dien thoai", "ma benh nhan", "ma tiep nhan",
  "so tiep nhan", "so bao hiem", "ma bao hiem", "mat khau", "password",
  "can cuoc", "ma bhyt", "so bhyt", "ma ho so", "so ho so", "api key",
  "passwd", "apikey", "token", "secret", "cccd", "cmnd", "sdt",
];

// Từ đứng sau nhãn + "là/:/=" mà rõ ràng không phải giá trị:
// "mật khẩu là gì", "CCCD: không nhập được", "ngày sinh: sai định dạng".
const NON_VALUE_WORDS = new Set([
  "gi", "sao", "nao", "dau", "the", "nhu", "co", "khong", "bi", "da",
  "se", "can", "phai", "cua", "trong", "o", "tren", "duoi", "nay",
  "do", "het", "sai", "dung", "loi", "expired", "invalid", "rong",
  "chua", "thieu", "mat", "quen", "cu", "moi", "khac", "giong",
  "trung", "hop", "duoc",
]);

function hasDateValue(text) {
  // ISO: 1990-05-12
  for (const m of text.matchAll(/\b(19|20)\d{2}-(\d{1,2})-(\d{1,2})\b/g)) {
    const month = Number(m[2]), day = Number(m[3]);
    if (month >= 1 && month <= 12 && day >= 1 && day <= 31) return true;
  }
  // 12/05/1990, 12-05-1990, 12.05.1990, 12/05/90 — kiểm ngày/tháng hợp lệ
  // để "4.0.15" (tháng 0) và "1.4.2" (năm 1 chữ số) không bị coi là ngày.
  for (const m of text.matchAll(/(?<![\d.])(\d{1,2})[/.\-](\d{1,2})[/.\-](\d{4}|\d{2})(?!\d)/g)) {
    const day = Number(m[1]), month = Number(m[2]), year = m[3];
    if (day < 1 || day > 31 || month < 1 || month > 12) continue;
    if (year.length === 4 && (Number(year) < 1900 || Number(year) > 2100)) continue;
    return true;
  }
  return false;
}

export function containsSensitive(rawText) {
  if (rawText == null) return false;
  const text = String(rawText);
  const ascii = stripDiacritics(text.toLowerCase());
  // Mã lỗi MSG là mã công khai của HIS, gỡ ra trước khi xét dãy số/mã dài.
  const noMsg = text.replace(/\bMSG\d{1,6}\b/gi, "MSG");

  if (/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i.test(text)) return true; // email
  if (/https?:\/\/|www\./i.test(text)) return true; // URL
  if (/\b[a-z0-9-]+\.(com|vn|net|org|io|dev|info|edu|gov)(\b|\/)/i.test(text)) return true;

  // Dạng token/khóa quen thuộc
  const tokenPatterns = [
    /\b(ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{16,}\b/,
    /\bgithub_pat_[A-Za-z0-9_]{16,}\b/,
    /\bsk-[A-Za-z0-9_-]{16,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
    /\bAIza[0-9A-Za-z_-]{20,}\b/,
    /\beyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\./,
    /-----BEGIN\b/,
    /\bbearer\s+[A-Za-z0-9._-]{8,}/i,
  ];
  if (tokenPatterns.some((re) => re.test(text))) return true;

  if (hasDateValue(text)) return true;
  if (/\bngay\s+\d{1,2}\s+thang\s+\d{1,2}\s+nam\s+\d{2,4}\b/.test(ascii)) return true;
  if (/\b(sinh nam|nam sinh)\s*[:=]?\s*(19|20)\d{2}\b/.test(ascii)) return true;

  // Dãy số dài liền (CCCD 12, điện thoại 10, thẻ BHYT, mã hồ sơ dài).
  // Ngưỡng 7 để MSG493/H004001 (6 số) và số ngắn thường vẫn qua.
  if (/\d{7,}/.test(noMsg)) return true;
  // Số dài viết cách nhóm: "0901 234 567", "001.234.567.890", "0901-234-567".
  for (const m of noMsg.matchAll(/\d+(?:[ .\-]\d+)+/g)) {
    if (m[0].replace(/\D/g, "").length >= 9) return true;
  }
  // Mã chữ-số liền dài (thẻ BHYT DN4..., mã hồ sơ, khóa): từ 12 ký tự,
  // có cả chữ lẫn số. Tên file có gạch nối và mã ngắn không dính.
  for (const m of noMsg.matchAll(/[A-Za-z0-9]{12,}/g)) {
    if (/[A-Za-z]/.test(m[0]) && /\d/.test(m[0])) return true;
  }

  // Nhãn nhạy cảm kèm giá trị qua ":", "=" hoặc "là".
  const labelAlt = ALL_LABELS.join("|");
  const sepRe = new RegExp(
    `\\b(?:${labelAlt})\\b\\s*(?::|=|\\bla\\b)\\s*["']?([^\\s,;.?!]+)`,
    "g",
  );
  for (const m of ascii.matchAll(sepRe)) {
    const value = m[1].replace(/^["'(\[]+|["')\]]+$/g, "");
    if (value && !NON_VALUE_WORDS.has(value)) return true;
  }
  // Nhãn mạnh đứng ngay trước mã/số: "mã bệnh nhân 12345", "mật khẩu abc123".
  // Miễn số 1–2 chữ số ("CCCD 12 số") và năm trơn ("thẻ BHYT 2026" dùng
  // nhãn yếu; "token 2026" cũng không coi là giá trị).
  const strongRe = new RegExp(
    `\\b(?:${STRONG_LABELS.join("|")})\\b\\s+([a-z0-9]*\\d[a-z0-9]*)\\b`,
    "g",
  );
  for (const m of ascii.matchAll(strongRe)) {
    const value = m[1];
    if (value.length < 3) continue;
    if (/^(19|20)\d{2}$/.test(value)) continue;
    return true;
  }
  return false;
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
      count: raw.count,
    },
  };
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

// ------------------------------------------------------------ GitHub API

function githubConfig(env) {
  const cfg = {};
  for (const key of Object.keys(DEFAULTS)) {
    cfg[key] = typeof env[key] === "string" && env[key].trim() !== ""
      ? env[key].trim()
      : DEFAULTS[key];
  }
  const path = cfg.GITHUB_PATH.split("/").map(encodeURIComponent).join("/");
  cfg.url =
    `https://api.github.com/repos/${encodeURIComponent(cfg.GITHUB_OWNER)}` +
    `/${encodeURIComponent(cfg.GITHUB_REPO)}/contents/${path}`;
  return cfg;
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

async function writeFaqFile(env, cfg, content, sha) {
  const body = {
    message: "Thêm câu hỏi chờ duyệt từ HIS AI Support",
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

// ------------------------------------------------------------------ chính

export async function handleRequest(request, env) {
  if (request.method !== "POST") return jsonResponse(405, { error: "method_not_allowed" });

  const now = Date.now();
  if (isRateLimited(request.headers.get("cf-connecting-ip"), now)) {
    return jsonResponse(429, { error: "too_many_requests" });
  }

  if (
    typeof env?.SYNC_CODE !== "string" || env.SYNC_CODE === "" ||
    typeof env?.GITHUB_TOKEN !== "string" || env.GITHUB_TOKEN === ""
  ) {
    return jsonResponse(500, { error: "server_not_configured" });
  }

  const auth = request.headers.get("Authorization") || "";
  const bearer = /^Bearer\s+(.+)$/i.exec(auth.trim());
  if (!bearer || !(await timingSafeEqualText(bearer[1].trim(), env.SYNC_CODE))) {
    return jsonResponse(401, { error: "unauthorized" });
  }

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
  if (
    payload === null || typeof payload !== "object" || Array.isArray(payload) ||
    Object.keys(payload).some((k) => k !== "version" && k !== "items") ||
    payload.version !== 1 ||
    !Array.isArray(payload.items) ||
    payload.items.length < 1 || payload.items.length > MAX_ITEMS
  ) {
    return jsonResponse(400, { error: "bad_request" });
  }

  const rejected = [];
  const valid = [];
  const seenIds = new Set();
  for (const raw of payload.items) {
    const safeId =
      raw && typeof raw === "object" && typeof raw.id === "string" && ID_RE.test(raw.id)
        ? raw.id
        : null;
    const result = validateItem(raw, now);
    if (!result.item) {
      rejected.push({ id: safeId, reason: result.reason });
      continue;
    }
    if (seenIds.has(result.item.id)) {
      rejected.push({ id: result.item.id, reason: "invalid" });
      continue;
    }
    seenIds.add(result.item.id);
    // Hash khử trùng do máy chủ tự tính từ câu + loại; id của addon chỉ để
    // trả kết quả, không được tin cho việc khử trùng.
    result.item.hash = await dedupHash(result.item.question, result.item.kind);
    valid.push(result.item);
  }

  if (valid.length === 0) {
    return jsonResponse(200, { accepted: [], existing: [], rejected });
  }

  const cfg = githubConfig(env);
  try {
    for (let attempt = 0; attempt < MAX_GITHUB_ATTEMPTS; attempt++) {
      const current = await readFaqFile(env, cfg);
      const baseContent = current ? current.content : FILE_HEADER;
      const known = existingHashes(baseContent);
      const accepted = [];
      const existing = [];
      let additions = "";
      for (const item of valid) {
        if (known.has(item.hash)) {
          // Trùng: không thêm lại, không cập nhật số lần hỏi (idempotent).
          existing.push(item.id);
          continue;
        }
        known.add(item.hash); // trùng ngay trong cùng lô cũng chỉ ghi một lần
        accepted.push(item.id);
        additions += renderItem(item, item.hash);
      }
      if (accepted.length === 0) {
        return jsonResponse(200, { accepted, existing, rejected });
      }
      const separator = baseContent.endsWith("\n") ? "" : "\n";
      const outcome = await writeFaqFile(
        env, cfg, baseContent + separator + additions, current?.sha || null,
      );
      if (outcome === "ok") {
        return jsonResponse(200, { accepted, existing, rejected });
      }
      // Xung đột SHA (ai đó vừa ghi): vòng sau đọc lại và tính lại từ đầu.
    }
    return jsonResponse(502, { error: "upstream_error" });
  } catch {
    // Chung chung có chủ ý: không lộ token, body hay chi tiết lỗi GitHub.
    return jsonResponse(502, { error: "upstream_error" });
  }
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
