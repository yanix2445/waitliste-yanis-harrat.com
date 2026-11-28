import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import { WaitlistForm } from "@/features/waitlist/form/waitlist-form";
import styles from "../invitation.module.css";
import { HeroCarpetIllustration } from "./hero-carpet-illustration";

export function InvitationHero() {
  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col overflow-hidden pt-[clamp(96px,12vh,132px)] lg:min-h-[max(100svh,760px)]"
    >
      <div className="page-container relative z-3">
        <div className="max-w-[40rem] lg:max-w-[min(46rem,52vw)]">
          <h1
            id="hero-title"
            className={`${styles.headingEntrance} max-w-[10.5ch] text-[clamp(2.55rem,1.05rem+6.3vw,7.1rem)] leading-[0.95] tracking-[-0.012em]`}
          >
            Votre nom sur la liste de la v2.
          </h1>
          <p
            className={`${styles.introEntrance} mt-[clamp(16px,2.2vw,28px)] max-w-[34rem] text-[clamp(1.0625rem,0.98rem+0.38vw,1.3rem)] leading-[1.45] text-ink-2`}
          >
            Je prépare la deuxième version de mon portfolio de technicien systèmes et réseaux à Paris. Laissez votre
            adresse&nbsp;: je vous écris une seule fois, le jour de l&apos;ouverture.
          </p>
          <div id="signup" className="mt-[clamp(20px,3vw,36px)]">
            <WaitlistForm id="form-hero" inputId="email-hero" ariaLabelledBy="hero-title" />
          </div>
          <p className={`${styles.introEntrance} mt-4 max-w-[34rem] text-[0.95rem] leading-normal text-ink-2`}>
            Vous recrutez maintenant&nbsp;? La première version du portfolio, mes projets et mon CV sont en ligne sur{" "}
            <a href={PORTFOLIO_URLS.home} rel="me" className="underlined-link font-[650] text-ink">
              {SITE_IDENTITY.v1Label}
            </a>
            .
          </p>
        </div>
      </div>

      <HeroCarpetIllustration />
    </section>
  );
}
