export const LEAD_STATUSES = ["new", "contacted", "referred", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABELS: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  referred: "Referred",
  won: "Won",
  lost: "Lost",
};

export const STATUS_STYLES: Record<LeadStatus, string> = {
  new: "bg-brand-100 text-brand-900",
  contacted: "bg-amber-100 text-amber-900",
  referred: "bg-violet-100 text-violet-900",
  won: "bg-emerald-100 text-emerald-900",
  lost: "bg-charcoal/10 text-slate-soft",
};

export type Lead = {
  id: string;
  created_at: string;
  updated_at: string;
  status: LeadStatus;
  name: string;
  phone: string;
  email: string | null;
  contact_method: string | null;
  address: string | null;
  zip: string | null;
  property_type: string | null;
  service: string | null;
  roof_type: string | null;
  roof_size: string | null;
  timeline: string | null;
  description: string | null;
  photos: string[];
  contractor_id: string | null;
  referred_at: string | null;
  earning_type: "fee" | "discount" | null;
  earning_amount: number | null;
  notes: string | null;
};

export function isLeadStatus(v: unknown): v is LeadStatus {
  return typeof v === "string" && (LEAD_STATUSES as readonly string[]).includes(v);
}

export function formatDate(iso: string | null, withTime = false) {
  if (!iso) return "—";
  const d = new Date(iso.length === 10 ? `${iso}T12:00:00` : iso);
  return d.toLocaleString("en-US", {
    timeZone: "America/Chicago",
    month: "short",
    day: "numeric",
    year: "numeric",
    ...(withTime ? { hour: "numeric", minute: "2-digit" } : {}),
  });
}

export const SERVICE_LABELS: Record<string, string> = {
  repair: "Repair / leak",
  replacement: "Replacement",
  storm: "Storm damage",
  inspection: "Inspection",
  other: "Something else",
};

export function serviceLabel(v: string | null) {
  return v ? SERVICE_LABELS[v] ?? v : "—";
}
