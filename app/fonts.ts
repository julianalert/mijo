import { Bricolage_Grotesque } from "next/font/google";

/** Une seule famille, variable : graisse, taille optique et largeur (font-stretch). */
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
  display: "swap",
  variable: "--font-bricolage",
});
