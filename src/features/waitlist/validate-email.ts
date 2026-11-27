// Shared by the browser (instant feedback) and the server (the only check that counts).

const MAX_LENGTH = 254;

// Deliberately stricter than RFC 5322: letters (any script), digits and . _ + - ' in
// the local part. No # ? / \ % or control characters, which would change the
// provider's URL paths. Resend has the final word on deliverability.
const EMAIL_PATTERN = /^[\p{L}\p{N}._+'-]+@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}$/u;

type EmailCheck =
  | { ok: true; email: string }
  | { ok: false; reason: "empty" | "format" };

function normalizeEmail(raw: unknown): string {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  const at = trimmed.lastIndexOf("@");
  if (at < 0) return trimmed;
  // The local part may be case-sensitive in theory; the domain never is.
  return `${trimmed.slice(0, at)}@${trimmed.slice(at + 1).toLowerCase()}`;
}

export function checkEmail(raw: unknown): EmailCheck {
  const email = normalizeEmail(raw);
  if (email === "") return { ok: false, reason: "empty" };
  const local = email.slice(0, email.indexOf("@"));
  if (
    email.length > MAX_LENGTH ||
    !EMAIL_PATTERN.test(email) ||
    email.includes("..") ||
    local.startsWith(".") ||
    local.endsWith(".")
  ) {
    return { ok: false, reason: "format" };
  }
  return { ok: true, email };
}
