/* Drop 02 — motion and interactions (GSAP, ScrollTrigger, SplitText). */
(() => {
  const d = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---------- Marquee pause control ---------- */
  const band = $(".band");
  const bandBtn = band && $(".band-toggle", band);
  if (bandBtn) {
    bandBtn.addEventListener("click", () => {
      const paused = band.classList.toggle("is-paused");
      $(".band-toggle-text", bandBtn).textContent = paused ? "Lecture" : "Pause";
      bandBtn.setAttribute("aria-label", paused ? "Lecture du bandeau" : "Pause du bandeau");
    });
  }

  /* ---------- Fiche du drop: the spec drives the product shot ---------- */
  const picks = $$(".pick");
  const stageItems = $$(".stage-item");
  const show = (view) => stageItems.forEach((el) => el.classList.toggle("is-on", el.dataset.view === view));
  picks.forEach((pick) => {
    pick.addEventListener("click", () => {
      const wasOn = pick.getAttribute("aria-pressed") === "true";
      picks.forEach((p) => p.setAttribute("aria-pressed", "false"));
      if (!wasOn) pick.setAttribute("aria-pressed", "true");
      show(wasOn ? "v2" : pick.dataset.view);
    });
  });

  /* ---------- Forms: preload the success moment, keep focus, animate states ---------- */
  const forms = $$("form[data-waitlist]");
  forms.forEach((form) => {
    const input = $("input[type=email]", form);
    input?.addEventListener(
      "focus",
      () => {
        const img = new Image();
        img.src = "/prototypes/assets/mascot-sent.png";
      },
      { once: true }
    );
    form.addEventListener("waitlist:state", (event) => {
      const { state } = event.detail || {};
      if (state === "success") {
        const msg = $("[data-waitlist-message]", form);
        if (msg && (form.contains(document.activeElement) || document.activeElement === document.body)) {
          msg.setAttribute("tabindex", "-1");
          msg.focus({ preventScroll: true });
        }
        if (!reduce && window.gsap) {
          const tl = gsap.timeline();
          tl.fromTo(form, { y: 10 }, { y: 0, duration: 0.5, ease: "power3.out" }, 0)
            .fromTo($(".entry-ok-stamp", form), { scale: 1.9, rotate: -24, autoAlpha: 0 }, { scale: 1, rotate: -6, autoAlpha: 1, duration: 0.42, ease: "back.out(1.6)" }, 0.08)
            .fromTo($(".entry-ok-fig", form), { yPercent: 30, rotate: 12, autoAlpha: 0 }, { yPercent: 0, rotate: 0, autoAlpha: 1, duration: 0.6, ease: "back.out(1.8)" }, 0.18)
            .fromTo($("[data-waitlist-message]", form), { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, ease: "power3.out" }, 0.3);
        }
      } else if ((state === "invalid" || state === "error") && !reduce && window.gsap) {
        gsap.fromTo($(".entry-row", form), { x: -8 }, { x: 0, duration: 0.5, ease: "elastic.out(1, 0.35)", clearProps: "transform" });
      }
    });
  });

  if (!window.gsap) {
    d.classList.remove("intro");
    return;
  }
  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------- Reduced motion: no intro, no pin; the lookbook scrolls natively ---------- */
  if (reduce) {
    d.classList.remove("intro");
    const pin = $(".lb-pin");
    const wide = window.matchMedia("(min-width: 960px)");
    const setRegion = () => {
      if (!pin) return;
      if (wide.matches) {
        pin.setAttribute("tabindex", "0");
        pin.setAttribute("role", "region");
        pin.setAttribute("aria-label", "Lookbook, défilement horizontal");
      } else {
        pin.removeAttribute("tabindex");
        pin.removeAttribute("role");
        pin.removeAttribute("aria-label");
      }
    };
    setRegion();
    wide.addEventListener("change", setRegion);
    return;
  }

  /* ---------- One orchestrated load entrance ---------- */
  const intro = () => {
    const split = SplitText.create("[data-mast]", { type: "chars", charsClass: "char", aria: "none" });
    const tl = gsap.timeline({
      defaults: { ease: "expo.out" },
      onComplete: () => {
        split.revert();
        gsap.set(".sticker", { clearProps: "transform,opacity,visibility" });
      },
    });
    tl.from(".top > *", { yPercent: -140, autoAlpha: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }, 0)
      .from(split.chars, { yPercent: 104, duration: 0.95, stagger: { each: 0.055 } }, 0.05)
      .fromTo(".hero-photo", { clipPath: "inset(100% 0% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1.05, ease: "power4.inOut" }, 0.22)
      .from(".hero-photo img", { scale: 1.28, duration: 1.5, ease: "power3.out" }, 0.22)
      .from("[data-intro]", { y: 26, autoAlpha: 0, duration: 0.75, stagger: 0.08, ease: "power3.out" }, 0.62)
      .from(".band", { yPercent: 100, duration: 0.6, ease: "power3.out" }, 0.55)
      .from(".sticker", { scale: 1.6, rotate: -36, autoAlpha: 0, duration: 0.55, ease: "back.out(2.2)" }, 1.02);
    d.classList.remove("intro");
  };
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1400))]) : Promise.resolve();
  fontsReady.then(() => requestAnimationFrame(intro));

  /* ---------- Lookbook: pinned horizontal run on desktop ---------- */
  const mm = gsap.matchMedia();
  mm.add("(min-width: 960px)", () => {
    const section = $(".lookbook");
    const pin = $(".lb-pin");
    const track = $(".lb-track");
    const bar = $(".lb-progress span");
    if (!section || !track) return;
    d.classList.add("lb-pinned");
    pin.scrollLeft = 0;
    const dist = () => Math.max(0, track.scrollWidth - pin.clientWidth);
    const SPEED = 0.85; // vertical pixels per horizontal pixel

    const run = gsap.to(track, {
      x: () => -dist(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + Math.round(dist() * SPEED),
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
      },
    });

    $$(".look-frame img, .tile img", track).forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 1.22 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: img.closest(".frame"), containerAnimation: run, start: "left right", end: "center 55%", scrub: true },
        }
      );
    });
    // the statement glides onto its photograph as the look comes in
    $$(".look-copy", track).forEach((copy) => {
      gsap.fromTo(
        copy,
        { x: () => Math.min(140, window.innerWidth * 0.09) },
        {
          x: 0,
          ease: "none",
          scrollTrigger: { trigger: copy.closest(".look"), containerAnimation: run, start: "left 85%", end: "left 30%", scrub: true, invalidateOnRefresh: true },
        }
      );
    });

    // Keyboard: bring a focused link into view through the scroll position.
    const onFocus = (event) => {
      pin.scrollLeft = 0;
      const st = run.scrollTrigger;
      const host = event.target.closest(".look, .lb-end, .lb-intro") || event.target;
      const x = Math.min(dist(), Math.max(0, host.offsetLeft - pin.clientWidth * 0.18));
      window.scrollTo({ top: st.start + x * SPEED, behavior: "auto" });
    };
    track.addEventListener("focusin", onFocus);

    return () => {
      track.removeEventListener("focusin", onFocus);
      d.classList.remove("lb-pinned");
    };
  });

  /* ---------- Magnetic primary buttons (fine pointers only) ---------- */
  if (fine) {
    $$("[data-magnetic]").forEach((btn) => {
      const xTo = gsap.quickTo(btn, "x", { duration: 0.45, ease: "power3.out" });
      const yTo = gsap.quickTo(btn, "y", { duration: 0.45, ease: "power3.out" });
      btn.addEventListener("pointermove", (e) => {
        const r = btn.getBoundingClientRect();
        xTo(((e.clientX - r.left) / r.width - 0.5) * 12);
        yTo(((e.clientY - r.top) / r.height - 0.5) * 10);
      });
      btn.addEventListener("pointerleave", () => {
        xTo(0);
        yTo(0);
      });
    });
  }

  window.addEventListener("load", () => ScrollTrigger.refresh());
})();
