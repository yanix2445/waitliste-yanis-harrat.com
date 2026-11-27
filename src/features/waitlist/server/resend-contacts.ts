import { Resend } from "resend";
import type { ContactStore, StoreResult } from "./register-email";

type ResendError = { name: string; statusCode: number | null } | null;

/** A provider call that hangs is an unknown outcome, not a wait without end. */
const TIMEOUT_MS = 8_000;

function failure(error: ResendError): StoreResult<never> {
  if (error?.name === "rate_limit_exceeded" || error?.statusCode === 429) {
    return { ok: false, reason: "rate_limited" };
  }
  return { ok: false, reason: "failed" };
}

async function withTimeout<T>(call: Promise<T>): Promise<T | "timeout"> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<"timeout">((resolve) => {
    timer = setTimeout(() => resolve("timeout"), TIMEOUT_MS);
  });
  try {
    return await Promise.race([call, timeout]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Resend contacts, scoped to the waitlist segment. Returns `null` when the
 * environment is not configured, so the form can say signups are closed
 * instead of pretending.
 */
export function createResendContactStore(
  env: Readonly<Record<string, string | undefined>> = process.env,
): ContactStore | null {
  const apiKey = env.RESEND_API_KEY?.trim();
  const segmentId = env.RESEND_WAITLIST_SEGMENT_ID?.trim();
  if (!apiKey || !segmentId) return null;

  const resend = new Resend(apiKey);
  // The SDK puts the address into URL paths as is: always encode it there.
  const pathEmail = (email: string) => encodeURIComponent(email);

  return {
    async create(email) {
      const result = await withTimeout(
        resend.contacts.create({ email, unsubscribed: false, segments: [{ id: segmentId }] }),
      );
      if (result === "timeout") return { ok: false, reason: "failed" };
      const { error } = result;
      if (!error) return { ok: true, data: undefined };
      // A malformed address is the visitor's to fix; an existing contact is not.
      if (error.name === "validation_error" && /email/i.test(error.message) && !/exist/i.test(error.message)) {
        return { ok: false, reason: "invalid_email" };
      }
      return failure(error);
    },

    async find(email) {
      const result = await withTimeout(resend.contacts.get({ email: pathEmail(email) }));
      if (result === "timeout") return { ok: false, reason: "failed" };
      const { data, error } = result;
      if (error) {
        if (error.name === "not_found" || error.statusCode === 404) return { ok: true, data: null };
        return failure(error);
      }
      if (!data?.id) return { ok: false, reason: "failed" };
      return { ok: true, data: { id: data.id, unsubscribed: Boolean(data.unsubscribed) } };
    },

    async addToSegment(contactId) {
      const result = await withTimeout(resend.contacts.segments.add({ contactId, segmentId }));
      if (result === "timeout") return { ok: false, reason: "failed" };
      return result.error ? failure(result.error) : { ok: true, data: undefined };
    },

    async isInSegment(contactId) {
      const result = await withTimeout(resend.contacts.segments.list({ contactId, limit: 100 }));
      if (result === "timeout") return { ok: false, reason: "failed" };
      const { data, error } = result;
      if (error) return failure(error);
      const segments = Array.isArray(data?.data) ? data.data : [];
      return { ok: true, data: segments.some((segment) => segment.id === segmentId) };
    },
  };
}
