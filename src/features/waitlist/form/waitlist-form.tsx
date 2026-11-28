"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/components/ui/class-names";
import { FIELD_ERRORS, OUTCOME_COPY } from "../signup-outcome";
import { useWaitlistForm } from "./use-waitlist-form";
import { WaitlistFeedback, type WaitlistFormState } from "./waitlist-feedback";
import { WaitlistFormFields } from "./waitlist-form-fields";
import styles from "./waitlist-form.module.css";
import { WaitlistTicket, WaitlistTicketMascot } from "./waitlist-ticket";

type WaitlistFormProps = {
  id: string;
  inputId: string;
  ariaLabelledBy: string;
  stub?: "carpet" | "ink";
  className?: string;
};

export function WaitlistForm({ id, inputId, ariaLabelledBy, stub = "carpet", className }: WaitlistFormProps) {
  const { phase, recordedEmail, onSubmit, onEdit } = useWaitlistForm();
  const feedbackId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const feedbackRef = useRef<HTMLDivElement>(null);

  const status = phase.kind === "done" ? phase.status : null;
  const isSending = phase.kind === "sending";
  const isInvalid = status !== null && FIELD_ERRORS.has(status);
  const state: WaitlistFormState = recordedEmail
    ? "success"
    : isSending ? "sending" : isInvalid ? "invalid" : status ? "error" : "idle";

  const message = recordedEmail
    ? OUTCOME_COPY.success
    : status ? OUTCOME_COPY[status] : null;

  useEffect(() => {
    if (phase.kind !== "done") return;
    if (status === "success") feedbackRef.current?.focus();
    else inputRef.current?.focus();
  }, [phase, status]);

  return (
    <form
      id={id}
      aria-labelledby={ariaLabelledBy}
      aria-busy={isSending || undefined}
      action="/api/waitlist"
      method="post"
      noValidate
      onSubmit={onSubmit}
      data-state={state}
      className={cn(
        "group/waitlist relative max-w-[680px]",
        "[filter:var(--ticket-shadow)]",
        className,
      )}
    >
      <div className={cn(styles.card, "relative grid grid-cols-[var(--ticket-stub-width)_minmax(0,1fr)] overflow-hidden rounded-[var(--radius)] bg-card")}>
        <div
          aria-hidden="true"
          data-stub-tone={stub}
          className={cn(
            styles.stub,
            "relative grid place-items-center [box-shadow:var(--stub-seam-shadow)]",
            stub === "ink" ? "bg-stub-ink text-carpet" : "bg-carpet text-carpet-ink",
            "group-data-[state=success]/waitlist:bg-stub-ink group-data-[state=success]/waitlist:text-carpet",
          )}
        >
          <span className="rotate-180 text-xs font-[750] tracking-[0.16em] whitespace-nowrap uppercase [font-stretch:78%] [writing-mode:vertical-rl]">
            Liste d&apos;invités · v2
          </span>
        </div>

        <div className="@container relative grid min-w-0 grid-cols-[minmax(0,1fr)] gap-3 px-[clamp(18px,2.4vw,28px)] py-[clamp(18px,2.4vw,26px)]">
          {recordedEmail ? (
            <WaitlistTicket email={recordedEmail} />
          ) : (
            <WaitlistFormFields
              inputId={inputId}
              inputRef={inputRef}
              feedbackId={feedbackId}
              isSending={isSending}
              isInvalid={isInvalid}
              hasError={state === "invalid" || state === "error"}
              onEdit={onEdit}
            />
          )}

          {/* Honeypot checked by the signup handler. */}
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="sr-only" />

          <WaitlistFeedback id={feedbackId} feedbackRef={feedbackRef} state={state} message={message} email={recordedEmail} />
        </div>
      </div>
      {recordedEmail && <WaitlistTicketMascot />}
    </form>
  );
}
