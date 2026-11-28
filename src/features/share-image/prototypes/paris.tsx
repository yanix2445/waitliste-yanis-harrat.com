import { SITE_IDENTITY } from "@/brand/site-identity";
import { SHARE_PALETTE as C, type ShareImageAssets } from "../share-image-assets";

// Prototype F « Paris » : mise en page éditoriale. La photo de rue à Paris pleine
// hauteur à gauche, une bande orange façon talon de ticket, le titre sur le crème.

const PANEL_WIDTH = 470;
const BAND_WIDTH = 18;
// yanis-paris-street.jpg fait 602×904 : on remplit le panneau en largeur et on garde le visage.
const PHOTO = { width: PANEL_WIDTH, height: Math.round((904 * PANEL_WIDTH) / 602), top: -70 };

export function Paris({ images }: ShareImageAssets) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: C.paper,
        backgroundImage: `linear-gradient(180deg, ${C.card} 0%, ${C.paper} 100%)`,
        fontFamily: '"Bricolage Grotesque"',
        color: C.ink,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: PANEL_WIDTH,
          height: 630,
          display: "flex",
          overflow: "hidden",
        }}
      >
        <img
          src={images.parisStreet}
          alt=""
          width={PHOTO.width}
          height={PHOTO.height}
          style={{ position: "absolute", left: 0, top: PHOTO.top }}
        />
      </div>

      {/* Talon orange entre la photo et le texte */}
      <div
        style={{
          position: "absolute",
          left: PANEL_WIDTH,
          top: 0,
          width: BAND_WIDTH,
          height: 630,
          display: "flex",
          backgroundImage: `linear-gradient(180deg, ${C.carpetHi} 0%, ${C.carpet} 50%, ${C.carpetLo} 100%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: PANEL_WIDTH + BAND_WIDTH + 64,
          top: 66,
          bottom: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 20,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: C.carpetDeep,
            }}
          >
            {SITE_IDENTITY.role} · {SITE_IDENTITY.location}
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 24,
              fontFamily: "Caprasimo",
              fontSize: 84,
              lineHeight: 0.96,
              letterSpacing: "-0.02em",
            }}
          >
            <span>Mon{"\u00a0"}portfolio</span>
            <span style={{ display: "flex" }}>
              passe{"\u00a0"}en{"\u00a0"}<span style={{ color: C.carpet }}>v2.</span>
            </span>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 26,
              fontSize: 28,
              lineHeight: 1.32,
              color: C.ink2,
            }}
          >
            <span style={{ display: "flex" }}>
              La v1 est en ligne sur{"\u00a0"}<span style={{ color: C.ink }}>{SITE_IDENTITY.v1Label}</span>.
            </span>
            <span style={{ marginTop: 6 }}>Pour la v2, je vous préviens</span>
            <span>le jour où elle ouvre.</span>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <img src={images.logo} alt="" width={48} height={48} />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 25, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
            <span style={{ fontSize: 20, lineHeight: 1.25, color: C.ink2 }}>
              Cherche une alternance SISR dès septembre 2027
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
