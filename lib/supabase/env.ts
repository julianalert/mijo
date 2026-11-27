// Variables d'environnement Supabase.
//
// Les noms suivent l'intégration Supabase de Vercel. Les nouvelles clés
// (publishable / secret) sont prioritaires, les anciennes (anon / service_role)
// restent acceptées.
//
// Les accès à process.env.NEXT_PUBLIC_* doivent rester littéraux pour être
// remplacés au build côté navigateur.

export function getSupabaseUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || undefined;
}

export function getSupabasePublishableKey(): string | undefined {
  return (
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    undefined
  );
}

/** Serveur uniquement. Jamais préfixée NEXT_PUBLIC_. */
export function getSupabaseSecretKey(): string | undefined {
  return (
    process.env.SUPABASE_SECRET_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    undefined
  );
}

export function isSupabaseConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabasePublishableKey());
}
