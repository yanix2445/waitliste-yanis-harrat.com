import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";
import { Glow } from "../share-image-glow";

// Prototype C « Affiche » : un aplat orange, un titre d'affiche et la mascotte qui
// brandit l'unique e-mail. Le visage de Yanis signe l'invitation en bas.

const MASCOT = { width: 690, height: 631, left: 560, top: 26 };

export function AfficheOrange({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.carpet,
        backgroundImage: `linear-gradient(155deg, ${C.carpetHi} 0%, ${C.carpet} 42%, ${C.carpetLo} 100%)`,
        fontFamily: '"Bricolage Grotesque"',
        color: C.ink,
        overflow: "hidden",
      }}
    >
      {/* Lumière douce derrière la mascotte */}
      <Glow
        id="spot"
        cx={900}
        cy={280}
        r={460}
        stops={[
          { offset: 0, color: "#ffe2b4", opacity: 0.5 },
          { offset: 0.5, color: "#ffbe78", opacity: 0.14 },
          { offset: 1, color: "#ffbe78", opacity: 0 },
        ]}
      />

      <img
        src={images.mascotEnvelope}
        alt=""
        width={MASCOT.width}
        height={MASCOT.height}
        style={{ position: "absolute", left: MASCOT.left, top: MASCOT.top }}
      />

      {/* Pastille « un seul e-mail » */}
      <div
        style={{
          position: "absolute",
          left: 404,
          top: 26,
          width: 168,
          height: 168,
          borderRadius: 999,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: C.nightInk,
          color: C.ink,
          transform: "rotate(-10deg)",
          boxShadow: "0 14px 26px rgba(110,40,0,0.28)",
        }}
      >
        <span style={{ fontFamily: "Caprasimo", fontSize: 40, lineHeight: 0.95, color: C.carpetLo }}>1 seul</span>
        <span style={{ fontFamily: "Caprasimo", fontSize: 40, lineHeight: 0.95, color: C.carpetLo }}>e-mail</span>
        <span style={{ fontSize: 17, marginTop: 8, letterSpacing: "0.06em" }}>le jour J</span>
      </div>

      {/* Colonne texte */}
      <div
        style={{
          position: "absolute",
          left: 76,
          top: 70,
          bottom: 60,
          width: 560,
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
              fontSize: 122,
              lineHeight: 0.9,
              letterSpacing: "-0.025em",
            }}
          >
            <span>Liste</span>
            <span>d&apos;invités</span>
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 20,
              fontFamily: "Caprasimo",
              fontSize: 46,
              lineHeight: 1.02,
              color: "#3d2518",
            }}
          >
            <span>de{"\u00a0"}l&apos;ouverture{"\u00a0"}du</span>
            <span>portfolio{"\u00a0"}v2.</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <img
            src={images.portrait}
            alt=""
            width={78}
            height={78}
            style={{
              borderRadius: 999,
              objectFit: "cover",
              objectPosition: "50% 22%",
              border: `4px solid ${C.nightInk}`,
            }}
          />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 28, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 21, lineHeight: 1.25, color: "#3d2518" }}>
              {SITE_IDENTITY.role} · {SITE_IDENTITY.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
