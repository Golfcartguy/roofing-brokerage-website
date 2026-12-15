import { areas } from "@/lib/areas";

export type Contractor = {
  id: string;
  created_at: string;
  name: string;
  company: string | null;
  phone: string | null;
  email: string | null;
  license_number: string | null;
  license_expiry: string | null; // YYYY-MM-DD
  insurance_expiry: string | null; // YYYY-MM-DD
  services: string[];
  areas: string[];
  notes: string | null;
  active: boolean;
};

export const SERVICE_OPTIONS = [
  "Residential",
  "Commercial",
  "Repair",
  "Replacement",
  "Storm damage",
  "Inspection",
  "Metal",
  "Flat / low-slope",
  "Tile / slate",
  "Gutters",
];

export const AREA_OPTIONS = areas.map((a) => a.city);

export const EXPIRY_WARNING_DAYS = 30;

/** Today's date in Louisiana as YYYY-MM-DD. */
function todayCentral() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "America/Chicago" });
}

/** Whole days from today until a YYYY-MM-DD date (negative if past). */
export function daysUntil(date: string) {
  const ms = Date.parse(`${date}T00:00:00Z`) - Date.parse(`${todayCentral()}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

export type ExpiryState = "missing" | "expired" | "soon" | "ok";

export function expiryState(date: string | null): ExpiryState {
  if (!date) return "missing";
  const d = daysUntil(date);
  if (d < 0) return "expired";
  if (d <= EXPIRY_WARNING_DAYS) return "soon";
  return "ok";
}

export function expiryText(date: string | null) {
  if (!date) return "Not on file";
  const d = daysUntil(date);
  if (d < 0) return `Expired ${-d} day${d === -1 ? "" : "s"} ago`;
  if (d === 0) return "Expires today";
  return `Expires in ${d} day${d === 1 ? "" : "s"}`;
}

/** True if the license or insurance has expired or expires within 30 days. */
export function needsAttention(c: Pick<Contractor, "license_expiry" | "insurance_expiry">) {
  return [c.license_expiry, c.insurance_expiry].some((d) => {
    const s = expiryState(d);
    return s === "expired" || s === "soon";
  });
}
