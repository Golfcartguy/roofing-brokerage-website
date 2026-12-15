import type { Metadata } from "next";
import Link from "next/link";
import ExpiryBadge from "@/components/admin/ExpiryBadge";
import { requireAdmin } from "@/lib/admin/auth";
import { EXPIRY_WARNING_DAYS, needsAttention, type Contractor } from "@/lib/admin/contractors";

export const metadata: Metadata = { title: "Contractors" };

export default async function ContractorsPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("contractors").select("*").order("name");
  const all = (data ?? []) as Contractor[];
  // Contractors needing attention first, then the rest; inactive ones last.
  const sorted = [...all].sort((a, b) => Number(!a.active) - Number(!b.active) || Number(needsAttention(b)) - Number(needsAttention(a)));
  const flagged = all.filter((c) => c.active && needsAttention(c));

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-extrabold">Contractors</h1>
        <Link href="/admin/contractors/new" className="btn-primary px-4 py-2 text-sm">Add contractor</Link>
      </div>

      {flagged.length > 0 && (
        <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
          <strong>{flagged.length} active contractor{flagged.length === 1 ? " has" : "s have"}</strong> a license or insurance that has expired or expires within {EXPIRY_WARNING_DAYS} days. Ask them for updated documents before referring new work.
        </p>
      )}

      {error && <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700">Couldn&apos;t load contractors: {error.message}</p>}
      {!error && all.length === 0 && (
        <p className="mt-6 rounded-xl border border-charcoal/10 bg-white p-8 text-center text-slate-soft">No contractors yet. Add the roofers in your network to start assigning leads.</p>
      )}

      <ul className="mt-6 space-y-3">
        {sorted.map((c) => {
          const flag = c.active && needsAttention(c);
          return (
            <li key={c.id} className={`rounded-xl border bg-white p-4 ${flag ? "border-amber-400 ring-1 ring-amber-300" : "border-charcoal/10"} ${c.active ? "" : "opacity-60"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <Link href={`/admin/contractors/${c.id}`} className="group">
                  <span className="font-display text-lg font-bold group-hover:text-brand-700">{c.company || c.name}</span>
                  {c.company && <span className="ml-2 text-sm text-slate-soft">{c.name}</span>}
                  {!c.active && <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-charcoal/10 px-2 py-0.5 text-xs font-semibold text-slate-soft">Inactive</span>}
                  {flag && <span className="ml-2 inline-block whitespace-nowrap rounded-full bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">Needs attention</span>}
                </Link>
                <div className="flex gap-4 text-sm">
                  {c.phone && <a href={`tel:${c.phone.replace(/\D/g, "")}`} className="font-semibold text-brand-600">{c.phone}</a>}
                  <Link href={`/admin/contractors/${c.id}`} className="text-slate-soft hover:text-brand-700">Edit</Link>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <ExpiryBadge label="License" date={c.license_expiry} />
                <ExpiryBadge label="Insurance" date={c.insurance_expiry} />
              </div>
              {(c.services.length > 0 || c.areas.length > 0) && (
                <p className="mt-3 text-sm text-slate-soft">
                  {c.services.join(", ")}{c.services.length > 0 && c.areas.length > 0 ? " · " : ""}{c.areas.join(", ")}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
