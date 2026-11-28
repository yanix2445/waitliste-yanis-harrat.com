// Every fact on the page, sourced from the live portfolio (https://yanis-harrat.com).
// Nothing here is invented: the v2 has no announced date and its content is not described.

const DEFAULT_WAITLIST_URL = "https://waitlist.yanis-harrat.com";

export const SITE_IDENTITY = {
  waitlistUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_WAITLIST_URL).replace(/\/+$/, ""),
  waitlistHost: "waitlist.yanis-harrat.com",
  name: "Yanis HARRAT",
  canonicalName: "Yanis Harrat",
  givenName: "Yanis",
  familyName: "Harrat",
  role: "Technicien systèmes et réseaux",
  location: "Paris",
  region: "Île-de-France",
  country: "FR",
  alternanceStartIso: "2027-09",
  alternanceSummary:
    "Futur alternant BTS SIO option SISR à l'AURLOM dès septembre 2027 à Paris et en Île-de-France (trois jours en entreprise, deux jours à l'école).",
  experienceSummary:
    "Expérience en support helpdesk N1/N2 au Secours Catholique sur Microsoft 365, Entra ID, Intune, Autopilot et Active Directory.",
  email: "yanis@yanis-harrat.com",
  linkedin: "https://www.linkedin.com/in/yanis-harrat/",
  github: "https://github.com/yanix2445",
  v1: "https://yanis-harrat.com",
  v1Label: "yanis-harrat.com",
  v1Since: "17\u00a0novembre\u00a02026",
  v1SinceIso: "2026-11-17",
} as const;

export const PORTFOLIO_URLS = {
  home: `${SITE_IDENTITY.v1}`,
  projects: `${SITE_IDENTITY.v1}/projets`,
  activeDirectory: `${SITE_IDENTITY.v1}/projets/lab-active-directory-windows-server`,
  homelab: `${SITE_IDENTITY.v1}/projets/homelab-proxmox-docker`,
  appkite: `${SITE_IDENTITY.v1}/projets/appkite-app-macos`,
  veille: `${SITE_IDENTITY.v1}/veille`,
  veilleDepannage: `${SITE_IDENTITY.v1}/veille/ia-copilote-depannage-homelab`,
  veilleTechnicien: `${SITE_IDENTITY.v1}/veille/ia-copilote-technicien-informatique`,
  contact: `${SITE_IDENTITY.v1}/contact`,
  cv: `${SITE_IDENTITY.v1}/cv/yanis-harrat-cv.pdf`,
  legal: `${SITE_IDENTITY.v1}/mentions-legales`,
} as const;

export const FEATURED_PROJECTS = {
  activeDirectory: {
    title: "Un lab Active Directory",
    text: "Un domaine Windows monté sous Windows Server 2025 avec AD DS, DNS, DHCP, modèle AGDLP, stratégies GPO et réplication DFS-R.",
    tags: ["Windows Server 2025", "Active Directory", "GPO", "DNS / DHCP"],
    href: PORTFOLIO_URLS.activeDirectory,
    linkLabel: "Lire l'étude du lab Active Directory",
  },
  homelab: {
    title: "Un homelab Proxmox et Docker",
    text: "OPNsense en pare-feu, des VLAN pour cloisonner les réseaux, Traefik, WireGuard et des services que j'héberge moi-même.",
    tags: ["Proxmox", "Docker", "OPNsense", "VLAN", "WireGuard"],
    href: PORTFOLIO_URLS.homelab,
    linkLabel: "Explorer l'architecture du homelab",
  },
  appkite: {
    title: "AppKite",
    text: "Une application macOS qui vit dans la barre de menus, écrite en Swift et SwiftUI.",
    tags: ["Swift", "SwiftUI", "macOS"],
    href: PORTFOLIO_URLS.appkite,
    linkLabel: "Découvrir l'application AppKite",
  },
} as const;

export const WAITLIST_FAQ_ITEMS = [
  {
    id: "portfolio-actuel",
    question: "Où voir mon portfolio actuel et mon CV sans attendre la v2 ?",
    answerPlain:
      "La première version est ouverte dès aujourd'hui sur https://yanis-harrat.com. Vous pouvez y lire mes études de projets détaillées (/projets), parcourir ma veille technologique (/veille) ou télécharger directement mon CV en PDF (/cv/yanis-harrat-cv.pdf).",
  },
  {
    id: "alternance-sisr-paris",
    question: "Quelle alternance systèmes et réseaux je recherche à Paris ?",
    answerPlain:
      "Un contrat de deux ans à Paris ou en Île-de-France dès septembre 2027, pour mon BTS SIO option SISR à l'AURLOM : trois jours en entreprise, deux jours à l'école. Après une première expérience N1/N2 au Secours Catholique (Microsoft 365, Entra ID, Intune, Active Directory), vous pouvez me joindre directement depuis https://yanis-harrat.com/contact.",
  },
  {
    id: "fonctionnement-liste",
    question: "Combien d'e-mails allez-vous recevoir en laissant votre adresse ?",
    answerPlain:
      "Un seul, le jour où la v2 ouvre, avec le lien direct du nouveau site et de quoi vous désinscrire en un clic. Votre adresse ne sert à rien d'autre : aucune relance entre-temps ni newsletter périodique.",
  },
  {
    id: "sujets-veille-technologique",
    question: "De quoi parle ma veille sur l'IA en systèmes et réseaux ?",
    answerPlain:
      "D'une vraie question de terrain : ce qu'on peut confier à un agent IA quand une panne tombe, et où poser la limite. J'y teste le diagnostic d'incident sur mon homelab d'après le guide de l'ANSSI sur l'IA agentique (/veille/ia-copilote-depannage-homelab), puis la place d'un copilote IA au quotidien pour un technicien informatique (/veille/ia-copilote-technicien-informatique), sans lâcher les accès ni la traçabilité.",
  },
] as const;

export const PORTFOLIO_NAV_LINKS = [
  { label: "Portfolio v1", href: PORTFOLIO_URLS.home, me: true },
  { label: "Projets systèmes & réseaux", href: PORTFOLIO_URLS.projects, me: false },
  { label: "Veille technologique", href: PORTFOLIO_URLS.veille, me: false },
  { label: "CV (PDF)", href: PORTFOLIO_URLS.cv, me: false },
  { label: "Mentions légales", href: PORTFOLIO_URLS.legal, me: false },
] as const;

export const CONTACT_LINKS = [
  { label: "Page contact", href: PORTFOLIO_URLS.contact, me: false },
  { label: "E-mail", href: `mailto:${SITE_IDENTITY.email}`, me: false },
  { label: "LinkedIn", href: SITE_IDENTITY.linkedin, me: true },
  { label: "GitHub", href: SITE_IDENTITY.github, me: true },
] as const;
