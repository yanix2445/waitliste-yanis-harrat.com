import { describe, expect, it, vi } from "vitest";
import { checkEmail } from "./validate-email";
import { createRateLimiter } from "./server/signup-rate-limit";
import { registerEmail, type ContactStore, type StoreResult } from "./server/register-email";
import { SIGNUP_RESULT_SLUGS, statusFromSlug } from "./signup-result-paths";

const ok = <T,>(data: T): StoreResult<T> => ({ ok: true, data });
const fail = (reason: "rate_limited" | "invalid_email" | "failed" = "failed"): StoreResult<never> => ({
  ok: false,
  reason,
});

function store(overrides: Partial<ContactStore> = {}): ContactStore {
  return {
    create: vi.fn(async () => ok(undefined)),
    find: vi.fn(async () => ok(null)),
    addToSegment: vi.fn(async () => ok(undefined)),
    isInSegment: vi.fn(async () => ok(false)),
    ...overrides,
  };
}

describe("checkEmail", () => {
  it.each(["yanis@yanis-harrat.com", "  Prenom.Nom+v2@Exemple.FR ", "a@b.io", "o'neil@exemple.fr", "chloé@exemple.fr"])("accepts %s", (raw) => {
    expect(checkEmail(raw).ok).toBe(true);
  });

  it("lowercases the domain only", () => {
    expect(checkEmail("Prenom@Exemple.FR")).toEqual({ ok: true, email: "Prenom@exemple.fr" });
  });

  it.each(["", "   ", null, 42])("reports %p as empty", (raw) => {
    expect(checkEmail(raw)).toEqual({ ok: false, reason: "empty" });
  });

  it.each([
    "yanis",
    "yanis@",
    "@domaine.fr",
    "yanis@domaine",
    "ya nis@domaine.fr",
    "a..b@domaine.fr",
    ".a@domaine.fr",
    "a@do_main.fr",
    // Characters that would change the provider's URL paths.
    "a#b@x.fr",
    "a?b@x.fr",
    "a/b@x.fr",
    "a\\b@x.fr",
    "x%40victim.com#@a.fr",
    "a\u0000b@x.fr",
    "a\u200bb@x.fr",
  ])(
    "rejects %s",
    (raw) => {
      expect(checkEmail(raw)).toEqual({ ok: false, reason: "format" });
    },
  );
});

describe("registerEmail", () => {
  const email = "recruteur@entreprise.fr";

  it("records a new address", async () => {
    const s = store();
    expect(await registerEmail({ email, trap: "" }, s)).toBe("success");
    expect(s.create).toHaveBeenCalledWith(email);
  });

  it("never touches the provider for an invalid address", async () => {
    const s = store();
    expect(await registerEmail({ email: "pas-une-adresse", trap: "" }, s)).toBe("invalid");
    expect(await registerEmail({ email: "", trap: "" }, s)).toBe("empty");
    expect(s.create).not.toHaveBeenCalled();
  });

  it("says signups are closed when no provider is configured", async () => {
    expect(await registerEmail({ email, trap: "" }, null)).toBe("unavailable");
  });

  it("rejects a filled trap field without calling the provider", async () => {
    const s = store();
    expect(await registerEmail({ email, trap: "https://spam.example" }, s)).toBe("rejected");
    expect(s.create).not.toHaveBeenCalled();
  });

  it("treats an existing member as recorded", async () => {
    const s = store({
      create: vi.fn(async () => fail()),
      find: vi.fn(async () => ok({ id: "contact_1", unsubscribed: false })),
      isInSegment: vi.fn(async () => ok(true)),
    });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("success");
    expect(s.addToSegment).not.toHaveBeenCalled();
  });

  it("adds an existing contact to the segment", async () => {
    const s = store({
      create: vi.fn(async () => fail()),
      find: vi.fn(async () => ok({ id: "contact_1", unsubscribed: false })),
    });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("success");
    expect(s.addToSegment).toHaveBeenCalledWith("contact_1");
  });

  it("never re-subscribes someone who unsubscribed", async () => {
    const s = store({
      create: vi.fn(async () => fail()),
      find: vi.fn(async () => ok({ id: "contact_1", unsubscribed: true })),
    });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("unsubscribed");
    expect(s.addToSegment).not.toHaveBeenCalled();
  });

  it("reports an error when the provider fails and the contact cannot be found", async () => {
    const s = store({ create: vi.fn(async () => fail()) });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("error");
  });

  it("reports an error when adding to the segment fails for good", async () => {
    const s = store({
      create: vi.fn(async () => fail()),
      find: vi.fn(async () => ok({ id: "contact_1", unsubscribed: false })),
      addToSegment: vi.fn(async () => fail()),
    });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("error");
  });

  it("succeeds when a parallel request added the contact first", async () => {
    const isInSegment = vi.fn().mockResolvedValueOnce(ok(false)).mockResolvedValueOnce(ok(true));
    const s = store({
      create: vi.fn(async () => fail()),
      find: vi.fn(async () => ok({ id: "contact_1", unsubscribed: false })),
      addToSegment: vi.fn(async () => fail()),
      isInSegment,
    });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("success");
  });

  it("passes provider rate limits through", async () => {
    const s = store({ create: vi.fn(async () => fail("rate_limited")) });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("rate_limited");
  });

  it("lets the provider reject a malformed address", async () => {
    const s = store({ create: vi.fn(async () => fail("invalid_email")) });
    expect(await registerEmail({ email, trap: "" }, s)).toBe("invalid");
  });
});

describe("createRateLimiter", () => {
  it("allows five attempts a minute per key", () => {
    let now = 0;
    const allow = createRateLimiter(() => now);
    for (let i = 0; i < 5; i += 1) expect(allow("ip")).toBe(true);
    expect(allow("ip")).toBe(false);
    expect(allow("other-ip")).toBe(true);
    now = 61_000;
    expect(allow("ip")).toBe(true);
  });
});

describe("outcome slugs", () => {
  it("round-trips every slug", () => {
    for (const [status, slug] of Object.entries(SIGNUP_RESULT_SLUGS)) {
      expect(statusFromSlug(slug)).toBe(status);
    }
    expect(statusFromSlug("inconnu")).toBeUndefined();
  });
});
