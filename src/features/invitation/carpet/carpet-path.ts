type Point = [x: number, y: number];

const SAMPLE_SPACING = 6;
const CURVE_TANGENT = 0.5523;

export type CarpetGeometry = {
  width: number;
  height: number;
  carpetWidth: number;
  path: string;
};

type CarpetSample = {
  x: number;
  y: number;
  furthestY: number;
  angle: number;
};

export type CarpetPath = {
  length: number;
  samples: CarpetSample[];
};

export function measureCarpetPath(
  main: HTMLElement,
  widthProbe: HTMLElement,
  door: HTMLElement,
  isWide: boolean,
): CarpetGeometry | null {
  const lane = main.querySelector<HTMLElement>('[data-carpet="lane"]');
  const entry = main.querySelector('[data-carpet="entry"]');
  if (!lane || !entry) return null;

  const bounds = main.getBoundingClientRect();
  const width = main.clientWidth;
  const height = main.offsetHeight;
  const carpetWidth = widthProbe.getBoundingClientRect().width || 100;
  const laneBounds = lane.getBoundingClientRect();
  const laneStyle = getComputedStyle(lane);
  const leftLane = laneBounds.left - bounds.left + parseFloat(laneStyle.paddingLeft) + carpetWidth / 2;
  const rightLane = laneBounds.right - bounds.left - parseFloat(laneStyle.paddingRight) - carpetWidth / 2;

  function centerY(element: Element) {
    const rect = element.getBoundingClientRect();
    return rect.top - bounds.top + rect.height / 2;
  }

  const entryY = centerY(entry);
  const doorY = door.getBoundingClientRect().top - bounds.top + 2;
  const start: Point = [-carpetWidth * 1.6, entryY];
  const end: Point = [rightLane, doorY];
  const exit = main.querySelector('[data-carpet="exit"]');
  const floor = main.querySelector('[data-carpet="floor"]');

  let points: Point[];
  if (isWide && exit && floor) {
    const middle = width / 2;
    const exitY = centerY(exit);
    const floorY = centerY(floor);
    points = [start, [middle, entryY], [middle, exitY], [leftLane, exitY], [leftLane, floorY], [rightLane, floorY], end];
  } else {
    points = [start, [rightLane, entryY], end];
  }
  // Each segment is already horizontal or vertical. Round the joins to keep the felt smooth.
  return { width, height, carpetWidth, path: roundCorners(points, carpetWidth * 0.95) };
}

function roundCorners(points: Point[], radius: number): string {
  const format = (x: number, y: number) => `${x.toFixed(1)},${y.toFixed(1)}`;
  let path = `M${format(...points[0])}`;
  for (let index = 1; index < points.length - 1; index++) {
    const [previousX, previousY] = points[index - 1];
    const [cornerX, cornerY] = points[index];
    const [nextX, nextY] = points[index + 1];
    const incoming = Math.hypot(cornerX - previousX, cornerY - previousY);
    const outgoing = Math.hypot(nextX - cornerX, nextY - cornerY);
    if (incoming < 1 || outgoing < 1) continue;

    const bend = Math.min(radius, incoming / 2, outgoing / 2);
    const startX = cornerX - (cornerX - previousX) / incoming * bend;
    const startY = cornerY - (cornerY - previousY) / incoming * bend;
    const endX = cornerX + (nextX - cornerX) / outgoing * bend;
    const endY = cornerY + (nextY - cornerY) / outgoing * bend;
    const firstControl = format(startX + (cornerX - startX) * CURVE_TANGENT, startY + (cornerY - startY) * CURVE_TANGENT);
    const secondControl = format(endX + (cornerX - endX) * CURVE_TANGENT, endY + (cornerY - endY) * CURVE_TANGENT);
    path += ` L${format(startX, startY)} C${firstControl} ${secondControl} ${format(endX, endY)}`;
  }
  return `${path} L${format(...points[points.length - 1])}`;
}

export function sampleCarpetPath(path: SVGPathElement): CarpetPath {
  const length = path.getTotalLength();
  const count = Math.ceil(length / SAMPLE_SPACING) + 2;
  const samples: CarpetSample[] = [];
  for (let index = 0; index < count; index++) {
    const { x, y } = path.getPointAtLength(Math.min(length, index * SAMPLE_SPACING));
    const furthestY = index > 0 ? Math.max(samples[index - 1].furthestY, y) : y;
    samples.push({ x, y, furthestY, angle: 0 });
  }
  for (let index = 0; index < count; index++) {
    const previous = samples[Math.max(0, index - 1)];
    const next = samples[Math.min(count - 1, index + 1)];
    samples[index].angle = Math.atan2(next.y - previous.y, next.x - previous.x);
  }
  return { length, samples };
}

/** Convert a vertical scroll position into distance along the bent carpet. */
export function carpetLengthAtHeight({ length, samples }: CarpetPath, height: number): number {
  const last = samples.length - 1;
  if (height <= samples[0].furthestY) return 0;
  if (height > samples[last].furthestY) return length;

  let first = 0;
  let end = last;
  while (first < end) {
    const middle = (first + end) >> 1;
    if (samples[middle].furthestY >= height) end = middle;
    else first = middle + 1;
  }
  const startY = samples[first - 1].furthestY;
  const endY = samples[first].furthestY;
  const progress = endY > startY ? (height - startY) / (endY - startY) : 1;
  return Math.min(length, (first - 1 + progress) * SAMPLE_SPACING);
}

export function carpetPositionAtLength({ samples }: CarpetPath, distance: number) {
  const position = distance / SAMPLE_SPACING;
  const index = Math.min(samples.length - 2, Math.floor(position));
  const progress = position - index;
  const start = samples[index];
  const end = samples[index + 1];
  return {
    x: start.x + (end.x - start.x) * progress,
    y: start.y + (end.y - start.y) * progress,
    angle: progress < 0.5 ? start.angle : end.angle,
  };
}
