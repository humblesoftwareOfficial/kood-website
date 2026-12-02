import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { SITE_URL } from '../data/site-url';

export interface PageSeo {
  title: string;
  description: string;
  /** Chemin de la page, ex. « / » ou « /professionnels » */
  path: string;
}

/** Pose le titre, la description, l'URL canonique et les balises de partage d'une page. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  set(page: PageSeo): void {
    const url = SITE_URL + (page.path === '/' ? '/' : page.path);
    const image = `${SITE_URL}/partage.jpg`;

    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });

    const og: Record<string, string> = {
      'og:type': 'website',
      'og:site_name': 'MILKY',
      'og:locale': 'fr_FR',
      'og:title': page.title,
      'og:description': page.description,
      'og:url': url,
      'og:image': image,
      'og:image:width': '1200',
      'og:image:height': '630',
      'og:image:alt': 'Un pot de glace MILKY et le slogan « Le goût d’ici, glacé. »',
    };
    for (const [property, content] of Object.entries(og)) {
      this.meta.updateTag({ property, content });
    }

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: page.description });
    this.meta.updateTag({ name: 'twitter:image', content: image });

    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }
}
