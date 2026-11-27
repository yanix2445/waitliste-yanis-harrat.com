# Liste d’invités du portfolio v2

Cette page présente les projets de Yanis HARRAT, relie le sous-domaine de pré-ouverture au portfolio principal [`yanis-harrat.com`](https://yanis-harrat.com) et recueille les adresses des personnes qui souhaitent recevoir l’e-mail d’ouverture de la v2. L’inscription ajoute l’adresse à un segment Resend. L’e-mail sera envoyé le jour de l’ouverture.

## Où modifier le code

| Je veux modifier… | Fichier ou dossier |
| --- | --- |
| Les textes et les sections de la page | [`features/invitation/sections`](src/features/invitation/sections) |
| Le tapis qui se déroule au défilement | [`features/invitation/carpet`](src/features/invitation/carpet) |
| Les champs, le ticket ou les messages d’inscription | [`features/waitlist/form`](src/features/waitlist/form) |
| La validation de l’adresse e-mail | [`features/waitlist/validate-email.ts`](src/features/waitlist/validate-email.ts) |
| Les réponses d’inscription et leurs textes | [`features/waitlist/signup-outcome.ts`](src/features/waitlist/signup-outcome.ts) |
| Les URL de résultat d’inscription | [`features/waitlist/signup-result-paths.ts`](src/features/waitlist/signup-result-paths.ts) |
| L’inscription côté serveur et l’intégration Resend | [`features/waitlist/server`](src/features/waitlist/server) |
| Le nom, les liens vers `yanis-harrat.com` et les projets | [`brand/site-identity.ts`](src/brand/site-identity.ts) |
| Les données structurées JSON-LD (Schema.org) | [`features/seo/waitlist-json-ld.tsx`](src/features/seo/waitlist-json-ld.tsx) |
| Les métadonnées SEO, Open Graph, `robots.txt`, `sitemap.xml`, `llms.txt` | [`app/`](src/app) |
| Les primitives shadcn/ui et les couleurs communes | [`components/ui`](src/components/ui), [`app/globals.css`](src/app/globals.css) |

`src/app` contient les points d’entrée Next.js. La route `/` affiche la fonctionnalité `invitation` accompagnée de son graphe JSON-LD (`WebSite`, `WebPage`, `Person`, `ItemList`). La route `POST /api/waitlist` appelle le gestionnaire de `waitlist`. Sans JavaScript, ce gestionnaire redirige vers `/signup/[status]`, qui affiche le résultat de la même fonctionnalité. Les tests sont rangés avec `waitlist`.

## URL du site

| URL | Usage |
| --- | --- |
| `/` | Page d’invitation (indexée, canonique) |
| `/signup` | Raccourci vers le formulaire `/#signup` |
| `POST /api/waitlist` | Inscription, via JavaScript ou envoi du formulaire HTML |
| `/signup/confirmed` et `/signup/[status]` | Pages de résultat sans JavaScript (`noindex, follow`) |
| `/robots.txt` | Règles d’exploration et référence au sitemap |
| `/sitemap.xml` | Sitemap XML canonique avec image Open Graph |
| `/manifest.webmanifest` | Manifeste Web App |
| `/opengraph-image`, `/twitter-image` | Carte sociale 1200×630 générée à la compilation |
| `/llms.txt`, `/llms-full.txt` | Contexte Markdown lisible par les moteurs et agents IA |
| `/icon.png`, `/apple-icon.png` | Icônes du site |

Les ancres de la page sont `#top`, `#signup`, `#email-hero`, `#projects`, `#how-it-works`, `#host`, `#join-waitlist` et `#email-door`.

## Production

La page publique [`waitlist.yanis-harrat.com`](https://waitlist.yanis-harrat.com) est déployée dans le [projet Vercel v2-waitlist-yanis-harrat](https://vercel.com/yanis-harrat/v2-waitlist-yanis-harrat), relié au dépôt GitHub [`yanix2445/waitliste-yanis-harrat.com`](https://github.com/yanix2445/waitliste-yanis-harrat.com). Les inscriptions sont enregistrées dans le segment Resend **Lancement Portfolio v2**.

## Resend

Renseignez `RESEND_API_KEY` et `RESEND_WAITLIST_SEGMENT_ID` comme indiqué dans [`.env.example`](.env.example). En local, utilisez `.env.local`. En production, configurez les deux variables dans l’environnement serveur de l’hébergeur. Sans elles, le formulaire indique que les inscriptions sont fermées.
