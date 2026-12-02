import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE } from '../../data/site';
import { Seo } from '../../shared/seo';
import { SiteNav } from '../../shared/site-nav/site-nav';

@Component({
  selector: 'app-mentions-legales',
  imports: [SiteNav, RouterLink],
  templateUrl: './mentions-legales.html',
  styleUrl: './mentions-legales.scss',
})
export class MentionsLegales {
  protected readonly site = SITE;

  constructor() {
    inject(Seo).set({
      path: '/mentions-legales',
      title: 'Mentions légales — MILKY',
      description: 'Éditeur, hébergeur, propriété intellectuelle et données personnelles du site MILKY, édité par KOOD.',
    });
  }
}
