# milky-web

Site vitrine de MILKY (KOOD) — Angular, monopage.

## Développement

```bash
npm install
npm start        # http://localhost:4200
npm run build    # sortie : dist/milky-web/browser
```

## Déploiement Netlify

`netlify.toml` contient déjà la commande de build, le dossier publié et la redirection SPA.
Il suffit de connecter le dépôt Git dans Netlify (ou `netlify deploy --prod`).

Le formulaire « Devenir revendeur » utilise Netlify Forms : activer la détection des
formulaires dans Netlify (Forms > Enable form detection), les demandes arrivent dans l'onglet Forms.

## À compléter

- `src/app/data/site.ts` : numéro WhatsApp (à confirmer).
- `src/app/data/flavors.ts` : saveurs réelles de la gamme.
- `public/` : photos produits détourées, portraits des fondateurs, logos partenaires, favicon.
- Textes entre crochets dans la section bouye.
