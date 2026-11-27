import { InvitationPage } from "@/features/invitation/invitation-page";
import { WaitlistJsonLd } from "@/features/seo/waitlist-json-ld";

export default function HomePage() {
  return (
    <>
      <WaitlistJsonLd />
      <InvitationPage />
    </>
  );
}
