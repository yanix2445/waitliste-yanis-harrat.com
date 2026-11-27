import { CarpetRunner } from "./carpet/carpet-runner";
import { FinalInvitation } from "./sections/final-invitation";
import { InvitationHero } from "./sections/invitation-hero";
import { HostProfile } from "./sections/host-profile";
import { ProjectProgramme } from "./sections/project-programme";
import { SignupSteps } from "./sections/signup-steps";
import { InvitationFooter } from "./invitation-footer";
import { InvitationHeader } from "./invitation-header";
import styles from "./invitation.module.css";

/**
 * « La liste d'invités »: the waitlist for the v2 of Yanis HARRAT's portfolio,
 * staged as the opening night of the v2.
 */
export function InvitationPage() {
  return (
    <>
      <a
        href="#email-hero"
        className="absolute top-3 left-(--page-gutter) z-100 -translate-y-[160%] rounded-full bg-ink px-[18px] py-3 font-[650] text-paper motion-safe:transition-transform duration-200 ease-out-strong focus-visible:translate-y-0 focus-visible:outline-carpet"
      >
        Aller au formulaire d&apos;inscription
      </a>
      <InvitationHeader />
      <main id="top" className={`${styles.carpetLayout} relative [&>section]:relative [&>section]:z-1`}>
        <CarpetRunner />
        <InvitationHero />
        <ProjectProgramme />
        <SignupSteps />
        <HostProfile />
        <FinalInvitation />
      </main>
      <InvitationFooter />
    </>
  );
}
