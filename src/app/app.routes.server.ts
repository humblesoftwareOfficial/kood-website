import { RenderMode, ServerRoute } from '@angular/ssr';

// Toutes les pages sont générées en HTML statique au moment du build.
export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'produits', renderMode: RenderMode.Prerender },
  { path: 'professionnels', renderMode: RenderMode.Prerender },
  { path: 'contact', renderMode: RenderMode.Prerender },
  { path: 'mentions-legales', renderMode: RenderMode.Prerender },
  { path: 'confidentialite', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Client },
];
