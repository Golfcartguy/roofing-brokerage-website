import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContractorForm from "@/components/admin/ContractorForm";
import ExpiryBadge from "@/components/admin/ExpiryBadge";
import { deleteContractor } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import type { Contractor } from "@/lib/admin/contractors";

export const metadata: Metadata = { title: "Contractor" };

export default async function ContractorPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("contractors").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const c = data as Contractor;

  return (
    <div className="max-w-3xl">
      <Link href="/admin/contractors" className="text-sm text-slate-soft hover:text-brand-700">← All contractors</Link>
      <h1 className="mt-3 font-display text-3xl font-extrabold">{c.company || c.name}</h1>
      <div className="mt-3 flex flex-wrap gap-2">
        <ExpiryBadge label="License" date={c.license_expiry} />
        <ExpiryBadge label="Insurance" date={c.insurance_expiry} />
      </div>
      <div className="mt-6"><ContractorForm contractor={c} /></div>

      <form action={deleteContractor} className="mt-8 rounded-xl border border-red-200 bg-white p-5">
        <input type="hidden" name="id" value={c.id} />
        <h2 className="font-display font-bold text-red-800">Delete contractor</h2>
        <p className="mt-1 text-sm text-slate-soft">Leads assigned to this contractor stay, but lose the assignment. To keep the history, uncheck &ldquo;Active&rdquo; instead.</p>
        <button className="mt-3 rounded-md border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button>
      </form>
    </div>
  );
}
