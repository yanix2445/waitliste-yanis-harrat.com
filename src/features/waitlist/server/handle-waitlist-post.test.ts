import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const BASE = "https://yanis-harrat.com";

function jsonRequest(body: unknown, headers: Record<string, string> = {}) {
  return new Request(`${BASE}/api/waitlist`, {
    method: "POST",
    headers: { "content-type": "application/json", host: "yanis-harrat.com", origin: BASE, ...headers },
    body: JSON.stringify(body),
  });
}

function formRequest(fields: Record<string, string>) {
  return new Request(`${BASE}/api/waitlist`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded", host: "yanis-harrat.com", origin: BASE },
    body: new URLSearchParams(fields).toString(),
  });
}

describe("POST /api/waitlist", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("RESEND_API_KEY", "");
    vi.stubEnv("RESEND_WAITLIST_SEGMENT_ID", "");
  });
  afterEach(() => vi.unstubAllEnvs());

  it("answers 400 with the field message for an invalid address", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const res = await handleWaitlistPost(jsonRequest({ email: "pas-une-adresse" }));
    expect(res.status).toBe(400);
    expect(await res.json()).toMatchObject({ status: "invalid" });
  });

  it("answers 503 and never claims success when Resend is not configured", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const res = await handleWaitlistPost(jsonRequest({ email: "recruteur@entreprise.fr" }));
    expect(res.status).toBe(503);
    const body = await res.json();
    expect(body.status).toBe("unavailable");
    expect(body.detail).toContain("n'a pas été enregistrée");
  });

  it("refuses a form posted from another site", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const res = await handleWaitlistPost(jsonRequest({ email: "recruteur@entreprise.fr" }, { origin: "https://evil.example" }));
    expect(res.status).toBe(400);
    expect((await res.json()).status).toBe("rejected");
  });

  it("redirects a no-JavaScript form to a result page without the address in the URL", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const res = await handleWaitlistPost(formRequest({ email: "recruteur@entreprise.fr", website: "" }));
    expect(res.status).toBe(303);
    const location = res.headers.get("location") ?? "";
    expect(location).toBe(`${BASE}/signup/unavailable`);
    expect(location).not.toContain("recruteur");
  });

  it("rejects a malformed JSON body", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const res = await handleWaitlistPost(
      new Request(`${BASE}/api/waitlist`, {
        method: "POST",
        headers: { "content-type": "application/json", host: "yanis-harrat.com" },
        body: "{",
      }),
    );
    expect((await res.json()).status).toBe("rejected");
  });

  it("slows down a burst from one address", async () => {
    const { handleWaitlistPost } = await import("./handle-waitlist-post");
    const statuses: number[] = [];
    for (let i = 0; i < 6; i += 1) {
      const res = await handleWaitlistPost(jsonRequest({ email: "recruteur@entreprise.fr" }, { "x-forwarded-for": "203.0.113.9" }));
      statuses.push(res.status);
    }
    expect(statuses.at(-1)).toBe(429);
  });
});
