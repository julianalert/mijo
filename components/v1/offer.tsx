import Image from "next/image";
import { Hyp } from "@/components/hyp";
import type { Sauce } from "@/lib/catalog/types";
import { V1_PHOTOS } from "@/lib/images";
import { MoonPair } from "./moons";

/** Textes propres à la v1 (plus longs que ceux du catalogue). */
const V1_SAUCE_COPY: Record<string, { description: string; pairings: string }> = {
  bolo: {
    description: "Bœuf doré, vin rouge réduit, tomates, trois heures à feu très doux.",
    pairings: "Tagliatelles, lasagnes express, gratin de pommes de terre",
  },
  pesto: {
    description: "Basilic, pistaches torréfiées, parmesan, zeste de citron, huile d’olive.",
    pairings: "Fusilli, légumes rôtis, burrata, tartines",
  },
  tomate: {
    description: "Tomates rôties au four, ail confit doucement, une heure de réduction.",
    pairings: "Spaghetti, œufs pochés, poisson blanc",
  },
  champi: {
    description: "Champignons saisis jusqu’à bien colorer, échalote, crème, thym.",
    pairings: "Gnocchis, poulet, steak, riz",
  },
  poivron: {
    description: "Poivrons rôtis et pelés, amandes grillées, paprika fumé, une pointe de xérès.",
    pairings: "Poulet-riz, penne, légumes grillés",
  },
  parm: {
    description: "Parmesan affiné, beurre, poivre noir concassé au dernier moment.",
    pairings: "Linguine, risotto rapide, chou-fleur rôti",
  },
};

export function Sauces({ sauces }: { sauces: Sauce[] }) {
  return (
    <section className="sauces" id="sauces">
      <div className="wrap">
        <div className="top">
          <div className="t">
            <p className="eyebrow">Les six sauces du moment</p>
            <h2 className="h2">
              De quoi tenir <span className="it">jusqu’au week-end.</span>
            </h2>
            <p className="lede">
              Trois classiques qui mettent tout le monde d’accord, trois sauces
              que tu ne ferais jamais un mardi. Toutes cuisinées avec des
              ingrédients que tu reconnais.
              <Hyp title="Recettes et listes d’ingrédients à finaliser après dégustations" />
            </p>
          </div>
          <Image
            src={V1_PHOTOS.pestoPistache.src}
            alt={V1_PHOTOS.pestoPistache.alt}
            sizes="(max-width: 860px) 100vw, 480px"
          />
        </div>
        <div className="grid6">
          {sauces.map((s) => {
            const copy = V1_SAUCE_COPY[s.id];
            return (
              <article className="card" key={s.id}>
                <div className="moon">
                  <MoonPair color={s.color} />
                </div>
                <h3>
                  {s.name}
                  <span className="it">{s.tagline}</span>
                </h3>
                <p>{copy?.description ?? s.description}</p>
                <p className="with">
                  <b>Idéal avec</b>
                  {copy?.pairings ?? s.pairings.join(", ")}
                </p>
              </article>
            );
          })}
        </div>
        <p className="later">
          Bientôt : marinades, plats mijotés et condiments, dans le même format.
        </p>
      </div>
    </section>
  );
}

const IDEAS = [
  { dish: "Poulet grillé et riz, nappés de poivrons rôtis", sauce: "Poivrons rôtis" },
  { dish: "Œufs pochés dans la sauce, pain grillé", sauce: "Tomate rôtie" },
  { dish: "Gnocchis poêlés, roquette", sauce: "Champignons" },
  { dish: "Légumes rôtis et burrata", sauce: "Pesto pistache" },
  { dish: "Gratin de pommes de terre du dimanche soir", sauce: "Bolognaise" },
  { dish: "Chou-fleur rôti au four", sauce: "Parmesan" },
];

export function Beyond() {
  return (
    <section className="beyond">
      <div className="wrap">
        <figure>
          <Image
            src={V1_PHOTOS.dinerSemaine.src}
            alt={V1_PHOTOS.dinerSemaine.alt}
            sizes="(max-width: 1232px) 100vw, 1200px"
          />
        </figure>
        <div className="card2">
          <div style={{ display: "grid", gap: 16 }}>
            <p className="eyebrow">Pas que des pâtes</p>
            <h2>
              Le poulet-riz du mercredi{" "}
              <span className="it">aussi a le droit d’être bon.</span>
            </h2>
            <p className="lede">
              Une sauce MIJO transforme ce que tu as déjà dans tes placards. C’est
              là qu’on arrête d’avoir l’impression de manger toujours la même
              chose.
            </p>
          </div>
          <ul className="ideas">
            {IDEAS.map((i) => (
              <li key={i.dish}>
                {i.dish} <span>{i.sauce}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const ALTERNATIVES = [
  { label: "Te fais livrer", price: "≈ 19 €", time: "45 min d’attente", catch: "Le prix, et c’est rarement chaud." },
  { label: "Cuisines un kit repas", price: "≈ 7 €", time: "35 à 45 min", catch: "Il faut quand même éplucher, couper, laver." },
  { label: "Prends un plat préparé", price: "≈ 5 €", time: "5 min", catch: "Le goût. Tu sais." },
  { label: "Fais du batch cooking", price: "≈ 3 €", time: "Ton dimanche", catch: "Et la même chose quatre soirs de suite." },
];

export function Compare() {
  return (
    <section className="compare">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Ce que tu fais déjà, le soir</p>
          <h2 className="h2">
            Tu as déjà essayé <span className="it">tout le reste.</span>
          </h2>
          <p className="lede">
            MIJO ne remplace pas ton pot de sauce tomate à 1,50 €. Il remplace la
            livraison du mardi, le kit qui prend 40 minutes et le dimanche passé
            à cuisiner pour la semaine.
          </p>
        </div>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th scope="col">Le soir, tu…</th>
                <th scope="col">Par assiette</th>
                <th scope="col">Ton temps</th>
                <th scope="col">Le hic</th>
              </tr>
            </thead>
            <tbody>
              {ALTERNATIVES.map((a) => (
                <tr key={a.label}>
                  <th scope="row">{a.label}</th>
                  <td className="n">{a.price}</td>
                  <td className="n">{a.time}</td>
                  <td>{a.catch}</td>
                </tr>
              ))}
              <tr className="us">
                <th scope="row">
                  <span className="logo" role="img" aria-label="MIJO" />
                </th>
                <td className="n">≈ 3 €</td>
                <td className="n">10 min</td>
                <td>On n’en a pas trouvé. Dis-nous si tu en vois un.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="tnote">
          Ordres de grandeur pour un dîner de semaine, à vérifier avant mise en
          ligne.
          <Hyp title="Prix indicatifs, non sourcés" />
        </p>
      </div>
    </section>
  );
}

function FactMoon({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 40 22" aria-hidden="true">
      <path d="M1 21a19 19 0 0 1 38 0Z" fill={color} />
    </svg>
  );
}

/** « Une vraie cuisine, pas une usine. » */
export function Kitchen() {
  return (
    <section className="kitchen">
      <div className="wrap">
        <div className="t">
          <p className="eyebrow">Avant ton congélateur</p>
          <h2 className="h2">
            Une vraie cuisine, <span className="it">pas une usine.</span>
          </h2>
          <p className="lede">
            On te montre la marmite, les mains et le temps de cuisson. Ce qui
            sort de ton congélateur, c’est ce qu’on mange chez nous.
          </p>
          <ul className="facts">
            <li>
              <FactMoon color="#A8432A" />
              <div>
                <b>Petites séries, cuisinées en France</b>
                <span>
                  Chaque lot porte un numéro et sa date de cuisson.
                  <Hyp title="Dépend du façonnier retenu" />
                </span>
              </div>
            </li>
            <li>
              <FactMoon color="#C9A15A" />
              <div>
                <b>Des ingrédients que tu as dans ta cuisine</b>
                <span>Liste complète sur chaque emballage. Pas de nom imprononçable.</span>
              </div>
            </li>
            <li>
              <FactMoon color="#2A211B" />
              <div>
                <b>Surgelé juste après la cuisson</b>
                <span>
                  Le froid fait office de conservateur. Le goût reste celui de la
                  marmite.
                </span>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
