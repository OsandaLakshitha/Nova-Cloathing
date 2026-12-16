"use client";
import { useTransition } from "react";
import { updateOrderStatus } from "@/app/admin/actions";
import { ORDER_STATUSES } from "@/lib/format";

export default function StatusSelect({ id, status }: { id: string; status: string }) {
  const [pending, start] = useTransition();
  return (
    <select
      defaultValue={status} disabled={pending} aria-label="Order status"
      onChange={(e) => start(() => updateOrderStatus(id, e.target.value))}
      className="border border-line bg-transparent px-2 py-1.5 text-[11px] uppercase tracking-[0.12em] outline-none focus:border-ink disabled:opacity-50"
    >
      {ORDER_STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
    </select>
  );
}
