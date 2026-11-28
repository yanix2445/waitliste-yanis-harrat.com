import { PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import styles from "../invitation.module.css";

export function WaitlistFaq() {
  return (
    <section id="questions" className="pt-[clamp(16px,2vw,32px)] pb-[clamp(80px,9vw,136px)]">
      <div className="page-container grid items-start gap-8 max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] lg:gap-[clamp(40px,6vw,88px)] lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+64px)]">
        <div className="grid gap-3 lg:sticky lg:top-10">
          <p className="text-xs font-[750] tracking-[0.16em] text-carpet-deep uppercase [font-stretch:78%]">
            En bref · Avant l&apos;ouverture
          </p>
          <h2 className={styles.sectionHeading} id="faq-title">
            Questions fréquentes
          </h2>
          <p className="mt-1 max-w-[22rem] text-[clamp(1rem,0.96rem+0.25vw,1.125rem)] leading-[1.5] text-ink-2">
            L&apos;essentiel sur la v2 et mon profil. Une autre question&nbsp;? Écrivez-moi à{" "}
            <a href={`mailto:${SITE_IDENTITY.email}`} className="underlined-link font-[650] text-ink">
              {SITE_IDENTITY.email}
            </a>
            .
          </p>
        </div>

        <Accordion defaultValue={["portfolio-actuel"]} hiddenUntilFound className="max-w-[44rem]">
          <AccordionItem value="portfolio-actuel">
            <AccordionTrigger indexLabel="01">
              Où consulter le portfolio actuel et le CV de {SITE_IDENTITY.name} dès aujourd&apos;hui&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[58ch]">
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
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="alternance-sisr-paris">
            <AccordionTrigger indexLabel="02">
              Quel contrat d&apos;alternance systèmes et réseaux recherche {SITE_IDENTITY.name} à Paris&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[58ch]">
                Je recherche une alternance de deux ans comme technicien systèmes et réseaux à Paris ou en Île-de-France
                à partir de{" "}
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
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="fonctionnement-liste">
            <AccordionTrigger indexLabel="03">
              Que se passe-t-il après mon inscription sur la liste d&apos;invités de la v2&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[58ch]">
                Votre adresse e-mail sert exclusivement à vous prévenir de la mise en ligne. Vous recevrez un seul
                e-mail le jour où la v2 ouvrira, avec son lien direct et un lien de désinscription immédiate. Aucune
                newsletter périodique ni relance n&apos;est envoyée.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="sujets-veille-technologique">
            <AccordionTrigger indexLabel="04">
              Quels sujets couvre la veille technologique publiée sur {SITE_IDENTITY.v1Label}&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[58ch]">
                Elle étudie comment intégrer l&apos;intelligence artificielle au métier d&apos;administrateur systèmes
                et réseaux en conservant sécurité et traçabilité&nbsp;:{" "}
                <a href={PORTFOLIO_URLS.veilleDepannage} className="underlined-link font-[650] text-ink">
                  diagnostiquer une panne de homelab avec un agent IA
                </a>{" "}
                selon les recommandations de l&apos;ANSSI, et{" "}
                <a href={PORTFOLIO_URLS.veilleTechnicien} className="underlined-link font-[650] text-ink">
                  définir le périmètre d&apos;un copilote IA pour le technicien informatique
                </a>
                .
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
