import type { StaticImageData } from "next/image";

import platBolo from "@/assets/images/plats/bolo.jpg";
import platChampi from "@/assets/images/plats/champi.jpg";
import platParm from "@/assets/images/plats/parm.jpg";
import platPesto from "@/assets/images/plats/pesto.jpg";
import platPoivron from "@/assets/images/plats/poivron.jpg";
import platTomate from "@/assets/images/plats/tomate.jpg";

import paletBolo from "@/assets/images/palets/bolo.jpg";
import paletChampi from "@/assets/images/palets/champi.jpg";
import paletParm from "@/assets/images/palets/parm.jpg";
import paletPesto from "@/assets/images/palets/pesto.jpg";
import paletPoivron from "@/assets/images/palets/poivron.jpg";
import paletTomate from "@/assets/images/palets/tomate.jpg";

import dinerSemaine from "@/assets/images/scenes/diner-semaine.jpg";
import paletsMotif from "@/assets/images/scenes/palets-motif.jpg";

export type Photo = { src: StaticImageData; alt: string };

/** Le plat cuisiné, par sauce (clé = id de la sauce). */
export const DISH_PHOTOS: Record<string, Photo> = {
  bolo: { src: platBolo, alt: "Tagliatelles à la bolognaise, parmesan râpé" },
  pesto: { src: platPesto, alt: "Fusilli au pesto de pistache" },
  tomate: {
    src: platTomate,
    alt: "Spaghetti à la tomate rôtie et à l’ail confit",
  },
  champi: {
    src: platChampi,
    alt: "Gnocchis poêlés à la crème de champignons",
  },
  poivron: {
    src: platPoivron,
    alt: "Riz au poulet grillé, sauce aux poivrons rôtis et amandes",
  },
  parm: { src: platParm, alt: "Linguine au parmesan et poivre noir" },
};

/** Le palet surgelé, par sauce (photos HD de assets/palets). */
export const PALET_PHOTOS: Record<string, StaticImageData> = {
  bolo: paletBolo,
  pesto: paletPesto,
  tomate: paletTomate,
  champi: paletChampi,
  poivron: paletPoivron,
  parm: paletParm,
};

export const SCENES = {
  paletsMotif: {
    src: paletsMotif,
    alt: "Palets surgelés en demi-lune de sauce tomate et de pesto, alignés en motif",
  },
  dinerSemaine: {
    src: dinerSemaine,
    alt: "Dîner de semaine : spaghetti à la tomate rôtie et riz au poulet nappé de sauce aux poivrons",
  },
} satisfies Record<string, Photo>;
