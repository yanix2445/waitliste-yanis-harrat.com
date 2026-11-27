import Image from "next/image";
import mascotWithEnvelope from "@/brand/mascot-with-envelope.png";
import { SITE_IDENTITY } from "@/brand/site-identity";
import { cn } from "@/components/ui/class-names";
import styles from "./waitlist-form.module.css";

export function WaitlistTicket({ email }: { email: string }) {
  return (
    <div aria-hidden="true" className={cn(styles.ticketEntrance, "relative grid min-w-0 grid-cols-[minmax(0,1fr)] gap-1.5")}>
      <p className="font-display @min-[340px]:pr-[120px] text-[clamp(2rem,1.4rem+1.6vw,2.6rem)] leading-none">Invitation</p>
      <p className="text-[0.9375rem] font-[650] text-ink-2">Ouverture de la v2 · {SITE_IDENTITY.name}</p>
      <dl className="mt-2 grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-2.5 gap-y-1 @min-[340px]:gap-x-4 border-t-[1.5px] border-dashed border-border pt-3 [&_dt]:text-xs [&_dt]:font-[750] [&_dt]:tracking-[0.14em] [&_dt]:text-ink-2 [&_dt]:uppercase [&_dt]:[font-stretch:78%]">
        <dt>Invité·e</dt>
        <dd className="text-lg font-[650] [overflow-wrap:anywhere] [font-stretch:86%]">
          {email}
        </dd>
        <dt>Quand</dt>
        <dd className="font-[650]">le jour de l&apos;ouverture, par e-mail</dd>
      </dl>
      <span className={cn(
        styles.stampEntrance,
        "order-first w-fit -rotate-3 rounded-full border-[2.5px] border-carpet-deep bg-primary/8 px-3.5 py-2 text-xs font-extrabold tracking-[0.16em] text-carpet-deep uppercase [font-stretch:75%]",
        "@min-[340px]:absolute @min-[340px]:top-0.5 @min-[340px]:right-0 @min-[340px]:-rotate-9",
      )}>
        Sur la liste
      </span>
    </div>
  );
}

export function WaitlistTicketMascot() {
  return (
    <Image
      src={mascotWithEnvelope}
      alt=""
      aria-hidden="true"
      sizes="(max-width: 640px) 106px, 190px"
      className={cn(
        styles.mascotEntrance,
        "pointer-events-none absolute top-[clamp(-118px,-9vw,-84px)] right-[clamp(-28px,-2vw,-8px)] z-2",
        "w-[clamp(132px,30%,190px)]",
        "max-sm:-top-3 max-sm:right-1 max-sm:w-[clamp(68px,21vw,106px)]",
      )}
    />
  );
}
