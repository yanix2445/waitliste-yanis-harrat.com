import type { Ref } from "react";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import type { OutcomeCopy } from "../signup-outcome";

export type WaitlistFormState = "idle" | "invalid" | "sending" | "success" | "error";

type WaitlistFeedbackProps = {
  id: string;
  feedbackRef: Ref<HTMLDivElement>;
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
      <div
        ref={feedbackRef}
        id={id}
        tabIndex={-1}
        aria-live="polite"
        aria-atomic="true"
        className="outline-none [overflow-wrap:anywhere] empty:absolute"
      >
        {message && isProblem && (
          <Alert variant={state === "invalid" ? "destructive" : "warning"}>
            <WaitlistAlertIcon />
            <AlertTitle>{message.title}</AlertTitle>
            <AlertDescription>{message.detail}</AlertDescription>
          </Alert>
        )}
        {message && state === "success" && (
          <p className="border-t-[1.5px] border-dashed border-border pt-3 text-[0.9375rem] leading-[1.45] text-muted-foreground">
            <strong className="font-bold text-foreground">{message.title}</strong>{" "}
            {email && (
              <>
                <b className="font-bold text-foreground">{email}</b> est sur la liste.{" "}
              </>
            )}
            {message.detail}{" "}
            En attendant, découvrez mes projets sur{" "}
            <a href={PORTFOLIO_URLS.home} className="underlined-link font-[650] text-foreground">
              {SITE_IDENTITY.v1Label}
            </a>
            .
          </p>
        )}
      </div>
    </>
  );
}

export function WaitlistAlertIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path d="M12 6.5v7" stroke="var(--destructive-foreground)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="12" cy="17.3" r="1.6" fill="var(--destructive-foreground)" />
    </svg>
  );
}
