import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import logo from "@/brand/yanis-logo.png";
import { SITE_IDENTITY } from "@/brand/site-identity";
import { ThemeToggle } from "@/components/theme-toggle";
import styles from "./invitation.module.css";

export function InvitationHeader() {
  return (
    <header className={`${styles.headerEntrance} absolute inset-x-0 top-0 z-20`}>
      <div className="page-container flex items-center justify-between gap-4 py-[18px]">
        <a
          href="#top"
          className="group/brand inline-flex min-h-12 items-center gap-3 text-[1.0625rem] font-bold tracking-[-0.01em] transition-transform duration-150 ease-out-strong motion-safe:active:scale-[0.97] max-[360px]:gap-2.5 max-[360px]:text-base"
        >
          <Image
            src={logo}
            alt=""
            sizes="44px"
            className="size-11 drop-shadow-[0_4px_8px_rgb(180_69_10/0.25)] transition-transform duration-300 ease-spring motion-safe:group-hover/brand:scale-[1.04] motion-safe:group-hover/brand:-rotate-10 max-[360px]:size-[38px]"
          />
          <span className="whitespace-nowrap">{SITE_IDENTITY.name}</span>
        </a>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href={SITE_IDENTITY.v1}
            className="group/v1 inline-flex min-h-11 items-center gap-2 rounded-full border-[1.5px] border-border bg-card/70 px-[18px] text-[0.9375rem] font-semibold transition-[transform,background-color,border-color] duration-200 ease-out-strong hover:border-ink hover:bg-card motion-safe:active:scale-[0.97] max-[480px]:px-4"
          >
            {/* Phones show "La v1 ↗"; " est en ligne" stays in the accessible name. */}
            <span className="whitespace-nowrap">
              La v1<span className="max-[480px]:sr-only"> est en ligne</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              strokeWidth={2}
              className="size-4 transition-transform duration-200 ease-out-strong motion-safe:group-hover/v1:translate-x-0.5 motion-safe:group-hover/v1:-translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </header>
  );
}
