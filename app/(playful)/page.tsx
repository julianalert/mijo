import { HypToggle } from "@/components/hyp-toggle";
import { Boxes } from "@/components/playful/boxes";
import { End, Faq, Footer } from "@/components/playful/closing";
import { Evening } from "@/components/playful/evening";
import { Nav, PromoBar } from "@/components/playful/header";
import { Hero } from "@/components/playful/hero";
import { Marquee, PROMISES, SAUCE_NAMES } from "@/components/playful/marquee";
import { Beyond, Comparison, Sauces } from "@/components/playful/offer";
import { BluePhoto, Click, Cold, How } from "@/components/playful/story";
import { getCatalog } from "@/lib/catalog/get-catalog";

// Version playful (base de travail), servie sur /.
export default async function PlayfulPage() {
  const { sauces, plans } = await getCatalog();

  return (
    <>
      <PromoBar plans={plans} />
      <Nav />
      <main id="top">
        <Hero sauces={sauces} />
        <Marquee items={PROMISES} />
        <Evening />
        <Click />
        <Cold />
        <BluePhoto />
        <How />
        <Sauces sauces={sauces} />
        <Beyond />
        <Comparison />
        <Marquee items={SAUCE_NAMES} variant="yellow" />
        <Boxes plans={plans} sauces={sauces} />
        <Faq />
        <End />
      </main>
      <Footer />
      <HypToggle storageKey="mijo2-hyp" />
    </>
  );
}
