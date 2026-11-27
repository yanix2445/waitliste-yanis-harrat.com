import type { ServerStatus } from "./signup-outcome";

export const SIGNUP_RESULT_SLUGS = {
  success: "confirmed",
  empty: "email-required",
  invalid: "invalid-email",
  unsubscribed: "email-unsubscribed",
  rate_limited: "too-many-attempts",
  unavailable: "unavailable",
  rejected: "request-rejected",
  error: "confirmation-failed",
} as const satisfies Record<ServerStatus, string>;

export function signupResultPath(status: ServerStatus): string {
  return `/signup/${SIGNUP_RESULT_SLUGS[status]}`;
}

export function statusFromSlug(slug: string): ServerStatus | undefined {
  const statuses = Object.keys(SIGNUP_RESULT_SLUGS) as ServerStatus[];
  return statuses.find((status) => SIGNUP_RESULT_SLUGS[status] === slug);
}
