"use client";

import { useRef } from "react";
import { useCarpetScroll } from "./use-carpet-scroll";

export function CarpetRunner() {
  const runway = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const widthProbe = useRef<HTMLSpanElement>(null);

  useCarpetScroll(runway, svg, widthProbe);

  return (
    <div ref={runway} aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <span ref={widthProbe} className="invisible absolute top-0 left-0 h-0 w-(--carpet-width)" />
      <svg ref={svg} className="absolute top-0 left-0 overflow-visible" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="rollGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="oklch(0.547 0.159 42.398)" />
            <stop offset=".2" stopColor="oklch(0.669 0.187 44.413)" />
            <stop offset=".44" stopColor="oklch(0.825 0.115 56.384)" />
            <stop offset=".62" stopColor="oklch(0.708 0.19 46.414)" />
            <stop offset="1" stopColor="oklch(0.51 0.15 41.775)" />
          </linearGradient>
        </defs>
        <g className="fill-none [stroke-linecap:butt] [stroke-linejoin:round] [&_path]:fill-none">
          <path data-layer="far" className="stroke-(--carpet-ambient)" />
          <path data-layer="shadow" className="stroke-(--carpet-shadow)" />
          <path data-layer="edge" className="stroke-carpet-lo" />
          <path data-layer="body" className="stroke-carpet" />
          <path data-layer="pipe" className="stroke-[oklch(0.826_0.113_54.543)]" />
          <path data-layer="inner" className="stroke-carpet" />
        </g>
        <g data-roll className="opacity-0">
          <rect data-roll-shadow className="fill-(--carpet-roll-shadow)" />
          <rect data-roll-body fill="url(#rollGrad)" />
          <rect data-roll-end className="fill-[oklch(0.471_0.137_42.082)]" />
          <rect data-roll-end className="fill-[oklch(0.471_0.137_42.082)]" />
        </g>
      </svg>
    </div>
  );
}
