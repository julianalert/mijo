import type { Metadata, Viewport } from "next";
import { bricolage } from "./fonts";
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

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>{children}</body>
    </html>
  );
}
