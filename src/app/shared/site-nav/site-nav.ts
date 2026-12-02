import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Barre de navigation, posée sur le bandeau rouge de chaque page. */
@Component({
  selector: 'app-site-nav',
  imports: [RouterLink],
  templateUrl: './site-nav.html',
  styleUrl: './site-nav.scss',
})
export class SiteNav {
  /** Menu déplié (petits écrans uniquement) */
  protected readonly open = signal(false);

  protected toggle(): void {
    this.open.update((v) => !v);
  }

  protected close(): void {
    this.open.set(false);
  }
}
