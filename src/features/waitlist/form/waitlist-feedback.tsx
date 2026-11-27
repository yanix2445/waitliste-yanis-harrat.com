import type { Ref } from "react";
import { cn } from "@/components/ui/class-names";
import type { OutcomeCopy } from "../signup-outcome";

export type WaitlistFormState = "idle" | "invalid" | "sending" | "success" | "error";

type WaitlistFeedbackProps = {
  id: string;
  feedbackRef: Ref<HTMLParagraphElement>;
  state: WaitlistFormState;
  message: OutcomeCopy | null;
  email: string | null;
};

export function WaitlistFeedback({ id, feedbackRef, state, message, email }: WaitlistFeedbackProps) {
  const isProblem = state === "invalid" || state === "error";

  return (
    <>
      <span role="status" className="sr-only">
        {state === "sending" ? "Envoi en cours…" : ""}
      </span>
      <p
        ref={feedbackRef}
        id={id}
        tabIndex={-1}
        aria-live="polite"
        aria-atomic="true"
        className={cn(
          "text-[0.9375rem] leading-[1.45] outline-none [overflow-wrap:anywhere] empty:absolute",
          isProblem &&
            "grid grid-cols-[22px_minmax(0,1fr)] gap-x-2.5 gap-y-0.5 rounded-[14px] border-[1.5px] px-3.5 py-3 text-ink",
          state === "invalid" && "border-error/30 bg-error-bg",
          state === "error" && "border-carpet-deep/40 bg-[#fff5ec]",
          state === "success" && "border-t-[1.5px] border-dashed border-border pt-3 text-ink-2",
        )}
      >
        {message && (
          <>
            {isProblem && <WaitlistAlertIcon className="row-span-2 mt-px size-[22px] text-error" />}
            <strong className={cn("font-bold", isProblem ? "text-error" : "text-ink")}>{message.title}</strong>{" "}
            <span className={cn(isProblem && "col-start-2")}>
              {state === "success" && email && (
                <>
                  <b className="font-bold text-ink">{email}</b> est sur la liste.{" "}
                </>
              )}
              {message.detail}
            </span>
          </>
        )}
      </p>
    </>
  );
}

export function WaitlistAlertIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M12 6.5v7" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="12" cy="17.3" r="1.6" fill="#fff" />
    </svg>
  );
}
