import Image from "next/image";
import { SITE_IDENTITY } from "@/brand/site-identity";
import logo from "@/brand/yanis-logo.png";
import { ThemeToggle } from "@/components/theme-toggle";
import styles from "./invitation.module.css";

export function InvitationHeader() {
  return (
    <header className={`${styles.headerEntrance} absolute inset-x-0 top-0 z-20`}>
      <a
        href="#email-hero"
        className="fixed top-3 left-(--page-gutter) z-100 -translate-y-[160%] rounded-full bg-ink px-[18px] py-3 font-[650] text-paper duration-200 ease-out-strong motion-safe:transition-transform focus-visible:translate-y-0 focus-visible:outline-carpet"
      >
        Aller au formulaire d&apos;inscription
      </a>
      <div className="page-container flex items-center justify-between gap-4 py-[18px]">
        <a
          href="#top"
          rel="home"
          className="group/brand inline-flex min-h-11 items-center gap-3 text-[1.0625rem] font-bold tracking-[-0.01em] transition-transform duration-150 ease-out-strong [-webkit-tap-highlight-color:transparent] motion-safe:active:scale-[0.96] max-[360px]:gap-2.5 max-[360px]:text-base"
        >
          <Image
            src={logo}
            alt=""
            sizes="44px"
            className="size-11 [filter:drop-shadow(var(--logo-glow))] transition-transform duration-300 ease-spring motion-safe:pointer-fine:group-hover/brand:scale-[1.04] motion-safe:pointer-fine:group-hover/brand:-rotate-10 max-[360px]:size-[38px]"
          />
          <span className="whitespace-nowrap">{SITE_IDENTITY.name}</span>
        </a>
        <ThemeToggle />
      </div>
    </header>
  );
}
