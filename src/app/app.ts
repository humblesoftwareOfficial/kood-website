import { Component } from '@angular/core';
import { Hero } from './sections/hero/hero';
import { Gamme } from './sections/gamme/gamme';
import { Bouye } from './sections/bouye/bouye';
import { Histoire } from './sections/histoire/histoire';
import { Revendeur } from './sections/revendeur/revendeur';
import { Footer } from './sections/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Hero, Gamme, Bouye, Histoire, Revendeur, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
