import { CarpetRunner } from "./carpet/carpet-runner";
import { InvitationFooter } from "./invitation-footer";
import { InvitationHeader } from "./invitation-header";
import styles from "./invitation.module.css";
import { FinalInvitation } from "./sections/final-invitation";
import { HostProfile } from "./sections/host-profile";
import { InvitationHero } from "./sections/invitation-hero";
import { ProjectProgramme } from "./sections/project-programme";
import { SignupSteps } from "./sections/signup-steps";
import { WaitlistFaq } from "./sections/waitlist-faq";

/**
 * « La liste d'invités »: the waitlist for the v2 of Yanis HARRAT's portfolio,
 * staged as the opening night of the v2.
 */
export function InvitationPage() {
  return (
    <>
      <InvitationHeader />
      <main id="top" className={`${styles.carpetLayout} relative [&>section]:relative [&>section]:z-1`}>
        <CarpetRunner />
        <InvitationHero />
        <ProjectProgramme />
        <SignupSteps />
        <HostProfile />
        <WaitlistFaq />
        <FinalInvitation />
      </main>
      <InvitationFooter />
    </>
  );
}
