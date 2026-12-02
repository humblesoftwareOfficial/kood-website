import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FLAVORS } from '../../data/flavors';

type Kind = 'creme' | 'yaourt';

@Component({
  selector: 'app-gamme',
  imports: [RouterLink],
  templateUrl: './gamme.html',
  styleUrl: './gamme.scss',
})
export class Gamme {
  protected readonly flavors = FLAVORS;
  protected readonly kind = signal<Kind>('creme');
  protected readonly kindLabel = computed(() => (this.kind() === 'creme' ? 'Crème glacée' : 'Yaourt glacé'));

  protected show(kind: Kind): void {
    this.kind.set(kind);
  }
}
