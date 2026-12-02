import { Component, DestroyRef, DOCUMENT, ElementRef, afterNextRender, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FLAVORS } from '../../data/flavors';
import { ProCta } from '../../sections/pro-cta/pro-cta';
import { Seo } from '../../shared/seo';
import { SiteNav } from '../../shared/site-nav/site-nav';

@Component({
  selector: 'app-produits',
  imports: [SiteNav, RouterLink, ProCta],
  templateUrl: './produits.html',
  styleUrl: './produits.scss',
})
export class Produits {
  protected readonly flavors = FLAVORS;

  // TODO : formats réels par saveur, à fournir par KOOD.
  protected readonly formats = ['[FORMAT 1]', '[FORMAT 2]'];

  /** Animations d'entrée actives (navigateur uniquement, hors « mouvement réduit ») */
  protected readonly animated = signal(false);
  /** Saveurs dont le panneau est à l'écran : leur pot est « tombé » en place */
  protected readonly shown = signal<ReadonlySet<string>>(new Set());
  /** Saveur au centre de l'écran, pour les points de navigation */
  protected readonly active = signal(FLAVORS[0].id);

  constructor() {
    inject(Seo).set({
      path: '/produits',
      title: 'Nos glaces — Toutes les saveurs MILKY',
      description:
        'Fraise, vanille, chocolat, bouye, bissap, fraise-banane : découvrez toutes les saveurs de crèmes glacées et de yaourts glacés MILKY.',
    });

    const host: ElementRef<HTMLElement> = inject(ElementRef);
    const root = inject(DOCUMENT).documentElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      // Défilement « page par page » : activé seulement sur cette page (voir styles.scss)
      root.classList.add('snap');

      const panels = host.nativeElement.querySelectorAll<HTMLElement>('.panel');
      const update = (id: string, visible: boolean) => {
        const next = new Set(this.shown());
        visible ? next.add(id) : next.delete(id);
        this.shown.set(next);
      };

      // Un panneau qui atteint le milieu de l'écran : son pot entre en scène
      const enter = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              update(e.target.id, true);
              this.active.set(e.target.id);
            }
          }
        },
        { rootMargin: '-45% 0px -45% 0px' },
      );

      // Un panneau entièrement sorti de l'écran : l'animation se rejouera au retour
      let first = true;
      const leave = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) {
            update(e.target.id, false);
          } else if (first) {
            update(e.target.id, true); // déjà visible au chargement : pas d'attente
          }
        }
        first = false;
      });

      panels.forEach((p) => {
        enter.observe(p);
        leave.observe(p);
      });
      this.animated.set(!matchMedia('(prefers-reduced-motion: reduce)').matches);

      destroyRef.onDestroy(() => {
        enter.disconnect();
        leave.disconnect();
        root.classList.remove('snap');
      });
    });
  }
}
