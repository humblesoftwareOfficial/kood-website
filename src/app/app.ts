import { Component, DOCUMENT, inject } from '@angular/core';
import { NavigationEnd, NavigationStart, Router, RouterOutlet, Scroll } from '@angular/router';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  constructor() {
    // Le défilement doux (styles.scss) est agréable pour les ancres d'une même page,
    // mais il retarde l'affichage quand on change de page : la nouvelle page « remonte »
    // lentement jusqu'en haut. On le coupe donc le temps d'un changement de page.
    const root = inject(DOCUMENT).documentElement;
    let currentPath: string | null = null;
    const pathOf = (url: string) => url.split(/[?#]/)[0];

    inject(Router).events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        if (currentPath !== null && pathOf(event.url) !== currentPath) {
          root.classList.add('instant-scroll');
        }
      } else if (event instanceof NavigationEnd) {
        currentPath = pathOf(event.urlAfterRedirects);
      } else if (event instanceof Scroll && typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(() => root.classList.remove('instant-scroll'));
      }
    });
  }
}
