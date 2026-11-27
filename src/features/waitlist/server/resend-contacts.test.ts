import { describe, expect, it, vi } from "vitest";

describe("createResendContactStore", () => {
  it("is null until both variables are set", async () => {
    const { createResendContactStore } = await import("./resend-contacts");
    expect(createResendContactStore({ RESEND_API_KEY: "re_test" })).toBeNull();
    expect(createResendContactStore({ RESEND_WAITLIST_SEGMENT_ID: "seg" })).toBeNull();
  });

  it("encodes the address in URL paths and uses the contact id for the segment", async () => {
    const calls: string[] = [];
    vi.stubGlobal(
      "fetch",
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input instanceof Request ? input.url : input);
        calls.push(url);
        const body = url.includes("/segments")
          ? { object: "list", data: [{ id: "seg_waitlist" }], has_more: false }
          : { object: "contact", id: "contact_42", email: "a+b@x.fr", unsubscribed: false };
        return new Response(JSON.stringify(body), { status: 200, headers: { "content-type": "application/json" } });
      }),
    );
    try {
      const { createResendContactStore } = await import("./resend-contacts");
      const store = createResendContactStore({
        RESEND_API_KEY: "re_test",
        RESEND_WAITLIST_SEGMENT_ID: "seg_waitlist",
      })!;
      const found = await store.find("a+b@x.fr");
      expect(found).toEqual({ ok: true, data: { id: "contact_42", unsubscribed: false } });
      expect(calls[0]).toContain("/contacts/a%2Bb%40x.fr");
      expect(await store.isInSegment("contact_42")).toEqual({ ok: true, data: true });
      expect(calls[1]).toContain("/contacts/contact_42/segments");
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
