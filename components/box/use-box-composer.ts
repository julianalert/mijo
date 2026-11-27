"use client";

import { useState, useTransition } from "react";
import {
  submitBox,
  type BoxSource,
  type BoxSubmissionResult,
} from "@/app/actions/box";
import type { Plan, Sauce } from "@/lib/catalog/types";

type Counts = Record<string, number>;

/** Répartit n palets le plus également possible, dans l'ordre des sauces. */
function evenSplit(n: number, sauces: Sauce[]): Counts {
  const counts: Counts = Object.fromEntries(sauces.map((s) => [s.id, 0]));
  for (let i = 0; i < n && sauces.length > 0; i++) {
    counts[sauces[i % sauces.length].id]++;
  }
  return counts;
}

function noticeFor(result: BoxSubmissionResult): string {
  switch (result.status) {
    case "saved":
      return `Box enregistrée (réf. ${result.reference}). Le paiement n’est pas encore branché.`;
    case "demo":
      return "Maquette : le paiement n’est pas encore branché.";
    case "invalid":
      return result.message;
    case "error":
      return "La box n’a pas pu être enregistrée. Réessaie dans un instant.";
  }
}

/**
 * État du composeur de box, partagé par les deux versions du site :
 * box choisie, palets par sauce, et envoi de la commande.
 */
export function useBoxComposer({
  plans,
  sauces,
  source,
}: {
  plans: Plan[];
  sauces: Sauce[];
  source: BoxSource;
}) {
  const defaultPlan = plans.find((p) => p.badge) ?? plans[0];
  const [planId, setPlanId] = useState(defaultPlan.id);
  const plan = plans.find((p) => p.id === planId) ?? defaultPlan;

  const [counts, setCounts] = useState<Counts>(() =>
    evenSplit(defaultPlan.paletCount, sauces),
  );
  const [notice, setNotice] = useState("");
  const [isPending, startTransition] = useTransition();

  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const remaining = plan.paletCount - total;

  function selectPlan(id: string) {
    const next = plans.find((p) => p.id === id);
    if (!next) return;
    setPlanId(next.id);
    setCounts(evenSplit(next.paletCount, sauces));
    setNotice("");
  }

  function step(sauceId: string, delta: 1 | -1) {
    if (delta > 0 && remaining <= 0) return;
    setCounts((c) => ({ ...c, [sauceId]: Math.max(0, (c[sauceId] ?? 0) + delta) }));
    setNotice("");
  }

  function order() {
    if (remaining !== 0 || isPending) return;
    startTransition(async () => {
      try {
        const result = await submitBox({ planId: plan.id, items: counts, source });
        setNotice(noticeFor(result));
      } catch {
        setNotice(noticeFor({ status: "error" }));
      }
    });
  }

  return {
    plan,
    counts,
    total,
    remaining,
    notice,
    isPending,
    selectPlan,
    step,
    order,
  };
}
