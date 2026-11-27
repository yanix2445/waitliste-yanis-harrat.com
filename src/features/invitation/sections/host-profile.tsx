import Image from "next/image";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import portrait from "../images/yanis-portrait.jpg";
import styles from "../invitation.module.css";

const LINKS = [
  { label: "Portfolio v1", href: PORTFOLIO_URLS.home },
  { label: "CV (PDF)", href: PORTFOLIO_URLS.cv },
  { label: SITE_IDENTITY.email, href: `mailto:${SITE_IDENTITY.email}` },
  { label: "LinkedIn", href: SITE_IDENTITY.linkedin },
  { label: "GitHub", href: SITE_IDENTITY.github },
] as const;

/** Who sends the invitation. */
export function HostProfile() {
  return (
    <section id="host" aria-labelledby="host-title" className="pt-[clamp(24px,3vw,48px)] pb-[clamp(88px,9vw,136px)]">
      <div className="page-container grid items-center gap-8 max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-[clamp(40px,6vw,88px)] lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+64px)]">
        <div className="group relative aspect-[4/5] overflow-hidden rounded-[999px_999px_28px_28px] bg-paper-2 outline-1 -outline-offset-1 outline-(--image-outline) [box-shadow:var(--portrait-shadow)] max-lg:w-[min(100%,300px)]">
          <Image
            src={portrait}
            alt="Portrait de Yanis HARRAT, souriant, en veste sombre."
            fill
            sizes="(min-width: 1024px) 340px, 300px"
            className="object-cover object-[50%_30%] transition-transform duration-600 ease-out-strong motion-safe:group-hover:scale-[1.03]"
          />
        </div>
        <div className="grid max-w-[36rem] gap-[18px]">
          <h2 className={styles.sectionHeading} id="host-title">Votre hôte</h2>
          <p className="text-[clamp(1.0625rem,1rem+0.35vw,1.3rem)] leading-normal text-ink-2">
            Je m&apos;appelle {SITE_IDENTITY.name}, je suis technicien systèmes et réseaux. Je cherche une alternance de deux
            ans à Paris, dès septembre 2027, pour mon BTS SIO option SISR à l&apos;AURLOM&nbsp;: trois jours en
            entreprise, deux jours à l&apos;école.
          </p>
          <p className="text-[clamp(1rem,0.96rem+0.25vw,1.15rem)] leading-normal text-ink-2">
            En attendant l&apos;ouverture de la v2, mon parcours, mes labs et ma{" "}
            <a href={PORTFOLIO_URLS.veille} className="underlined-link font-[650] text-ink">
              veille technologique
            </a>{" "}
            sont en ligne sur{" "}
            <a href={PORTFOLIO_URLS.home} className="underlined-link font-[650] text-ink">
              {SITE_IDENTITY.v1Label}
            </a>
            .
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="underlined-link inline-flex min-h-11 items-center font-[650]">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
