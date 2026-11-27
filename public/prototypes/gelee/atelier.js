// Prototype B — "Signal"
// GSAP : SplitText sur le titre Hero, ScrollTrigger pour les révélations,
// synchro avec waitlist.js.

(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // Form state sync
  $$("form[data-waitlist]").forEach((form) => {
    form.addEventListener("waitlist:state", (e) => {
      const { state } = e.detail || {};
      if (state === "success") {
        const msg = $("[data-waitlist-message]", form);
        if (msg && (form.contains(document.activeElement) || document.activeElement === document.body)) {
          msg.setAttribute("tabindex", "-1");
          msg.focus({ preventScroll: true });
        }
        if (!reduced && window.gsap) {
          gsap.fromTo(
            $(".success-mascot", form),
            { y: 10, scale: 0.9, opacity: 0 },
            { y: 0, scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.7)" }
          );
        }
      } else if ((state === "invalid" || state === "error") && !reduced && window.gsap) {
        gsap.fromTo(
          $(".field-shell", form),
          { x: -5 },
          { x: 0, duration: 0.4, ease: "elastic.out(1, 0.35)", clearProps: "transform" }
        );
      }
    });
  });

  if (!window.gsap) {
    root.classList.remove("intro-pending");
    return;
  }

  gsap.registerPlugin(
    ...(window.ScrollTrigger ? [ScrollTrigger] : []),
    ...(window.SplitText ? [SplitText] : [])
  );

  if (reduced) {
    root.classList.remove("intro-pending");
    return;
  }

  // Hero entrance
  const runIntro = () => {
    const split = window.SplitText
      ? SplitText.create("[data-split-hero]", { type: "lines,words", mask: "lines" })
      : null;

    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        split?.revert();
        gsap.set("[data-hero-item], [data-hero-visual]", { clearProps: "opacity,transform" });
      },
    });

    if (split) {
      tl.from(split.words, { yPercent: 110, duration: 0.9, stagger: 0.04 }, 0);
    }
    tl.from("[data-hero-item]", { y: 16, autoAlpha: 0, duration: 0.6, stagger: 0.07, ease: "power3.out" }, 0.15)
      .from("[data-hero-visual]", { scale: 0.92, autoAlpha: 0, duration: 0.9, ease: "power3.out" }, 0.2);

    root.classList.remove("intro-pending");
  };

  const fontsReady = document.fonts
    ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))])
    : Promise.resolve();
  fontsReady.then(() => requestAnimationFrame(runIntro));

  // Scroll reveals
  if (window.ScrollTrigger) {
    $$("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  }

  window.addEventListener("load", () => window.ScrollTrigger?.refresh());
})();
