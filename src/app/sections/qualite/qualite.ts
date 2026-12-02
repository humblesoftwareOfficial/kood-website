import { Component } from '@angular/core';

@Component({
  selector: 'app-qualite',
  templateUrl: './qualite.html',
  styleUrl: './qualite.scss',
})
export class Qualite {
  // TODO : contenus à fournir et à valider par KOOD (aucune affirmation qualité inventée).
  protected readonly steps = [
    { title: 'Les ingrédients', text: '[ORIGINE DU LAIT ET DES FRUITS — À COMPLÉTER]' },
    { title: 'La préparation', text: '[ÉTAPES DE FABRICATION — À COMPLÉTER]' },
    { title: 'Le contrôle', text: '[CONTRÔLES QUALITÉ ET HYGIÈNE — À COMPLÉTER]' },
    { title: 'Le froid', text: '[CHAÎNE DU FROID JUSQU’AU POINT DE VENTE — À COMPLÉTER]' },
  ];

  protected readonly commitments = ['[ENGAGEMENT 1]', '[ENGAGEMENT 2]', '[CERTIFICATION ÉVENTUELLE]'];
}
