// Every fact on the page, sourced from the live portfolio (src/lib/profile.ts and the
// project write-ups in ~/Developer/portfolio). Nothing here is invented: the v2 has no
// announced date and its content is not described.

export const SITE_IDENTITY = {
  name: "Yanis HARRAT",
  role: "Technicien systèmes et réseaux",
  email: "yanis@yanis-harrat.com",
  linkedin: "https://www.linkedin.com/in/yanis-harrat/",
  github: "https://github.com/yanix2445",
  v1: "https://yanis-harrat.com",
  v1Label: "yanis-harrat.com",
  v1Since: "17 novembre 2026",
} as const;

export const CONTACT_LINKS = [
  { label: "E-mail", href: `mailto:${SITE_IDENTITY.email}` },
  { label: "LinkedIn", href: SITE_IDENTITY.linkedin },
  { label: "GitHub", href: SITE_IDENTITY.github },
] as const;
