# milky-web

Site vitrine de MILKY (KOOD) — Angular, pages pré-rendues en HTML statique.

## Développement

```bash
npm install
npm start        # http://localhost:4200
npm run build    # sortie : dist/milky-web/browser
```

## Déploiement Netlify

`netlify.toml` contient déjà la commande de build, le dossier publié et la redirection de secours.
`npm run build` lance d'abord `scripts/seo.mjs`, qui génère `sitemap.xml`, `robots.txt` et l'adresse du site
(variable `URL` de Netlify) utilisée par les balises de partage.

Nouvelle page : l'ajouter dans `app.routes.ts`, `app.routes.server.ts` et `scripts/seo.mjs`.
Il suffit de connecter le dépôt Git dans Netlify (ou `netlify deploy --prod`).

Le formulaire « Devenir revendeur » utilise Netlify Forms : activer la détection des
formulaires dans Netlify (Forms > Enable form detection), les demandes arrivent dans l'onglet Forms.

## À compléter

- `src/app/data/site.ts` : numéro WhatsApp (à confirmer).
- `src/app/data/flavors.ts` : saveurs réelles de la gamme.
- `public/` : photos produits détourées, portraits des fondateurs, logos partenaires, favicon.
- Textes entre crochets dans la section bouye.
