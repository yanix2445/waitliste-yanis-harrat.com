import {
  carpetPositionAtLength,
  sampleCarpetPath,
  type CarpetGeometry,
  type CarpetPath,
} from "./carpet-path";

const CARPET_LAYERS = ["far", "shadow", "edge", "body", "pipe", "inner"] as const;

export function createCarpetDrawing(svg: SVGSVGElement) {
  const layers = CARPET_LAYERS.map((layer) => svg.querySelector<SVGPathElement>(`[data-layer="${layer}"]`));
  const [far, shadow, edge, body, outerStitch, innerStitch] = layers;
  const roll = svg.querySelector<SVGGElement>("[data-roll]");
  const rollBody = roll?.querySelector<SVGRectElement>("[data-roll-body]");
  const rollShadow = roll?.querySelector<SVGRectElement>("[data-roll-shadow]");
  const [leftEnd, rightEnd] = roll?.querySelectorAll<SVGRectElement>("[data-roll-end]") ?? [];
  if (!far || !shadow || !edge || !body || !outerStitch || !innerStitch || !roll || !rollBody || !rollShadow || !leftEnd || !rightEnd) {
    return null;
  }

  const paths = [far, shadow, edge, body, outerStitch, innerStitch];
  const rollEnds = [leftEnd, rightEnd];

  return {
    prepare({ width, height, carpetWidth, path }: CarpetGeometry): CarpetPath {
      svg.setAttribute("width", String(width));
      svg.setAttribute("height", String(height));
      svg.setAttribute("viewBox", `0 0 ${width} ${height}`);

      const stitchWidth = carpetWidth - (carpetWidth >= 80 ? 26 : 14);
      const widths = [carpetWidth + 22, carpetWidth + 6, carpetWidth, carpetWidth - (carpetWidth >= 80 ? 6 : 4), stitchWidth, stitchWidth - 3];
      paths.forEach((layer, index) => {
        layer.setAttribute("d", path);
        layer.style.strokeWidth = String(widths[index]);
      });
      const shadowOffset = `translate(${(carpetWidth * 0.04).toFixed(1)} ${(carpetWidth * 0.1).toFixed(1)})`;
      far.setAttribute("transform", shadowOffset);
      shadow.setAttribute("transform", shadowOffset);

      const halfRollWidth = carpetWidth / 2 + Math.max(4, carpetWidth * 0.07);
      const endWidth = Math.max(4, carpetWidth * 0.06);
      const radius = Math.min(7, carpetWidth * 0.07);
      rollBody.setAttribute("x", String(-halfRollWidth));
      rollBody.setAttribute("width", String(halfRollWidth * 2));
      rollBody.setAttribute("rx", String(radius));
      rollShadow.setAttribute("x", String(-halfRollWidth - 2));
      rollShadow.setAttribute("width", String(halfRollWidth * 2 + 4));
      rollShadow.setAttribute("rx", String(radius + 2));
      leftEnd.setAttribute("x", String(-halfRollWidth));
      rightEnd.setAttribute("x", String(halfRollWidth - endWidth));
      for (const end of rollEnds) {
        end.setAttribute("width", String(endWidth));
        end.setAttribute("rx", String(Math.min(3, endWidth / 2)));
      }

      return sampleCarpetPath(body);
    },

    draw(path: CarpetPath, carpetWidth: number, targetLength: number, showRoll: boolean) {
      const distance = Math.max(0, Math.min(path.length, targetLength));
      const dash = `${distance.toFixed(1)} ${(path.length + 400).toFixed(0)}`;
      for (const layer of paths) layer.style.strokeDasharray = dash;

      if (!showRoll || distance <= 0.5 || distance >= path.length - 0.5) {
        roll.style.opacity = "0";
        return;
      }

      const { x, y, angle } = carpetPositionAtLength(path, distance);
      const rollHeight = carpetWidth * (0.46 - 0.22 * distance / path.length);
      rollBody.setAttribute("y", "-2");
      rollBody.setAttribute("height", rollHeight.toFixed(1));
      rollShadow.setAttribute("y", (rollHeight * 0.22).toFixed(1));
      rollShadow.setAttribute("height", (rollHeight + 2).toFixed(1));
      for (const end of rollEnds) {
        end.setAttribute("y", "-1");
        end.setAttribute("height", (rollHeight - 2).toFixed(1));
      }
      const rotation = (angle * 180 / Math.PI - 90).toFixed(2);
      roll.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotation})`);
      roll.style.opacity = "1";
    },
  };
}
