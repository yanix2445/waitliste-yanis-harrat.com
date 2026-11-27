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
  country: "FR",
  alternanceSummary:
    "Futur alternant BTS SIO option SISR à l'AURLOM dès septembre 2027 à Paris (trois jours en entreprise, deux jours à l'école).",
  email: "yanis@yanis-harrat.com",
  linkedin: "https://www.linkedin.com/in/yanis-harrat/",
  github: "https://github.com/yanix2445",
  v1: "https://yanis-harrat.com",
  v1Label: "yanis-harrat.com",
  v1Since: "17\u00a0novembre\u00a02026",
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
    text: "Un domaine Windows monté sous Windows Server 2025.",
    tags: ["Windows Server 2025", "Active Directory"],
    href: PORTFOLIO_URLS.activeDirectory,
    linkLabel: "Lire la fiche du lab Active Directory",
  },
  homelab: {
    title: "Un homelab Proxmox et Docker",
    text: "OPNsense en pare-feu, des VLAN pour séparer les réseaux, et des services que j'héberge moi-même.",
    tags: ["Proxmox", "Docker", "OPNsense", "VLAN"],
    href: PORTFOLIO_URLS.homelab,
    linkLabel: "Lire la fiche du homelab Proxmox",
  },
  appkite: {
    title: "AppKite",
    text: "Une app macOS qui vit dans la barre de menus, écrite en Swift.",
    tags: ["Swift", "macOS"],
    href: PORTFOLIO_URLS.appkite,
    linkLabel: "Découvrir AppKite sur le portfolio",
  },
} as const;

export const PORTFOLIO_NAV_LINKS = [
  { label: "Portfolio v1", href: PORTFOLIO_URLS.home },
  { label: "Projets", href: PORTFOLIO_URLS.projects },
  { label: "Veille technologique", href: PORTFOLIO_URLS.veille },
  { label: "CV (PDF)", href: PORTFOLIO_URLS.cv },
  { label: "Mentions légales", href: PORTFOLIO_URLS.legal },
] as const;

export const CONTACT_LINKS = [
  { label: "Page contact", href: PORTFOLIO_URLS.contact },
  { label: "E-mail", href: `mailto:${SITE_IDENTITY.email}` },
  { label: "LinkedIn", href: SITE_IDENTITY.linkedin },
  { label: "GitHub", href: SITE_IDENTITY.github },
] as const;
