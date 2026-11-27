import Image from "next/image";
import { Hyp } from "@/components/hyp";
import type { Sauce } from "@/lib/catalog/types";
import { SCENES } from "@/lib/images";
import { Moon, MoonPair } from "./moons";

const PAPER = "#F6EFE2";
const INK = "#2A211B";

/** Couleurs de carte par sauce (fond, texte). Les sauces inconnues prennent le crème. */
const CARD_COLORS: Record<string, { bg: string; fg: string }> = {
  bolo: { bg: "#E8431F", fg: PAPER },
  pesto: { bg: "#93B447", fg: INK },
  tomate: { bg: "#EFC84A", fg: INK },
  champi: { bg: "#EDE4D3", fg: INK },
  poivron: { bg: "#EE7A2F", fg: INK },
  parm: { bg: "#C9A15A", fg: INK },
};

const CATEGORY_LABEL = { classique: "Classique", audacieux: "Audacieux" } as const;

export function Sauces({ sauces }: { sauces: Sauce[] }) {
  return (
    <section className="sauces" id="sauces">
      <div className="wrap">
        <div className="head">
          <h2 className="shout">
            Six sauces, <span className="stk r">zéro flemme.</span>
          </h2>
          <p>
            Trois classiques qui mettent tout le monde d’accord, trois que tu ne
            ferais jamais un mardi.
            <Hyp title="Recettes et ingrédients à finaliser après dégustation" />
          </p>
        </div>
        <div className="grid6">
          {sauces.map((s, i) => {
            const { bg, fg } = CARD_COLORS[s.id] ?? { bg: "#EDE4D3", fg: INK };
            return (
              <article
                key={s.id}
                className="sc"
                style={{
                  background: bg,
                  color: fg,
                  transform: i % 2 ? "rotate(.8deg)" : undefined,
                }}
              >
                <span className="chip" style={{ color: INK }}>
                  {CATEGORY_LABEL[s.category]}
                </span>
                <div className="moon">
                  <MoonPair color={s.color === bg ? PAPER : s.color} />
                </div>
                <h3 className="shout">{s.name}</h3>
                <p className="acc">{s.tagline}</p>
                <p>{s.description}</p>
                <div className="with">
                  {s.pairings.map((w) => (
                    <span key={w}>{w}</span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const COMBOS = [
  { emoji: "🍗", dish: "Poulet-riz", sauce: "poivrons rôtis", color: "#EE7A2F" },
  { emoji: "🍳", dish: "Œufs pochés", sauce: "tomate rôtie", color: "#E8431F" },
  { emoji: "🥔", dish: "Gnocchis", sauce: "champignons", color: "#B98E5E" },
  { emoji: "🧀", dish: "Burrata", sauce: "pesto pistache", color: "#93B447" },
  { emoji: "🥘", dish: "Gratin", sauce: "bolognaise", color: "#A62B1F" },
  { emoji: "🥦", dish: "Chou-fleur rôti", sauce: "parmesan", color: "#EFC84A" },
];

/** « Pas que des pâtes. » */
export function Beyond() {
  return (
    <section className="beyond">
      <div className="wrap">
        <div className="pic">
          <Image
            src={SCENES.dinerSemaine.src}
            alt={SCENES.dinerSemaine.alt}
            sizes="(max-width: 900px) 100vw, 600px"
          />
          <span className="stk p shout">Mercredi, 19 h 30</span>
        </div>
        <div className="t">
          <h2 className="shout">
            Pas que <span className="stk o tilt">des pâtes.</span>
          </h2>
          <p>
            Une sauce MIJO transforme ce que tu as déjà dans les placards. Fini
            l’impression de manger la même chose toute la semaine.
          </p>
          <div className="combo">
            {COMBOS.map((c) => (
              <span key={c.dish}>
                <i aria-hidden="true">{c.emoji}</i>
                <b>{c.dish}</b> +{" "}
                <Moon color={c.color} width={22} height={12} strokeWidth={2.5} />{" "}
                {c.sauce}
              </span>
            ))}
          </div>
          <div>
            <a className="btn red" href="#box">
              Remplir mon congélo →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

type Mark = "yes" | "no" | "sometimes" | "notAlways";

function Cell({ mark }: { mark: Mark }) {
  if (mark === "yes") return <span className="y" aria-label="oui">✓</span>;
  if (mark === "no") return <span className="n" aria-label="non">✕</span>;
  return (
    <span className="n" aria-label={mark === "sometimes" ? "parfois" : "pas toujours"}>
      ~
    </span>
  );
}

const COLUMNS = ["Livraison", "Kit repas", "Plat préparé", "Batch cooking"];

// Première valeur : MIJO. `num` : cellules en chiffres tabulaires.
const ROWS: { label: string; values: (string | Mark)[]; num?: "all" | "mijo" }[] = [
  { label: "Par assiette", values: ["≈ 3 €", "≈ 19 €", "≈ 7 €", "≈ 5 €", "≈ 3 €"], num: "all" },
  { label: "Ton temps", values: ["10 min", "45 min d’attente", "40 min", "5 min", "Ton dimanche"], num: "mijo" },
  { label: "Mijoté pendant des heures", values: ["yes", "sometimes", "no", "no", "yes"] },
  { label: "Zéro gaspillage", values: ["yes", "yes", "yes", "yes", "no"] },
  { label: "Pas la même chose 4 soirs de suite", values: ["yes", "yes", "yes", "yes", "no"] },
  { label: "Arrive chaud dans l’assiette", values: ["yes", "notAlways", "yes", "yes", "yes"] },
];

const MARKS = new Set<string>(["yes", "no", "sometimes", "notAlways"]);
const isMark = (v: string): v is Mark => MARKS.has(v);

/** MIJO vs les autres plans du soir. */
export function Comparison() {
  return (
    <section className="cmp">
      <div className="wrap">
        <h2 className="shout">
          MIJO <span className="stk c">vs</span> tes autres plans du soir
        </h2>
        <div className="tbl">
          <table>
            <thead>
              <tr>
                <th scope="col" />
                <th scope="col" className="us">
                  MIJO
                </th>
                {COLUMNS.map((c) => (
                  <th scope="col" key={c}>
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  {row.values.map((v, i) => {
                    const num = row.num === "all" || (row.num === "mijo" && i === 0);
                    const classes = [i === 0 && "us", num && "num"]
                      .filter(Boolean)
                      .join(" ");
                    return (
                      <td key={i} className={classes || undefined}>
                        {isMark(v) ? <Cell mark={v} /> : v}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="tnote">
          Ordres de grandeur pour un dîner de semaine, à vérifier avant mise en
          ligne.
          <Hyp />
        </p>
      </div>
    </section>
  );
}
