import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

/** Bloc court de l'accueil qui renvoie vers la page professionnels. */
@Component({
  selector: 'app-pro-cta',
  imports: [RouterLink],
  templateUrl: './pro-cta.html',
  styleUrl: './pro-cta.scss',
})
export class ProCta {}
