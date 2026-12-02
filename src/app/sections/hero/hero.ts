import { Component, computed, signal } from '@angular/core';
import { FLAVORS } from '../../data/flavors';
import { SiteNav } from '../../shared/site-nav/site-nav';

@Component({
  selector: 'app-hero',
  imports: [SiteNav],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  /** Saveurs proposées dans le sélecteur (les cinq premières) */
  protected readonly flavors = FLAVORS.slice(0, 5);
  protected readonly pickedId = signal(this.flavors[0].id);
  protected readonly picked = computed(
    () => this.flavors.find((f) => f.id === this.pickedId()) ?? this.flavors[0],
  );

  protected pick(id: string): void {
    this.pickedId.set(id);
  }
}
