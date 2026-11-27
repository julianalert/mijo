import "server-only";

import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "./database.types";
import { getSupabasePublishableKey, getSupabaseUrl } from "./env";

/**
 * Client lié à la session de l'utilisateur (cookies), pour les Server
 * Components, Server Actions et Route Handlers. Prêt pour l'authentification
 * (comptes, abonnements) ; le site n'en a pas encore besoin.
 *
 * Lire les cookies rend le rendu dynamique : ne pas l'appeler dans un scope
 * `"use cache"`. Pour le catalogue public, utiliser `./public`.
 */
export async function createSupabaseServerClient() {
  const url = getSupabaseUrl();
  const key = getSupabasePublishableKey();
  if (!url || !key) {
    throw new Error(
      "Supabase n'est pas configuré : NEXT_PUBLIC_SUPABASE_URL et NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY sont requis.",
    );
  }

  const cookieStore = await cookies();

  return createServerClient<Database>(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Appelé depuis un Server Component : les cookies sont en lecture
          // seule. Sans effet tant qu'un proxy rafraîchit la session.
        }
      },
    },
  });
}
