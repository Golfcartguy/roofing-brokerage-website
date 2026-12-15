import type { Metadata } from "next";
import Link from "next/link";
import StatusBadge from "@/components/admin/StatusBadge";
import StatusSelect from "@/components/admin/StatusSelect";
import { requireAdmin } from "@/lib/admin/auth";
import { EXPIRY_WARNING_DAYS, needsAttention } from "@/lib/admin/contractors";
import { LEAD_STATUSES, STATUS_LABELS, formatDate, isLeadStatus, serviceLabel, type Lead } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Leads" };

type Row = Pick<Lead, "id" | "created_at" | "status" | "name" | "phone" | "zip" | "property_type" | "service"> & {
  contractors: { name: string; company: string | null } | null;
};

export default async function LeadsPage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const filter = isLeadStatus(status) ? status : null;
  const { supabase } = await requireAdmin();

  let query = supabase
    .from("leads")
    .select("id, created_at, status, name, phone, zip, property_type, service, contractors(name, company)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (filter) query = query.eq("status", filter);
  const { data, error } = await query;
  const leads = (data ?? []) as unknown as Row[];

  const { data: counts } = await supabase.from("leads").select("status");
  const countBy = (s: string) => (counts ?? []).filter((r) => r.status === s).length;

  const { data: expiring } = await supabase.from("contractors").select("license_expiry, insurance_expiry").eq("active", true);
  const flagged = (expiring ?? []).filter(needsAttention).length;

  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Leads</h1>

      {flagged > 0 && (
        <Link href="/admin/contractors" className="mt-4 block rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 hover:border-amber-400">
          <strong>{flagged} contractor{flagged === 1 ? "" : "s"}</strong> {flagged === 1 ? "has" : "have"} a license or insurance expiring within {EXPIRY_WARNING_DAYS} days or already expired. View contractors →
        </Link>
      )}

      <nav className="mt-5 flex flex-wrap gap-2 text-sm" aria-label="Filter by status">
        <FilterLink href="/admin" active={!filter} label={`All (${counts?.length ?? 0})`} />
        {LEAD_STATUSES.map((s) => (
          <FilterLink key={s} href={`/admin?status=${s}`} active={filter === s} label={`${STATUS_LABELS[s]} (${countBy(s)})`} />
        ))}
      </nav>

      {error && <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700">Couldn&apos;t load leads: {error.message}</p>}

      {!error && leads.length === 0 && (
        <p className="mt-6 rounded-xl border border-charcoal/10 bg-white p-8 text-center text-slate-soft">
          {filter ? `No ${STATUS_LABELS[filter].toLowerCase()} leads.` : "No leads yet. New requests from the website will show up here."}
        </p>
      )}

      <ul className="mt-6 space-y-3">
        {leads.map((l) => (
          <li key={l.id} className="flex flex-col gap-3 rounded-xl border border-charcoal/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href={`/admin/leads/${l.id}`} className="group min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="font-display text-lg font-bold group-hover:text-brand-700">{l.name}</span>
                <StatusBadge status={l.status} />
              </span>
              <span className="mt-1 block text-sm text-slate-soft">
                {serviceLabel(l.service)} · {l.property_type ?? "—"} · ZIP {l.zip ?? "—"} · {formatDate(l.created_at, true)}
              </span>
              {l.contractors && (
                <span className="mt-0.5 block text-sm text-brand-700">→ {l.contractors.company || l.contractors.name}</span>
              )}
            </Link>
            <div className="flex items-center gap-3">
              <a href={`tel:${l.phone.replace(/\D/g, "")}`} className="text-sm font-semibold text-brand-600">{l.phone}</a>
              <StatusSelect id={l.id} status={l.status} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FilterLink({ href, active, label }: { href: string; active: boolean; label: string }) {
  return (
    <Link
      href={href}
      className={`rounded-full border px-3 py-1 ${active ? "border-brand-600 bg-brand-600 text-white" : "border-charcoal/15 bg-white text-slate-soft hover:border-brand-500"}`}
    >
      {label}
    </Link>
  );
}
