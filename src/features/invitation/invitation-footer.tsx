import Image from "next/image";
import { CONTACT_LINKS, PORTFOLIO_NAV_LINKS, SITE_IDENTITY } from "@/brand/site-identity";
import logo from "@/brand/yanis-logo.png";

export function InvitationFooter() {
  return (
    <footer className="border-t border-footer-border bg-footer-bg pt-12 pb-10 text-night-ink [&_:focus-visible]:outline-carpet">
      <div className="page-container grid gap-8 lg:grid-cols-[minmax(0,1.25fr)_auto_auto] lg:items-start lg:gap-14">
        <div className="grid gap-3">
          <a
            href="#top"
            rel="home"
            className="inline-flex min-h-12 w-fit items-center gap-3 text-[1.0625rem] font-bold tracking-[-0.01em] text-night-ink transition-transform duration-150 ease-out-strong motion-safe:active:scale-[0.97]"
          >
            <Image src={logo} alt="" sizes="52px" className="size-13 [filter:drop-shadow(var(--logo-glow))]" />
            <span className="whitespace-nowrap">{SITE_IDENTITY.name}</span>
          </a>
          <p className="max-w-[30rem] text-[0.96875rem] leading-normal text-night-soft">
            {SITE_IDENTITY.role} à {SITE_IDENTITY.location}. La v1 est en ligne depuis le{" "}
            <time dateTime={SITE_IDENTITY.v1SinceIso}>{SITE_IDENTITY.v1Since}</time> sur{" "}
            <a href={SITE_IDENTITY.v1} rel="me" className="underlined-link font-[650] text-night-ink">
              {SITE_IDENTITY.v1Label}
            </a>
            .
          </p>
        </div>

        <nav aria-label="Portfolio actuel" className="grid gap-1.5">
          <p className="text-xs font-[750] tracking-[0.14em] text-night-soft uppercase [font-stretch:80%]">
            Sur {SITE_IDENTITY.v1Label}
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-0.5 lg:grid lg:gap-y-0">
            {PORTFOLIO_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  rel={link.me ? "me" : undefined}
                  className="underlined-link inline-flex min-h-10 items-center text-[0.96875rem] font-[650] text-night-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Contact et profils" className="grid gap-1.5">
          <p className="text-xs font-[750] tracking-[0.14em] text-night-soft uppercase [font-stretch:80%]">
            Contact &amp; profils
          </p>
          <address className="not-italic">
            <ul className="flex flex-wrap gap-x-5 gap-y-0.5 lg:grid lg:gap-y-0">
              {CONTACT_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    rel={link.me ? "me" : undefined}
                    className="underlined-link inline-flex min-h-10 items-center text-[0.96875rem] font-[650] text-night-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </nav>
      </div>
    </footer>
  );
}
