import type { StaticImageData } from "next/image";
import mascotProject from "../images/appkite-mascot.png";
import mascotServer from "../images/homelab-mascot.png";
import mascotShield from "../images/active-directory-mascot.png";
import { AnimatedMascot } from "../animated-mascot";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/components/ui/class-names";
import styles from "../invitation.module.css";

type TeaserProps = {
  title: string;
  text: string;
  tags: readonly string[];
  image: StaticImageData;
  alt: string;
  className?: string;
  figureClassName?: string;
  imageClassName?: string;
};

function Teaser({ title, text, tags, image, alt, className, figureClassName, imageClassName }: TeaserProps) {
  return (
    <article className={cn("relative grid content-start gap-3.5 max-lg:pr-[calc(var(--carpet-width)+18px)]", className)}>
      <div className={cn(styles.mascotFloor, "max-lg:w-[min(80%,300px)]", figureClassName)}>
        <AnimatedMascot src={image} alt={alt} sizes="(min-width: 1024px) 430px, 300px" className={imageClassName} />
      </div>
      <div className="grid max-w-[30rem] gap-2.5">
        <h3>{title}</h3>
        <p className="text-ink-2">{text}</p>
        <ul aria-label="Outils" className="mt-1 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge className="h-auto rounded-full border-[1.5px] border-border bg-card px-3 py-[5px] text-sm leading-[1.3] font-semibold text-ink">{tag}</Badge>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

/**
 * What Yanis builds while the v2 is in the works. The carpet comes in at the
 * entry mark, runs down the aisle between the two columns and leaves at the exit.
 */
export function ProjectProgramme() {
  return (
    <section id="projects" aria-labelledby="prog-title" className="pt-[clamp(64px,7vw,104px)]">
      <div
        data-carpet="lane"
        className="page-container grid lg:grid-cols-[minmax(0,1fr)_calc(var(--carpet-width)+2*var(--carpet-aisle-gap))_minmax(0,1fr)]"
      >
        <div className="max-lg:contents lg:col-start-1 lg:row-start-1 lg:grid lg:content-start">
          <header className="max-lg:order-1 lg:pt-2">
            <h2 className={styles.sectionHeading} id="prog-title">Au programme</h2>
            <p className="mt-4 max-w-[26rem] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] text-ink-2">
              Ce que je construis pendant que la v2 se prépare.
            </p>
          </header>
          <span
            data-carpet="entry"
            aria-hidden="true"
            className="block h-[calc(var(--carpet-width)+56px)] max-lg:order-2 lg:h-[calc(var(--carpet-width)+80px)]"
          />
          <Teaser
            title="Un lab Active Directory"
            text="Un domaine Windows monté sous Windows Server 2025."
            tags={["Windows Server 2025", "Active Directory"]}
            image={mascotShield}
            alt="La mascotte se tient derrière un bouclier."
            className="max-lg:order-4 max-lg:mt-14"
            figureClassName="lg:-mr-3.5 lg:w-[min(100%,430px)] lg:justify-self-end"
            imageClassName="[mask-image:linear-gradient(#000_94.5%,transparent_100%)]"
          />
        </div>

        <div className="max-lg:contents lg:col-start-3 lg:row-start-1 lg:grid lg:content-start">
          <Teaser
            title="Un homelab Proxmox et Docker"
            text="OPNsense en pare-feu, des VLAN pour séparer les réseaux, et des services que j'héberge moi-même."
            tags={["Proxmox", "Docker", "OPNsense", "VLAN"]}
            image={mascotServer}
            alt="La mascotte assise sur un serveur rack."
            className="max-lg:order-3"
            figureClassName="lg:-ml-3.5 lg:w-[min(100%,410px)]"
          />
          <Teaser
            title="AppKite"
            text="Une app macOS qui vit dans la barre de menus, écrite en Swift."
            tags={["Swift", "macOS"]}
            image={mascotProject}
            alt="La mascotte ouvre le panneau lumineux d'une application."
            className="max-lg:order-5 max-lg:mt-14 lg:mt-10"
            figureClassName="lg:-ml-3.5 lg:w-[min(100%,350px)]"
          />
        </div>

        <span
          data-carpet="exit"
          aria-hidden="true"
          className="block max-lg:order-6 max-lg:h-[72px] lg:col-span-full lg:row-start-2 lg:h-[calc(var(--carpet-width)+104px)]"
        />
      </div>
    </section>
  );
}
