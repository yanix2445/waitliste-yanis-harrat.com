import { ArrowLeft, ArrowUpRight, Check, CircleAlert } from "lucide-react";
import Link from "next/link";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import { OUTCOME_COPY, type ServerStatus } from "./signup-outcome";

export function WaitlistResult({ status }: { status: ServerStatus }) {
  const copy = OUTCOME_COPY[status];
  const recorded = status === "success";

  return (
    <main className="flex min-h-svh items-center">
      <div className="mx-auto w-full max-w-[44rem] px-(--page-gutter) py-20">
        <span
          className={
            recorded
              ? "grid size-12 place-items-center rounded-full bg-primary text-primary-foreground"
              : "grid size-12 place-items-center rounded-full border-[1.5px] border-destructive/40 bg-error-bg text-destructive"
          }
        >
          {recorded ? <Check className="size-5" strokeWidth={2.5} aria-hidden="true" /> : <CircleAlert className="size-5" aria-hidden="true" />}
        </span>
        <h1 className="mt-8 text-[clamp(2.2rem,1rem+4.1vw,4.2rem)] leading-[0.98] tracking-[-0.01em]">{copy.title}</h1>
        <p className="mt-5 text-[clamp(1.0625rem,1rem+0.35vw,1.3rem)] leading-normal text-ink-2">{copy.detail}</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link
            href={recorded ? "/" : "/#signup"}
            className="inline-flex min-h-11 items-center gap-2 font-[650] text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="underlined-link">{recorded ? "Revenir à la page" : "Revenir au formulaire"}</span>
          </Link>
          <a
            href={PORTFOLIO_URLS.home}
            className="inline-flex min-h-11 items-center gap-1.5 font-[650] text-ink-2 transition-colors hover:text-ink"
          >
            <span className="underlined-link">Voir le portfolio v1 ({SITE_IDENTITY.v1Label})</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </main>
  );
}
