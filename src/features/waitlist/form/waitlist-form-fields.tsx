import { LoaderCircle } from "lucide-react";
import { useId, type Ref } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/components/ui/class-names";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
    <div className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-2.5">
      <Label htmlFor={inputId} className="text-base leading-normal font-[650] tracking-[-0.005em]">
        Votre adresse e-mail
      </Label>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-2.5 @min-[470px]:grid-cols-[minmax(0,1fr)_auto]">
        <span className="relative block">
          <Input
            ref={inputRef}
            id={inputId}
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
            className={cn(
              "h-auto min-h-14 rounded-full border-2 border-ink-3 bg-paper px-5 text-[1.0625rem] font-medium md:text-[1.0625rem]",
              "transition-[border-color,background-color,box-shadow,opacity] duration-200 ease-out-strong placeholder:text-ink-3",
              "hover:border-ink/45 focus-visible:border-ink focus-visible:bg-white focus-visible:ring-4 focus-visible:ring-carpet/40",
              "aria-invalid:ring-0 aria-invalid:focus-visible:ring-4 aria-invalid:focus-visible:ring-carpet/40",
              "group-data-[state=invalid]/waitlist:border-error group-data-[state=invalid]/waitlist:bg-error-bg group-data-[state=invalid]/waitlist:pr-12",
              "group-data-[state=sending]/waitlist:opacity-70",
            )}
          />
          <WaitlistAlertIcon className="pointer-events-none absolute top-1/2 right-4 -mt-[11px] size-[22px] motion-safe:scale-80 text-error opacity-0 transition-[opacity,scale] duration-200 ease-out-strong motion-safe:group-data-[state=invalid]/waitlist:scale-100 group-data-[state=invalid]/waitlist:opacity-100" />
        </span>
        <Button
          type="submit"
          aria-disabled={isSending}
          aria-label={isSending ? "Envoi en cours" : undefined}
          className={cn(
            "h-auto min-h-14 min-w-0 gap-2 px-4 py-2 text-center text-[1.0625rem] leading-tight whitespace-normal",
            "group-data-[state=sending]/waitlist:cursor-progress",
            "relative rounded-full border-0 bg-carpet font-bold tracking-[-0.01em] text-ink",
            "shadow-[inset_0_2px_0_rgb(255_255_255/0.5),inset_0_-3px_0_rgb(160_55_0/0.28),0_10px_20px_-10px_rgb(210_80_10/0.75)]",
            "transition-[transform,background-color,box-shadow] duration-200 ease-out-strong [-webkit-tap-highlight-color:transparent]",
            "before:pointer-events-none before:absolute before:inset-x-4 before:top-1 before:h-[42%] before:rounded-full before:bg-linear-to-b before:from-white/55 before:to-white/0 before:transition-transform before:duration-200",
            "motion-safe:pointer-fine:hover:-translate-y-px pointer-fine:hover:bg-carpet-hi pointer-fine:hover:shadow-[inset_0_2px_0_rgb(255_255_255/0.55),inset_0_-3px_0_rgb(160_55_0/0.28),0_14px_24px_-10px_rgb(210_80_10/0.8)] motion-safe:pointer-fine:hover:before:-translate-y-px",
            "motion-safe:active:translate-y-0 motion-safe:active:scale-[0.97] focus-visible:ring-0 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
          )}
        >
          <span className="transition-opacity duration-150 group-data-[state=sending]/waitlist:opacity-0">
            Mettre mon nom sur la liste
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 grid place-items-center opacity-0 transition-opacity duration-150 group-data-[state=sending]/waitlist:opacity-100"
          >
            <LoaderCircle className="size-[22px] motion-safe:animate-spin motion-safe:[animation-duration:700ms] motion-reduce:hidden" strokeWidth={2.6} />
            <span className="hidden font-bold motion-reduce:inline">Envoi…</span>
          </span>
        </Button>
      </div>
      <p id={noteId} className="text-[0.9375rem] leading-[1.4] text-ink-2">
        Un seul e-mail, le jour de l&apos;ouverture, avec un lien pour vous désinscrire.
      </p>
    </div>
  );
}
