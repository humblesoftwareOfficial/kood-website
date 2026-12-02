import { Component, inject } from '@angular/core';
import { Hero } from '../../sections/hero/hero';
import { Gamme } from '../../sections/gamme/gamme';
import { Bouye } from '../../sections/bouye/bouye';
import { Qualite } from '../../sections/qualite/qualite';
import { Histoire } from '../../sections/histoire/histoire';
import { ProCta } from '../../sections/pro-cta/pro-cta';
import { Seo } from '../../shared/seo';

@Component({
  selector: 'app-home',
  imports: [Hero, Gamme, Bouye, Qualite, Histoire, ProCta],
  templateUrl: './home.html',
})
export class Home {
  constructor() {
    inject(Seo).set({
      path: '/',
      title: 'MILKY — Crèmes glacées et yaourts glacés du Sénégal',
      description:
        'MILKY, la marque de crèmes glacées et de yaourts glacés de KOOD, fabriqués au Sénégal : fraise, vanille, chocolat, bouye, bissap.',
    });
  }
}
