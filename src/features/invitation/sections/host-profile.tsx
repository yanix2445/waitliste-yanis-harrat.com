import Image from "next/image";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import portrait from "../images/yanis-portrait.jpg";
import styles from "../invitation.module.css";

const LINKS = [
  { label: "Portfolio v1", href: PORTFOLIO_URLS.home, me: true },
  { label: "CV (PDF)", href: PORTFOLIO_URLS.cv, me: false },
  { label: "Page contact", href: PORTFOLIO_URLS.contact, me: false },
  { label: SITE_IDENTITY.email, href: `mailto:${SITE_IDENTITY.email}`, me: false },
  { label: "LinkedIn", href: SITE_IDENTITY.linkedin, me: true },
  { label: "GitHub", href: SITE_IDENTITY.github, me: true },
] as const;

/** Who sends the invitation. */
export function HostProfile() {
  return (
    <section id="host" className="pt-[clamp(32px,4vw,56px)] pb-[clamp(104px,12vw,172px)]">
      <div className="page-container grid items-center gap-8 max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-[clamp(40px,6vw,88px)] lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+64px)]">
        <figure className="group relative aspect-[4/5] overflow-hidden rounded-[999px_999px_28px_28px] bg-paper-2 outline-1 -outline-offset-1 outline-(--image-outline) [box-shadow:var(--portrait-shadow)] max-lg:w-[min(100%,300px)]">
          <Image
            src={portrait}
            alt="Portrait de Yanis HARRAT, technicien systèmes et réseaux à Paris."
            fill
            sizes="(min-width: 1024px) 340px, 300px"
            className="object-cover object-[50%_30%] transition-transform duration-600 ease-out-strong motion-safe:group-hover:scale-[1.03]"
          />
        </figure>
        <div className="grid max-w-[38rem] gap-[18px]">
          <h2 className={styles.sectionHeading} id="host-title">Votre hôte</h2>
          <p className="text-[clamp(1.0625rem,1rem+0.35vw,1.3rem)] leading-normal text-ink-2">
            Je m&apos;appelle <strong className="font-[650] text-ink">{SITE_IDENTITY.name}</strong>, je suis technicien
            systèmes et réseaux à {SITE_IDENTITY.location}. Après une expérience en support N1/N2 au Secours Catholique
            (Microsoft 365, Entra ID, Intune, Active Directory), je cherche une alternance de deux ans dès{" "}
            <time dateTime={SITE_IDENTITY.alternanceStartIso} className="font-[650] text-ink">
              septembre 2027
            </time>{" "}
            pour mon BTS SIO option SISR à l&apos;AURLOM&nbsp;: trois jours en entreprise, deux jours à l&apos;école.
          </p>
          <p className="text-[clamp(1rem,0.96rem+0.25vw,1.15rem)] leading-normal text-ink-2">
            En attendant l&apos;ouverture de la v2, mon parcours complet, mes labs d&apos;infrastructure et ma{" "}
            <a href={PORTFOLIO_URLS.veille} className="underlined-link font-[650] text-ink">
              veille technologique
            </a>{" "}
            sont publiés sur{" "}
            <a href={PORTFOLIO_URLS.home} rel="me" className="underlined-link font-[650] whitespace-nowrap text-ink">
              {SITE_IDENTITY.v1Label}
            </a>
            .
          </p>
          <address className="not-italic">
            <ul role="list" className="flex flex-wrap gap-x-6 gap-y-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    rel={link.me ? "me" : undefined}
                    className="underlined-link inline-flex min-h-11 items-center font-[650]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </address>
        </div>
      </div>
    </section>
  );
}
