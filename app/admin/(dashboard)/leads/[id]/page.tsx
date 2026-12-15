import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StatusBadge from "@/components/admin/StatusBadge";
import StatusSelect from "@/components/admin/StatusSelect";
import ReferralForm from "@/components/admin/ReferralForm";
import { updateLeadNotes } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { formatDate, serviceLabel, type Lead } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Lead" };

export default async function LeadPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { supabase } = await requireAdmin();
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await supabase.from("leads").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const lead = data as Lead;
  const { data: contractors } = await supabase
    .from("contractors")
    .select("id, name, company, active, license_expiry, insurance_expiry")
    .order("name");

  const details: [string, string | null][] = [
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Best way to reach", lead.contact_method],
    ["Address", lead.address],
    ["ZIP", lead.zip],
    ["Property", lead.property_type],
    ["Service", serviceLabel(lead.service)],
    ["Roof type", lead.roof_type],
    ["Approx. size", lead.roof_size],
    ["Timeline", lead.timeline],
    ["Received", formatDate(lead.created_at, true)],
  ];

  return (
    <div>
      <Link href="/admin" className="text-sm text-slate-soft hover:text-brand-700">← All leads</Link>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-extrabold">{lead.name}</h1>
        <StatusBadge status={lead.status} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-charcoal/10 bg-white p-5 lg:col-span-2">
          <h2 className="font-display text-lg font-bold">Request</h2>
          <dl className="mt-4 grid gap-x-6 gap-y-3 sm:grid-cols-2">
            {details.map(([k, v]) => (
              <div key={k}>
                <dt className="text-xs font-semibold uppercase tracking-wider text-slate-soft">{k}</dt>
                <dd className="mt-0.5 break-words">
                  {k === "Phone" && v ? <a href={`tel:${v.replace(/\D/g, "")}`} className="font-semibold text-brand-600">{v}</a>
                    : k === "Email" && v ? <a href={`mailto:${v}`} className="font-semibold text-brand-600">{v}</a>
                    : v || "—"}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-5">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-soft">Description</h3>
            <p className="mt-1 whitespace-pre-wrap">{lead.description || "—"}</p>
          </div>
          {lead.photos.length > 0 && (
            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-soft">Photos</h3>
              <div className="mt-2 grid grid-cols-3 gap-3 sm:grid-cols-5">
                {lead.photos.map((url, i) => (
                  <a key={url} href={url} target="_blank" rel="noreferrer" className="block aspect-square overflow-hidden rounded-md border border-charcoal/10 bg-sand">
                    {/* eslint-disable-next-line @next/next/no-img-element -- photos live in Vercel Blob */}
                    <img src={url} alt={`Photo ${i + 1}`} className="h-full w-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </section>

        <aside className="space-y-6">
          <section className="rounded-xl border border-charcoal/10 bg-white p-5">
            <h2 className="font-display text-lg font-bold">Status</h2>
            <div className="mt-3"><StatusSelect id={lead.id} status={lead.status} /></div>
            <p className="mt-2 text-xs text-slate-soft">Last updated {formatDate(lead.updated_at, true)}</p>
          </section>
          <section className="rounded-xl border border-charcoal/10 bg-white p-5">
            <h2 className="font-display text-lg font-bold">Referral</h2>
            <ReferralForm lead={lead} contractors={contractors ?? []} />
          </section>
          <section className="rounded-xl border border-charcoal/10 bg-white p-5">
            <h2 className="font-display text-lg font-bold">Notes</h2>
            <form action={updateLeadNotes} className="mt-3 space-y-3">
              <input type="hidden" name="id" value={lead.id} />
              <textarea name="notes" rows={5} defaultValue={lead.notes ?? ""} className="field" placeholder="Private notes about this lead" />
              <button className="btn-secondary px-4 py-2 text-sm">Save notes</button>
            </form>
          </section>
        </aside>
      </div>
    </div>
  );
}
