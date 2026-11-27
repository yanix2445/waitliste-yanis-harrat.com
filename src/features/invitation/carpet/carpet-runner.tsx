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
            <stop offset="0" stopColor="#B9480B" />
            <stop offset=".2" stopColor="#EE6513" />
            <stop offset=".44" stopColor="#FFB27A" />
            <stop offset=".62" stopColor="#FC7219" />
            <stop offset="1" stopColor="#A9400A" />
          </linearGradient>
        </defs>
        <g className="fill-none [stroke-linecap:butt] [stroke-linejoin:round] [&_path]:fill-none">
          <path data-layer="far" className="stroke-[rgb(150_62_12/0.045)]" />
          <path data-layer="shadow" className="stroke-[rgb(150_62_12/0.085)]" />
          <path data-layer="edge" className="stroke-carpet-lo" />
          <path data-layer="body" className="stroke-carpet" />
          <path data-layer="pipe" className="stroke-[#ffb27e]" />
          <path data-layer="inner" className="stroke-carpet" />
        </g>
        <g data-roll className="opacity-0">
          <rect data-roll-shadow className="fill-[rgb(110_42_6/0.2)]" />
          <rect data-roll-body fill="url(#rollGrad)" />
          <rect data-roll-end className="fill-[#973908]" />
          <rect data-roll-end className="fill-[#973908]" />
        </g>
      </svg>
    </div>
  );
}
