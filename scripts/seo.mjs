// Génère, avant chaque build, les fichiers qui dépendent de l'adresse du site :
// sitemap.xml, robots.txt et la constante SITE_URL utilisée par les balises de partage.
// Sur Netlify, l'adresse vient de la variable d'environnement URL (domaine principal du site).
import { writeFileSync } from 'node:fs';

const siteUrl = (process.env.URL || 'http://localhost:4200').replace(/\/$/, '');
const routes = ['/', '/produits', '/professionnels', '/contact', '/mentions-legales', '/confidentialite'];
const today = new Date().toISOString().slice(0, 10);

writeFileSync(
  'src/app/data/site-url.ts',
  `// Fichier généré par scripts/seo.mjs — ne pas modifier à la main.\nexport const SITE_URL = '${siteUrl}';\n`,
);

writeFileSync(
  'public/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    routes.map((r) => `  <url><loc>${siteUrl}${r}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`,
);

writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`[seo] sitemap, robots et SITE_URL générés pour ${siteUrl}`);
