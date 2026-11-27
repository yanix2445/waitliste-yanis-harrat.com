import { useCallback, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { checkEmail } from "../validate-email";
import { OUTCOME_COPY, type WaitlistStatus } from "../signup-outcome";

type SignupPhase =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "done"; status: WaitlistStatus };

/** Minimum time the sending state stays visible, so a fast answer does not flash. */
const MIN_SENDING_MS = 450;

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Both forms on the page share what was recorded, so the second one never
// asks again for an address the first one already put on the list.
let lastRecordedEmail: string | null = null;
const listeners = new Set<() => void>();
const recordedStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },
  get: () => lastRecordedEmail,
  set(email: string) {
    lastRecordedEmail = email;
    listeners.forEach((listener) => listener());
  },
};

/**
 * Form state for the waitlist. The form also works without JavaScript (it
 * posts to the same endpoint and lands on a result page); this hook takes
 * over when JavaScript runs, and only reports success when the server did.
 */
export function useWaitlistForm() {
  const [phase, setPhase] = useState<SignupPhase>({ kind: "idle" });
  const recordedEmail = useSyncExternalStore(recordedStore.subscribe, recordedStore.get, () => null);
  const inFlight = useRef(false);

  const onSubmit = useCallback(async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (inFlight.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const raw = data.get("email");
    const check = checkEmail(raw);

    if (!check.ok) {
      setPhase({ kind: "done", status: check.reason === "empty" ? "empty" : "invalid" });
      return;
    }

    inFlight.current = true;
    setPhase({ kind: "sending" });
    const started = performance.now();

    let status: WaitlistStatus = "network";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        signal: AbortSignal.timeout(30_000),
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify({ email: check.email, website: data.get("website") ?? "" }),
      });
      const body = (await response.json().catch(() => null)) as { status?: unknown } | null;
      const answer = body?.status;
      if (response.ok) {
        status = answer === "success" ? "success" : "error";
      } else if (typeof answer === "string" && answer !== "success" && Object.hasOwn(OUTCOME_COPY, answer)) {
        status = answer as WaitlistStatus;
      } else {
        status = "error";
      }
    } catch {
      status = "network";
    }

    const elapsed = performance.now() - started;
    if (elapsed < MIN_SENDING_MS) await delay(MIN_SENDING_MS - elapsed);

    inFlight.current = false;
    if (status === "success") recordedStore.set(check.email);
    setPhase({ kind: "done", status });
  }, []);

  /** Typing again after an error clears the message. */
  const onEdit = useCallback(() => {
    setPhase((current) => (current.kind === "done" && current.status !== "success" ? { kind: "idle" } : current));
  }, []);

  return { phase, recordedEmail, onSubmit, onEdit };
}
