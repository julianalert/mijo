"use server";

import { getCatalog } from "@/lib/catalog/get-catalog";
import { createAdminClient } from "@/lib/supabase/admin";

export type BoxSource = "playful" | "v1";

export type BoxSubmission = {
  planId: string;
  /** Quantité de palets par id de sauce. */
  items: Record<string, number>;
  source: BoxSource;
};

export type BoxSubmissionResult =
  | { status: "saved"; reference: string }
  /** Supabase pas branché : la maquette se comporte comme avant. */
  | { status: "demo" }
  | { status: "invalid"; message: string }
  | { status: "error" };

const SOURCES: readonly BoxSource[] = ["playful", "v1"];

/**
 * Enregistre une box composée (statut "draft"). Le paiement n'est pas encore
 * branché. Toute l'entrée vient du navigateur : elle est revalidée ici, puis
 * une seconde fois en base par create_draft_order, qui fixe aussi le prix.
 */
export async function submitBox(
  input: BoxSubmission,
): Promise<BoxSubmissionResult> {
  const { plans, sauces } = await getCatalog();

  const plan =
    typeof input?.planId === "string"
      ? plans.find((p) => p.id === input.planId)
      : undefined;
  if (!plan) return { status: "invalid", message: "Cette box n’existe pas." };

  const source = SOURCES.includes(input.source) ? input.source : "playful";

  if (typeof input.items !== "object" || input.items === null) {
    return { status: "invalid", message: "Composition de box invalide." };
  }
  const sauceIds = new Set(sauces.map((s) => s.id));
  const items: Record<string, number> = {};
  let total = 0;
  for (const [sauceId, quantity] of Object.entries(input.items)) {
    if (
      !sauceIds.has(sauceId) ||
      !Number.isInteger(quantity) ||
      quantity < 0 ||
      quantity > plan.paletCount
    ) {
      return { status: "invalid", message: "Composition de box invalide." };
    }
    if (quantity > 0) items[sauceId] = quantity;
    total += quantity;
  }
  if (total !== plan.paletCount) {
    return {
      status: "invalid",
      message: `La box ${plan.name} contient ${plan.paletCount} palets.`,
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { status: "demo" };

  const { data: orderId, error } = await supabase.rpc("create_draft_order", {
    p_plan_id: plan.id,
    p_items: items,
    p_source: source,
  });
  if (error || !orderId) {
    console.error("create_draft_order a échoué", error);
    return { status: "error" };
  }

  return { status: "saved", reference: orderId.slice(0, 8).toUpperCase() };
}
