import { FEATURED_PROJECTS, PORTFOLIO_URLS, SITE_IDENTITY } from "@/brand/site-identity";

export const dynamic = "force-static";

const LLMS_FULL_TXT = `# ${SITE_IDENTITY.name} — Documentation complète de la liste d'invités v2

URL canonique de cette page : ${SITE_IDENTITY.waitlistUrl}
Portfolio principal en ligne (v1) : ${PORTFOLIO_URLS.home}
Dernière mise à jour : 2026-11-28

## Résumé

${SITE_IDENTITY.name} est ${SITE_IDENTITY.role.toLowerCase()} à ${SITE_IDENTITY.location}. Il prépare actuellement la deuxième version (v2) de son portfolio professionnel tout en maintenant la première version en ligne sur ${PORTFOLIO_URLS.home} depuis le 17 novembre 2026.

## Recherche d'alternance (septembre 2027)

- Formation visée : BTS SIO option SISR (Solutions d'Infrastructure, Systèmes et Réseaux) à l'AURLOM.
- Rythme : 3 jours en entreprise, 2 jours à l'école, sur deux ans.
- Localisation : Paris et Île-de-France.
- CV complet (PDF) : ${PORTFOLIO_URLS.cv}
- Page de contact : ${PORTFOLIO_URLS.contact}
- E-mail direct : ${SITE_IDENTITY.email}

## Projets techniques au programme

### 1. ${FEATURED_PROJECTS.activeDirectory.title}
- Résumé : ${FEATURED_PROJECTS.activeDirectory.text}
- Technologies : ${FEATURED_PROJECTS.activeDirectory.tags.join(", ")}
- Étude complète : ${FEATURED_PROJECTS.activeDirectory.href}

### 2. ${FEATURED_PROJECTS.homelab.title}
- Résumé : ${FEATURED_PROJECTS.homelab.text}
- Technologies : ${FEATURED_PROJECTS.homelab.tags.join(", ")}
- Étude complète : ${FEATURED_PROJECTS.homelab.href}

### 3. ${FEATURED_PROJECTS.appkite.title}
- Résumé : ${FEATURED_PROJECTS.appkite.text}
- Technologies : ${FEATURED_PROJECTS.appkite.tags.join(", ")}
- Étude complète : ${FEATURED_PROJECTS.appkite.href}

Index complet des réalisations : ${PORTFOLIO_URLS.projects}

## Veille technologique publiée sur yanis-harrat.com

- Présentation de la veille : ${PORTFOLIO_URLS.veille}
- Article — L'IA copilote de dépannage dans un homelab : ${PORTFOLIO_URLS.veilleDepannage}
- Article — L'IA comme copilote du technicien informatique : ${PORTFOLIO_URLS.veilleTechnicien}

## Fonctionnement de la liste d'invités v2

1. Le visiteur saisit son adresse e-mail sur ${SITE_IDENTITY.waitlistUrl}/#signup.
2. La v2 n'a pas de date d'ouverture annoncée : elle ouvrira lorsqu'elle sera terminée.
3. Le jour de l'ouverture, un unique e-mail est envoyé avec le lien de la v2 et un lien de désinscription en un clic.
4. Les adresses sont stockées chez Resend uniquement pour cet envoi et supprimées sur simple demande à ${SITE_IDENTITY.email}.

## Liens officiels

- Portfolio v1 : ${PORTFOLIO_URLS.home}
- Liste d'invités v2 : ${SITE_IDENTITY.waitlistUrl}
- LinkedIn : ${SITE_IDENTITY.linkedin}
- GitHub : ${SITE_IDENTITY.github}
- Mentions légales : ${PORTFOLIO_URLS.legal}
`;

export function GET() {
  return new Response(LLMS_FULL_TXT, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}
