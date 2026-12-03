import { Component, inject } from '@angular/core';
import { Seo } from '../../shared/seo';
import { SiteNav } from '../../shared/site-nav/site-nav';

@Component({
  selector: 'app-confidentialite',
  imports: [SiteNav],
  templateUrl: './confidentialite.html',
  styleUrl: './confidentialite.scss',
})
export class Confidentialite {
  constructor() {
    inject(Seo).set({
      path: '/confidentialite',
      title: 'Politique de confidentialité — KOOD SARL',
      description: "Politique de confidentialité de KOOD SARL : données traitées pour l'envoi des factures par WhatsApp.",
    });
  }
}
