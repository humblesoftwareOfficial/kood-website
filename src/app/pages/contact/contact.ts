import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { SITE } from '../../data/site';
import { Seo } from '../../shared/seo';
import { SiteNav } from '../../shared/site-nav/site-nav';

type Status = 'idle' | 'sending' | 'sent' | 'error';

@Component({
  selector: 'app-contact',
  imports: [SiteNav, FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  protected readonly site = SITE;
  /** Adresse de la carte Google : valeur fixe de site.ts, donc sûre à intégrer dans une iframe */
  protected readonly mapUrl = inject(DomSanitizer).bypassSecurityTrustResourceUrl(SITE.mapsEmbedUrl);
  protected readonly whatsappUrl = SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}` : null;
  protected readonly subjects = ['Question sur un produit', 'Presse', 'Partenariat', 'Autre'];
  protected readonly status = signal<Status>('idle');

  protected model = { nom: '', coordonnees: '', sujet: this.subjects[0], message: '' };

  constructor() {
    inject(Seo).set({
      path: '/contact',
      title: 'Contact — MILKY',
      description:
        'Contactez KOOD, fabricant des glaces MILKY à Dakar : WhatsApp, téléphone, e-mail, adresse et formulaire de contact.',
    });
  }

  /** Envoi vers Netlify Forms (formulaire « contact » déclaré dans index.html). */
  protected async submit(): Promise<void> {
    if (this.status() === 'sending') {
      return;
    }
    this.status.set('sending');
    try {
      const body = new URLSearchParams({ 'form-name': 'contact', ...this.model });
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
