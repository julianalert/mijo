import type { Metadata } from "next";
import Link from "next/link";
import { bricolage } from "./fonts";
import "@/styles/playful.css";

export const metadata: Metadata = {
  title: "MIJO, page introuvable",
};

// 404 commune aux deux layouts racine (voir experimental.globalNotFound).
export default function GlobalNotFound() {
  return (
    <html lang="fr" className={bricolage.variable}>
      <body>
        <main>
          <section className="end" style={{ minHeight: "100vh" }}>
            <div className="wrap">
              <h2 className="shout">
                Rien ne mijote <span className="stk p">ici.</span>
              </h2>
              <p>Cette page n’existe pas, ou plus.</p>
              <Link className="btn paper" href="/">
                Retour à l’accueil →
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}
