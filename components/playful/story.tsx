import Image from "next/image";
import { Hyp } from "@/components/hyp";
import { DISH_PHOTOS, SCENES } from "@/lib/images";
import { Moon } from "./moons";

/** « Tu sais cuisiner. C'est le temps qui manque. » */
export function Click() {
  return (
    <section className="click">
      <div className="wrap">
        <h2 className="shout">
          Tu sais cuisiner.
          <br />
          <span className="nowrap">
            <span className="stk tilt">C’est le temps</span> qui manque.
          </span>
        </h2>
        <p className="lede">
          Une vraie bolognaise, c’est trois heures. Ce temps-là ne se raccourcit
          pas, alors on le prend pour toi. On cuisine en petites séries, on
          surgèle juste après la cuisson, et ton mardi soir commence là où notre
          dimanche s’arrête.
        </p>
        <div className="vs">
          <div className="vsc us">
            <h3 className="shout">Chez nous</h3>
            <span className="big num">
              3 h 40
              <Hyp title="Process bolognaise à caler avec le façonnier" />
            </span>
            <ul>
              <li>Le bœuf dore, par petites quantités</li>
              <li>Le vin rouge réduit de moitié</li>
              <li>Trois heures à feu très doux</li>
              <li>Palets en demi-lune, surgelés aussitôt</li>
            </ul>
          </div>
          <div className="arrow" aria-hidden="true">
            <span>→</span>
          </div>
          <div className="vsc you">
            <h3 className="shout">Chez toi</h3>
            <span className="big num">10 min</span>
            <ul>
              <li>L’eau des pâtes chauffe</li>
              <li>Deux palets dans la casserole</li>
              <li>Un tour de parmesan</li>
              <li>À table</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** « Pourquoi surgelé ? » */
export function Cold() {
  const pesto = DISH_PHOTOS.pesto;
  return (
    <section className="cold" id="surgele">
      <div className="wrap">
        <div className="head">
          <h2 className="shout">
            Pourquoi surgelé ?{" "}
            <span className="stk r">Parce que le froid ne triche pas.</span>
          </h2>
          <p>
            Une sauce en bocal doit tenir des mois sur une étagère. Pour ça, on la
            chauffe très fort et on lui ajoute de quoi tenir. La nôtre part au
            congélateur juste après la cuisson. Le froid fait le travail, rien
            d’autre.
          </p>
        </div>
        <div className="bento">
          <div className="tile photo">
            <Image
              src={pesto.src}
              alt="Fusilli au pesto de pistache, vert basilic"
              sizes="(max-width: 900px) 100vw, 420px"
              style={{ objectPosition: "50% 70%" }}
            />
            <div className="cap">
              <h3 className="shout">Le pesto reste vert</h3>
              <p>
                Chauffé en bocal, le basilic vire au kaki. Surgelé, il garde sa
                couleur et son parfum.
              </p>
            </div>
          </div>
          <div className="tile a">
            <b className="num">0</b>
            <h3>additif, zéro conservateur</h3>
            <p>
              Pas d’épaississant, pas d’arôme, pas d’acidifiant. Juste ce qu’il y
              a dans la marmite.
              <Hyp title="Allégation à faire valider avec le façonnier et un juriste avant publication" />
            </p>
          </div>
          <div className="tile b">
            <b className="num">−18 °C</b>
            <h3>Le goût figé au meilleur moment</h3>
            <p>
              On surgèle quelques minutes après avoir coupé le feu. Quand tu
              réchauffes, tu retrouves la sauce telle qu’elle sortait de la
              casserole.
            </p>
          </div>
          <div className="tile c">
            <b>Maison</b>
            <h3>Des ingrédients que tu reconnais</h3>
            <p>
              Tomates, bœuf, vin rouge, basilic, huile d’olive. La liste tient sur
              l’étiquette, sans nom imprononçable.
            </p>
          </div>
          <div className="tile d">
            <b className="num">12 mois</b>
            <h3>Au congélo, sans rien ajouter</h3>
            <p>
              Le froid conserve. Tu sors un palet quand tu veux, le reste attend
              sans s’abîmer.
              <Hyp title="Durée à valider par les tests de conservation" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** La photo bleue des palets, pleine largeur. */
export function BluePhoto() {
  return (
    <section className="blue" aria-label="Les palets MIJO">
      <Image
        src={SCENES.paletsMotif.src}
        alt={SCENES.paletsMotif.alt}
        sizes="100vw"
      />
      <span className="stk p shout s1">Ça mijote au congélo.</span>
      <span className="stk shout s2 tilt">1 palet = 1 assiette</span>
    </section>
  );
}

const BOLO = "#A62B1F";

/** « 3 gestes. 0 décision. » */
export function How() {
  return (
    <section className="how" id="comment">
      <div className="wrap">
        <div className="head">
          <h2 className="shout">
            3 gestes. <span className="stk r">0 décision.</span>
          </h2>
          <p>
            Pas de recette à suivre, pas de liste de courses, rien qui finit à la
            poubelle.
          </p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="sn">
              <b>1</b>
              <span>0 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <Moon color={BOLO} width={76} height={40} />
              <Moon color={BOLO} width={76} height={40} />
            </div>
            <h3 className="shout">Un palet par personne</h3>
            <p>Pas besoin de décongeler ni de peser. Deux à table, deux palets.</p>
          </div>
          <div className="step">
            <div className="sn">
              <b>2</b>
              <span>8 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 130 100">
                <path d="M18 46h94v24a20 20 0 0 1-20 20H38a20 20 0 0 1-20-20Z" fill="#2A211B" />
                <rect x="110" y="54" width="16" height="8" rx="4" fill="#2A211B" />
                <path d="M34 46a17 17 0 0 1 34 0Z" fill={BOLO} stroke="#2A211B" strokeWidth="2" />
                <path d="M64 46a17 17 0 0 1 34 0Z" fill={BOLO} stroke="#2A211B" strokeWidth="2" />
                <path
                  d="M44 30c-5-7 5-9 0-17M66 28c-5-7 5-9 0-17M88 30c-5-7 5-9 0-17"
                  fill="none"
                  stroke="#2A211B"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3 className="shout">Feu doux, c’est tout</h3>
            <p>
              Pendant que l’eau des pâtes bout. Ou deux minutes au micro-ondes.
              <Hyp />
            </p>
          </div>
          <div className="step">
            <div className="sn">
              <b>3</b>
              <span>10 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 130 100">
                <ellipse cx="65" cy="64" rx="58" ry="24" fill="#F6EFE2" stroke="#2A211B" strokeWidth="3" />
                <ellipse cx="65" cy="60" rx="36" ry="13" fill={BOLO} />
                <path
                  d="M40 58c9-7 15 5 24-2s15 5 24-2"
                  fill="none"
                  stroke="#EFC84A"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M98 20l4 8 8 1-6 5 2 8-8-4-8 4 2-8-6-5 8-1Z"
                  fill="#EFC84A"
                  stroke="#2A211B"
                  strokeWidth="2"
                />
              </svg>
            </div>
            <h3 className="shout">À table</h3>
            <p>Le goût du dimanche, un soir où tu n’avais envie de rien.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
