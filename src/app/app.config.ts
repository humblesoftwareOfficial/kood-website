import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { PreloadAllModules, provideRouter, withInMemoryScrolling, withPreloading } from '@angular/router';
import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      // Défilement vers les ancres (#gamme…) et retour en haut à chaque changement de page
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Les autres pages sont téléchargées en arrière-plan dès que la première est affichée :
      // le changement de page est ensuite immédiat
      withPreloading(PreloadAllModules),
    ),
    provideClientHydration(),
  ],
};
