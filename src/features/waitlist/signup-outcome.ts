// Every outcome the signup can end in, and what the visitor is told.
// Client-safe: no server import here.

import { SITE_IDENTITY } from "@/brand/site-identity";

const CONTACT_EMAIL = SITE_IDENTITY.email;

export type WaitlistStatus =
  | "success"
  | "empty"
  | "invalid"
  | "unsubscribed"
  | "rate_limited"
  | "unavailable"
  | "rejected"
  | "error"
  | "network";

/** Outcomes the server can answer; "network" only exists in the browser. */
export type ServerStatus = Exclude<WaitlistStatus, "network">;

/** Outcomes the visitor fixes in the field itself. */
export const FIELD_ERRORS: ReadonlySet<WaitlistStatus> = new Set(["empty", "invalid"]);

export type OutcomeCopy = {
  /** Short line, set large. */
  title: string;
  /** What happened, and what to do next. */
  detail: string;
};

export const OUTCOME_COPY: Record<WaitlistStatus, OutcomeCopy> = {
  success: {
    title: "C'est noté.",
    detail:
      "Vous recevrez un seul e-mail, le jour où la v2 ouvre, avec un lien pour vous désinscrire.",
  },
  empty: {
    title: "Il manque l'adresse.",
    detail: "Saisissez votre adresse e-mail, puis validez.",
  },
  invalid: {
    title: "Cette adresse ne semble pas complète.",
    detail: "Vérifiez-la : elle doit ressembler à prenom@domaine.fr.",
  },
  unsubscribed: {
    title: "Cette adresse s'est désinscrite.",
    detail: `Elle n'a pas été réinscrite automatiquement. Pour la remettre sur la liste, écrivez-moi à ${CONTACT_EMAIL}.`,
  },
  rate_limited: {
    title: "Trop d'essais d'affilée.",
    detail: "Votre inscription n'a pas pu être traitée. Patientez une minute, puis réessayez.",
  },
  unavailable: {
    title: "Les inscriptions ne sont pas encore ouvertes.",
    detail: `Votre adresse n'a pas été enregistrée. En attendant, écrivez-moi à ${CONTACT_EMAIL} pour être prévenu.`,
  },
  rejected: {
    title: "Votre inscription n'a pas pu être vérifiée.",
    detail: `Votre adresse n'a pas été enregistrée. Rechargez la page et réessayez, ou écrivez-moi à ${CONTACT_EMAIL}.`,
  },
  error: {
    title: "L'inscription n'a pas pu être confirmée.",
    detail: `Elle n'a peut-être pas été enregistrée. Réessayez dans un instant, un nouvel essai ne crée pas de doublon, ou écrivez-moi à ${CONTACT_EMAIL}.`,
  },
  network: {
    title: "Impossible de joindre le serveur.",
    detail: "Votre inscription n'a pas pu être confirmée. Vérifiez votre connexion, puis réessayez : un nouvel essai ne crée pas de doublon.",
  },
};
