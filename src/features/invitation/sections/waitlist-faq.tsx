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
    <section id="questions" className="pt-[clamp(24px,3vw,48px)] pb-[clamp(112px,13vw,184px)]">
      <div className="page-container max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+72px)]">
        <div className="max-w-[44rem]">
          <p className="text-xs font-[750] tracking-[0.16em] text-carpet-deep uppercase [font-stretch:78%]">
            En bref · Avant l&apos;ouverture
          </p>
          <h2 className={`${styles.sectionHeading} mt-3`} id="faq-title">
            Questions fréquentes
          </h2>
          <p className="mt-5 max-w-[36rem] text-[clamp(1.0625rem,1rem+0.35vw,1.25rem)] leading-[1.5] text-ink-2">
            L&apos;essentiel sur l&apos;ouverture de la v2, mon parcours et ce qui est déjà en ligne. Une autre
            question&nbsp;? Écrivez-moi à{" "}
            <a
              href={`mailto:${SITE_IDENTITY.email}`}
              className="underlined-link font-[650] whitespace-nowrap text-ink"
            >
              {SITE_IDENTITY.email}
            </a>
            .
          </p>
        </div>

        <Accordion
          defaultValue={["portfolio-actuel"]}
          hiddenUntilFound
          className="mt-[clamp(40px,5vw,68px)] max-w-[54rem]"
        >
          <AccordionItem value="portfolio-actuel">
            <AccordionTrigger indexLabel="01">
              Où voir mon portfolio actuel et mon CV sans attendre la v2&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[64ch]">
                La première version est ouverte dès aujourd&apos;hui sur{" "}
                <a
                  href={PORTFOLIO_URLS.home}
                  rel="me"
                  className="underlined-link font-[650] whitespace-nowrap text-ink"
                >
                  {SITE_IDENTITY.v1Label}
                </a>
                . Vous pouvez y lire mes{" "}
                <a href={PORTFOLIO_URLS.projects} className="underlined-link font-[650] text-ink">
                  études de projets détaillées
                </a>
                , parcourir ma{" "}
                <a href={PORTFOLIO_URLS.veille} className="underlined-link font-[650] text-ink">
                  veille technologique
                </a>{" "}
                ou télécharger directement mon{" "}
                <a href={PORTFOLIO_URLS.cv} className="underlined-link font-[650] text-ink">
                  CV en PDF
                </a>
                .
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="alternance-sisr-paris">
            <AccordionTrigger indexLabel="02">
              Quelle alternance systèmes et réseaux je recherche à Paris&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[64ch]">
                Un contrat de deux ans à Paris ou en Île-de-France dès{" "}
                <time dateTime={SITE_IDENTITY.alternanceStartIso} className="font-[650] text-ink">
                  septembre 2027
                </time>
                , pour mon BTS SIO option SISR à l&apos;AURLOM&nbsp;: trois jours en entreprise, deux jours à
                l&apos;école. Si vous recrutez dans votre équipe infra ou support, écrivez-moi depuis la{" "}
                <a href={PORTFOLIO_URLS.contact} className="underlined-link font-[650] text-ink">
                  page contact du portfolio
                </a>
                .
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="fonctionnement-liste">
            <AccordionTrigger indexLabel="03">
              Combien d&apos;e-mails allez-vous recevoir en laissant votre adresse&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[64ch]">
                Un seul, le jour où la v2 ouvre, avec le lien direct du nouveau site et de quoi vous désinscrire en un
                clic. Votre adresse ne sert à rien d&apos;autre&nbsp;: aucune relance entre-temps, aucune newsletter
                périodique.
              </p>
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="sujets-veille-technologique">
            <AccordionTrigger indexLabel="04">
              De quoi parle ma veille sur l&apos;IA en systèmes et réseaux&nbsp;?
            </AccordionTrigger>
            <AccordionContent>
              <p className="max-w-[64ch]">
                D&apos;une vraie question de terrain&nbsp;: ce qu&apos;on peut confier à un agent IA quand une panne
                tombe, et où poser la limite. J&apos;y teste le{" "}
                <a href={PORTFOLIO_URLS.veilleDepannage} className="underlined-link font-[650] text-ink">
                  diagnostic d&apos;incident sur mon homelab
                </a>{" "}
                d&apos;après le guide de l&apos;ANSSI sur l&apos;IA agentique, puis la place d&apos;un{" "}
                <a href={PORTFOLIO_URLS.veilleTechnicien} className="underlined-link font-[650] text-ink">
                  copilote IA au quotidien pour un technicien informatique
                </a>
                , sans lâcher les accès ni la traçabilité.
              </p>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
  );
}
