import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITE_IDENTITY } from "@/brand/site-identity";

export const alt =
  "Ticket d'invitation pour la v2 du portfolio de Yanis HARRAT, technicien systèmes et réseaux à Paris";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const [caprasimoData, bricolageData, logoBase64, portraitBase64] = await Promise.all([
  readFile(join(process.cwd(), "src/brand/fonts/Caprasimo-Regular.ttf")),
  readFile(join(process.cwd(), "src/brand/fonts/BricolageGrotesque-SemiBold.ttf")),
  readFile(join(process.cwd(), "src/app/apple-icon.png"), "base64"),
  readFile(join(process.cwd(), "src/features/invitation/images/yanis-portrait.jpg"), "base64"),
]);

const logoSrc = `data:image/png;base64,${logoBase64}`;
const portraitSrc = `data:image/jpeg;base64,${portraitBase64}`;

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#fbf5ec",
          padding: "42px",
          fontFamily: '"Bricolage Grotesque"',
          color: "#231a15",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            borderRadius: "34px",
            overflow: "hidden",
            backgroundColor: "#fffcf7",
            border: "2px solid rgba(35, 26, 21, 0.14)",
            boxShadow: "0 24px 48px rgba(72, 41, 24, 0.14)",
          }}
        >
          {/* Left orange carpet ticket stub */}
          <div
            style={{
              width: "88px",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#e66a2c",
              borderRight: "2px dashed rgba(35, 26, 21, 0.28)",
            }}
          >
            <div
              style={{
                display: "flex",
                transform: "rotate(-90deg)",
                whiteSpace: "nowrap",
                fontSize: "17px",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "#231a15",
              }}
            >
              LISTE D&apos;INVITÉS · V2
            </div>
          </div>

          {/* Main ticket content */}
          <div
            style={{
              flex: 1,
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "48px 54px",
              gap: "42px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                height: "100%",
                maxWidth: "640px",
              }}
            >
              {/* Top brand row */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                }}
              >
                <img
                  src={logoSrc}
                  alt=""
                  width={52}
                  height={52}
                  style={{
                    borderRadius: "14px",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <span style={{ fontSize: "22px", fontWeight: 600, color: "#231a15" }}>
                    {SITE_IDENTITY.name}
                  </span>
                  <span style={{ fontSize: "16px", fontWeight: 600, color: "#6a5549" }}>
                    {SITE_IDENTITY.role} · Paris
                  </span>
                </div>
              </div>

              {/* Display Headline */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    fontFamily: "Caprasimo",
                    fontSize: "66px",
                    lineHeight: 0.96,
                    letterSpacing: "-0.015em",
                    color: "#231a15",
                    display: "flex",
                  }}
                >
                  Votre nom sur la liste de la v2.
                </div>
                <div
                  style={{
                    fontSize: "24px",
                    lineHeight: 1.38,
                    color: "#574439",
                    display: "flex",
                  }}
                >
                  Un seul e-mail, le jour de l&apos;ouverture du nouveau portfolio.
                </div>
              </div>

              {/* Bottom badges */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#e66a2c",
                    color: "#231a15",
                    padding: "10px 20px",
                    borderRadius: "999px",
                    fontSize: "18px",
                    fontWeight: 600,
                  }}
                >
                  {SITE_IDENTITY.waitlistHost}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    backgroundColor: "#f2e8da",
                    color: "#4e3c32",
                    padding: "10px 20px",
                    borderRadius: "999px",
                    fontSize: "18px",
                    fontWeight: 600,
                  }}
                >
                  v1 en ligne sur {SITE_IDENTITY.v1Label}
                </div>
              </div>
            </div>

            {/* Right portrait arch */}
            <div
              style={{
                width: "268px",
                height: "366px",
                display: "flex",
                borderRadius: "999px 999px 28px 28px",
                overflow: "hidden",
                border: "3px solid rgba(35, 26, 21, 0.12)",
                boxShadow: "0 22px 38px rgba(56, 33, 20, 0.22)",
                backgroundColor: "#f2e8da",
                flexShrink: 0,
              }}
            >
              <img
                src={portraitSrc}
                alt=""
                width={268}
                height={366}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 24%",
                }}
              />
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
}
