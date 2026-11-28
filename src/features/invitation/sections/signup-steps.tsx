import mascotSent from "@/brand/mascot-with-envelope.png";
import { AnimatedMascot } from "../animated-mascot";
import mascotStairs from "../images/mascot-building-stairs.png";
import mascotMail from "../images/mascot-with-letter.png";
import styles from "../invitation.module.css";

const STEPS = [
  {
    title: "Vous laissez votre adresse",
    text: "Elle sert uniquement à vous prévenir de l'ouverture.",
    image: mascotMail,
    alt: "La mascotte tend une lettre.",
  },
  {
    title: "Je termine la v2",
    text: "Pas de date annoncée\u00a0: elle ouvrira quand elle sera prête.",
    image: mascotStairs,
    alt: "La mascotte pose une marche d'escalier.",
  },
  {
    title: "Je vous écris le jour de l'ouverture",
    text: "Un seul e-mail, avec le lien de la v2 et de quoi vous désinscrire.",
    image: mascotSent,
    alt: "La mascotte agite une enveloppe.",
  },
] as const;

/** Three steps, the mascots standing on the carpet as it crosses the page. */
export function SignupSteps() {
  return (
    <section id="how-it-works" className="pt-4 pb-[clamp(56px,6vw,80px)]">
      <div className="page-container max-lg:pr-[calc(var(--page-gutter)+var(--carpet-width)+18px)] lg:px-[calc(var(--page-gutter)+var(--carpet-width)+56px)]">
        <h2 className={styles.sectionHeading} id="steps-title">Comment ça se passe</h2>
        <ol
          role="list"
          className="mt-8 grid gap-12 lg:mt-[clamp(28px,4vw,56px)] lg:grid-cols-3 lg:gap-x-[clamp(24px,3vw,48px)] lg:gap-y-0"
        >
          {STEPS.map((step, index) => (
            <li key={step.title} className="lg:grid lg:grid-rows-[auto_var(--carpet-width)_auto] lg:content-start">
              <figure className={`${styles.mascotFloor} w-[min(70%,260px)] lg:z-1 lg:mb-[calc(var(--carpet-width)*-0.74)] lg:w-[min(100%,280px)] lg:justify-self-center lg:[--mascot-shadow-bottom:3%]`}>
                <AnimatedMascot src={step.image} alt={step.alt} sizes="(min-width: 1024px) 280px, 260px" />
              </figure>
              {/* The carpet runs along this row; the first one tells it where. */}
              <span
                data-carpet={index === 0 ? "floor" : undefined}
                aria-hidden="true"
                className="block max-lg:hidden"
              />
              <div className="relative grid content-start gap-2 max-lg:mt-3 lg:pt-7">
                <span
                  aria-hidden="true"
                  className="mb-1 inline-grid size-10 place-items-center rounded-full bg-ink font-display text-xl leading-none text-paper"
                >
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p className="max-w-[22rem] text-ink-2">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
