/* eslint-disable @next/next/no-img-element -- les PNG du banc d'essai sont montrés tels quels, sans optimisation */
import type { Metadata } from "next";
import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_IMAGE_PROTOTYPES } from "@/features/share-image/prototypes";
import styles from "./og-lab.module.css";

export const metadata: Metadata = {
  title: "Banc d'essai des images de partage",
  robots: { index: false, follow: false },
};

const SHARE_TITLE = "Liste d'invités du portfolio v2 · Yanis HARRAT";

function Contexts({ src }: { src: string }) {
  return (
    <div className={styles.contexts}>
      <div>
        <span className={styles.label}>Message (iMessage, Messenger…)</span>
        <div className={styles.bubble}>
          <img src={src} alt="" width={1200} height={630} />
          <div className={styles.bubbleText}>
            <strong>{SHARE_TITLE}</strong>
            <span>{SITE_IDENTITY.waitlistHost}</span>
          </div>
        </div>
      </div>
      <div>
        <span className={styles.label}>Fil d&apos;actu (LinkedIn, Slack…)</span>
        <div className={styles.feed}>
          <img src={src} alt="" width={1200} height={630} />
          <div className={styles.feedText}>
            <strong>{SHARE_TITLE}</strong>
            <span>{SITE_IDENTITY.waitlistHost}</span>
          </div>
        </div>
      </div>
      <div>
        <span className={styles.label}>Aperçu compact, recadré au carré (WhatsApp…)</span>
        <div className={styles.compact}>
          <img src={src} alt="" width={72} height={72} />
          <div>
            <strong>{SHARE_TITLE}</strong>
            <span>{SITE_IDENTITY.waitlistHost}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OgLabPage() {
  const photo = SHARE_IMAGE_PROTOTYPES.filter((p) => p.family === "photo");
  const mascot = SHARE_IMAGE_PROTOTYPES.filter((p) => p.family === "mascotte");

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1>Image de partage : 3 prototypes</h1>
        <p>
          Chaque image est rendue par le même moteur que l&apos;image de partage en production. À droite, la même image
          à la taille où elle s&apos;affiche vraiment dans une conversation, un fil d&apos;actu et un aperçu compact.
        </p>
      </header>

      <h2 className={styles.sectionTitle}>Avec ta photo</h2>
      {photo.map((p) => (
        <section key={p.id} className={styles.proto} aria-labelledby={`proto-${p.id}`}>
          <div className={styles.protoHead}>
            <span className={styles.letter}>{p.letter}</span>
            <h2 id={`proto-${p.id}`}>{p.name}</h2>
            <p>{p.pitch}</p>
          </div>
          <img className={styles.full} src={`/og-lab/${p.id}.png`} alt={`Prototype ${p.letter} ${p.name}`} width={1200} height={630} />
          <Contexts src={`/og-lab/${p.id}.png`} />
        </section>
      ))}

      <h2 className={styles.sectionTitle}>Pour comparer : l&apos;image actuelle</h2>
      <section className={`${styles.proto} ${styles.current}`} aria-labelledby="proto-current">
        <div className={styles.protoHead}>
          <span className={styles.letter}>·</span>
          <h2 id="proto-current">Actuelle</h2>
          <p>Le ticket encadré avec le portrait en arche, en ligne aujourd&apos;hui.</p>
        </div>
        <img className={styles.full} src="/opengraph-image" alt="Image de partage actuelle" width={1200} height={630} />
        <Contexts src="/opengraph-image" />
      </section>

      <h2 className={styles.sectionTitle}>Premières pistes avec la mascotte</h2>
      <div className={styles.mascotGrid}>
        {mascot.map((p) => (
          <figure key={p.id}>
            <img className={styles.full} src={`/og-lab/${p.id}.png`} alt={`Prototype ${p.letter} ${p.name}`} width={1200} height={630} />
            <figcaption>
              {p.letter} · {p.name}
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
