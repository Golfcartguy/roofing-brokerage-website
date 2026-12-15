import { saveContractor } from "@/app/admin/actions";
import { AREA_OPTIONS, SERVICE_OPTIONS, type Contractor } from "@/lib/admin/contractors";

/** Add or edit a contractor. */
export default function ContractorForm({ contractor }: { contractor?: Contractor }) {
  const c = contractor;
  const otherAreas = (c?.areas ?? []).filter((a) => !AREA_OPTIONS.includes(a)).join(", ");
  return (
    <form action={saveContractor} className="space-y-8 rounded-xl border border-charcoal/10 bg-white p-5 sm:p-6">
      {c && <input type="hidden" name="id" value={c.id} />}

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-2 font-display text-lg font-bold">Contact</legend>
        <Field label="Contact name *" name="name" defaultValue={c?.name} required />
        <Field label="Company" name="company" defaultValue={c?.company} />
        <Field label="Phone" name="phone" type="tel" defaultValue={c?.phone} />
        <Field label="Email" name="email" type="email" defaultValue={c?.email} />
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-3">
        <legend className="mb-2 font-display text-lg font-bold">License and insurance</legend>
        <Field label="License number" name="license_number" defaultValue={c?.license_number} />
        <Field label="License expires" name="license_expiry" type="date" defaultValue={c?.license_expiry} />
        <Field label="Insurance expires" name="insurance_expiry" type="date" defaultValue={c?.insurance_expiry} />
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">Services</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {SERVICE_OPTIONS.map((s) => (
            <label key={s} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="services" value={s} defaultChecked={c?.services.includes(s)} className="h-4 w-4 accent-brand-600" /> {s}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-lg font-bold">Areas</legend>
        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          {AREA_OPTIONS.map((a) => (
            <label key={a} className="flex items-center gap-2 text-sm">
              <input type="checkbox" name="areas" value={a} defaultChecked={c?.areas.includes(a)} className="h-4 w-4 accent-brand-600" /> {a}
            </label>
          ))}
        </div>
        <div className="mt-4">
          <Field label="Other areas (separate with commas)" name="other_areas" defaultValue={otherAreas} placeholder="e.g. Hammond, Gulfport, Picayune" />
        </div>
      </fieldset>

      <fieldset>
        <legend className="sr-only">Notes and status</legend>
        <label className="label" htmlFor="notes">Notes</label>
        <textarea id="notes" name="notes" rows={4} defaultValue={c?.notes ?? ""} className="field" placeholder="Private notes: pricing, who to ask for, past jobs…" />
        <label className="mt-4 flex items-center gap-2 text-sm">
          <input type="checkbox" name="active" defaultChecked={c ? c.active : true} className="h-4 w-4 accent-brand-600" />
          Active (can be assigned new leads)
        </label>
      </fieldset>

      <button type="submit" className="btn-primary w-full sm:w-auto">{c ? "Save changes" : "Add contractor"}</button>
    </form>
  );
}

function Field({ label, name, defaultValue, type = "text", required, placeholder }: { label: string; name: string; defaultValue?: string | null; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} type={type} required={required} defaultValue={defaultValue ?? ""} placeholder={placeholder} className="field" />
    </div>
  );
}
