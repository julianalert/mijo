"use client";

import { useBoxComposer } from "@/components/box/use-box-composer";
import type { Plan, Sauce } from "@/lib/catalog/types";
import { formatEuros, shippingLabel } from "@/lib/format";
import { Moon } from "./moons";

/** Descriptions de box propres à la v1. */
const V1_PLAN_COPY: Record<string, string> = {
  decouverte: "Pour goûter les six sauces.",
  signature: "Trois à quatre semaines de soirs de semaine.",
  "grand-congelo": "Pour une famille qui dîne à quatre.",
};

export function BoxComposer({ plans, sauces }: { plans: Plan[]; sauces: Sauce[] }) {
  const box = useBoxComposer({ plans, sauces, source: "v1" });
  const { plan, counts, total, remaining } = box;

  let orderLabel = "Commander ma box";
  if (box.isPending) orderLabel = "Envoi…";
  else if (remaining > 0)
    orderLabel = `Encore ${remaining} palet${remaining > 1 ? "s" : ""} à choisir`;

  return (
    <>
      <div className="plans" role="group" aria-label="Taille de la box">
        {plans.map((p) => (
          <button
            key={p.id}
            className="plan"
            type="button"
            aria-pressed={p.id === plan.id}
            onClick={() => box.selectPlan(p.id)}
          >
            <span className="name">
              <b>{p.name}</b>
              {p.badge && <small>{p.badge}</small>}
            </span>
            <span className="price">{formatEuros(p.priceCents)}</span>
            <span className="per">
              {p.paletCount} palets · {p.paletCount} assiettes ·{" "}
              {formatEuros(p.priceCents / p.paletCount)} l’assiette
            </span>
            <span className="desc">
              {V1_PLAN_COPY[p.id] ?? p.description} Livraison :{" "}
              {shippingLabel(p.freeShipping).toLowerCase()}.
            </span>
            <span className="moons">
              {Array.from({ length: p.paletCount }, (_, i) => (
                <Moon key={i} color="#2A211B" width={18} height={10} />
              ))}
            </span>
          </button>
        ))}
      </div>

      <div className="composer on-ink">
        <div>
          <h3>Compose ta box</h3>
          <p className="sub">Choisis {plan.paletCount} palets, panache comme tu veux.</p>
          <div className="rows">
            {sauces.map((s) => {
              const count = counts[s.id] ?? 0;
              return (
                <div className="row" key={s.id}>
                  <Moon color={s.color} />
                  <span className="nm">
                    {s.name}
                    <span>{s.tagline}</span>
                  </span>
                  <span className="stepper">
                    <button
                      type="button"
                      aria-label={`Retirer un palet ${s.name}`}
                      disabled={count === 0}
                      onClick={() => box.step(s.id, -1)}
                    >
                      −
                    </button>
                    <output aria-label={`Palets ${s.name}`}>{count}</output>
                    <button
                      type="button"
                      aria-label={`Ajouter un palet ${s.name}`}
                      disabled={remaining <= 0}
                      onClick={() => box.step(s.id, 1)}
                    >
                      +
                    </button>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
        <div className="summary" aria-live="polite">
          <div className="sumline">
            <span>Palets choisis</span>
            <b>
              {total} / {plan.paletCount}
            </b>
          </div>
          <div className="bar">
            <i style={{ width: `${(100 * total) / plan.paletCount}%` }} />
          </div>
          <div className="sumline">
            <span>Assiettes</span>
            <b>{total}</b>
          </div>
          <div className="sumline">
            <span>Prix par assiette</span>
            <b>{formatEuros(plan.priceCents / plan.paletCount)}</b>
          </div>
          <div className="sumline">
            <span>Livraison</span>
            <b>{shippingLabel(plan.freeShipping)}</b>
          </div>
          <div className="sumtotal">
            <span>Total</span>
            <b>{formatEuros(plan.priceCents)}</b>
          </div>
          <button
            className="btn light"
            type="button"
            disabled={remaining !== 0 || box.isPending}
            onClick={box.order}
          >
            {orderLabel}
          </button>
          <p className="notice">{box.notice}</p>
        </div>
      </div>
    </>
  );
}
