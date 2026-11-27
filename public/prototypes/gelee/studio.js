// Prototype B · « La v2 prend forme » — visual behaviour only.
// The signup itself is handled by /prototypes/shared/waitlist.js (unchanged).

const stage = document.querySelector(".stage");
const canvas = document.querySelector("[data-stage]");
const reduceQuery = matchMedia("(prefers-reduced-motion: reduce)");
const gsap = window.gsap;
const { ScrollTrigger, SplitText } = window;
if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
if (gsap && SplitText) gsap.registerPlugin(SplitText);

const webgl = (() => {
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
})();

/* ---------- Where the jelly sits in each scene, and how calm it is ---------- */
const TARGETS = {
  wide: {
    hero: { amp: 0.2, x: 1.62, y: 0.1, scale: 1.02 },
    promise: { amp: 0.13, x: 1.8, y: -0.05, scale: 0.96 },
    maker: { amp: 0.07, x: -1.95, y: 0.05, scale: 0.9 },
    end: { amp: 0.02, x: 0, y: 1.25, scale: 0.68 },
  },
  tall: {
    hero: { amp: 0.19, x: 0, y: 1.44, scale: 0.75 },
    promise: { amp: 0.12, x: 0.12, y: 1.5, scale: 0.72 },
    maker: { amp: 0.06, x: 0, y: 1.62, scale: 0.64 },
    end: { amp: 0.02, x: 0, y: 1.55, scale: 0.7 },
  },
};
const ORDER = ["hero", "promise", "maker", "end"];

let jelly = null;

async function boot() {
  if (!webgl || !canvas) return;
  let createJelly;
  try {
    ({ createJelly } = await import("./jelly.js"));
    jelly = createJelly(canvas, {
      reducedMotion: reduceQuery.matches,
      onReady: () => stage.classList.add("is-ready"),
    });
  } catch {
    return; // The still image of the mascot stays in place.
  }
  wireJelly();
}

function wireJelly() {
  const layout = () => (innerWidth / innerHeight < 0.8 ? "tall" : "wide");
  Object.assign(jelly.state, TARGETS[layout()].hero);
  jelly.start();

  // Render only while the tab is visible.
  document.addEventListener("visibilitychange", () => (document.hidden ? jelly.stop() : jelly.start()));

  // Pressing the jelly (anywhere that is not a control) dents it.
  addEventListener("pointerdown", (event) => {
    if (event.target.closest("a, button, input, label, form")) return;
    jelly.press(event);
  });

  // Visitor-controlled pause for the continuous motion.
  const toggle = document.querySelector("[data-motion-toggle]");
  toggle?.setAttribute("aria-pressed", "false");
  toggle?.addEventListener("click", () => {
    const paused = toggle.getAttribute("aria-pressed") !== "true";
    toggle.setAttribute("aria-pressed", String(paused));
    const label = paused ? "Relancer l'animation" : "Mettre l'animation en pause";
    toggle.querySelector(".motion-label").textContent = label;
    toggle.title = label;
    jelly.setPaused(paused || reduceQuery.matches);
  });

  if (!gsap || !ScrollTrigger) return;

  const mm = gsap.matchMedia();
  mm.add(
    {
      wide: "(min-aspect-ratio: 4/5)",
      tall: "(max-aspect-ratio: 4/5)",
      motion: "(prefers-reduced-motion: no-preference)",
      reduce: "(prefers-reduced-motion: reduce)",
    },
    (context) => {
      const { tall, motion } = context.conditions;
      const targets = TARGETS[tall ? "tall" : "wide"];
      jelly.setPaused(!motion || toggle?.getAttribute("aria-pressed") === "true");

      ORDER.slice(1).forEach((name, i) => {
        const scene = document.querySelector(`[data-scene="${name}"]`);
        const from = targets[ORDER[i]];
        const to = targets[name];
        if (motion) {
          // The jelly travels and settles while the next scene scrolls in.
          gsap.fromTo(jelly.state, { ...from }, {
            ...to,
            ease: "power2.inOut",
            immediateRender: false,
            scrollTrigger: { trigger: scene, start: "top bottom", end: "top 20%", scrub: 1 },
          });
        } else {
          // Reduced motion: cut straight to each scene's still.
          ScrollTrigger.create({
            trigger: scene,
            start: "top 55%",
            onEnter: () => Object.assign(jelly.state, to),
            onLeaveBack: () => Object.assign(jelly.state, from),
          });
        }
      });
      if (!motion) Object.assign(jelly.state, targets.hero);

      if (motion) {
        // One entrance: the jelly lands and wobbles, the title rises.
        gsap.fromTo(jelly.state, { scale: 0.25, amp: 0.45 }, { scale: targets.hero.scale, duration: 1.6, ease: "elastic.out(1, 0.55)" });
        gsap.to(jelly.state, { amp: targets.hero.amp, duration: 1.8, ease: "power2.out", delay: 0.2 });
      }
      return () => {};
    },
  );

  // A confirmed signup makes the jelly jump for joy.
  const celebrate = () => {
    if (reduceQuery.matches) return;
    const base = jelly.state.amp;
    gsap.timeline()
      .to(jelly.state, { amp: base + 0.22, duration: 0.25, ease: "power2.out" })
      .to(jelly.state, { amp: base, duration: 1.4, ease: "elastic.out(1, 0.4)" });
    gsap.to(jelly.state, { spin: jelly.state.spin + Math.PI * 2, duration: 1.6, ease: "expo.out" });
  };
  document.addEventListener("waitlist:state", (event) => {
    if (event.detail?.state === "success") celebrate();
  });
  if (document.querySelector("form[data-waitlist][data-state='success']")) setTimeout(celebrate, 900);
}

/* ---------- Type: the title rises once, the promise lights up line by line ---------- */
function wireType() {
  if (!gsap) return;
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const title = document.querySelector("[data-split]");
    let split;
    const entrance = [];
    if (title && SplitText) {
      split = SplitText.create(title, { type: "lines", mask: "lines" });
      entrance.push(gsap.from(split.lines, { yPercent: 110, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.25 }));
    }
    // The form is the page's action: it never fades, only the words around it do.
    entrance.push(gsap.from([".status", ".hero-lead", ".hero-note"], { y: 14, opacity: 0, duration: 0.9, ease: "expo.out", stagger: 0.07, delay: 0.55 }));
    // If the browser renders no frames (background tab, capture tool), never leave text hidden.
    const safety = setTimeout(() => entrance.forEach((t) => t.progress(1)), 2800);

    if (ScrollTrigger) {
      document.querySelectorAll(".promise-big").forEach((line) => {
        ScrollTrigger.create({
          trigger: line,
          start: "top 72%",
          end: "bottom 28%",
          toggleClass: { targets: line, className: "is-lit" },
        });
      });
    }
    return () => {
      clearTimeout(safety);
      split?.revert();
    };
  });
}

wireType();
boot();
