import { Component } from '@angular/core';

@Component({
  selector: 'app-histoire',
  templateUrl: './histoire.html',
  styleUrl: './histoire.scss',
})
export class Histoire {
  // Contenus issus de la fiche investisseur I&P : à faire valider par KOOD.
  protected readonly timeline = [
    { date: '2015', text: 'Après dix ans aux États-Unis, Diadji Ka et Ngoné Thiaw rentrent au Sénégal pour entreprendre.' },
    { date: '2016', text: 'Monsieur Diadji Ka et son épouse Ngoné Thiaw créent KOOD, une jeune société sénégalaise.' },
    { date: 'Déc. 2017', text: 'La production démarre : les premières glaces MILKY sortent de l’atelier.' },
    { date: '2019', text: 'Teranga Capital et Investisseurs & Partenaires entrent au capital pour accompagner la croissance de KOOD.' },
    { date: 'Aujourd’hui', text: 'Crèmes glacées et yaourts glacés MILKY sont vendus dans différentes régions du Sénégal.' },
  ];

  protected readonly founders = [
    {
      name: 'Diadji Ka',
      role: 'Gérant de KOOD',
      bio: 'Diplômé en systèmes d’information de Cal Poly Pomona, en Californie, il travaille dix ans aux États-Unis avant de rentrer au Sénégal en 2015. Il coordonne aujourd’hui les activités de KOOD.',
    },
    {
      name: 'Ngoné Thiaw',
      role: 'Nouveaux produits',
      bio: 'Titulaire d’un master en audit financier, elle dirige la production pendant les premiers mois de KOOD. Elle est aujourd’hui en charge du développement des nouveaux produits.',
    },
  ];

  protected readonly partners = [
    { name: 'Teranga Capital', logo: 'partenaires/teranga-capital.webp', width: 318, height: 159 },
    { name: 'Investisseurs & Partenaires', logo: 'partenaires/investisseurs-et-partenaires.webp', width: 640, height: 282 },
    {
      name: 'I&P Accélération au Sahel, avec l’Union européenne',
      logo: 'partenaires/ip-acceleration-sahel-ue.webp',
      width: 640,
      height: 202,
    },
  ];
}
