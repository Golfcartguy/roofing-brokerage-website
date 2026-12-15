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

function text(formData: FormData, key: string, max = 200) {
  const v = String(formData.get(key) ?? "").trim().slice(0, max);
  return v || null;
}

function date(formData: FormData, key: string) {
  const v = String(formData.get(key) ?? "");
  return /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null;
}

export async function saveContractor(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  const name = text(formData, "name");
  if (!name) throw new Error("A contractor needs a name.");
  const other = String(formData.get("other_areas") ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const row = {
    name,
    company: text(formData, "company"),
    phone: text(formData, "phone", 40),
    email: text(formData, "email"),
    license_number: text(formData, "license_number", 80),
    license_expiry: date(formData, "license_expiry"),
    insurance_expiry: date(formData, "insurance_expiry"),
    services: formData.getAll("services").map(String).slice(0, 30),
    areas: [...new Set([...formData.getAll("areas").map(String), ...other])].slice(0, 50),
    notes: text(formData, "notes", 5000),
    active: formData.get("active") === "on",
  };
  const { error } = id
    ? await supabase.from("contractors").update(row).eq("id", id)
    : await supabase.from("contractors").insert(row);
  if (error) throw new Error(`Couldn't save the contractor: ${error.message}`);
  revalidatePath("/admin/contractors");
  redirect("/admin/contractors");
}

export async function deleteContractor(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!id) return;
  const { error } = await supabase.from("contractors").delete().eq("id", id);
  if (error) throw new Error(`Couldn't delete the contractor: ${error.message}`);
  revalidatePath("/admin/contractors");
  redirect("/admin/contractors");
}

export async function saveReferral(formData: FormData) {
  const { supabase } = await requireAdmin();
  const id = text(formData, "id");
  if (!id) return;
  const contractorId = text(formData, "contractor_id");
  const earningType = formData.get("earning_type");
  const amountRaw = String(formData.get("earning_amount") ?? "").replace(/[$,\s]/g, "");
  const amount = amountRaw === "" ? null : Number(amountRaw);
  if (amount !== null && (!Number.isFinite(amount) || amount < 0 || amount > 1_000_000)) {
    throw new Error("Enter the amount as a number, like 250 or 250.00.");
  }

  const { data: current } = await supabase.from("leads").select("status, referred_at, contractor_id").eq("id", id).maybeSingle();
  if (!current) return;

  const update: Record<string, unknown> = {
    contractor_id: contractorId,
    earning_type: earningType === "fee" || earningType === "discount" ? earningType : null,
    earning_amount: amount,
  };
  // Assigning a contractor to a new or contacted lead marks it as referred.
  if (contractorId && contractorId !== current.contractor_id) {
    update.referred_at = new Date().toISOString();
    if (current.status === "new" || current.status === "contacted") update.status = "referred";
  }
  if (!contractorId) update.referred_at = null;

  const { error } = await supabase.from("leads").update(update).eq("id", id);
  if (error) throw new Error(`Couldn't save the referral: ${error.message}`);
  revalidatePath("/admin");
  revalidatePath("/admin/stats");
  revalidatePath(`/admin/leads/${id}`);
}
