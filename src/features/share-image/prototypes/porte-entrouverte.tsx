import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";
import { Glow } from "../share-image-glow";

// Prototype B « Porte entrouverte » : la nuit, une porte qui laisse passer la lumière.
// Sombre, chaud, cinéma : ressort dans un fil clair (LinkedIn, Slack, iMessage).

const DOOR = { width: 660, height: 604, left: 560, top: 30 };

export function PorteEntrouverte({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.night,
        fontFamily: '"Bricolage Grotesque"',
        color: C.nightInk,
        overflow: "hidden",
      }}
    >
      {/* Halo de la porte */}
      <Glow
        id="door-halo"
        cx={860}
        cy={300}
        r={560}
        stops={[
          { offset: 0, color: C.carpet, opacity: 0.42 },
          { offset: 0.45, color: C.carpet, opacity: 0.13 },
          { offset: 1, color: C.carpet, opacity: 0 },
        ]}
      />

      {/* Lumière qui coule au sol depuis l'embrasure */}
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="spill" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="rgba(255,170,90,0.55)" />
            <stop offset="0.55" stopColor="rgba(252,114,25,0.16)" />
            <stop offset="1" stopColor="rgba(252,114,25,0)" />
          </linearGradient>
        </defs>
        <path d="M660 566 L870 566 L700 630 L260 630 Z" fill="url(#spill)" />
      </svg>

      <img
        src={images.mascotDoor}
        alt=""
        width={DOOR.width}
        height={DOOR.height}
        style={{ position: "absolute", left: DOOR.left, top: DOOR.top }}
      />

      {/* Colonne texte */}
      <div
        style={{
          position: "absolute",
          left: 76,
          top: 72,
          bottom: 64,
          width: 490,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 21,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: C.carpetHi,
            }}
          >
            Portfolio v2 · Liste d&apos;invités
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 28,
              fontFamily: "Caprasimo",
              fontSize: 92,
              lineHeight: 0.96,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Derrière</span>
            <span>cette{"\u00a0"}porte,</span>
            <span style={{ color: C.carpetHi }}>la{"\u00a0"}v2.</span>
          </div>

          <div style={{ display: "flex", marginTop: 28, fontSize: 30, lineHeight: 1.3, color: C.nightSoft }}>
            Laissez votre nom : un seul e-mail, le jour de l&apos;ouverture.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={images.logo} alt="" width={48} height={48} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 24, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 20, lineHeight: 1.25, color: C.nightSoft }}>
              {SITE_IDENTITY.role} · {SITE_IDENTITY.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
