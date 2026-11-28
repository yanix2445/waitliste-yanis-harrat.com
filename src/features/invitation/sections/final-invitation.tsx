import { SITE_IDENTITY } from "@/brand/site-identity";
import { WaitlistForm } from "@/features/waitlist/form/waitlist-form";
import { AnimatedMascot } from "../animated-mascot";
import mascotDoor from "../images/mascot-at-door.png";
import styles from "../invitation.module.css";

/** The door: the carpet reaches it and floods the floor orange (see CarpetRunner). */
export function FinalInvitation() {
  return (
    <section
      id="join-waitlist"
      data-carpet="door"
      className="isolate overflow-hidden py-[clamp(72px,8vw,120px)] lg:grid lg:min-h-svh lg:items-center"
    >
      <div data-carpet="door-ground" aria-hidden="true" className={`${styles.doorFloor} absolute inset-0 -z-2`} />
      <div
        data-carpet="door-roll"
        aria-hidden="true"
        className={`${styles.doorRoll} pointer-events-none absolute -inset-x-[2%] top-[calc(var(--roll-h)*-0.5)] -z-1 hidden h-(--roll-h) rounded-full [--roll-h:clamp(30px,4.2vw,58px)]`}
      />
      <div className="page-container grid items-center gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,1fr)] lg:gap-[clamp(32px,4vw,72px)]">
        <div>
          <h2 className={styles.sectionHeading} id="door-title">Mettez votre nom sur la liste.</h2>
          <p className="mt-4 max-w-[30rem] text-[clamp(1.0625rem,1rem+0.35vw,1.3rem)]">
            La porte s&apos;ouvre le jour où la v2 est prête. Ce jour‑là, je vous écris, une fois.
          </p>
          <WaitlistForm
            id="form-door"
            inputId="email-door"
            ariaLabelledBy="door-title"
            stub="ink"
            className="mt-[clamp(24px,3vw,36px)]"
          />
          <p className="mt-5 max-w-[34rem] text-[0.9375rem] leading-normal">
            Votre adresse sert uniquement à vous prévenir de l&apos;ouverture. Elle est conservée chez Resend et
            supprimée sur simple demande à{" "}
            <a href={`mailto:${SITE_IDENTITY.email}`} className="underlined-link font-[650]">
              {SITE_IDENTITY.email}
            </a>
            .
          </p>
        </div>
        <figure className="relative after:pointer-events-none after:absolute after:right-[8%] after:-bottom-[2%] after:left-[4%] after:-z-1 after:h-[12%] after:bg-[radial-gradient(closest-side,var(--door-mascot-shadow),transparent)] max-lg:w-[min(92%,460px)] max-lg:justify-self-center lg:-mr-[2vw]">
          <AnimatedMascot
            src={mascotDoor}
            origin="60% 100%"
            alt="La mascotte ouvre une porte et vous fait signe d'entrer."
            sizes="(min-width: 1024px) 50vw, 460px"
            className="w-full"
          />
        </figure>
      </div>
    </section>
  );
}
