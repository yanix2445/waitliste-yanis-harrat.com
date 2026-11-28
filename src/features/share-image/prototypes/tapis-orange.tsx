import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";
import { Glow } from "../share-image-glow";

// Prototype A « Tapis orange » : le héros de la page en une image.
// Crème, gros titre, la mascotte déroule le tapis qui traverse le bas du cadre.

const MASCOT = { width: 790, height: 444, left: 418, top: 170 };

// Bords du tapis mesurés dans mascot-with-carpet.png : haut à y=378 au bord gauche,
// épaisseur ~78 px, pente de -0.1. La bande prolonge ce tapis jusqu'au bord du cadre
// et se fond dans la partie plate du tapis 3D, avant le rouleau.
const SCALE = MASCOT.width / 800;
const RUG_TOP_AT_CUT = MASCOT.top + 378 * SCALE;
const RUG_SLOPE = -0.1;
const RUG_THICKNESS = 78 * SCALE;
const RUG_FADE_FROM = MASCOT.left + 50 * SCALE;
const RUG_FADE_TO = MASCOT.left + 230 * SCALE;

export function TapisOrange({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.paper,
        backgroundImage: `linear-gradient(180deg, ${C.paper} 0%, #f7ecdc 100%)`,
        fontFamily: '"Bricolage Grotesque"',
        color: C.ink,
        overflow: "hidden",
      }}
    >
      {/* Chaleur derrière la mascotte */}
      <Glow
        id="warmth"
        cx={900}
        cy={360}
        r={420}
        stops={[
          { offset: 0, color: C.carpet, opacity: 0.24 },
          { offset: 1, color: C.carpet, opacity: 0 },
        ]}
      />

      <img
        src={images.mascotCarpet}
        alt=""
        width={MASCOT.width}
        height={MASCOT.height}
        style={{ position: "absolute", left: MASCOT.left, top: MASCOT.top }}
      />

      {/* Le tapis continue jusqu'au bord gauche, fondu dans le tapis 3D */}
      <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", left: 0, top: 0 }}>
        <defs>
          <linearGradient id="rug" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ff7b23" />
            <stop offset="0.04" stopColor="#fcad30" />
            <stop offset="0.12" stopColor="#fc7c13" />
            <stop offset="0.55" stopColor="#fd751e" />
            <stop offset="0.95" stopColor="#f96b1a" />
            <stop offset="1" stopColor="#e64a08" />
          </linearGradient>
          <linearGradient id="rugFade" x1={RUG_FADE_FROM} y1="0" x2={RUG_FADE_TO} y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" />
            <stop offset="1" stopColor="#000" />
          </linearGradient>
          <mask id="rugMask" maskUnits="userSpaceOnUse" x="0" y="-200" width="1200" height="400">
            <rect x="0" y="-200" width="1200" height="400" fill="url(#rugFade)" />
          </mask>
        </defs>
        <g
          transform={`translate(0 ${RUG_TOP_AT_CUT - RUG_SLOPE * MASCOT.left}) skewY(${(Math.atan(RUG_SLOPE) * 180) / Math.PI})`}
        >
          <rect x="0" y="0" width={RUG_FADE_TO} height={RUG_THICKNESS} fill="url(#rug)" mask="url(#rugMask)" />
        </g>
      </svg>

      {/* Colonne texte */}
      <div
        style={{
          position: "absolute",
          left: 76,
          top: 56,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <img src={images.logo} alt="" width={58} height={58} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 27, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 22, lineHeight: 1.2, color: C.ink2 }}>Portfolio v2 · Liste d&apos;invités</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 40,
            fontFamily: "Caprasimo",
            fontSize: 98,
            lineHeight: 0.94,
            letterSpacing: "-0.02em",
          }}
        >
          <span>Votre{"\u00a0"}nom</span>
          <span>sur{"\u00a0"}la{"\u00a0"}liste</span>
          <span style={{ display: "flex" }}>
            de{"\u00a0"}la{"\u00a0"}<span style={{ color: C.carpet }}>v2.</span>
          </span>
        </div>

        <div style={{ display: "flex", marginTop: 26, fontSize: 30, lineHeight: 1.3, color: C.ink2 }}>
          Un seul e-mail, le jour de l&apos;ouverture.
        </div>
      </div>
    </div>
  );
}
