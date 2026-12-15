import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Returns a Supabase client for a signed-in admin, or redirects.
 * An admin is a signed-in user whose email is in the `admins` table.
 */
export async function requireAdmin() {
  const supabase = await createClient();
  const { data: auth } = await supabase.auth.getUser();
  if (!auth.user) redirect("/admin/login");

  // Row Level Security only lets admins read this table, so any row back means "admin".
  const { data: rows, error } = await supabase.from("admins").select("email").limit(1);
  if (error || !rows?.length) redirect("/admin/login?error=not-admin");

  return { supabase, user: auth.user };
}
