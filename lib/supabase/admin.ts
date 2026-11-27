import "server-only";

import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";
import { getSupabaseSecretKey, getSupabaseUrl } from "./env";

/**
 * Client avec la clé secrète (service role) : ignore RLS.
 * Serveur uniquement (Server Actions, Route Handlers).
 *
 * Renvoie `null` si la clé secrète n'est pas configurée.
 */
export function createAdminClient(): SupabaseClient<Database> | null {
  const url = getSupabaseUrl();
  const key = getSupabaseSecretKey();
  if (!url || !key) return null;

  return createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
