import { checkEmail } from "../validate-email";
import type { ServerStatus } from "../signup-outcome";

/** What the subscription needs from the email provider. Resend in production, a fake in tests. */
export interface ContactStore {
  /** Creates the contact inside the segment. `ok: false` when the provider refused. */
  create(email: string): Promise<StoreResult<void>>;
  /** Looks the contact up; `null` data when it does not exist. */
  find(email: string): Promise<StoreResult<{ id: string; unsubscribed: boolean } | null>>;
  /** Adds an existing contact, by id, to the segment. */
  addToSegment(contactId: string): Promise<StoreResult<void>>;
  /** Whether the contact, by id, already belongs to the segment. */
  isInSegment(contactId: string): Promise<StoreResult<boolean>>;
}

export type StoreResult<T> =
  | { ok: true; data: T }
  | { ok: false; reason: "rate_limited" | "invalid_email" | "failed" };

export type SubscribeInput = {
  email: unknown;
  /** Hidden field that people never see; bots fill it. */
  trap: unknown;
};

/**
 * Puts an address on the waitlist. Returns "success" only when the provider
 * confirmed the contact is in the segment. "error" means the outcome could not
 * be confirmed; retrying is safe because an existing contact is recognised.
 */
export async function registerEmail(
  input: SubscribeInput,
  store: ContactStore | null,
): Promise<ServerStatus> {
  if (typeof input.trap === "string" && input.trap.trim() !== "") return "rejected";

  const check = checkEmail(input.email);
  if (!check.ok) return check.reason === "empty" ? "empty" : "invalid";

  if (!store) return "unavailable";

  const created = await store.create(check.email);
  if (created.ok) return "success";
  if (created.reason === "rate_limited") return "rate_limited";
  if (created.reason === "invalid_email") return "invalid";

  // Creation fails when the contact already exists: recover instead of guessing.
  const found = await store.find(check.email);
  if (!found.ok) return found.reason === "rate_limited" ? "rate_limited" : "error";
  if (!found.data) return "error";
  // Someone who unsubscribed is never put back on the list by a form anyone can fill.
  if (found.data.unsubscribed) return "unsubscribed";

  const contactId = found.data.id;
  const member = await store.isInSegment(contactId);
  if (member.ok && member.data) return "success";

  const added = await store.addToSegment(contactId);
  if (added.ok) return "success";
  if (added.reason === "rate_limited") return "rate_limited";

  // The add may have failed because a parallel request already added it.
  const recheck = await store.isInSegment(contactId);
  return recheck.ok && recheck.data ? "success" : "error";
}
