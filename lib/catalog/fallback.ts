import type { Catalog } from "./types";

/**
 * Catalogue utilisé quand Supabase n'est pas configuré (dev local sans base,
 * preview sans variables). Doit rester identique à
 * supabase/migrations/*_seed_catalog.sql. Une fois Supabase branché, c'est la
 * base qui fait foi.
 */
export const FALLBACK_CATALOG: Catalog = {
  sauces: [
    {
      id: "bolo",
      name: "Bolognaise",
      tagline: "mijotée avec du vin rouge",
      color: "#A62B1F",
      category: "classique",
      description: "Bœuf doré, vin rouge réduit, trois heures à feu très doux.",
      pairings: ["Tagliatelles", "Gratin", "Lasagnes"],
    },
    {
      id: "pesto",
      name: "Pesto",
      tagline: "à la pistache torréfiée",
      color: "#93B447",
      category: "audacieux",
      description: "Basilic, pistaches torréfiées, parmesan, zeste de citron.",
      pairings: ["Fusilli", "Burrata", "Légumes rôtis"],
    },
    {
      id: "tomate",
      name: "Tomate rôtie",
      tagline: "et ail confit",
      color: "#E8431F",
      category: "classique",
      description:
        "Tomates rôties au four, ail confit doucement, une heure de réduction.",
      pairings: ["Spaghetti", "Œufs pochés", "Poisson"],
    },
    {
      id: "champi",
      name: "Champignons",
      tagline: "dorés à la crème",
      color: "#B98E5E",
      category: "classique",
      description:
        "Champignons saisis jusqu’à bien colorer, échalote, crème, thym.",
      pairings: ["Gnocchis", "Poulet", "Steak"],
    },
    {
      id: "poivron",
      name: "Poivrons rôtis",
      tagline: "amandes et paprika fumé",
      color: "#EE7A2F",
      category: "audacieux",
      description: "Poivrons rôtis et pelés, amandes grillées, paprika fumé.",
      pairings: ["Poulet-riz", "Penne", "Dip"],
    },
    {
      id: "parm",
      name: "Parmesan",
      tagline: "et poivre noir concassé",
      color: "#EFC84A",
      category: "audacieux",
      description: "Parmesan affiné, beurre, poivre noir concassé minute.",
      pairings: ["Linguine", "Risotto", "Chou-fleur"],
    },
  ],
  plans: [
    {
      id: "decouverte",
      name: "Découverte",
      paletCount: 12,
      priceCents: 3490,
      freeShipping: false,
      description: "Deux palets de chaque sauce, pour goûter.",
      badge: null,
    },
    {
      id: "signature",
      name: "Signature",
      paletCount: 24,
      priceCents: 6490,
      freeShipping: true,
      description: "Trois à quatre semaines de soirs tranquilles.",
      badge: "La plus choisie",
    },
    {
      id: "grand-congelo",
      name: "Grand congélo",
      paletCount: 32,
      priceCents: 8490,
      freeShipping: true,
      description: "Pour une famille qui dîne à quatre.",
      badge: null,
    },
  ],
};
