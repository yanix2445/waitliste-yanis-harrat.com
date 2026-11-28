import { SHARE_IMAGE_SIZE } from "./share-image-assets";

type GlowStop = { offset: number; color: string; opacity: number };

// Halo radial dessiné en SVG : les radial-gradient CSS de Satori sont coupés
// dès que leur boîte dépasse le cadre, ce qui laisse des arêtes nettes.
export function Glow({ id, cx, cy, r, stops }: { id: string; cx: number; cy: number; r: number; stops: GlowStop[] }) {
  const { width, height } = SHARE_IMAGE_SIZE;
  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{ position: "absolute", left: 0, top: 0 }}
    >
      <defs>
        <radialGradient id={id} cx={cx} cy={cy} r={r} gradientUnits="userSpaceOnUse">
          {stops.map((stop) => (
            <stop key={stop.offset} offset={stop.offset} stopColor={stop.color} stopOpacity={stop.opacity} />
          ))}
        </radialGradient>
      </defs>
      <rect x="0" y="0" width={width} height={height} fill={`url(#${id})`} />
    </svg>
  );
}
