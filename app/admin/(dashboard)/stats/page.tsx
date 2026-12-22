import type { Metadata } from "next";
import { requireAdmin } from "@/lib/admin/auth";
import { money } from "@/lib/admin/money";
import type { LeadStatus } from "@/lib/admin/types";

export const metadata: Metadata = { title: "Stats" };

type Row = {
  created_at: string;
  status: LeadStatus;
  contractor_id: string | null;
  earning_type: "fee" | "discount" | null;
  earning_amount: number | null;
};

/** YYYY-MM for a timestamp, in Louisiana time. */
const monthKey = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "America/Chicago" }).slice(0, 7);
const monthName = (key: string) => new Date(`${key}-15T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const pct = (n: number, d: number) => (d ? `${Math.round((n / d) * 100)}%` : "—");

export default async function StatsPage() {
  const { supabase } = await requireAdmin();
  const [{ data: leadRows, error }, { data: contractorRows }] = await Promise.all([
    supabase.from("leads").select("created_at, status, contractor_id, earning_type, earning_amount"),
    supabase.from("contractors").select("id, name, company"),
  ]);
  const leads = (leadRows ?? []) as Row[];
  const contractors = new Map((contractorRows ?? []).map((c) => [c.id as string, (c.company as string) || (c.name as string)]));

  const thisMonth = monthKey(new Date().toISOString());
  const monthLeads = leads.filter((l) => monthKey(l.created_at) === thisMonth);
  const won = leads.filter((l) => l.status === "won").length;
  const monthWon = monthLeads.filter((l) => l.status === "won").length;
  const totalEarned = leads.reduce((sum, l) => sum + Number(l.earning_amount ?? 0), 0);

  // Earnings by contractor
  const byContractor = new Map<string, { referred: number; won: number; fees: number; discounts: number }>();
  for (const l of leads) {
    if (!l.contractor_id) continue;
    const row = byContractor.get(l.contractor_id) ?? { referred: 0, won: 0, fees: 0, discounts: 0 };
    row.referred += 1;
    if (l.status === "won") row.won += 1;
    if (l.earning_type === "fee") row.fees += Number(l.earning_amount ?? 0);
    if (l.earning_type === "discount") row.discounts += Number(l.earning_amount ?? 0);
    byContractor.set(l.contractor_id, row);
  }
  const earnings = [...byContractor.entries()]
    .map(([id, r]) => ({ id, name: contractors.get(id) ?? "Deleted contractor", ...r, total: r.fees + r.discounts }))
    .sort((a, b) => b.total - a.total || b.referred - a.referred);

  // Last 6 months
  const months: string[] = [];
  const now = new Date();
  for (let i = 5; i >= 0; i--) {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 15));
    months.push(d.toISOString().slice(0, 7));
  }
  if (!months.includes(thisMonth)) { months.shift(); months.push(thisMonth); }

  return (
    <div>
      <h1 className="font-display text-3xl font-extrabold">Stats</h1>
      {error && <p className="mt-6 rounded-md bg-red-50 p-3 text-sm text-red-700">Couldn&apos;t load stats: {error.message}</p>}

      <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Leads this month" value={String(monthLeads.length)} note={monthName(thisMonth)} />
        <Stat label="Conversion rate" value={pct(won, leads.length)} note={`${won} won of ${leads.length} leads, all time`} />
        <Stat label="Conversion this month" value={pct(monthWon, monthLeads.length)} note={`${monthWon} won of ${monthLeads.length}`} />
        <Stat label="Total earned" value={money(totalEarned)} note="Fees and discounts recorded" />
      </dl>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold">Earnings by contractor</h2>
        {earnings.length === 0 ? (
          <p className="mt-3 rounded-xl border border-charcoal/10 bg-white p-6 text-center text-slate-soft">No referrals yet. Assign a lead to a contractor on the lead&apos;s page.</p>
        ) : (
          <div className="mt-3 overflow-x-auto rounded-xl border border-charcoal/10 bg-white">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-charcoal/10 text-xs uppercase tracking-wider text-slate-soft">
                <tr>
                  <th className="px-4 py-3 font-semibold">Contractor</th>
                  <th className="px-4 py-3 text-right font-semibold">Referred</th>
                  <th className="px-4 py-3 text-right font-semibold">Won</th>
                  <th className="px-4 py-3 text-right font-semibold">Fees</th>
                  <th className="px-4 py-3 text-right font-semibold">Discounts</th>
                  <th className="px-4 py-3 text-right font-semibold">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-charcoal/10 tabular-nums">
                {earnings.map((e) => (
                  <tr key={e.id}>
                    <td className="px-4 py-3 font-medium">{e.name}</td>
                    <td className="px-4 py-3 text-right">{e.referred}</td>
                    <td className="px-4 py-3 text-right">{e.won}</td>
                    <td className="px-4 py-3 text-right">{money(e.fees)}</td>
                    <td className="px-4 py-3 text-right">{money(e.discounts)}</td>
                    <td className="px-4 py-3 text-right font-semibold">{money(e.total)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mt-10">
        <h2 className="font-display text-xl font-bold">Last 6 months</h2>
        <div className="mt-3 overflow-x-auto rounded-xl border border-charcoal/10 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-charcoal/10 text-xs uppercase tracking-wider text-slate-soft">
              <tr>
                <th className="px-4 py-3 font-semibold">Month</th>
                <th className="px-4 py-3 text-right font-semibold">Leads</th>
                <th className="px-4 py-3 text-right font-semibold">Won</th>
                <th className="px-4 py-3 text-right font-semibold">Conversion</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-charcoal/10 tabular-nums">
              {[...months].reverse().map((m) => {
                const inMonth = leads.filter((l) => monthKey(l.created_at) === m);
                const w = inMonth.filter((l) => l.status === "won").length;
                return (
                  <tr key={m}>
                    <td className="px-4 py-3">{monthName(m)}</td>
                    <td className="px-4 py-3 text-right">{inMonth.length}</td>
                    <td className="px-4 py-3 text-right">{w}</td>
                    <td className="px-4 py-3 text-right">{pct(w, inMonth.length)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-slate-soft">Conversion rate = leads marked Won ÷ all leads received. Months use Louisiana time.</p>
      </section>
    </div>
  );
}

function Stat({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <div className="rounded-xl border border-charcoal/10 bg-white p-5">
      <dt className="text-sm text-slate-soft">{label}</dt>
      <dd className="mt-1 font-display text-3xl font-extrabold tabular-nums">{value}</dd>
      <dd className="mt-1 text-xs text-slate-soft">{note}</dd>
    </div>
  );
}
