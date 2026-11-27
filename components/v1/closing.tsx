import { Hyp } from "@/components/hyp";
import { MoonField } from "@/components/moon-field";
import type { Plan, Sauce } from "@/lib/catalog/types";
import { BoxComposer } from "./box-composer";

export function Boxes({ plans, sauces }: { plans: Plan[]; sauces: Sauce[] }) {
  return (
    <section className="boxes" id="box">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Les box</p>
          <h2 className="h2">
            Remplis ton congélateur <span className="it">de soirs tranquilles.</span>
          </h2>
          <p className="lede">
            Pour le prix d’un dîner livré à deux, tu as treize assiettes MIJO.
            Choisis ta box, puis tes sauces.
            <Hyp title="Grille du dossier stratégique : 34,90 / 64,90 / 84,90 €. 1 palet = 1 assiette.">
              prix hyp.
            </Hyp>
          </p>
        </div>
        {plans.length > 0 && sauces.length > 0 && (
          <BoxComposer plans={plans} sauces={sauces} />
        )}
      </div>
    </section>
  );
}

const QUESTIONS: { q: string; a: string; hyp?: string | true }[] = [
  {
    q: "Il faut décongeler avant ?",
    a: "Non. La demi-lune va directement du congélateur à la casserole, à feu doux, 8 à 10 minutes. Au micro-ondes, compte environ deux minutes.",
    hyp: true,
  },
  {
    q: "Ça se garde combien de temps ?",
    a: "Douze mois au congélateur, à −18 °C. La date est imprimée sur chaque emballage, avec le numéro de lot.",
    hyp: "Durée à valider par les tests de conservation",
  },
  {
    q: "Ça prend de la place ?",
    a: "Un palet tient dans la paume de la main. Une box Signature tient dans un tiroir de congélateur.",
    hyp: "Taille du palet à confirmer",
  },
  {
    q: "Comment se passe la livraison ?",
    a: "En colis isotherme, en 24 à 48 h, partout en France métropolitaine. Livraison offerte à partir de la box Signature.",
    hyp: "Transporteur et seuil de franco à confirmer avec les devis",
  },
  {
    q: "Je peux choisir mes sauces ?",
    a: "Oui, palet par palet. Tu peux prendre vingt-quatre bolognaises si c’est ce qui marche chez toi, on ne jugera pas.",
  },
  {
    q: "Et les allergènes ?",
    a: "Ils sont listés sur chaque emballage et sur la fiche de chaque sauce. Le pesto contient des fruits à coque, le parmesan et les champignons du lait.",
  },
];

function Chevron() {
  return (
    <svg viewBox="0 0 22 12" aria-hidden="true">
      <path d="M1 1l10 10L21 1" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Faq() {
  return (
    <section className="faq" id="questions">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Questions</p>
          <h2 className="h2">
            Ce qu’on nous <span className="it">demande souvent.</span>
          </h2>
        </div>
        <div>
          {QUESTIONS.map(({ q, a, hyp }) => (
            <details key={q}>
              <summary>
                {q}
                <Chevron />
              </summary>
              <p>
                {a}
                {hyp && <Hyp title={hyp === true ? undefined : hyp} />}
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
    <section className="end on-ink">
      <div className="wrap">
        <h2>
          Demain, 19 h 12, <span className="it">tu sauras déjà.</span>
        </h2>
        <p>Un congélateur rempli de bons soirs, et une question en moins à te poser.</p>
        <div>
          <a className="btn light" href="#box">
            Composer ma box
          </a>
        </div>
      </div>
      <div className="moonrow" aria-hidden="true">
        <MoonField colors={["#A62B1F", "#93B447", "#C9A15A", "#EE7A2F", "#E8431F", "#EFC84A"]} />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <span className="logo" role="img" aria-label="MIJO" />
        <nav aria-label="Pied de page">
          <a href="#sauces">Les sauces</a>
          <a href="#box">Les box</a>
          <a href="#questions">Questions</a>
        </nav>
        <span>Ça mijote au congélo. · Version de travail, novembre 2026</span>
      </div>
    </footer>
  );
}
