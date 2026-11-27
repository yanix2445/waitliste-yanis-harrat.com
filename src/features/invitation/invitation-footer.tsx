import Image from "next/image";
import logo from "@/brand/yanis-logo.png";
import { CONTACT_LINKS, SITE_IDENTITY } from "@/brand/site-identity";

export function InvitationFooter() {
  return (
    <footer className="border-t border-footer-border bg-footer-bg pt-12 pb-10 text-night-ink [&_:focus-visible]:outline-carpet">
      <div className="page-container grid items-center gap-5 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
        <a
          href="#top"
          className="inline-flex min-h-12 items-center gap-3 text-[1.0625rem] font-bold tracking-[-0.01em] text-night-ink transition-transform duration-150 ease-out-strong motion-safe:active:scale-[0.97]"
        >
          <Image src={logo} alt="" sizes="52px" className="size-13 [filter:drop-shadow(var(--logo-glow))]" />
          <span className="whitespace-nowrap">{SITE_IDENTITY.name}</span>
        </a>
        <p className="max-w-[34rem] text-night-soft">
          {SITE_IDENTITY.role}. La v1 est en ligne depuis le {SITE_IDENTITY.v1Since} sur{" "}
          <a href={SITE_IDENTITY.v1} className="underlined-link font-[650] text-night-ink">
            {SITE_IDENTITY.v1Label}
          </a>
          .
        </p>
        <ul className="flex flex-wrap gap-x-6">
          {CONTACT_LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="underlined-link inline-flex min-h-11 items-center font-[650] text-night-ink">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
