import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

// Le titre et les balises de partage de chaque page sont posés par le service Seo.
// Penser à ajouter toute nouvelle page dans app.routes.server.ts et scripts/seo.mjs.
export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'produits',
    loadComponent: () => import('./pages/produits/produits').then((m) => m.Produits),
  },
  {
    path: 'professionnels',
    loadComponent: () => import('./pages/professionnels/professionnels').then((m) => m.Professionnels),
  },
  { path: '**', redirectTo: '' },
];
