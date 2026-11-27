import Image from "next/image";
import { Hyp } from "@/components/hyp";
import { V1_PHOTOS } from "@/lib/images";
import { Arrow, Moon } from "./moons";

const BOLO = "#A62B1F";

export function Hero() {
  return (
    <header className="hero">
      <div className="wrap">
        <div className="copy">
          <span className="clock">
            <svg viewBox="0 0 20 20" aria-hidden="true">
              <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M10 5v5l3.5 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            Mardi, 19 h 12
          </span>
          <h1>
            Et ce soir, on mange <span className="it">quoi ?</span>
          </h1>
          <p className="lede">
            La question tombe tous les soirs, pile quand il ne te reste plus
            d’énergie. Cette fois, la réponse est dans ton congélateur : une
            sauce qui a mijoté trois heures chez nous, prête chez toi le temps
            que les pâtes cuisent.
          </p>
          <div className="ctas">
            <a className="btn solid" href="#box">
              Composer ma box <Arrow />
            </a>
            <a className="btn ghost" href="#sauces">
              Voir les six sauces
            </a>
          </div>
          <div className="proof">
            <div>
              <b className="num">10 min</b>
              <span>de ton côté</span>
            </div>
            <div>
              <b className="num">
                3 h
                <Hyp title="Temps de cuisson de la bolognaise, à confirmer avec le fabricant" />
              </b>
              <span>de mijotage du nôtre</span>
            </div>
            <div>
              <b className="num">
                ≈ 3 €
                <Hyp title="Box Signature 64,90 € pour 24 assiettes, plus environ 0,30 € de pâtes" />
              </b>
              <span>l’assiette, pâtes comprises</span>
            </div>
          </div>
        </div>
        <figure className="arch">
          <Image
            src={V1_PHOTOS.bolognaise.src}
            alt={V1_PHOTOS.bolognaise.alt}
            sizes="(max-width: 860px) 460px, 560px"
            preload
          />
          <figcaption>
            <b>Bolognaise</b> mijotée avec du vin rouge
          </figcaption>
        </figure>
      </div>
    </header>
  );
}

export function Evening() {
  return (
    <section className="evening on-ink" id="le-soir">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Un soir de semaine, comme les autres</p>
          <h2 className="h2">
            Tu connais <span className="it">la suite.</span>
          </h2>
        </div>
        <ol className="timeline">
          <li>
            <time>18 h 47</time>
            <p>Tu quittes le travail en te disant que tu verras bien en rentrant.</p>
          </li>
          <li>
            <time>19 h 05</time>
            <p>
              Frigo ouvert. Un demi-poivron, trois yaourts, un fond de crème.
              Frigo fermé.
              <small>
                Les herbes achetées pour la recette de dimanche dernier ont fini
                à la poubelle.
              </small>
            </p>
          </li>
          <li>
            <time>19 h 20</time>
            <p>
              « On commande ? » 38,90 € pour deux, 45 minutes d’attente, livré
              tiède.
              <Hyp title="Ordre de grandeur d’un dîner livré pour deux, frais compris" />
            </p>
          </li>
          <li>
            <time>19 h 40</time>
            <p>
              Ou alors des pâtes au beurre. Encore.
              <small>
                Pendant ce temps, 200 recettes sauvegardées sur Instagram
                attendent le bon soir.
              </small>
            </p>
          </li>
        </ol>
        <div className="reframe">
          <h3>
            Le problème n’est pas que tu ne sais pas cuisiner. C’est que le bon
            prend du temps, <span className="it">et qu’à 19 h, il n’y en a plus.</span>
          </h3>
          <div className="stats">
            <div className="stat">
              <b className="num">70 %</b>
              <span>des Français rentrent des courses sans savoir quoi cuisiner.</span>
            </div>
            <div className="stat">
              <b className="num">77 %</b>
              <span>chez les familles avec de jeunes enfants.</span>
            </div>
            <div className="stat">
              <b className="num">46 %</b>
              <span>regrettent que le surgelé n’ait pas le goût du fait maison.</span>
            </div>
            <p className="source">
              Source : OpinionWay pour HelloFresh, « La charge mentale de la
              cuisine », février 2026.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/** « Le temps long, on le prend à ta place. » */
export function Long() {
  return (
    <section className="long">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">L’idée de MIJO</p>
          <h2 className="h2">
            Le temps long, <span className="it">on le prend à ta place.</span>
          </h2>
          <p className="lede">
            Une vraie bolognaise demande trois heures. Une tomate qui réduit
            bien, une heure. Ce temps-là ne se raccourcit pas. Alors on cuisine
            en petites séries, on coupe le feu au bon moment et on surgèle tout
            de suite. Ton mardi soir commence là où notre dimanche s’arrête.
          </p>
        </div>
        <div className="ledger">
          <div>
            <h3>
              Chez nous <span>le jour du lot</span>
            </h3>
            <ol>
              <li>
                <b>0 h 00</b>Le bœuf dore par petites quantités, pour qu’il
                saisisse au lieu de bouillir.
              </li>
              <li>
                <b>0 h 25</b>Oignon, carotte, céleri, puis le vin rouge qu’on
                laisse réduire de moitié.
              </li>
              <li>
                <b>0 h 40</b>Les tomates, et trois heures à feu très doux.
              </li>
              <li>
                <b>3 h 40</b>On portionne en demi-lunes et on surgèle aussitôt.
              </li>
            </ol>
            <p className="total">
              <span>Temps passé</span>
              <em className="num">
                3 h 40
                <Hyp title="Process type pour la bolognaise, à caler avec le façonnier" />
              </em>
            </p>
          </div>
          <div>
            <h3>
              Chez toi <span>mardi, 19 h 12</span>
            </h3>
            <ol>
              <li>
                <b>0 min</b>L’eau des pâtes chauffe. Tu sors deux palets du
                congélateur.
              </li>
              <li>
                <b>2 min</b>Elles vont directement dans une petite casserole, à
                feu doux.
              </li>
              <li>
                <b>10 min</b>Pâtes égouttées, sauce chaude, un tour de parmesan.
                À table.
              </li>
            </ol>
            <p className="total">
              <span>Temps passé</span>
              <em className="num">10 min</em>
            </p>
            <Image
              src={V1_PHOTOS.pestoOcre.src}
              alt={V1_PHOTOS.pestoOcre.alt}
              sizes="(max-width: 760px) 100vw, 560px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** La photo bleue : seule apparition du bleu sur la page. */
export function Break() {
  return (
    <section className="break" aria-label="Les demi-lunes MIJO">
      <Image src={V1_PHOTOS.paletsMotif.src} alt={V1_PHOTOS.paletsMotif.alt} sizes="100vw" />
      <div className="over">
        <div className="wrap">
          <div className="tag">
            <h2>
              Ça mijote <span className="it">au congélo.</span>
            </h2>
            <p>Un palet, une assiette. Tu comptes tes convives, pas tes grammes.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

const GUESTS = [
  { label: "Un enfant seul", n: 1 },
  { label: "Dîner à deux", n: 2 },
  { label: "Toute la famille", n: 4 },
];

export function How() {
  return (
    <section className="how" id="comment">
      <div className="wrap">
        <div className="head">
          <p className="eyebrow">Comment ça marche</p>
          <h2 className="h2">
            Trois gestes, <span className="it">zéro décision.</span>
          </h2>
          <p className="lede">
            Pas de recette à suivre, pas de liste de courses, pas d’ingrédient
            qui finit à la poubelle. Juste des pâtes, du riz ou ce que tu as sous
            la main.
          </p>
        </div>
        <div className="steps">
          <div className="step">
            <div className="k">
              <b>Étape 1</b>
              <span>0 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <Moon color={BOLO} width={60} height={32} />
              <Moon color={BOLO} width={60} height={32} />
            </div>
            <h3>Sors un palet par personne</h3>
            <p>Pas besoin de décongeler, pas besoin de balance. Deux convives, deux palets.</p>
          </div>
          <div className="step">
            <div className="k">
              <b>Étape 2</b>
              <span>8 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 120 84">
                <path d="M14 40h92v22a18 18 0 0 1-18 18H32a18 18 0 0 1-18-18Z" fill="#2A211B" />
                <rect x="106" y="46" width="12" height="6" rx="3" fill="#2A211B" />
                <path d="M30 40a16 16 0 0 1 32 0Z" fill={BOLO} />
                <path d="M58 40a16 16 0 0 1 32 0Z" fill={BOLO} />
                <path
                  d="M40 26c-4-6 4-8 0-14M60 24c-4-6 4-8 0-14M80 26c-4-6 4-8 0-14"
                  fill="none"
                  stroke="#C9A15A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Laisse fondre à feu doux</h3>
            <p>
              Dans une petite casserole, pendant que l’eau des pâtes bout. Ou deux
              minutes au micro-ondes.
              <Hyp title="Temps de réchauffage à valider en tests" />
            </p>
          </div>
          <div className="step">
            <div className="k">
              <b>Étape 3</b>
              <span>10 min</span>
            </div>
            <div className="vis" aria-hidden="true">
              <svg viewBox="0 0 120 84">
                <ellipse cx="60" cy="58" rx="54" ry="20" fill="#EDE4D3" stroke="#2A211B" strokeWidth="2" />
                <ellipse cx="60" cy="54" rx="34" ry="11" fill={BOLO} />
                <path
                  d="M36 52c8-6 14 4 22-2s14 4 22-2"
                  fill="none"
                  stroke="#EFC84A"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <h3>Mélange, sers, c’est prêt</h3>
            <p>Un plat qui a le goût du dimanche, un soir où tu n’avais envie de rien.</p>
          </div>
        </div>
        <div className="howrow">
          <div className="t">
            <p className="eyebrow">Un palet, une assiette</p>
            <h3>
              Le dîner s’adapte <span className="it">à qui est là ce soir.</span>
            </h3>
            <p>
              Chaque palet en demi-lune fait une assiette. Tu en sors autant qu’il
              y a de monde à table, le reste attend au congélateur. Rien d’entamé
              qui traîne au frigo.
              <Hyp title="Environ 110 g par palet, selon la recette" />
            </p>
          </div>
          <div className="counter" aria-label="Combien de palets selon le nombre de convives">
            {GUESTS.map((g) => (
              <div key={g.label}>
                <span>{g.label}</span>
                <span className="m">
                  {Array.from({ length: g.n }, (_, i) => (
                    <Moon key={i} color={BOLO} width={30} height={16} />
                  ))}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
