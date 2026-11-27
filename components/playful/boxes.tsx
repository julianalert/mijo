import { Hyp } from "@/components/hyp";
import type { Plan, Sauce } from "@/lib/catalog/types";
import { BoxComposer } from "./box-composer";

export function Boxes({ plans, sauces }: { plans: Plan[]; sauces: Sauce[] }) {
  return (
    <section className="boxes" id="box">
      <div className="wrap">
        <div className="head">
          <h2 className="shout">
            Remplis ton congélo <span className="stk">de bons repas maison.</span>
          </h2>
          <p>
            Pour le prix d’un dîner livré à deux, tu as douze assiettes MIJO.
            Choisis ta box, puis panache tes sauces.
            <Hyp title="Grille du dossier stratégique, 1 palet = 1 assiette">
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
