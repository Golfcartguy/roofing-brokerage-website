// Supabase settings come from environment variables (see README → Owner dashboard).
// Both the newer key names (publishable / secret) and the older ones (anon / service role) work.

export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublicKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export function supabaseSecretKey() {
  return process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
}

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublicKey);
