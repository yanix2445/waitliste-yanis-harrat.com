import { ImageResponse } from "next/og";
import { loadShareImageAssets, SHARE_IMAGE_SIZE } from "@/features/share-image/share-image-assets";
import { SHARE_IMAGE_PROTOTYPES } from "@/features/share-image/prototypes";

// Banc d'essai des images de partage : chaque prototype rendu par le même moteur
// (Satori + Resvg) que src/app/opengraph-image.tsx.

export async function GET(_req: Request, ctx: RouteContext<"/og-lab/[proto]">) {
  const { proto } = await ctx.params;
  const prototype = SHARE_IMAGE_PROTOTYPES.find((p) => `${p.id}.png` === proto || p.id === proto);
  if (!prototype) return new Response("Prototype inconnu", { status: 404 });

  const assets = await loadShareImageAssets();
  return new ImageResponse(prototype.render(assets), {
    ...SHARE_IMAGE_SIZE,
    fonts: assets.fonts,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}
