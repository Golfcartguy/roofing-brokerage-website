"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { isLeadStatus } from "@/lib/admin/types";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export async function signIn(_prev: { error: string } | null, formData: FormData) {
  if (!isSupabaseConfigured) return { error: "Supabase isn't set up yet. See README Step 5." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Enter your email and password." };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "That email and password didn't match." };
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateLeadStatus(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const status = formData.get("status");
  if (!id || !isLeadStatus(status)) return;
  const { error } = await supabase.from("leads").update({ status }).eq("id", id);
  if (error) throw new Error(`Couldn't update the lead: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath(`/admin/leads/${id}`);
}

export async function updateLeadNotes(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const notes = String(formData.get("notes") ?? "").slice(0, 5000);
  if (!id) return;
  const { error } = await supabase.from("leads").update({ notes: notes || null }).eq("id", id);
  if (error) throw new Error(`Couldn't save the notes: ${error.message}`);
  revalidatePath(`/admin/leads/${id}`);
}
