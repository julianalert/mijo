import type { Metadata, Viewport } from "next";
import { bricolage } from "../fonts";
import "@/styles/playful.css";

export const metadata: Metadata = {
  title: "MIJO, version playful",
  description:
    "Des sauces mijotées trois heures, surgelées en palets. Chez toi, prêtes en 10 minutes.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#2A211B",
};

// Layout racine de la version playful (/). La v1 (/v1) a son propre layout
// racine et sa propre feuille de style : les deux ne se mélangent jamais.
export default function PlayfulLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
