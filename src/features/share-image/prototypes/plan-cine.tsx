import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";
import { Glow } from "../share-image-glow";

// Prototype D « Plan ciné » : le portrait au bokeh doré sort de la nuit à droite,
// le titre crème à gauche. Le fond reprend le brun-noir de la photo pour un fondu sans bord.

const NIGHT = "#15100d";
const PHOTO = { width: 670, height: 837, left: 530, top: -24 };

export function PlanCine({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: NIGHT,
        fontFamily: '"Bricolage Grotesque"',
        color: C.nightInk,
        overflow: "hidden",
      }}
    >
      <img
        src={images.portrait}
        alt=""
        width={PHOTO.width}
        height={PHOTO.height}
        style={{ position: "absolute", left: PHOTO.left, top: PHOTO.top }}
      />

      {/* Fondu de la photo dans la nuit, à gauche et en bas */}
      <div
        style={{
          position: "absolute",
          left: PHOTO.left - 2,
          top: 0,
          width: 300,
          height: 630,
          display: "flex",
          backgroundImage: `linear-gradient(90deg, ${NIGHT} 0%, rgba(21,16,13,0.82) 30%, rgba(21,16,13,0) 100%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: PHOTO.left,
          top: 470,
          width: PHOTO.width,
          height: 160,
          display: "flex",
          backgroundImage: "linear-gradient(180deg, rgba(21,16,13,0) 0%, rgba(21,16,13,0.55) 100%)",
        }}
      />

      {/* Reflet orange côté texte, comme une lumière hors champ */}
      <Glow
        id="offscreen-light"
        cx={120}
        cy={640}
        r={520}
        stops={[
          { offset: 0, color: C.carpet, opacity: 0.2 },
          { offset: 1, color: C.carpet, opacity: 0 },
        ]}
      />

      <div
        style={{
          position: "absolute",
          left: 76,
          top: 70,
          bottom: 62,
          width: 520,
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
              marginTop: 26,
              fontFamily: "Caprasimo",
              fontSize: 90,
              lineHeight: 0.96,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Votre{" "}nom</span>
            <span>sur{" "}la{" "}liste</span>
            <span style={{ display: "flex" }}>
              de{" "}la{" "}<span style={{ color: C.carpetHi }}>v2.</span>
            </span>
          </div>

          <div style={{ display: "flex", marginTop: 26, fontSize: 29, lineHeight: 1.3, color: C.nightSoft }}>
            Un seul e-mail, le jour de l&apos;ouverture.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={images.logo} alt="" width={48} height={48} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 25, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 20, lineHeight: 1.25, color: C.nightSoft }}>
              {SITE_IDENTITY.role} · {SITE_IDENTITY.location}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
