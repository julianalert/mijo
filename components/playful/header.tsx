import { Hyp } from "@/components/hyp";
import type { Plan } from "@/lib/catalog/types";
import { formatEuros } from "@/lib/format";

/** Bandeau du haut : la première box avec livraison offerte. */
export function PromoBar({ plans }: { plans: Plan[] }) {
  const plan = plans.find((p) => p.freeShipping);
  if (!plan) return null;
  return (
    <div className="promo">
      Livraison offerte dès la box {plan.name}{" "}
      <b>
        · {plan.paletCount} assiettes · {formatEuros(plan.priceCents)}
      </b>
      <Hyp title="Prix et franco à valider" />
    </div>
  );
}

const LINKS = [
  { href: "#le-soir", label: "Le soir" },
  { href: "#comment", label: "Comment ça marche" },
  { href: "#sauces", label: "Les sauces" },
  { href: "#box", label: "Les box" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <nav className="nav" aria-label="Navigation principale">
      <div className="wrap">
        <a href="#top" aria-label="MIJO, retour en haut">
          <span className="logo" role="img" aria-label="MIJO" />
        </a>
        <ul>
          {LINKS.map((l) => (
            <li key={l.href}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <a className="btn red" href="#box">
          Ma box
        </a>
      </div>
    </nav>
  );
}
