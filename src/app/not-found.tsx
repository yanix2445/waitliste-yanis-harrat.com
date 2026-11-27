import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight, Compass } from "lucide-react";
import Link from "next/link";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";

export const metadata: Metadata = {
  title: "Page introuvable",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center">
      <div className="mx-auto w-full max-w-[44rem] px-(--page-gutter) py-20">
        <span className="grid size-12 place-items-center rounded-full bg-paper-2 text-ink">
          <Compass className="size-5" aria-hidden="true" />
        </span>
        <h1 className="mt-8 text-[clamp(2.2rem,1rem+4.1vw,4.2rem)] leading-[0.98] tracking-[-0.01em]">
          Cette porte ne mène nulle part.
        </h1>
        <p className="mt-5 max-w-[36rem] text-[clamp(1.0625rem,1rem+0.35vw,1.3rem)] leading-normal text-ink-2">
          L&apos;adresse demandée n&apos;existe pas sur la liste d&apos;invités de la v2. Vous pouvez rejoindre
          l&apos;invitation ou consulter dès maintenant le portfolio actuel sur {SITE_IDENTITY.v1Label}.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3">
          <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-[650] text-ink">
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span className="underlined-link">Revenir à l&apos;invitation</span>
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
