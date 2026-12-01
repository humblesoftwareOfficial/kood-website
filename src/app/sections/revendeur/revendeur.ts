import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SITE } from '../../data/site';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-revendeur',
  imports: [FormsModule],
  templateUrl: './revendeur.html',
  styleUrl: './revendeur.scss',
})
export class Revendeur {
  protected readonly types = ['Boutique', 'Supérette', 'Restaurant', 'Autre'];
  protected readonly status = signal<Status>('idle');
  protected readonly whatsappUrl = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : null;

  protected model = { nom: '', tel: '', ville: '', type: this.types[0] };

  /** Envoi vers Netlify Forms (formulaire « revendeur » déclaré dans index.html). */
  protected async submit(): Promise<void> {
    if (this.status() === 'sending') {
      return;
    }
    this.status.set('sending');
    try {
      const body = new URLSearchParams({ 'form-name': 'revendeur', ...this.model });
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body.toString(),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      this.status.set('sent');
    } catch {
      this.status.set('error');
    }
  }
}
