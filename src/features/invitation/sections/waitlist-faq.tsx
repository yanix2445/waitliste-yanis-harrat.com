import { Plus } from "lucide-react";
import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import styles from "../invitation.module.css";

export function WaitlistFaq() {
  return (
    <section id="questions" className="pb-[clamp(72px,8vw,120px)]">
      <div className="page-container max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+64px)]">
        <header className="max-w-[38rem]">
          <h2 className={styles.sectionHeading} id="faq-title">
            Questions fréquentes
          </h2>
          <p className="mt-4 text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] text-ink-2">
            L&apos;essentiel sur la pré-ouverture de la v2, mon profil systèmes et réseaux et l&apos;accès au portfolio actuel.
          </p>
        </header>

        <div className="mt-8 grid max-w-[48rem] gap-3 lg:mt-10">
          <details
            name="waitlist-faq"
            open
            className="group/faq rounded-2xl border border-border bg-card/85 px-5 py-1 transition-colors hover:border-border-strong"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[1.0625rem] font-[650] text-ink select-none [&::-webkit-details-marker]:hidden">
              <span>Où consulter le portfolio actuel et le CV de {SITE_IDENTITY.name} dès aujourd&apos;hui&nbsp;?</span>
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-transform duration-200 ease-out-strong motion-safe:group-open/faq:rotate-45"
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </summary>
            <p className="pb-4 text-[0.98rem] leading-[1.55] text-ink-2">
              La première version complète du portfolio est en ligne sur{" "}
              <a href={PORTFOLIO_URLS.home} rel="me" className="underlined-link font-[650] text-ink">
                {SITE_IDENTITY.v1Label}
              </a>
              . Vous pouvez y parcourir les{" "}
              <a href={PORTFOLIO_URLS.projects} className="underlined-link font-[650] text-ink">
                études de projets détaillées
              </a>
              , lire la{" "}
              <a href={PORTFOLIO_URLS.veille} className="underlined-link font-[650] text-ink">
                veille technologique
              </a>{" "}
              ou télécharger directement le{" "}
              <a href={PORTFOLIO_URLS.cv} className="underlined-link font-[650] text-ink">
                CV au format PDF
              </a>
              .
            </p>
          </details>

          <details
            name="waitlist-faq"
            className="group/faq rounded-2xl border border-border bg-card/85 px-5 py-1 transition-colors hover:border-border-strong"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[1.0625rem] font-[650] text-ink select-none [&::-webkit-details-marker]:hidden">
              <span>Quel contrat d&apos;alternance systèmes et réseaux recherche {SITE_IDENTITY.name} à Paris&nbsp;?</span>
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-transform duration-200 ease-out-strong motion-safe:group-open/faq:rotate-45"
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </summary>
            <p className="pb-4 text-[0.98rem] leading-[1.55] text-ink-2">
              Je recherche une alternance de deux ans comme technicien systèmes et réseaux à Paris ou en Île-de-France à
              partir de{" "}
              <time dateTime={SITE_IDENTITY.alternanceStartIso} className="font-[650] text-ink">
                septembre 2027
              </time>
              , dans le cadre d&apos;un BTS SIO option SISR à l&apos;AURLOM (trois jours en entreprise, deux jours à
              l&apos;école). Vous pouvez me joindre dès maintenant via la{" "}
              <a href={PORTFOLIO_URLS.contact} className="underlined-link font-[650] text-ink">
                page de contact du portfolio
              </a>
              .
            </p>
          </details>

          <details
            name="waitlist-faq"
            className="group/faq rounded-2xl border border-border bg-card/85 px-5 py-1 transition-colors hover:border-border-strong"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[1.0625rem] font-[650] text-ink select-none [&::-webkit-details-marker]:hidden">
              <span>Que se passe-t-il après mon inscription sur la liste d&apos;invités de la v2&nbsp;?</span>
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-transform duration-200 ease-out-strong motion-safe:group-open/faq:rotate-45"
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </summary>
            <p className="pb-4 text-[0.98rem] leading-[1.55] text-ink-2">
              Votre adresse e-mail sert exclusivement à vous prévenir de la mise en ligne. Vous recevrez un seul e-mail
              le jour où la v2 ouvrira, avec son lien direct et un lien de désinscription immédiate. Aucune newsletter
              périodique ni relance n&apos;est envoyée.
            </p>
          </details>

          <details
            name="waitlist-faq"
            className="group/faq rounded-2xl border border-border bg-card/85 px-5 py-1 transition-colors hover:border-border-strong"
          >
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3.5 text-[1.0625rem] font-[650] text-ink select-none [&::-webkit-details-marker]:hidden">
              <span>Quels sujets couvre la veille technologique publiée sur {SITE_IDENTITY.v1Label}&nbsp;?</span>
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full bg-paper-2 text-ink transition-transform duration-200 ease-out-strong motion-safe:group-open/faq:rotate-45"
              >
                <Plus className="size-4" strokeWidth={2.25} />
              </span>
            </summary>
            <p className="pb-4 text-[0.98rem] leading-[1.55] text-ink-2">
              Elle étudie comment intégrer l&apos;intelligence artificielle au métier d&apos;administrateur systèmes et
              réseaux en conservant sécurité et traçabilité&nbsp;:{" "}
              <a href={PORTFOLIO_URLS.veilleDepannage} className="underlined-link font-[650] text-ink">
                diagnostiquer une panne de homelab avec un agent IA
              </a>{" "}
              selon les recommandations de l&apos;ANSSI, et{" "}
              <a href={PORTFOLIO_URLS.veilleTechnicien} className="underlined-link font-[650] text-ink">
                définir le périmètre d&apos;un copilote IA pour le technicien informatique
              </a>
              .
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
