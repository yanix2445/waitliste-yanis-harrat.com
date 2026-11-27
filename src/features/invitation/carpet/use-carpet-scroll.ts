import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { carpetLengthAtHeight, measureCarpetPath, type CarpetPath } from "./carpet-path";
import { createCarpetDrawing } from "./carpet-svg";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const SCROLL_ANCHOR = 0.72;

export function useCarpetScroll(
  containerRef: RefObject<HTMLDivElement | null>,
  svgRef: RefObject<SVGSVGElement | null>,
  widthProbeRef: RefObject<HTMLSpanElement | null>,
) {
  useGSAP((_context, contextSafe) => {
    const main = containerRef.current?.parentElement;
    const svg = svgRef.current;
    const widthProbe = widthProbeRef.current;
    const door = main?.querySelector<HTMLElement>('[data-carpet="door"]');
    if (!main || !svg || !widthProbe || !door || !contextSafe) return;

    const drawing = createCarpetDrawing(svg);
    if (!drawing) return;

    const doorFloor = door.querySelector<HTMLElement>('[data-carpet="door-ground"]');
    const doorRoll = door.querySelector<HTMLElement>('[data-carpet="door-roll"]');
    const wideScreen = window.matchMedia("(min-width: 1024px)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let path: CarpetPath | null = null;
    let carpetWidth = 0;
    let mainTop = 0;
    let drawToward: ReturnType<typeof gsap.quickTo> | null = null;
    let pageScroll: ScrollTrigger | null = null;
    let doorAnimation: gsap.core.Timeline | null = null;
    const progress = { distance: 0 };

    const measure = () => {
      const geometry = measureCarpetPath(main, widthProbe, door, wideScreen.matches);
      if (!geometry) return;
      mainTop = main.getBoundingClientRect().top + window.scrollY;
      carpetWidth = geometry.carpetWidth;
      path = drawing.prepare(geometry);
    };

    function targetDistance() {
      const height = window.scrollY + window.innerHeight * SCROLL_ANCHOR - mainTop;
      return path ? carpetLengthAtHeight(path, height) : 0;
    }

    const draw = (distance: number) => {
      if (path) drawing.draw(path, carpetWidth, distance, !reducedMotion.matches);
    };

    function stopAnimations() {
      drawToward?.tween.kill();
      drawToward = null;
      pageScroll?.kill();
      pageScroll = null;
      doorAnimation?.scrollTrigger?.kill();
      doorAnimation?.kill();
      doorAnimation = null;
    }

    const configureMotion = contextSafe(() => {
      stopAnimations();
      if (doorFloor) gsap.set(doorFloor, { clearProps: "clipPath" });
      if (doorRoll) gsap.set(doorRoll, { clearProps: "all" });
      if (reducedMotion.matches) {
        draw(path?.length ?? 0);
        return;
      }

      progress.distance = targetDistance();
      draw(progress.distance);
      drawToward = gsap.quickTo(progress, "distance", {
        duration: 0.85,
        ease: "power3.out",
        onUpdate: () => draw(progress.distance),
      });
      pageScroll = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: () => drawToward?.(targetDistance()),
        onRefresh: () => {
          mainTop = main.getBoundingClientRect().top + window.scrollY;
          drawToward?.(targetDistance());
        },
      });

      if (!doorFloor || !doorRoll) return;
      doorRoll.style.display = "block";
      doorAnimation = gsap.timeline({
        scrollTrigger: { trigger: door, start: "top 72%", end: "clamp(top 10%)", scrub: 0.6, invalidateOnRefresh: true },
      });
      doorAnimation
        .fromTo(doorFloor, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0)
        .fromTo(doorRoll, { y: 0, autoAlpha: 1 }, { y: () => door.offsetHeight, ease: "none", duration: 1 }, 0)
        .to(doorRoll, { autoAlpha: 0, ease: "none", duration: 0.05 }, 0.95);
    });

    measure();
    configureMotion();

    let resizeTimer = 0;
    function queueMeasure() {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        measure();
        ScrollTrigger.refresh();
        progress.distance = reducedMotion.matches ? (path?.length ?? 0) : targetDistance();
        draw(progress.distance);
      }, 140);
    }

    let lastWidth = window.innerWidth;
    let lastHeight = 0;
    const observer = new ResizeObserver(() => {
      const height = main.offsetHeight;
      if (Math.abs(height - lastHeight) <= 2) return;
      lastHeight = height;
      queueMeasure();
    });
    const onResize = () => {
      if (window.innerWidth === lastWidth && wideScreen.matches) return;
      lastWidth = window.innerWidth;
      queueMeasure();
    };

    observer.observe(main);
    window.addEventListener("resize", onResize);
    window.addEventListener("load", queueMeasure);
    reducedMotion.addEventListener("change", configureMotion);

    return () => {
      stopAnimations();
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.removeEventListener("load", queueMeasure);
      reducedMotion.removeEventListener("change", configureMotion);
    };
  }, { scope: containerRef });
}
