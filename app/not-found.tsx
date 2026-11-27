import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "MIJO, page introuvable",
};

export default function NotFound() {
  return (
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
  );
}
