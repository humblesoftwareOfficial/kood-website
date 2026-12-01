import { Component } from '@angular/core';

@Component({
  selector: 'app-bouye',
  templateUrl: './bouye.html',
  styleUrl: './bouye.scss',
})
export class Bouye {
  protected readonly steps = [
    { title: 'Le fruit', text: 'Le pain de singe, récolté sur le baobab. [ORIGINE DU BOUYE À PRÉCISER]' },
    { title: 'La recette', text: '[COMMENT KOOD TRAVAILLE LE BOUYE — À COMPLÉTER]' },
    { title: 'Le pot', text: 'En crème glacée ou en yaourt glacé, prêt à déguster.' },
  ];
}
