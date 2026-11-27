import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { getSupabasePublishableKey, getSupabaseUrl } from "./env";

/**
 * Client sans cookies, avec la clé publishable, pour lire les données
 * publiques (catalogue). Utilisable dans un scope `"use cache"`, contrairement
 * au client de `./server` qui lit les cookies de la requête.
 *
 * Renvoie `null` si Supabase n'est pas configuré.
 */
export function createPublicClient(): SupabaseClient<Database> | null {
  const url = getSupabaseUrl();
  const key = getSupabasePublishableKey();
  if (!url || !key) return null;

  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
