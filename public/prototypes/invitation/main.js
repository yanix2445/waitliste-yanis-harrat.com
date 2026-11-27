// « La liste d'invités » — motion layer.
// 1. Hero: the mascot rolls in from the left, the orange carpet band unrolls behind it.
// 2. Runner: an orange carpet unrolls down the page as you scroll (GSAP ScrollTrigger),
//    threading through the sections, and ends at the door, where the floor turns orange.
// 3. The mascot wobbles like jelly on hover; the success ticket gets a stamp and a hop.
// Under prefers-reduced-motion everything is drawn at rest and nothing moves on its own.

(() => {
  const root = document.documentElement;
  clearTimeout(window.__enterFallback);

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
  const mqWide = matchMedia("(min-width: 1024px)");
  const hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  let reduce = mqReduce.matches;

  if (!hasGsap) root.classList.remove("motion");
  else gsap.registerPlugin(ScrollTrigger, ...(window.SplitText ? [SplitText] : []));

  // Resolve --carpet-w (a clamp()) to pixels.
  const probe = document.createElement("span");
  probe.style.cssText = "position:absolute;left:0;top:0;width:var(--carpet-w);height:0;visibility:hidden;pointer-events:none";
  document.body.appendChild(probe);
  const carpetW = () => probe.getBoundingClientRect().width || 100;

  /* ───────── Hero band ───────── */
  const hero = $(".hero");
  const band = $(".band", hero);
  const bandBody = $(".band-body", band);
  const bandShadow = $(".band-shadow", band);
  const bandGrad = $("#bandGrad");
  const stage = $(".hero-stage", hero);
  const heroImg = $("img", stage);
  // s stays 0 until the mascot has a layout width (zero-size viewport, hidden tab):
  // drawBand() divides by it, so it draws nothing until then.
  const geo = { L0: 0, T0: 0, s: 0 };
  const stageState = { p: 1 };

  // The carpet inside mascot-carpet.png, in image pixels (800 x 450):
  // top edge y = 378.6 - 0.1 u, bottom edge y = 456.7 - 0.1067 u (u = x from the left edge).
  const TOP = (u) => 378.6 - 0.1 * u;
  const BOT = (u) => 456.7 - 0.1067 * u;

  function layoutBand() {
    geo.s = heroImg.offsetWidth / 800;
    if (!(geo.s > 0)) return;
    const hr = hero.getBoundingClientRect();
    const sr = stage.getBoundingClientRect();
    geo.L0 = sr.left - hr.left + heroImg.offsetLeft;
    geo.T0 = sr.top - hr.top + heroImg.offsetTop;
    // gradient across the band, skewed to follow its slope (-0.1)
    const xj = geo.L0.toFixed(1);
    bandGrad.setAttribute("y1", (geo.T0 + geo.s * TOP(0)).toFixed(1));
    bandGrad.setAttribute("y2", (geo.T0 + geo.s * BOT(0)).toFixed(1));
    bandGrad.setAttribute("x1", xj);
    bandGrad.setAttribute("x2", xj);
    bandGrad.setAttribute("gradientTransform", `translate(${xj} 0) skewY(-5.71) translate(${-xj} 0)`);
  }

  function drawBand(dx = 0) {
    const { L0, T0, s } = geo;
    const X = (u) => (L0 + s * u).toFixed(1);
    const Y = (v) => (T0 + s * v).toFixed(1);
    const uL = (-24 - L0) / s;
    const uR = Math.min(72, dx / s + 66);
    if (!(s > 0) || !Number.isFinite(uL) || !Number.isFinite(uR) || uR <= uL) {
      bandBody.setAttribute("points", "");
      bandShadow.setAttribute("points", "");
      return;
    }
    bandBody.setAttribute("points", `${X(uL)},${Y(TOP(uL))} ${X(uR)},${Y(TOP(uR))} ${X(uR)},${Y(BOT(uR))} ${X(uL)},${Y(BOT(uL))}`);
    const uS = Math.min(300, dx / s + 300);
    bandShadow.setAttribute("points", `${X(uL)},${Y(TOP(uL) + 10)} ${X(uS)},${Y(TOP(uS) + 10)} ${X(uS)},${Y(BOT(uS) + 16)} ${X(uL)},${Y(BOT(uL) + 22)}`);
  }

  const travel = () => (mqWide.matches ? Math.min(460, Math.max(160, geo.L0 * 0.72)) : 120);

  function applyStage() {
    const p = stageState.p;
    const dx = -travel() * (1 - p);
    gsap.set(heroImg, { x: dx, y: -0.1 * dx, opacity: Math.min(1, p * 3.2) });
    drawBand(dx);
  }

  /* ───────── Mascot jelly ───────── */
  function squash(el, k = 1.07, force = false) {
    if (reduce || !hasGsap) return;
    if (!force && gsap.isTweening(el)) return;
    gsap.fromTo(
      el,
      { scaleX: k, scaleY: 2 - k },
      { scaleX: 1, scaleY: 1, duration: 0.95, ease: "elastic.out(1.1, 0.32)", transformOrigin: el.dataset.origin || "50% 100%", overwrite: "auto" }
    );
  }
  $$(".mascot").forEach((el) => {
    el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") squash(el); });
    el.addEventListener("click", () => squash(el, 1.09, true));
  });

  /* ───────── Runner ───────── */
  const main = $("#top");
  const runner = $(".runner");
  const L = {
    far: $(".c-shadow-far", runner),
    shadow: $(".c-shadow", runner),
    edge: $(".c-edge", runner),
    body: $(".c-body", runner),
    pipe: $(".c-pipe", runner),
    inner: $(".c-inner", runner),
  };
  const paths = Object.values(L);
  const roll = $(".roll", runner);
  const rollBody = $(".roll-body", roll);
  const rollShadow = $(".roll-shadow", roll);
  const rollEnds = $$(".roll-end", roll);
  const R = { total: 0, step: 6, n: 0, xs: null, ys: null, ang: null, ymax: null, W: 100, half: 60, endW: 6 };
  const proxy = { len: 0 };
  let lenTo = null;

  function roundedPath(pts, radius) {
    let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const [px, py] = pts[i - 1];
      const [cx, cy] = pts[i];
      const [nx, ny] = pts[i + 1];
      const l1 = Math.hypot(cx - px, cy - py);
      const l2 = Math.hypot(nx - cx, ny - cy);
      if (l1 < 1 || l2 < 1) continue;
      const r = Math.min(radius, l1 / 2, l2 / 2);
      const ax = cx - ((cx - px) / l1) * r, ay = cy - ((cy - py) / l1) * r;
      const bx = cx + ((nx - cx) / l2) * r, by = cy + ((ny - cy) / l2) * r;
      const k = 0.5523;
      const c1x = ax + (cx - ax) * k, c1y = ay + (cy - ay) * k;
      const c2x = bx + (cx - bx) * k, c2y = by + (cy - by) * k;
      d += ` L${ax.toFixed(1)},${ay.toFixed(1)} C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${bx.toFixed(1)},${by.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    return `${d} L${last[0].toFixed(1)},${last[1].toFixed(1)}`;
  }

  function snap(pts) {
    for (let i = 1; i < pts.length; i++) {
      const [px, py] = pts[i - 1];
      const dx = Math.abs(pts[i][0] - px), dy = Math.abs(pts[i][1] - py);
      if (dx < dy) pts[i][0] = px; else pts[i][1] = py;
    }
    return pts;
  }

  function buildRunner() {
    const mr = main.getBoundingClientRect();
    const W = carpetW();
    R.W = W;
    const width = main.clientWidth;
    const height = main.offsetHeight;
    runner.setAttribute("width", width);
    runner.setAttribute("height", height);
    runner.setAttribute("viewBox", `0 0 ${width} ${height}`);

    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { l: r.left - mr.left, t: r.top - mr.top, r: r.right - mr.left, b: r.bottom - mr.top, cy: r.top - mr.top + r.height / 2 };
    };
    const wrapEl = $(".programme .wrap");
    const ws = getComputedStyle(wrapEl);
    const wr = rel(wrapEl);
    const cl = wr.l + parseFloat(ws.paddingLeft);
    const cr = wr.r - parseFloat(ws.paddingRight);
    const entry = rel($(".cp-entry"));
    const door = rel($("#porte"));

    let pts;
    if (mqWide.matches) {
      const exit = rel($(".cp-exit"));
      const floor = rel($(".step .floor"));
      const mid = width / 2;
      const laneL = cl + W / 2;
      const laneR = cr - W / 2;
      pts = [[-W * 1.6, entry.cy], [mid, entry.cy], [mid, exit.cy], [laneL, exit.cy], [laneL, floor.cy], [laneR, floor.cy], [laneR, door.t + 2]];
    } else {
      const laneR = cr - W / 2;
      pts = [[-W * 1.6, entry.cy], [laneR, entry.cy], [laneR, door.t + 2]];
    }
    const d = roundedPath(snap(pts), W * 0.95);

    const inset = W >= 80 ? 13 : 7;
    const widths = { far: W + 22, shadow: W + 6, edge: W, body: W - (W >= 80 ? 6 : 4), pipe: W - inset * 2, inner: W - inset * 2 - 3 };
    for (const [k, p] of Object.entries(L)) {
      p.setAttribute("d", d);
      p.style.strokeWidth = widths[k];
    }
    const off = `translate(${(W * 0.04).toFixed(1)} ${(W * 0.1).toFixed(1)})`;
    L.far.setAttribute("transform", off);
    L.shadow.setAttribute("transform", off);

    const total = L.body.getTotalLength();
    const n = Math.ceil(total / R.step) + 2;
    const xs = new Float32Array(n), ys = new Float32Array(n), ymax = new Float32Array(n), ang = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const pt = L.body.getPointAtLength(Math.min(total, i * R.step));
      xs[i] = pt.x;
      ys[i] = pt.y;
      ymax[i] = i ? Math.max(ymax[i - 1], pt.y) : pt.y;
    }
    for (let i = 0; i < n; i++) {
      const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1);
      ang[i] = Math.atan2(ys[b] - ys[a], xs[b] - xs[a]);
    }
    Object.assign(R, { total, n, xs, ys, ymax, ang });

    R.half = W / 2 + Math.max(4, W * 0.07);
    R.endW = Math.max(4, W * 0.06);
    const rx = Math.min(7, W * 0.07);
    rollBody.setAttribute("x", -R.half);
    rollBody.setAttribute("width", R.half * 2);
    rollBody.setAttribute("rx", rx);
    rollShadow.setAttribute("x", -R.half - 2);
    rollShadow.setAttribute("width", R.half * 2 + 4);
    rollShadow.setAttribute("rx", rx + 2);
    rollEnds[0].setAttribute("x", -R.half);
    rollEnds[1].setAttribute("x", R.half - R.endW);
    rollEnds.forEach((e) => { e.setAttribute("width", R.endW); e.setAttribute("rx", Math.min(3, R.endW / 2)); });
  }

  function draw(len) {
    len = Math.max(0, Math.min(R.total, len));
    const dash = `${len.toFixed(1)} ${(R.total + 400).toFixed(0)}`;
    for (const p of paths) p.style.strokeDasharray = dash;
    if (reduce || len <= 0.5 || len >= R.total - 0.5) {
      roll.style.opacity = 0;
      return;
    }
    const f = len / R.step;
    const i = Math.min(R.n - 2, Math.floor(f));
    const t = f - i;
    const x = R.xs[i] + (R.xs[i + 1] - R.xs[i]) * t;
    const y = R.ys[i] + (R.ys[i + 1] - R.ys[i]) * t;
    const a = R.ang[t < 0.5 ? i : i + 1];
    const dd = R.W * (0.46 - 0.22 * (len / R.total));
    rollBody.setAttribute("y", -2);
    rollBody.setAttribute("height", dd.toFixed(1));
    rollShadow.setAttribute("y", (dd * 0.22).toFixed(1));
    rollShadow.setAttribute("height", (dd + 2).toFixed(1));
    rollEnds.forEach((e) => { e.setAttribute("y", -1); e.setAttribute("height", (dd - 2).toFixed(1)); });
    roll.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((a * 180) / Math.PI - 90).toFixed(2)})`);
    roll.style.opacity = 1;
  }

  function targetLen() {
    if (!R.n) return 0;
    const mainTop = main.getBoundingClientRect().top + window.scrollY;
    const T = window.scrollY + window.innerHeight * 0.72 - mainTop;
    const ym = R.ymax;
    if (T <= ym[0]) return 0;
    if (ym[R.n - 1] < T) return R.total;
    let lo = 0, hi = R.n - 1;
    while (lo < hi) {
      const m = (lo + hi) >> 1;
      if (ym[m] >= T) hi = m; else lo = m + 1;
    }
    const y0 = ym[lo - 1], y1 = ym[lo];
    const f = y1 > y0 ? (T - y0) / (y1 - y0) : 1;
    return Math.min(R.total, (lo - 1 + f) * R.step);
  }

  /* ───────── The door: the floor unrolls ───────── */
  const door = $("#porte");
  const ground = $(".porte-ground", door);
  const groundRoll = $(".porte-roll", door);
  let foyerTl = null;
  let scrollST = null;

  function setupScroll() {
    scrollST?.kill();
    foyerTl?.scrollTrigger?.kill();
    foyerTl?.kill();
    foyerTl = null;
    if (!hasGsap) return;
    gsap.set(ground, { clearProps: "clipPath" });
    gsap.set(groundRoll, { clearProps: "all" });
    if (reduce) {
      draw(R.total);
      return;
    }
    lenTo = gsap.quickTo(proxy, "len", { duration: 0.85, ease: "power3.out", onUpdate: () => draw(proxy.len) });
    scrollST = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: () => lenTo(targetLen()),
      onRefresh: () => lenTo(targetLen()),
    });
    proxy.len = targetLen();
    draw(proxy.len);

    groundRoll.style.display = "block";
    foyerTl = gsap.timeline({
      scrollTrigger: { trigger: door, start: "top 72%", end: "clamp(top 10%)", scrub: 0.6, invalidateOnRefresh: true },
    });
    foyerTl
      .fromTo(ground, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none", duration: 1 }, 0)
      .fromTo(groundRoll, { y: 0, autoAlpha: 1 }, { y: () => door.offsetHeight, ease: "none", duration: 1 }, 0)
      .to(groundRoll, { autoAlpha: 0, ease: "none", duration: 0.05 }, 0.95);
  }

  /* ───────── Entrance ───────── */
  let entrance = null;
  let split = null;

  // The form is the point of the page: it starts arriving at 0.2 s and is readable
  // by about 0.8 s; the whole entrance is over in about 1.2 s.
  function heroEntrance(fontsLoaded) {
    const h1 = $(".hero h1");
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.fromTo(".top", { opacity: 0, y: -10 }, { opacity: 1, y: 0, duration: 0.6, clearProps: "transform" }, 0);
    // Lines are only split once the display face is in: split with the fallback face,
    // the lines would jump when Caprasimo swaps in mid-animation.
    if (fontsLoaded && window.SplitText) {
      try { split = SplitText.create(h1, { type: "lines", mask: "lines" }); } catch (e) { split = null; }
    }
    gsap.set(h1, { visibility: "visible" });
    if (split) tl.from(split.lines, { yPercent: 108, duration: 0.85, stagger: 0.07, onComplete: () => { split?.revert(); split = null; } }, 0.02);
    else tl.from(h1, { opacity: 0, y: 20, duration: 0.7 }, 0.02);

    gsap.set([stage, band], { opacity: 1 });
    stageState.p = 0;
    applyStage();
    tl.to(stageState, { p: 1, duration: 1.15, ease: "power3.out", onUpdate: applyStage }, 0.1);
    tl.fromTo(".hero .lead, .hero .invite", { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.7, stagger: 0.07, clearProps: "transform" }, 0.2);
    tl.add(() => squash(heroImg, 1.06, true), 1.15);
    return tl;
  }

  function showAtRest() {
    root.classList.remove("motion");
    if (hasGsap) {
      entrance?.progress(1).kill();
      split?.revert();
      split = null;
      gsap.set(".top, .hero .lead, .hero .invite, .hero h1, .hero-stage, .band", { clearProps: "opacity,visibility,transform" });
      gsap.set(heroImg, { clearProps: "transform,opacity" });
    }
    stageState.p = 1;
    drawBand(0);
  }

  /* ───────── Success ticket ───────── */
  function fillTicket(form, email) {
    const dd = form.querySelector("[data-ticket-email]");
    if (dd) dd.textContent = email || "aperçu, aucune adresse enregistrée";
  }
  document.addEventListener("waitlist:state", (e) => {
    const form = e.target.closest ? e.target.closest("form") : null;
    const { state, email } = e.detail || {};
    if (!form || state !== "success") return;
    fillTicket(form, email);
    if (reduce || !hasGsap) return;
    const stamp = form.querySelector(".ticket-stamp");
    const m = form.querySelector(".ticket-mascot");
    gsap.fromTo(stamp, { scale: 1.8, opacity: 0, rotation: -24 }, { scale: 1, opacity: 1, rotation: -9, duration: 0.5, ease: "back.out(2.2)", delay: 0.45 });
    gsap.timeline({ delay: 0.8 })
      .to(m, { y: -22, duration: 0.24, ease: "power2.out" })
      .to(m, { y: 0, duration: 0.6, ease: "bounce.out" });
  });
  $$("form[data-waitlist]").forEach((f) => { if (f.dataset.state === "success") fillTicket(f); });

  /* ───────── Boot ───────── */
  function rebuild() {
    layoutBand();
    if (!entrance || !entrance.isActive()) drawBand(0);
    buildRunner();
    if (hasGsap) {
      ScrollTrigger.refresh();
      if (reduce) draw(R.total);
      else if (lenTo) { proxy.len = targetLen(); draw(proxy.len); }
    } else {
      draw(R.total);
    }
  }

  let resizeTimer = 0;
  const queue = () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(rebuild, 140); };
  let lastW = window.innerWidth;
  window.addEventListener("resize", () => { if (window.innerWidth !== lastW || !mqWide.matches) { lastW = window.innerWidth; queue(); } });
  if ("ResizeObserver" in window) {
    let lastH = 0;
    new ResizeObserver(() => { const h = main.offsetHeight; if (Math.abs(h - lastH) > 2) { lastH = h; queue(); } }).observe(main);
  }

  mqReduce.addEventListener?.("change", () => {
    reduce = mqReduce.matches;
    if (reduce) showAtRest();
    setupScroll();
    rebuild();
  });

  // Wait for the display face at most 450 ms: past that, the entrance plays with the
  // fallback face (no line split) rather than keep the form hidden.
  const displayFaceIn = () => !document.fonts || document.fonts.check('1em "Caprasimo"');
  const fontsReady = displayFaceIn()
    ? Promise.resolve()
    : Promise.race([document.fonts.load('1em "Caprasimo"'), new Promise((r) => setTimeout(r, 450))]).catch(() => {});

  layoutBand();
  drawBand(0);
  buildRunner();
  draw(reduce || !hasGsap ? R.total : 0);

  if (hasGsap) {
    setupScroll();
    if (!reduce) {
      fontsReady.then(() => {
        try {
          layoutBand();
          entrance = heroEntrance(displayFaceIn());
        } catch (err) {
          showAtRest();
        }
        rebuild();
      });
    } else {
      showAtRest();
      fontsReady.then(rebuild);
    }
    window.addEventListener("load", queue);
  }
})();
