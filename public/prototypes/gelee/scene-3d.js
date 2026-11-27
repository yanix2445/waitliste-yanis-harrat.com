// Prototype B — "Signal"
// Ambient particle canvas: subtle floating particles, no heavy 3D scene.
// Minimal, atmospheric, non-distracting.

const canvas = document.getElementById("ambient-canvas");
if (canvas) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ctx = canvas.getContext("2d");
  if (ctx) {
    let w = 0;
    let h = 0;
    let dpr = 1;
    const particles = [];
    const COUNT = 80;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function init() {
      resize();
      particles.length = 0;
      for (let i = 0; i < COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.2 + 0.3,
          vx: (Math.random() - 0.5) * 0.15,
          vy: (Math.random() - 0.5) * 0.1 - 0.05,
          alpha: Math.random() * 0.3 + 0.05,
          isAccent: Math.random() < 0.15,
        });
      }
    }

    let rafId = 0;
    let running = !reduced;

    function draw() {
      if (!running) return;

      ctx.clearRect(0, 0, w, h);

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        // wrap
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = `rgba(255, 107, 26, ${p.alpha})`;
        } else {
          ctx.fillStyle = `rgba(180, 185, 200, ${p.alpha * 0.6})`;
        }
        ctx.fill();
      }

      rafId = requestAnimationFrame(draw);
    }

    init();
    if (running) draw();

    window.addEventListener("resize", () => {
      resize();
    });

    // If reduced motion, draw one still frame
    if (reduced) {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        if (p.isAccent) {
          ctx.fillStyle = `rgba(255, 107, 26, ${p.alpha})`;
        } else {
          ctx.fillStyle = `rgba(180, 185, 200, ${p.alpha * 0.6})`;
        }
        ctx.fill();
      }
    }

    window.addEventListener("beforeunload", () => cancelAnimationFrame(rafId));
  }
}
