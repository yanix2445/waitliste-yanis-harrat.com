import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";
import { Glow } from "../share-image-glow";

// Prototype E « Couverture » : une une de magazine. Aplat orange, « v2 » géant
// derrière Yanis détouré, gros titre à gauche.

const CUTOUT = { width: 530, height: 714, left: 670, top: 34 };

export function Couverture({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.carpet,
        backgroundImage: `linear-gradient(160deg, ${C.carpetHi} 0%, ${C.carpet} 45%, ${C.carpetLo} 100%)`,
        fontFamily: '"Bricolage Grotesque"',
        color: C.ink,
        overflow: "hidden",
      }}
    >
      <Glow
        id="cover-light"
        cx={930}
        cy={240}
        r={430}
        stops={[
          { offset: 0, color: "#ffe2b4", opacity: 0.55 },
          { offset: 1, color: "#ffbe78", opacity: 0 },
        ]}
      />

      {/* Numéro de une derrière la tête */}
      <div
        style={{
          position: "absolute",
          left: 690,
          top: -40,
          display: "flex",
          fontFamily: "Caprasimo",
          fontSize: 430,
          lineHeight: 1,
          letterSpacing: "-0.05em",
          color: C.nightInk,
        }}
      >
        v2
      </div>

      <img
        src={images.portraitCutout}
        alt=""
        width={CUTOUT.width}
        height={CUTOUT.height}
        style={{ position: "absolute", left: CUTOUT.left, top: CUTOUT.top }}
      />

      <div
        style={{
          position: "absolute",
          left: 72,
          top: 62,
          bottom: 60,
          width: 620,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Caprasimo",
              fontSize: 138,
              lineHeight: 0.88,
              letterSpacing: "-0.03em",
            }}
          >
            <span>Liste</span>
            <span>d&apos;invités</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 26,
              fontSize: 31,
              lineHeight: 1.25,
              color: "#3a2214",
            }}
          >
            <span>Je prépare la v2 de mon portfolio.</span>
            <span>Un seul e-mail, le jour de l&apos;ouverture.</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={images.logo} alt="" width={50} height={50} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 27, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 21, lineHeight: 1.25, color: "#3a2214" }}>
              {SITE_IDENTITY.role} · {SITE_IDENTITY.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
