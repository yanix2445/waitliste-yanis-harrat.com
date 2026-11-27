import { useId, type Ref } from "react";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { WaitlistAlertIcon } from "./waitlist-feedback";

type WaitlistFormFieldsProps = {
  inputId: string;
  inputRef: Ref<HTMLInputElement>;
  feedbackId: string;
  isInvalid: boolean;
  isSending: boolean;
  hasError: boolean;
  onEdit: () => void;
};

export function WaitlistFormFields({
  inputId,
  inputRef,
  feedbackId,
  isInvalid,
  isSending,
  hasError,
  onEdit,
}: WaitlistFormFieldsProps) {
  const noteId = useId();

  return (
    <FieldGroup>
      <Field
        data-invalid={isInvalid || undefined}
        data-disabled={isSending || undefined}
        className="min-w-0"
      >
        <FieldLabel htmlFor={inputId}>
          Votre adresse e-mail
        </FieldLabel>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 @min-[470px]:grid-cols-[minmax(0,1fr)_auto]">
          <span className="relative block">
            <Input
              ref={inputRef}
              id={inputId}
              variant="ticket"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              enterKeyHint="send"
              autoCapitalize="off"
              spellCheck={false}
              placeholder="prenom@domaine.fr"
              required
              readOnly={isSending}
              onChange={onEdit}
              aria-invalid={isInvalid || undefined}
              aria-describedby={hasError ? `${noteId} ${feedbackId}` : noteId}
              className="group-data-[state=sending]/waitlist:opacity-70"
            />
            <WaitlistAlertIcon className="pointer-events-none absolute top-1/2 right-4 -mt-[11px] size-[22px] text-destructive opacity-0 transition-[opacity,scale] duration-200 ease-out-strong motion-safe:scale-80 group-data-[state=invalid]/waitlist:opacity-100 motion-safe:group-data-[state=invalid]/waitlist:scale-100" />
          </span>
          <Button
            type="submit"
            variant="cta"
            size="cta"
            aria-disabled={isSending}
            aria-label={isSending ? "Envoi en cours" : undefined}
            className="group-data-[state=sending]/waitlist:cursor-progress"
          >
            <span className="transition-opacity duration-150 group-data-[state=sending]/waitlist:opacity-0">
              Mettre mon nom sur la liste
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-150 group-data-[state=sending]/waitlist:opacity-100"
            >
              <Spinner className="size-[22px] motion-safe:[animation-duration:700ms] motion-reduce:hidden" strokeWidth={2.6} />
              <span className="hidden font-bold motion-reduce:inline">Envoi…</span>
            </span>
          </Button>
        </div>
        <FieldDescription id={noteId}>
          Un seul e-mail, le jour de l&apos;ouverture, avec un lien pour vous désinscrire.
        </FieldDescription>
      </Field>
    </FieldGroup>
  );
}
