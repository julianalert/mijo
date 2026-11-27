import { Hyp } from "@/components/hyp";
import { MoonField } from "@/components/moon-field";

const QUESTIONS: { q: string; a: string; hyp?: boolean }[] = [
  {
    q: "Il faut décongeler avant ?",
    a: "Non. Le palet va directement du congélo à la casserole, feu doux, 8 à 10 minutes. Ou deux minutes au micro-ondes.",
    hyp: true,
  },
  {
    q: "Ça se garde combien de temps ?",
    a: "Douze mois au congélateur, à −18 °C. Date et numéro de lot sur chaque emballage.",
    hyp: true,
  },
  {
    q: "Ça prend de la place ?",
    a: "Un palet tient dans la paume de la main. Une box Signature rentre dans un tiroir de congélateur.",
    hyp: true,
  },
  {
    q: "Comment se passe la livraison ?",
    a: "Colis isotherme, 24 à 48 h, partout en France métropolitaine. Offerte dès la box Signature.",
    hyp: true,
  },
  {
    q: "Je peux choisir mes sauces ?",
    a: "Oui, palet par palet. Vingt-quatre bolognaises, si c’est ce qui marche chez toi. On ne jugera pas.",
  },
  {
    q: "Et les allergènes ?",
    a: "Listés sur chaque emballage et sur la fiche de chaque sauce. Le pesto contient des fruits à coque, le parmesan et les champignons du lait.",
  },
];

export function Faq() {
  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <h2 className="shout">Les questions qu’on nous pose.</h2>
        <div className="qs">
          {QUESTIONS.map(({ q, a, hyp }) => (
            <details key={q}>
              <summary>
                {q}
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                {a}
                {hyp && <Hyp />}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function End() {
  return (
    <section className="end">
      <div className="wrap">
        <h2 className="shout">
          Demain, 19&nbsp;h, <span className="stk p">c’est réglé.</span>
        </h2>
        <p>Une question en moins à te poser, un congélo rempli de bons repas.</p>
        <a className="btn paper" href="#box">
          Je commande mes repas →
        </a>
      </div>
      <div className="moons" aria-hidden="true">
        <MoonField colors={["#F6EFE2", "#C9A15A", "#2A211B"]} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="giant">
          <span className="logo" role="img" aria-label="MIJO" />
        </div>
        <div className="meta">
          <span>Ça mijote au congélo. · Version playful, novembre 2026</span>
          <nav aria-label="Pied de page">
            <a href="#sauces">Sauces</a>
            <a href="#box">Box</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
