import { saveReferral } from "@/app/admin/actions";
import { expiryState, type Contractor } from "@/lib/admin/contractors";
import { formatDate, type Lead } from "@/lib/admin/types";

type Option = Pick<Contractor, "id" | "name" | "company" | "active" | "license_expiry" | "insurance_expiry">;

/** Assign a lead to a contractor and record the referral fee or discount earned. */
export default function ReferralForm({ lead, contractors }: { lead: Lead; contractors: Option[] }) {
  const options = contractors.filter((c) => c.active || c.id === lead.contractor_id);
  const label = (c: Option) => {
    const expired = [c.license_expiry, c.insurance_expiry].some((d) => expiryState(d) === "expired");
    return `${c.company || c.name}${c.company ? ` (${c.name})` : ""}${expired ? " ⚠ expired documents" : ""}${c.active ? "" : " (inactive)"}`;
  };
  return (
    <form action={saveReferral} className="mt-3 space-y-3">
      <input type="hidden" name="id" value={lead.id} />
      <div>
        <label className="label" htmlFor="contractor_id">Contractor</label>
        <select id="contractor_id" name="contractor_id" defaultValue={lead.contractor_id ?? ""} className="field">
          <option value="">Not assigned</option>
          {options.map((c) => <option key={c.id} value={c.id}>{label(c)}</option>)}
        </select>
        {lead.referred_at && <p className="mt-1 text-xs text-slate-soft">Referred {formatDate(lead.referred_at, true)}</p>}
        {options.length === 0 && <p className="mt-1 text-xs text-slate-soft">Add contractors first on the Contractors page.</p>}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="label" htmlFor="earning_type">Earned as</label>
          <select id="earning_type" name="earning_type" defaultValue={lead.earning_type ?? ""} className="field">
            <option value="">—</option>
            <option value="fee">Referral fee</option>
            <option value="discount">Discount</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="earning_amount">Amount ($)</label>
          <input id="earning_amount" name="earning_amount" type="number" min="0" max="1000000" step="0.01" inputMode="decimal" defaultValue={lead.earning_amount ?? ""} placeholder="0.00" className="field" />
        </div>
      </div>
      <button className="btn-secondary px-4 py-2 text-sm">Save referral</button>
      <p className="text-xs text-slate-soft">Choosing a contractor for a new or contacted lead marks it as Referred. Change it to Won or Lost once you know the outcome.</p>
    </form>
  );
}
