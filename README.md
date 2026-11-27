# Liste d’invités du portfolio v2

Cette page présente les projets de Yanis HARRAT et recueille les adresses des personnes qui souhaitent recevoir l’e-mail d’ouverture. L’inscription ajoute l’adresse à un segment Resend. L’e-mail sera envoyé le jour de l’ouverture.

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
| Le nom, l’adresse de contact et les liens du portfolio | [`brand/site-identity.ts`](src/brand/site-identity.ts) |
| Les primitives shadcn/ui et les couleurs communes | [`components/ui`](src/components/ui), [`app/globals.css`](src/app/globals.css) |

`src/app` contient les points d’entrée Next.js. La route `/` affiche la fonctionnalité `invitation`, qui place les deux formulaires de `waitlist` dans la page. La route `POST /api/waitlist` appelle le gestionnaire de `waitlist`. Sans JavaScript, ce gestionnaire redirige vers `/signup/[status]`, qui affiche le résultat de la même fonctionnalité. Les tests sont rangés avec `waitlist`.

Pour la mise en page et les états, les composants utilisent Tailwind CSS. Les deux fichiers `*.module.css` portent les formes et les animations spécifiques au tapis et au ticket. Les primitives shadcn/ui reposent sur Base UI et sont configurées dans [`components.json`](components.json).

## Fichiers à la racine

- `package.json` liste les dépendances et les commandes. `pnpm-lock.yaml` fixe leurs versions et `pnpm-workspace.yaml` configure leur installation.
- `next.config.ts` configure le raccourci vers le formulaire. `postcss.config.mjs` active Tailwind et `tsconfig.json` configure TypeScript.
- `eslint.config.mjs` configure le lint, `vitest.config.mts` les tests et `AGENTS.md` les consignes de travail.
- `node_modules` contient les dépendances installées et `.next` les fichiers générés par Next.js. Git ignore ces deux dossiers.

## Lancer et vérifier

Installez les dépendances avec `pnpm install --frozen-lockfile`. Lancez ensuite le serveur du projet avec Portly et ouvrez [localhost:3500](http://localhost:3500).

```sh
portly status
portly start v2-waitlist-yanis-harrat/dev
job_id="$(portly temp 'pnpm lint && pnpm test && pnpm build' --path "$PWD" --timeout 30m)"
portly wait "$job_id"
```

## URL du site

| URL | Usage |
| --- | --- |
| `/` | Page d’invitation |
| `/signup` | Raccourci vers le formulaire `/#signup` |
| `POST /api/waitlist` | Inscription, via JavaScript ou envoi du formulaire HTML |
| `/signup/confirmed` | Inscription confirmée |
| `/signup/email-required` | Adresse manquante |
| `/signup/invalid-email` | Adresse invalide |
| `/signup/email-unsubscribed` | Adresse déjà désinscrite |
| `/signup/too-many-attempts` | Trop de tentatives |
| `/signup/unavailable` | Inscriptions indisponibles |
| `/signup/request-rejected` | Demande refusée |
| `/signup/confirmation-failed` | Inscription impossible à confirmer |
| `/icon.png`, `/apple-icon.png` | Icônes du site |

Les ancres de la page sont `#top`, `#signup`, `#email-hero`, `#projects`, `#how-it-works`, `#host`, `#join-waitlist` et `#email-door`.

Les liens externes et l’adresse de contact sont définis dans [`site-identity.ts`](src/brand/site-identity.ts).

## Production

La [page publique](https://v2-waitlist-yanis-harrat.vercel.app/) est déployée dans le [projet Vercel v2-waitlist-yanis-harrat](https://vercel.com/yanis-harrat/v2-waitlist-yanis-harrat). Les inscriptions de cette version sont enregistrées dans le segment Resend **Lancement Portfolio v2**.

## Resend

Renseignez `RESEND_API_KEY` et `RESEND_WAITLIST_SEGMENT_ID` comme indiqué dans [`.env.example`](.env.example). En local, utilisez `.env.local`. En production, configurez les deux variables dans l’environnement serveur de l’hébergeur. Sans elles, le formulaire indique que les inscriptions sont fermées.

Le jour de l’ouverture, préparez l’envoi dans Resend avec le segment de la liste d’invités, un domaine expéditeur vérifié et un lien de désinscription. [Documentation des Broadcasts Resend](https://resend.com/docs/dashboard/broadcasts/introduction)
