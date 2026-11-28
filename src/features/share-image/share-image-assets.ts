import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const SHARE_IMAGE_SIZE = { width: 1200, height: 630 } as const;

// Hex mirrors of the OKLCH tokens in globals.css (Satori has no OKLCH support).
export const SHARE_PALETTE = {
  paper: "#fbf5ec",
  paper2: "#f4e9da",
  card: "#fffcf7",
  ink: "#1e1510",
  ink2: "#5a4639",
  carpet: "#fc7219",
  carpetHi: "#ff8a3d",
  carpetLo: "#e35e0d",
  carpetDeep: "#a43b00",
  night: "#130d0a",
  night2: "#1f1712",
  nightInk: "#fff8ee",
  nightSoft: "#d4c5b3",
} as const;

const fromRoot = (path: string) => join(process.cwd(), path);

async function dataUri(path: string, mime: string) {
  return `data:${mime};base64,${await readFile(fromRoot(path), "base64")}`;
}

async function load() {
  const [caprasimo, bricolage, logo, portrait, portraitCutout, parisStreet, mascotCarpet, mascotDoor, mascotEnvelope] =
    await Promise.all([
      readFile(fromRoot("src/brand/fonts/Caprasimo-Regular.ttf")),
      readFile(fromRoot("src/brand/fonts/BricolageGrotesque-SemiBold.ttf")),
      dataUri("src/brand/yanis-logo.png", "image/png"),
      dataUri("src/features/invitation/images/yanis-portrait.jpg", "image/jpeg"),
      dataUri("src/features/share-image/photos/yanis-portrait-cutout.png", "image/png"),
      dataUri("src/features/share-image/photos/yanis-paris-street.jpg", "image/jpeg"),
      dataUri("src/features/invitation/images/mascot-with-carpet.png", "image/png"),
      dataUri("src/features/invitation/images/mascot-at-door.png", "image/png"),
      dataUri("src/brand/mascot-with-envelope.png", "image/png"),
    ]);

  return {
    images: { logo, portrait, portraitCutout, parisStreet, mascotCarpet, mascotDoor, mascotEnvelope },
    fonts: [
      { name: "Caprasimo", data: caprasimo, style: "normal" as const, weight: 400 as const },
      { name: "Bricolage Grotesque", data: bricolage, style: "normal" as const, weight: 600 as const },
    ],
  };
}

let cached: ReturnType<typeof load> | undefined;

export function loadShareImageAssets() {
  cached ??= load();
  return cached;
}

export type ShareImageAssets = Awaited<ReturnType<typeof load>>;
