import { expiryState, expiryText } from "@/lib/admin/contractors";
import { formatDate } from "@/lib/admin/types";

const styles = {
  missing: "bg-charcoal/10 text-slate-soft",
  expired: "bg-red-100 text-red-800",
  soon: "bg-amber-100 text-amber-900",
  ok: "bg-emerald-50 text-emerald-800",
};

export default function ExpiryBadge({ label, date }: { label: string; date: string | null }) {
  const state = expiryState(date);
  return (
    <span className={`inline-flex flex-wrap items-center gap-x-1 rounded-md px-2 py-1 text-xs ${styles[state]}`}>
      <span className="font-semibold">{label}:</span>
      <span>{date ? formatDate(date) : ""}</span>
      <span>{date ? `(${expiryText(date)})` : expiryText(date)}</span>
    </span>
  );
}
