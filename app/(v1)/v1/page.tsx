import { HypToggle } from "@/components/hyp-toggle";
import { Boxes, End, Faq, Footer } from "@/components/v1/closing";
import { Nav } from "@/components/v1/nav";
import { Beyond, Compare, Kitchen, Sauces } from "@/components/v1/offer";
import { Break, Evening, Hero, How, Long } from "@/components/v1/story";
import { getCatalog } from "@/lib/catalog/get-catalog";

// Première version, plus sobre, servie sur /v1.
export default async function V1Page() {
  const { sauces, plans } = await getCatalog();

  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <Evening />
        <Long />
        <Break />
        <How />
        <Sauces sauces={sauces} />
        <Beyond />
        <Compare />
        <Kitchen />
        <Boxes plans={plans} sauces={sauces} />
        <Faq />
        <End />
      </main>
      <Footer />
      <HypToggle storageKey="mijo-hyp" />
    </>
  );
}
