export type SauceCategory = "classique" | "audacieux";

export type Sauce = {
  /** Slug stable, ex. "bolo". Sert aussi de clé pour les photos. */
  id: string;
  name: string;
  /** Sous-titre, ex. "mijotée avec du vin rouge". */
  tagline: string;
  /** Couleur de la demi-lune, ex. "#A62B1F". */
  color: string;
  category: SauceCategory;
  description: string;
  pairings: string[];
};

export type Plan = {
  id: string;
  name: string;
  /** 1 palet = 1 assiette. */
  paletCount: number;
  /** TTC, en centimes. */
  priceCents: number;
  freeShipping: boolean;
  description: string;
  badge: string | null;
};

export type Catalog = {
  sauces: Sauce[];
  plans: Plan[];
};
