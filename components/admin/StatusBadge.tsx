import { STATUS_LABELS, STATUS_STYLES, type LeadStatus } from "@/lib/admin/types";

export default function StatusBadge({ status }: { status: LeadStatus }) {
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}>{STATUS_LABELS[status]}</span>;
}
