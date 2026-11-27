# MIJO

Landing page MIJO : des sauces mijotées trois heures, surgelées en palets.
Next.js (App Router) déployé sur Vercel, catalogue et commandes dans Supabase.

| Route | Page |
| ----- | ---- |
| `/`   | Version playful, la base de travail |
| `/v1` | Première version, plus sobre |

Les deux pages reprennent à l’identique les maquettes HTML d’origine
(`index.html` et `v1/index.html`). Le bouton « Hypothèses visibles » en bas à
droite affiche ou masque les chiffres et allégations encore à valider.

## Démarrer

```bash
npm install
npm run dev
```

Le site tourne sans aucune variable d’environnement : il utilise alors le
catalogue de secours (`lib/catalog/fallback.ts`) et le bouton « Commander »
affiche « Maquette : le paiement n’est pas encore branché. ».

Pour brancher Supabase, copier `.env.example` en `.env.local` et le remplir
(voir plus bas).

## Organisation

```
app/
  (playful)/layout.tsx, page.tsx   layout racine et page de /
  (v1)/layout.tsx, v1/page.tsx     layout racine et page de /v1
  actions/box.ts                   Server Action : enregistre une box composée
  global-not-found.tsx             404 commune aux deux layouts
  fonts.ts                         Bricolage Grotesque (next/font)
components/
  playful/  v1/                    sections de chaque version
  box/use-box-composer.ts          logique du composeur de box, partagée
  hyp.tsx  hyp-toggle.tsx          pastilles « hyp. » et bouton d’affichage
lib/
  catalog/                         types, catalogue de secours, lecture Supabase en cache
  supabase/                        clients (public, serveur, navigateur, admin) et types
  images.ts                        photos, importées pour next/image
styles/playful.css  styles/v1.css  CSS d’origine, une feuille par version
assets/images/                     photos (plats, palets HD, scènes)
supabase/                          config CLI et migrations
```

Chaque version a son propre layout racine : leurs feuilles de style ne se
mélangent jamais.

## Supabase

### Schéma

`supabase/migrations/` crée :

- `sauces` et `plans` (les box) : le catalogue, lisible par tous via RLS ;
- `orders` et `order_items` : les box commandées, sans aucune policy, donc
  accessibles seulement avec la clé secrète ;
- `create_draft_order(plan, items, source)` : vérifie la composition et
  enregistre la commande en une transaction. Le prix vient de `plans`, jamais du
  navigateur. Seul le rôle `service_role` peut l’appeler.

La seconde migration insère le catalogue de lancement (6 sauces, 3 box). Elle
est idempotente : modifier les prix là, ou directement dans le dashboard.

### Brancher un projet Supabase

1. Créer un projet sur [supabase.com](https://supabase.com) (région Paris,
   `eu-west-3`, conseillée).
2. Appliquer les migrations :

   ```bash
   npx supabase login
   npx supabase link --project-ref <ref-du-projet>
   npm run db:push
   ```

3. Renseigner `.env.local` avec l’URL, la clé publishable et la clé secrète
   (Project Settings › API).
4. Après chaque nouvelle migration : `npm run db:types`.

### En local (Docker requis)

```bash
npm run db:start     # Postgres, API et Studio sur 127.0.0.1:54321-54323
npx supabase status  # affiche l’URL et les clés à mettre dans .env.local
npm run db:reset     # rejoue migrations et seed
```

### Cache

Le catalogue est lu au build et mis en cache (`"use cache"`, profil `hours`) :
les pages sont statiques et une modification dans Supabase apparaît en moins
d’une heure, ou tout de suite avec un nouveau déploiement.

## Vercel

1. Importer le dépôt GitHub dans Vercel : Next.js est détecté, aucun
   `vercel.json` n’est nécessaire.
2. Ajouter les variables d’environnement de `.env.example` (ou installer
   l’intégration Supabase depuis le Marketplace Vercel, qui les crée ; les noms
   `ANON_KEY` / `SERVICE_ROLE_KEY` sont aussi acceptés).
3. Appliquer les migrations **avant** de déployer avec ces variables : le build
   lit le catalogue et échoue avec un message explicite si les tables manquent.
4. Conseillé : placer les fonctions dans la même région que la base
   (Settings › Functions, `cdg1` pour Paris).

## Différences avec les maquettes HTML

- Le second bandeau défilant (noms des sauces) de la version playful
  s’affichait en pastille de 30 px : la règle `.y` des ✓ du comparatif
  l’écrasait. Elle est maintenant limitée au tableau.
- Les maquettes n’avaient pas de doctype (rendu en mode quirks). Le site est en
  mode standard : quelques pixels d’écart dans la hauteur des tableaux.
- Images servies par `next/image` (formats modernes, tailles adaptées) au lieu
  d’être intégrées en base64 ; les photos de palets utilisent les versions HD.
- « Commander » enregistre la box (statut `draft`) quand Supabase est branché et
  renvoie une référence. Le paiement n’est pas encore branché.

## À faire avant une mise en ligne publique

- Brancher le paiement (Stripe, par exemple) sur `orders`.
- Protéger l’enregistrement des box contre l’abus (rate limit, Turnstile) : il
  est anonyme.
- Lever les hypothèses marquées « hyp. » et retirer le bouton qui les affiche.
