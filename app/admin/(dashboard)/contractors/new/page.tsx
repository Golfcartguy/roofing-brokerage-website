import type { Metadata } from "next";
import Link from "next/link";
import ContractorForm from "@/components/admin/ContractorForm";
import { requireAdmin } from "@/lib/admin/auth";

export const metadata: Metadata = { title: "Add contractor" };

export default async function NewContractorPage() {
  await requireAdmin();
  return (
    <div className="max-w-3xl">
      <Link href="/admin/contractors" className="text-sm text-slate-soft hover:text-brand-700">← All contractors</Link>
      <h1 className="mt-3 font-display text-3xl font-extrabold">Add contractor</h1>
      <div className="mt-6"><ContractorForm /></div>
    </div>
  );
}
