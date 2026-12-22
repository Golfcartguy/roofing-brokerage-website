// Server-only Supabase client that uses the secret key and bypasses Row Level Security.
// Only use it in server code that has already checked its input (the lead form API).
// Never import it into a client component.
import { createClient } from "@supabase/supabase-js";
import { supabaseSecretKey, supabaseUrl } from "@/lib/supabase/env";

export function createServiceClient() {
  const key = supabaseSecretKey();
  if (!supabaseUrl || !key) return null;
  return createClient(supabaseUrl, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
