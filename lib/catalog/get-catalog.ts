import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { FALLBACK_CATALOG } from "./fallback";
import type { Catalog } from "./types";

export const CATALOG_CACHE_TAG = "catalog";

/**
 * Sauces et box actives, triées. Lu dans Supabase si configuré, sinon
 * catalogue de secours. Mis en cache (prérendu dans le shell statique) et
 * rafraîchi toutes les heures, ou à la demande avec
 * `revalidateTag(CATALOG_CACHE_TAG)`.
 */
export async function getCatalog(): Promise<Catalog> {
  "use cache";
  cacheLife("hours");
  cacheTag(CATALOG_CACHE_TAG);

  const supabase = createPublicClient();
  if (!supabase) return FALLBACK_CATALOG;

  const [sauces, plans] = await Promise.all([
    supabase
      .from("sauces")
      .select("id, name, tagline, color, category, description, pairings")
      .eq("is_active", true)
      .order("sort_order"),
    supabase
      .from("plans")
      .select(
        "id, name, palet_count, price_cents, free_shipping, description, badge",
      )
      .eq("is_active", true)
      .order("sort_order"),
  ]);

  if (sauces.error || plans.error) {
    const message = (sauces.error ?? plans.error)?.message;
    throw new Error(
      `Lecture du catalogue Supabase impossible (${message}). Les migrations de supabase/migrations sont-elles appliquées ?`,
    );
  }
  if (sauces.data.length === 0 || plans.data.length === 0) {
    throw new Error(
      "Catalogue Supabase vide : aucune sauce ou aucune box active.",
    );
  }

  return {
    sauces: sauces.data,
    plans: plans.data.map((p) => ({
      id: p.id,
      name: p.name,
      paletCount: p.palet_count,
      priceCents: p.price_cents,
      freeShipping: p.free_shipping,
      description: p.description,
      badge: p.badge,
    })),
  };
}
