"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { transitionThemeChange } from "@/components/theme-provider";
import { cn } from "@/components/ui/class-names";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";

const THEME_OPTIONS = [
  { value: "system", label: "Thème système", icon: Monitor },
  { value: "light", label: "Mode clair", icon: Sun },
  { value: "dark", label: "Mode sombre", icon: Moon },
] as const;

type ThemeValue = (typeof THEME_OPTIONS)[number]["value"];

const INDEX_BY_THEME: Record<ThemeValue, number> = {
  system: 0,
  light: 1,
  dark: 2,
};

const ICON_EASE_OUT = "cubic-bezier(0.2, 0, 0, 1)";

const subscribeNoop = () => () => {};

function useHydrated() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
}

/** Apple rubber-band resistance past [0, 2] boundaries. */
function rubberband(value: number, min: number, max: number, constant = 0.2) {
  if (value < min) {
    const overshoot = min - value;
    return min - (overshoot * constant) / (1 + constant * overshoot);
  }
  if (value > max) {
    const overshoot = value - max;
    return max + (overshoot * constant) / (1 + constant * overshoot);
  }
  return value;
}

/** Apple momentum projection in segment units. */
function projectEndpoint(position: number, velocitySegPerSec: number) {
  return position + velocitySegPerSec * 0.11;
}

function pulseActivatedIcon(el: HTMLElement | null, theme: ThemeValue) {
  if (!el || typeof el.animate !== "function") return;

  const keyframes: Keyframe[] =
    theme === "light"
      ? [
          { transform: "rotate(-26deg) scale(0.9)" },
          { transform: "rotate(0deg) scale(1)" },
        ]
      : theme === "dark"
        ? [
            { transform: "rotate(18deg) scale(0.9)" },
            { transform: "rotate(0deg) scale(1)" },
          ]
        : [
            { transform: "translateY(1.5px) scale(0.92)" },
            { transform: "translateY(0px) scale(1)" },
          ];

  el.animate(keyframes, {
    duration: 320,
    easing: ICON_EASE_OUT,
  });
}

type PhysicsState = {
  x: number;
  v: number;
  baseTarget: number;
  hoverPull: number;
  pressScale: number;
  pressScaleV: number;
  targetPressScale: number;
  response: number;
  dampingRatio: number;
  rafId: number;
  lastTime: number;
  initialized: boolean;
  keyboard: boolean;
  dragging: boolean;
  pointerId: number | null;
  startClientX: number;
  startThumbX: number;
  grabbedThumb: boolean;
  segmentWidth: number;
  samples: Array<{ x: number; t: number }>;
  suppressNextClick: boolean;
};

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const hydrated = useHydrated();

  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLSpanElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const baseIconsRef = useRef<Array<HTMLSpanElement | null>>([]);
  const twinIconsRef = useRef<Array<HTMLSpanElement | null>>([]);

  const activeTheme: ThemeValue =
    hydrated && (theme === "light" || theme === "dark" || theme === "system")
      ? theme
      : "system";
  const activeIndex = INDEX_BY_THEME[activeTheme];

  const physicsRef = useRef<PhysicsState>({
    x: 0,
    v: 0,
    baseTarget: 0,
    hoverPull: 0,
    pressScale: 1,
    pressScaleV: 0,
    targetPressScale: 1,
    response: 0.34,
    dampingRatio: 0.92,
    rafId: 0,
    lastTime: 0,
    initialized: false,
    keyboard: false,
    dragging: false,
    pointerId: null,
    startClientX: 0,
    startThumbX: 0,
    grabbedThumb: false,
    segmentWidth: 36,
    samples: [],
    suppressNextClick: false,
  });

  const writeFrame = useCallback((x: number, v: number, pressScale: number) => {
    const thumb = thumbRef.current;
    const clip = clipRef.current;
    if (!thumb || !clip) return;

    // Subtle area-preserving velocity stretch (natural mass without cartoon wobble)
    const speedStretch = Math.min(0.095, Math.abs(v) * 0.009);
    const scaleX = (1 + speedStretch) * pressScale;
    const scaleY = (1 / Math.sqrt(1 + speedStretch)) * pressScale;

    thumb.style.transform = `translate3d(${(x * 100).toFixed(3)}%, 0, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;

    // Sync clip-path window to the exact live stretched thumb bounds
    const halfWidth = 0.5 * scaleX;
    const center = x + 0.5;
    const leftPct = Math.max(0, ((center - halfWidth) / 3) * 100);
    const rightPct = Math.max(0, 100 - ((center + halfWidth) / 3) * 100);
    const vertInset = Math.max(0, (1 - scaleY) * 0.5 * 100);
    clip.style.clipPath = `inset(${vertInset.toFixed(2)}% ${rightPct.toFixed(3)}% ${vertInset.toFixed(2)}% ${leftPct.toFixed(3)}% round 9999px)`;
  }, []);

  const setPressedSegmentScale = useCallback((index: number | null) => {
    for (let i = 0; i < 3; i++) {
      // Exact better-motion press scale: 0.92 on inner icon (~0.96 perceived button mass)
      const s = i === index ? "scale(0.92)" : "";
      const base = baseIconsRef.current[i];
      const twin = twinIconsRef.current[i];
      if (base) base.style.transform = s;
      if (twin) twin.style.transform = s;
    }
  }, []);

  const triggerIconImpulse = useCallback((index: number) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const mode = THEME_OPTIONS[index]?.value;
    if (!mode) return;
    pulseActivatedIcon(baseIconsRef.current[index], mode);
    pulseActivatedIcon(twinIconsRef.current[index], mode);
  }, []);

  const startLoop = useCallback(() => {
    const state = physicsRef.current;
    if (state.rafId !== 0) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || state.keyboard) {
      state.x = state.baseTarget;
      state.v = 0;
      state.hoverPull = 0;
      state.pressScale = 1;
      state.pressScaleV = 0;
      state.targetPressScale = 1;
      state.keyboard = false;
      writeFrame(state.x, 0, 1);
      return;
    }

    state.lastTime = performance.now();

    const tick = (now: number) => {
      const elapsed = Math.min(0.064, Math.max(0.001, (now - state.lastTime) / 1000));
      state.lastTime = now;

      const steps = Math.max(1, Math.ceil(elapsed / 0.004));
      const dt = elapsed / steps;

      const effectiveTarget = state.baseTarget + state.hoverPull;
      const omega = (2 * Math.PI) / state.response;
      const damping = 2 * state.dampingRatio * omega;

      const pressOmega = (2 * Math.PI) / 0.16;
      const pressDamping = 2 * 1.0 * pressOmega;

      for (let i = 0; i < steps; i++) {
        if (!state.dragging) {
          const force = -omega * omega * (state.x - effectiveTarget) - damping * state.v;
          state.v += force * dt;
          state.x += state.v * dt;
        }

        const pForce =
          -pressOmega * pressOmega * (state.pressScale - state.targetPressScale) -
          pressDamping * state.pressScaleV;
        state.pressScaleV += pForce * dt;
        state.pressScale += state.pressScaleV * dt;
      }

      writeFrame(state.x, state.dragging ? 0 : state.v, state.pressScale);

      const posSettled =
        !state.dragging &&
        Math.abs(state.x - effectiveTarget) < 0.0005 &&
        Math.abs(state.v) < 0.0025;
      const scaleSettled =
        Math.abs(state.pressScale - state.targetPressScale) < 0.0006 &&
        Math.abs(state.pressScaleV) < 0.0025;

      if (posSettled && scaleSettled) {
        state.x = effectiveTarget;
        state.v = 0;
        state.pressScale = state.targetPressScale;
        state.pressScaleV = 0;
        state.rafId = 0;
        writeFrame(state.x, 0, state.pressScale);
        return;
      }

      state.rafId = requestAnimationFrame(tick);
    };

    state.rafId = requestAnimationFrame(tick);
  }, [writeFrame]);

  useLayoutEffect(() => {
    const state = physicsRef.current;
    if (!hydrated) return;

    if (!state.initialized) {
      state.initialized = true;
      state.x = activeIndex;
      state.baseTarget = activeIndex;
      state.v = 0;
      writeFrame(activeIndex, 0, 1);
      return;
    }

    if (state.baseTarget !== activeIndex) {
      state.baseTarget = activeIndex;
      state.hoverPull = 0;
      if (!state.keyboard) triggerIconImpulse(activeIndex);
      startLoop();
    }
  }, [activeIndex, hydrated, startLoop, triggerIconImpulse, writeFrame]);

  useEffect(() => {
    const state = physicsRef.current;
    return () => {
      if (state.rafId !== 0) cancelAnimationFrame(state.rafId);
    };
  }, []);

  function onPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const segW = rect.width / 3;
    const state = physicsRef.current;
    const pointerSeg = (event.clientX - rect.left) / segW;
    const pressedIdx = Math.min(2, Math.max(0, Math.floor(pointerSeg)));

    state.keyboard = false;
    state.hoverPull = 0;
    state.pointerId = event.pointerId;
    state.segmentWidth = segW;
    state.startClientX = event.clientX;
    state.startThumbX = state.x;
    state.dragging = false;
    state.suppressNextClick = false;
    state.grabbedThumb = Math.abs(pointerSeg - (state.x + 0.5)) <= 0.6;
    state.samples = [{ x: event.clientX, t: performance.now() }];

    if (state.grabbedThumb) {
      state.targetPressScale = 1.04;
      setPressedSegmentScale(pressedIdx);
    } else {
      state.targetPressScale = 0.96;
      setPressedSegmentScale(pressedIdx);
    }
    startLoop();
  }

  function onPointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const state = physicsRef.current;

    // Subtle magnetic hint toward hovered neighbour on fine pointers when idle
    if (state.pointerId === null) {
      if (event.pointerType !== "mouse" || !trackRef.current) return;
      const rect = trackRef.current.getBoundingClientRect();
      const segW = rect.width / 3;
      const hoveredIdx = Math.min(2, Math.max(0, Math.floor((event.clientX - rect.left) / segW)));
      const diff = hoveredIdx - state.baseTarget;
      const nextPull = diff === 0 ? 0 : Math.sign(diff) * 0.036;
      if (state.hoverPull !== nextPull) {
        state.hoverPull = nextPull;
        state.response = 0.28;
        state.dampingRatio = 1.0;
        startLoop();
      }
      return;
    }

    if (state.pointerId !== event.pointerId) return;

    const dx = event.clientX - state.startClientX;
    if (!state.dragging && Math.abs(dx) > 4) {
      state.dragging = true;
      state.suppressNextClick = true;
      state.targetPressScale = 1.04;
      setPressedSegmentScale(null);
      event.currentTarget.setPointerCapture(event.pointerId);

      if (!state.grabbedThumb && trackRef.current) {
        const rect = trackRef.current.getBoundingClientRect();
        state.startThumbX = (state.startClientX - rect.left) / state.segmentWidth - 0.5;
      }
    }

    if (!state.dragging) return;

    const now = performance.now();
    state.samples.push({ x: event.clientX, t: now });
    while (state.samples.length > 5 && now - state.samples[0].t > 90) {
      state.samples.shift();
    }

    const rawX = state.startThumbX + dx / state.segmentWidth;
    state.x = rubberband(rawX, 0, 2, 0.2);
    state.v = 0;
    writeFrame(state.x, 0, state.pressScale);
  }

  function onPointerLeave() {
    const state = physicsRef.current;
    if (state.pointerId === null && state.hoverPull !== 0) {
      state.hoverPull = 0;
      state.response = 0.28;
      state.dampingRatio = 1.0;
      startLoop();
    }
  }

  function finishPointer(event: ReactPointerEvent<HTMLDivElement>, cancelled: boolean) {
    const state = physicsRef.current;
    if (state.pointerId !== event.pointerId) return;
    state.pointerId = null;
    state.targetPressScale = 1;
    setPressedSegmentScale(null);

    if (state.dragging) {
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      state.dragging = false;

      let releaseVelocity = 0;
      const first = state.samples[0];
      const last = state.samples[state.samples.length - 1];
      if (!cancelled && first && last && last.t > first.t) {
        const dtSec = (last.t - first.t) / 1000;
        if (dtSec > 0.004 && performance.now() - last.t < 80) {
          releaseVelocity = (last.x - first.x) / state.segmentWidth / dtSec;
        }
      }

      const projected = cancelled ? state.x : projectEndpoint(state.x, releaseVelocity);
      const snappedIndex = Math.min(2, Math.max(0, Math.round(projected))) as 0 | 1 | 2;
      const nextTheme = THEME_OPTIONS[snappedIndex].value;

      state.v = Math.max(-16, Math.min(16, releaseVelocity));
      // Slight organic settle only when a real drag carried velocity; otherwise critically damped
      state.response = 0.32;
      state.dampingRatio = Math.abs(releaseVelocity) > 1.5 ? 0.84 : 0.94;
      state.hoverPull = 0;
      if (state.baseTarget !== snappedIndex) {
        triggerIconImpulse(snappedIndex);
      }
      state.baseTarget = snappedIndex;
      startLoop();

      if (nextTheme !== activeTheme) {
        transitionThemeChange(nextTheme, setTheme);
      }
      return;
    }

    state.response = 0.34;
    state.dampingRatio = 0.92;
    startLoop();
  }

  return (
    <div
      data-theme-toggle=""
      style={{ viewTransitionName: "theme-toggle" }}
      className={cn(
        "relative inline-flex shrink-0 items-center rounded-full border border-transparent bg-card/82 p-[3px] backdrop-blur-md [box-shadow:var(--toggle-shell-shadow)] transition-shadow duration-150 ease-out pointer-fine:hover:[box-shadow:var(--toggle-shell-shadow-hover)]",
        "supports-[backdrop-filter]:[@media(prefers-reduced-transparency:reduce)]:bg-card supports-[backdrop-filter]:[@media(prefers-reduced-transparency:reduce)]:backdrop-blur-none",
      )}
    >
      <div
        ref={trackRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        onPointerUp={(e) => finishPointer(e, false)}
        onPointerCancel={(e) => finishPointer(e, true)}
        onClickCapture={(e) => {
          if (physicsRef.current.suppressNextClick) {
            physicsRef.current.suppressNextClick = false;
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="relative isolate inline-flex touch-none items-center select-none [-webkit-tap-highlight-color:transparent]"
      >
        {/* Concentric inner thumb (radius 18px inside 22px shell: 18 + 3px pad + 1px border) */}
        <span
          ref={thumbRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 rounded-full border border-transparent bg-toggle-pill will-change-transform [box-shadow:var(--toggle-pill-shadow)]",
            hydrated ? "opacity-100 transition-opacity duration-150 ease-out" : "opacity-0",
          )}
        />

        <ToggleGroup
          aria-label="Thème d'affichage"
          variant="segmented"
          size="pill"
          spacing={0}
          value={hydrated ? [activeTheme] : []}
          onKeyDown={() => {
            physicsRef.current.keyboard = true;
          }}
          onValueChange={(values) => {
            const next = values[0] as ThemeValue | undefined;
            if (!next) return;
            const nextIdx = INDEX_BY_THEME[next];
            const state = physicsRef.current;
            state.hoverPull = 0;
            state.response = 0.34;
            state.dampingRatio = 0.92;
            if (!state.keyboard && state.baseTarget !== nextIdx) {
              triggerIconImpulse(nextIdx);
            }
            state.baseTarget = nextIdx;
            startLoop();
            transitionThemeChange(next, setTheme);
          }}
          className="relative z-1 rounded-full"
        >
          {THEME_OPTIONS.map(({ value, label, icon: Icon }, index) => (
            <ToggleGroupItem
              key={value}
              value={value}
              aria-label={label}
              title={label}
            >
              <span
                ref={(el) => {
                  baseIconsRef.current[index] = el;
                }}
                className="inline-flex items-center justify-center transition-transform duration-150 ease-out"
              >
                <Icon aria-hidden="true" strokeWidth={1.75} absoluteStrokeWidth />
              </span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>

        {/* Emil Kowalski clip-path twin layer — synced every frame to the exact deformed spring thumb */}
        <div
          ref={clipRef}
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-0 z-2 inline-flex items-center text-foreground",
            hydrated ? "opacity-100 transition-opacity duration-150 ease-out" : "opacity-0",
          )}
        >
          {THEME_OPTIONS.map(({ value, icon: Icon }, index) => (
            <span
              key={value}
              className="inline-flex size-9 shrink-0 items-center justify-center max-[380px]:size-8 [&_svg]:size-[17px] max-[380px]:[&_svg]:size-4"
            >
              <span
                ref={(el) => {
                  twinIconsRef.current[index] = el;
                }}
                className="inline-flex items-center justify-center transition-transform duration-150 ease-out"
              >
                <Icon strokeWidth={2.05} absoluteStrokeWidth />
              </span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
