// Shared signup behaviour for the three design prototypes.
// Wires every <form data-waitlist> to the real endpoint (/api/waitlist).
// Success is shown only when the server confirms it. Each prototype styles
// the states through the form's data-state attribute:
//   idle | invalid | sending | success | error
// and fills [data-waitlist-message] (title + detail) inside the form.
// Design preview: add #apercu-succes to the URL to see the success state,
// clearly labelled as a preview (nothing is recorded).

(() => {
  const EMAIL =
    /^[\p{L}\p{N}._+'-]+@(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+\p{L}{2,}$/u;
  const CONTACT = "yanis@yanis-harrat.com";

  const COPY = {
    empty: ["Il manque l'adresse.", "Saisissez votre adresse e-mail, puis validez."],
    invalid: ["Cette adresse ne semble pas complète.", "Vérifiez-la : elle doit ressembler à prenom@domaine.fr."],
    success: ["C'est noté.", "Vous recevrez un seul e-mail, le jour où la v2 ouvre, avec un lien pour vous désinscrire."],
    preview: ["Aperçu de l'état de succès.", "Ceci est une prévisualisation du design : aucune adresse n'a été enregistrée."],
    unsubscribed: ["Cette adresse s'est désinscrite.", `Pour la remettre sur la liste, écrivez-moi à ${CONTACT}.`],
    rate_limited: ["Trop d'essais d'affilée.", "Votre inscription n'a pas pu être traitée. Patientez une minute, puis réessayez."],
    unavailable: ["Les inscriptions ne sont pas encore ouvertes.", `Votre adresse n'a pas été enregistrée. En attendant, écrivez-moi à ${CONTACT}.`],
    rejected: ["Votre inscription n'a pas pu être vérifiée.", `Votre adresse n'a pas été enregistrée. Rechargez la page et réessayez, ou écrivez-moi à ${CONTACT}.`],
    error: ["L'inscription n'a pas pu être confirmée.", `Elle n'a peut-être pas été enregistrée. Réessayez dans un instant, un nouvel essai ne crée pas de doublon, ou écrivez-moi à ${CONTACT}.`],
    network: ["Impossible de joindre le serveur.", "Votre inscription n'a pas pu être confirmée. Vérifiez votre connexion, puis réessayez."],
  };

  function normalize(raw) {
    const value = String(raw ?? "").trim();
    const at = value.lastIndexOf("@");
    return at < 0 ? value : `${value.slice(0, at)}@${value.slice(at + 1).toLowerCase()}`;
  }

  function check(raw) {
    const email = normalize(raw);
    if (!email) return { ok: false, status: "empty" };
    const local = email.slice(0, email.indexOf("@"));
    const bad = email.length > 254 || !EMAIL.test(email) || email.includes("..") || local.startsWith(".") || local.endsWith(".");
    return bad ? { ok: false, status: "invalid" } : { ok: true, email };
  }

  function setState(form, state, status, email) {
    form.dataset.state = state;
    form.dataset.status = status || "";
    const input = form.querySelector("input[type=email]");
    const button = form.querySelector("button[type=submit]");
    const box = form.querySelector("[data-waitlist-message]");
    if (input) {
      input.readOnly = state === "sending";
      if (state === "invalid") input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
    if (button) button.setAttribute("aria-disabled", state === "sending" ? "true" : "false");
    if (box) {
      const copy = COPY[status];
      box.setAttribute("role", state === "error" ? "alert" : "status");
      box.innerHTML = copy
        ? `<strong>${copy[0]}</strong> <span>${state === "success" && email ? `<b>${email.replace(/[<>&]/g, "")}</b> est sur la liste. ` : ""}${copy[1]}</span>`
        : "";
    }
    form.dispatchEvent(new CustomEvent("waitlist:state", { bubbles: true, detail: { state, status, email } }));
  }

  function wire(form) {
    form.setAttribute("novalidate", "");
    if (!form.getAttribute("action")) form.setAttribute("action", "/api/waitlist");
    form.setAttribute("method", "post");
    setState(form, "idle", "");

    const input = form.querySelector("input[type=email]");
    input?.addEventListener("input", () => {
      if (form.dataset.state === "invalid" || form.dataset.state === "error") setState(form, "idle", "");
    });

    let busy = false;
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (busy) return;
      const data = new FormData(form);
      const result = check(data.get("email"));
      if (!result.ok) {
        setState(form, "invalid", result.status);
        input?.focus();
        return;
      }
      busy = true;
      setState(form, "sending", "");
      const started = performance.now();
      let status = "network";
      try {
        const response = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "content-type": "application/json", accept: "application/json" },
          body: JSON.stringify({ email: result.email, website: data.get("website") || "" }),
        });
        const body = await response.json().catch(() => null);
        status = body && COPY[body.status] ? body.status : "error";
      } catch {
        status = "network";
      }
      const wait = 450 - (performance.now() - started);
      if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
      busy = false;
      if (status === "success") {
        setState(form, "success", "success", result.email);
      } else if (status === "invalid" || status === "empty") {
        setState(form, "invalid", status);
        input?.focus();
      } else {
        setState(form, "error", status);
        input?.focus();
      }
    });
  }

  function init() {
    const forms = document.querySelectorAll("form[data-waitlist]");
    forms.forEach(wire);
    if (location.hash === "#apercu-succes") {
      forms.forEach((form) => setState(form, "success", "preview"));
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
