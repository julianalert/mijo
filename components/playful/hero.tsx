import { Hyp } from "@/components/hyp";
import type { Sauce } from "@/lib/catalog/types";
import { DISH_PHOTOS } from "@/lib/images";
import { HeroCarousel, type Slide } from "./hero-carousel";

export function Hero({ sauces }: { sauces: Sauce[] }) {
  const slides: Slide[] = sauces.flatMap((s) => {
    const photo = DISH_PHOTOS[s.id];
    return photo
      ? [{ id: s.id, name: s.name, tagline: s.tagline, color: s.color, photo }]
      : [];
  });

  return (
    <header className="hero">
      <div className="wrap">
        <div className="copy">
          <h1 className="shout">
            Et ce soir, on <span className="stk r">mange&nbsp;quoi&nbsp;?</span>
          </h1>
          <p className="lede">
            Il est 19 h, tu rentres, et personne n’a décidé du dîner. Nous, on a
            déjà fait le plus long : une sauce mijotée trois heures, qui t’attend
            au congélo. Toi, tu cuis les pâtes.
          </p>
          <div className="ctas">
            <a className="btn red" href="#box">
              Je remplis mon congélo →
            </a>
            <small>
              Prêt en 10 min · ≈ 3 € l’assiette
              <Hyp title="Box Signature : 64,90 € / 24 palets, plus les pâtes" />
            </small>
          </div>
        </div>
        {slides.length > 0 && <HeroCarousel slides={slides} />}
      </div>
    </header>
  );
}
