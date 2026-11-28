import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { SITE_IDENTITY } from "@/brand/site-identity";

// Image de partage « Paris » (validée le 28 novembre 2026, prototype F de la branche
// prototypes-waitlist) : la photo de rue à Paris à gauche, un talon orange, le titre
// sur le crème. Rendue par Satori en PNG puis convertie en JPEG pour rester légère.

export const alt =
  "Yanis HARRAT dans une rue de Paris. Mon portfolio passe en v2 : la v1 est en ligne sur yanis-harrat.com. Technicien systèmes et réseaux, il cherche une alternance SISR dès septembre 2027.";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/jpeg";

// Hex des jetons OKLCH de globals.css (Satori ne lit pas l'OKLCH).
const C = {
  paper: "#fbf5ec",
  card: "#fffcf7",
  ink: "#1e1510",
  ink2: "#5a4639",
  carpet: "#fc7219",
  carpetHi: "#ff8a3d",
  carpetLo: "#e35e0d",
  carpetDeep: "#a43b00",
} as const;

const PANEL_WIDTH = 470;
const BAND_WIDTH = 18;
// yanis-paris-street.jpg fait 602×904 : on remplit le panneau en largeur et on garde le visage.
const PHOTO = { width: PANEL_WIDTH, height: Math.round((904 * PANEL_WIDTH) / 602), top: -70 };

// Satori élargit certaines espaces de Caprasimo : les lignes du titre utilisent des espaces insécables.
const NBSP = " ";

const [caprasimoData, bricolageData, logoBase64, photoBase64] = await Promise.all([
  readFile(join(process.cwd(), "src/brand/fonts/Caprasimo-Regular.ttf")),
  readFile(join(process.cwd(), "src/brand/fonts/BricolageGrotesque-SemiBold.ttf")),
  readFile(join(process.cwd(), "src/brand/yanis-logo.png"), "base64"),
  readFile(join(process.cwd(), "src/features/share-image/photos/yanis-paris-street.jpg"), "base64"),
]);

const logoSrc = `data:image/png;base64,${logoBase64}`;
const photoSrc = `data:image/jpeg;base64,${photoBase64}`;

export default async function OpenGraphImage() {
  const png = new ImageResponse(
    (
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
        {/* Photo de rue à Paris, pleine hauteur */}
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: PANEL_WIDTH,
            height: size.height,
            display: "flex",
            overflow: "hidden",
          }}
        >
          <img
            src={photoSrc}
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
            height: size.height,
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
              <span>Mon{NBSP}portfolio</span>
              <span style={{ display: "flex" }}>
                passe{NBSP}en{NBSP}<span style={{ color: C.carpet }}>v2.</span>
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
                La v1 est en ligne sur{NBSP}<span style={{ color: C.ink }}>{SITE_IDENTITY.v1Label}</span>.
              </span>
              <span style={{ marginTop: 6 }}>Pour la v2, je vous préviens</span>
              <span>le jour où elle ouvre.</span>
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src={logoSrc} alt="" width={48} height={48} />
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 25, lineHeight: 1.1 }}>{SITE_IDENTITY.name}</span>
              <span style={{ fontSize: 20, lineHeight: 1.25, color: C.ink2 }}>
                Cherche une alternance SISR dès septembre 2027
              </span>
            </div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: "Caprasimo",
          data: caprasimoData,
          style: "normal",
          weight: 400,
        },
        {
          name: "Bricolage Grotesque",
          data: bricolageData,
          style: "normal",
          weight: 600,
        },
      ],
    },
  );

  // Le PNG brut pèse ~580 Ko avec la photo ; certaines messageries boudent les aperçus lourds.
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer()))
    .jpeg({ quality: 86, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: { "Content-Type": contentType },
  });
}
