"use client";

import gsap from "gsap";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/components/ui/class-names";

type AnimatedMascotProps = ImageProps & {
  origin?: string;
};

function animateMascot(image: HTMLImageElement, origin: string, stretch: number, restart = false) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!restart && gsap.isTweening(image)) return;

  gsap.fromTo(image, { scaleX: stretch, scaleY: 2 - stretch }, {
    scaleX: 1,
    scaleY: 1,
    duration: 0.95,
    ease: "elastic.out(1.1, 0.32)",
    transformOrigin: origin,
    overwrite: "auto",
  });
}

export function AnimatedMascot({ origin = "50% 100%", className, alt, ...props }: AnimatedMascotProps) {
  return (
    <Image
      alt={alt}
      draggable={false}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") animateMascot(event.currentTarget, origin, 1.07);
      }}
      onClick={(event) => animateMascot(event.currentTarget, origin, 1.09, true)}
      className={cn("relative select-none [-webkit-user-drag:none]", className)}
      {...props}
    />
  );
}
