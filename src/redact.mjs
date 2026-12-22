const KEY_RE = /(secret|token|password|passwd|authorization|cookie|private[_-]?key|hmac|credential|session|patient|medical|clinical|diagnos|prescription|national.?id|identity|phone|mobile|email|address|date.?of.?birth|dob|insurance|billing|file.?number|mrn)/i;
const NLB_RE = /NLB-[A-Za-z0-9_-]+/gi;
const EMAIL_RE = /\\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\\.[A-Z]{2,}\\b/gi;
const PHONE_RE = /(?<!\\d)(?:\\+?20|0)?1[0125]\\d{8}(?!\\d)/g;
const EGYPT_ID_RE = /(?<!\\d)\\d{14}(?!\\d)/g;
const BEARER_RE = /\\bBearer\\s+[A-Za-z0-9._~+/-]+=*/gi;
const JWT_RE = /\\b[A-Za-z0-9_-]{20,}\\.[A-Za-z0-9_-]{20,}\\.[A-Za-z0-9_-]{10,}\\b/g;

export function redactString(value = "") {
  return String(value)
    .replace(NLB_RE, "[NLB-REDACTED]")
    .replace(EMAIL_RE, "[EMAIL-REDACTED]")
    .replace(PHONE_RE, "[PHONE-REDACTED]")
    .replace(EGYPT_ID_RE, "[ID-REDACTED]")
    .replace(BEARER_RE, "Bearer [REDACTED]")
    .replace(JWT_RE, "[JWT-REDACTED]");
}

export function safeUrl(raw = "") {
  try {
    const u = new URL(raw);
    return `${u.origin}${u.pathname}`;
  } catch {
    return redactString(raw).split(/[?#]/, 1)[0];
  }
}

export function redactObject(value, seen = new WeakSet()) {
  if (value === null || value === undefined) return value;
  if (typeof value === "string") return redactString(value);
  if (typeof value !== "object") return value;
  if (seen.has(value)) return "[CIRCULAR]";
  seen.add(value);

  if (Array.isArray(value)) return value.map(v => redactObject(v, seen));

  const out = {};
  for (const [key, item] of Object.entries(value)) {
    out[key] = KEY_RE.test(key) ? "[REDACTED]" : redactObject(item, seen);
  }
  return out;
}
