// Prototype B · « Copie en cours » — visual interactions only.
// The signup itself is handled by /prototypes/shared/waitlist.js (unchanged).

(() => {
  const root = document.documentElement;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const gsap = window.gsap;

  /* ---------- Clock: the visitor's real local time ---------- */
  const clock = document.querySelector("[data-clock]");
  const tick = () => {
    if (!clock) return;
    const now = new Date();
    clock.textContent = now.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    clock.setAttribute("datetime", now.toISOString());
  };
  tick();
  setInterval(tick, 20_000);

  /* ---------- Progress bar: hovering the dialog replays it ---------- */
  const copyWindow = document.querySelector(".window-copy");
  const progress = copyWindow?.querySelector(".progress");
  copyWindow?.addEventListener("pointerenter", () => {
    if (!progress || reduced()) return;
    progress.classList.remove("is-replay");
    void progress.offsetWidth;
    progress.classList.add("is-replay");
  });

  /* ---------- Folder window: a radio group with arrow keys ---------- */
  const rows = [...document.querySelectorAll(".finder-row")];
  const previews = [...document.querySelectorAll("[data-preview]")];
  const select = (row, focus) => {
    rows.forEach((r) => {
      const on = r === row;
      r.setAttribute("aria-checked", String(on));
      r.tabIndex = on ? 0 : -1;
    });
    previews.forEach((p) => (p.hidden = p.dataset.preview !== row.dataset.folder));
    if (focus) row.focus();
  };
  rows.forEach((row, i) => {
    row.tabIndex = row.getAttribute("aria-checked") === "true" ? 0 : -1;
    row.addEventListener("click", () => select(row, false));
    row.addEventListener("keydown", (event) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      select(rows[(i + step + rows.length) % rows.length], true);
    });
  });

  /* ---------- Success: a system notification, only when the server confirmed ---------- */
  const toast = document.querySelector("[data-toast]");
  const toastTitle = toast?.querySelector(".toast-title");
  const toastText = toast?.querySelector(".toast-text");
  let toastTimer;
  const showToast = (preview) => {
    if (!toast) return;
    toastTitle.textContent = preview ? "Aperçu de la notification" : "Notification programmée";
    toastText.textContent = preview
      ? "Prévisualisation du design : aucune adresse enregistrée."
      : "Vous recevrez la v2 dès l'ouverture.";
    toast.classList.remove("is-leaving");
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      if (reduced()) {
        toast.hidden = true;
        return;
      }
      toast.classList.add("is-leaving");
      setTimeout(() => (toast.hidden = true), 420);
    }, 6500);
  };
  // The toast repeats the form's own announcement: keep it out of the accessibility tree.
  toast?.setAttribute("aria-hidden", "true");

  const onSubscribed = (preview, form) => {
    copyWindow?.classList.add("is-subscribed");
    const meta = copyWindow?.querySelector(".copy-meta span");
    if (meta) meta.textContent = preview ? "Aperçu : notification programmée" : "Notification programmée pour vous";
    showToast(preview);
    const pet = form.closest(".window, .notification")?.querySelector(".pet");
    if (gsap && pet && !reduced()) {
      gsap.fromTo(pet, { y: 0 }, { y: -18, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 });
    }
  };
  document.addEventListener("waitlist:state", (event) => {
    const { state, status } = event.detail || {};
    if (state === "success") onSubscribed(status === "preview", event.target);
  });
  // The shared script may have set the preview state before this file ran.
  document.querySelectorAll("form[data-waitlist][data-state='success']").forEach((form) => {
    onSubscribed(form.dataset.status === "preview", form);
  });

  /* ---------- Mobile dock: shown whenever no signup button is fully on screen ---------- */
  const dock = document.querySelector(".mobile-dock");
  const buttons = [...document.querySelectorAll("form[data-waitlist] button[type=submit]")];
  if (dock && "IntersectionObserver" in window) {
    const visible = new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.intersectionRatio >= 0.99 ? visible.add(e.target) : visible.delete(e.target)));
        dock.classList.toggle("is-hidden", visible.size > 0);
      },
      { threshold: [0, 0.99] },
    );
    buttons.forEach((b) => io.observe(b));
  }
  dock?.querySelector("a")?.addEventListener("click", (event) => {
    const input = document.getElementById("email-hero");
    if (!input) return;
    event.preventDefault();
    input.closest(".window")?.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: "center" });
    setTimeout(() => input.focus({ preventScroll: true }), reduced() ? 0 : 450);
  });

  /* ---------- Without GSAP the page is complete; what follows is motion ---------- */
  if (!gsap) return;

  const { ScrollTrigger, Draggable } = window;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (Draggable) gsap.registerPlugin(Draggable);

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // One entrance: the bar drops in, the dialog opens, the mascot hops onto it.
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".menubar", { yPercent: -100, duration: 0.6 })
      .from(".window-copy", { y: 24, scale: 0.965, opacity: 0, duration: 0.7, transformOrigin: "50% 60%" }, 0.12)
      .from(".pet-watch", { y: 60, opacity: 0, duration: 0.5, ease: "back.out(2.2)" }, 0.55)
      .from(".icon", { y: 10, opacity: 0, duration: 0.45, stagger: 0.06 }, 0.45);
    // Never leave the content hidden if the browser renders no frames.
    const safety = setTimeout(() => tl.progress(1), 2600);

    // The last call arrives like a system notification, once.
    const note = document.querySelector("[data-notification]");
    if (ScrollTrigger && note) {
      gsap.from(note, {
        y: 48,
        scale: 0.97,
        opacity: 0,
        duration: 0.8,
        ease: "expo.out",
        scrollTrigger: { trigger: note, start: "top 82%", once: true },
      });
    }
    return () => clearTimeout(safety);
  });

  // Windows can be moved by their title bar, like on a real desktop (mouse only).
  mm.add("(hover: hover) and (pointer: fine) and (min-width: 900px)", () => {
    if (!Draggable) return;
    let z = 10;
    const instances = [...document.querySelectorAll("[data-window]")].map((win) => {
      win.classList.add("is-draggable");
      return Draggable.create(win, {
        trigger: win.querySelector("[data-handle]"),
        bounds: win.closest(".desk"),
        zIndexBoost: false,
        onPress() {
          z += 1;
          win.style.zIndex = String(z);
        },
        onDragStart() {
          win.classList.add("is-dragging");
        },
        onDragEnd() {
          win.classList.remove("is-dragging");
        },
      })[0];
    });
    return () => {
      instances.forEach((d) => d.kill());
      document.querySelectorAll("[data-window]").forEach((win) => {
        win.classList.remove("is-draggable");
        gsap.set(win, { clearProps: "transform,zIndex" });
      });
    };
  });

  if (!finePointer.matches) root.classList.add("touch");
})();
