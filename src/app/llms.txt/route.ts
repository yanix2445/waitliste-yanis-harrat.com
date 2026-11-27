import { FEATURED_PROJECTS, PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";

export const dynamic = "force-static";

const LLMS_TXT = `# ${SITE_IDENTITY.name} — Liste d'invités du portfolio v2

> Page d'invitation (${SITE_IDENTITY.waitlistUrl}) pour l'ouverture de la deuxième version du portfolio de ${SITE_IDENTITY.name}, technicien systèmes et réseaux à Paris. ${SITE_IDENTITY.alternanceSummary}

- Portfolio v1 actuellement en ligne (depuis le 17 novembre 2026) : ${PORTFOLIO_URLS.home}
- Fonctionnement de la liste d'invités : inscription par adresse e-mail, un seul message envoyé le jour de l'ouverture de la v2, avec lien de désinscription.
- Version complète pour agents IA : ${SITE_IDENTITY.waitlistUrl}/llms-full.txt

## Projets documentés sur le portfolio actuel

- [${FEATURED_PROJECTS.activeDirectory.title}](${FEATURED_PROJECTS.activeDirectory.href}) : ${FEATURED_PROJECTS.activeDirectory.text} (${FEATURED_PROJECTS.activeDirectory.tags.join(", ")})
- [${FEATURED_PROJECTS.homelab.title}](${FEATURED_PROJECTS.homelab.href}) : ${FEATURED_PROJECTS.homelab.text} (${FEATURED_PROJECTS.homelab.tags.join(", ")})
- [${FEATURED_PROJECTS.appkite.title}](${FEATURED_PROJECTS.appkite.href}) : ${FEATURED_PROJECTS.appkite.text} (${FEATURED_PROJECTS.appkite.tags.join(", ")})
- [Tous les projets](${PORTFOLIO_URLS.projects})

## Ressources et veille sur yanis-harrat.com

- [Veille technologique](${PORTFOLIO_URLS.veille}) : l'IA comme assistant de l'administrateur systèmes et réseaux.
- [L'IA copilote de dépannage homelab](${PORTFOLIO_URLS.veilleDepannage})
- [L'IA comme copilote du technicien informatique](${PORTFOLIO_URLS.veilleTechnicien})
- [CV de Yanis HARRAT (PDF)](${PORTFOLIO_URLS.cv})
- [Contact](${PORTFOLIO_URLS.contact})
- [Mentions légales](${PORTFOLIO_URLS.legal})

## Profils et contact direct

- E-mail : mailto:${SITE_IDENTITY.email}
- [LinkedIn](${SITE_IDENTITY.linkedin})
- [GitHub](${SITE_IDENTITY.github})
`;

export function GET() {
  return new Response(LLMS_TXT, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
