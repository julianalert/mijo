import type { Metadata, Viewport } from "next";
import { bricolage } from "../fonts";
import "@/styles/v1.css";

export const metadata: Metadata = {
  title: "MIJO, le site",
  description:
    "Une sauce qui a mijoté trois heures chez nous, prête chez toi le temps que les pâtes cuisent.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#F4EEE3",
};

// Layout racine de la v1 (version sobre), servie sur /v1.
export default function V1Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
