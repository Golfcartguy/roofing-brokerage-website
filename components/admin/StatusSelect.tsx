"use client";

import { useTransition } from "react";
import { updateLeadStatus } from "@/app/admin/actions";
import { LEAD_STATUSES, STATUS_LABELS, type LeadStatus } from "@/lib/admin/types";

/** Changes a lead's status as soon as a new one is picked. */
export default function StatusSelect({ id, status }: { id: string; status: LeadStatus }) {
  const [pending, start] = useTransition();
  return (
    <select
      aria-label="Lead status"
      defaultValue={status}
      disabled={pending}
      onChange={(e) => {
        const fd = new FormData();
        fd.set("id", id);
        fd.set("status", e.target.value);
        start(() => updateLeadStatus(fd));
      }}
      className="rounded-md border border-charcoal/20 bg-white px-2 py-1.5 text-sm disabled:opacity-60"
    >
      {LEAD_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
    </select>
  );
}
