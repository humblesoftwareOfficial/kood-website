export interface Flavor {
  id: string;
  name: string;
  line: string;
  /** Couleur de fond associée à la saveur */
  color: string;
  /** Couleur de la boule de glace */
  scoop: string;
  /** Photo détourée du produit (dans public/). Sans photo, un pot dessiné est affiché. */
  image?: string;
}

export const FLAVORS: Flavor[] = [
  { id: 'fraise', name: 'Fraise', line: 'La préférée, rose et fruitée.', color: '#FFC2D1', scoop: '#F58CA8', image: 'pot-milky.webp' },
  { id: 'vanille', name: 'Vanille', line: 'La douceur que tout le monde aime.', color: '#F6D97A', scoop: '#FFF3C9' },
  { id: 'chocolat', name: 'Chocolat', line: 'Intense, pour les vrais gourmands.', color: '#C98A5E', scoop: '#6B3A22' },
  { id: 'bouye', name: 'Bouye', line: 'Le fruit du baobab, en version glacée.', color: '#E9C99A', scoop: '#FFF6E8' },
  { id: 'bissap', name: 'Bissap', line: 'La fleur d’hibiscus, fraîche et acidulée.', color: '#F0A8BC', scoop: '#8E1538' },
  { id: 'fraise-banane', name: 'Fraise-Banane', line: 'Deux fruits, un seul plaisir.', color: '#FFE08A', scoop: '#F9A9B8' },
];
