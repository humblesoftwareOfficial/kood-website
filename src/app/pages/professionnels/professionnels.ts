import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FLAVORS } from '../../data/flavors';
import { Revendeur } from '../../sections/revendeur/revendeur';
import { Seo } from '../../shared/seo';
import { SiteNav } from '../../shared/site-nav/site-nav';

@Component({
  selector: 'app-professionnels',
  imports: [SiteNav, Revendeur, RouterLink],
  templateUrl: './professionnels.html',
  styleUrl: './professionnels.scss',
})
export class Professionnels {
  protected readonly flavors = FLAVORS;

  constructor() {
    inject(Seo).set({
      path: '/professionnels',
      title: 'Devenir revendeur MILKY — Espace professionnels',
      description:
        'Boutiques, supérettes, restaurants, kiosques : distribuez les crèmes glacées et yaourts glacés MILKY dans votre commerce.',
    });
  }

  // TODO : contenus à fournir par KOOD (offre revendeurs).
  protected readonly benefits = [
    { title: '[AVANTAGE 1]', text: '[EX. MARGE REVENDEUR — À COMPLÉTER]' },
    { title: '[AVANTAGE 2]', text: '[EX. LIVRAISON RÉGULIÈRE — À COMPLÉTER]' },
    { title: '[AVANTAGE 3]', text: '[EX. MATÉRIEL OU SUPPORTS FOURNIS — À COMPLÉTER]' },
  ];

  protected readonly formats = ['[FORMAT 1]', '[FORMAT 2]', '[FORMAT 3]'];

  protected readonly steps = [
    { title: 'Vous nous contactez', text: 'Par le formulaire ci-dessous ou sur WhatsApp.' },
    { title: 'On vous rappelle', text: '[DÉLAI ET DÉROULÉ DU PREMIER ÉCHANGE — À COMPLÉTER]' },
    { title: 'Première commande', text: '[MINIMUM DE COMMANDE, ZONES LIVRÉES, PAIEMENT — À COMPLÉTER]' },
  ];
}
