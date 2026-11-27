// Best-effort brake per client address. It lives in one server instance's
// memory, so it slows a burst down; it is not a security boundary.

const WINDOW_MS = 60_000;
const MAX_ATTEMPTS = 5;
const MAX_KEYS = 5_000;

export function createRateLimiter(now: () => number = Date.now) {
  const hits = new Map<string, number[]>();

  return function allow(key: string): boolean {
    const time = now();
    const recent = (hits.get(key) ?? []).filter((stamp) => time - stamp < WINDOW_MS);
    if (recent.length >= MAX_ATTEMPTS) {
      hits.set(key, recent);
      return false;
    }
    recent.push(time);
    hits.set(key, recent);
    if (hits.size > MAX_KEYS) {
      const oldest = hits.keys().next().value;
      if (oldest !== undefined) hits.delete(oldest);
    }
    return true;
  };
}
