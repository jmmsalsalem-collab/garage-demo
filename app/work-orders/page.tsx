"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { NewWorkOrderButton } from "@/components/work-order-modal";
import {
  WORK_ORDERS,
  STATUSES,
  customerById,
  vehicleById,
  vehicleLabel,
  type WorkOrderStatus,
} from "@/lib/data";
import { formatCurrency, cn } from "@/lib/utils";

type Filter = "All" | WorkOrderStatus;
const FILTERS: Filter[] = ["All", ...STATUSES];

export default function WorkOrdersPage() {
  const [filter, setFilter] = useState<Filter>("All");

  const rows = WORK_ORDERS.filter(
    (w) => filter === "All" || w.status === filter,
  );

  const count = (f: Filter) =>
    f === "All"
      ? WORK_ORDERS.length
      : WORK_ORDERS.filter((w) => w.status === f).length;

  return (
    <AppShell
      title="Work Orders"
      subtitle={`${WORK_ORDERS.length} jobs · ${count("In Progress") + count("Waiting Parts")} open`}
      actions={<NewWorkOrderButton />}
    >
      {/* Filters */}
      <div className="mb-5 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f
                ? "border-brand bg-brand/10 text-white"
                : "border-steel-700 bg-steel-850 text-zinc-400 hover:text-white",
            )}
          >
            {f}
            <span
              className={cn(
                "rounded-full px-1.5 text-xs",
                filter === f
                  ? "bg-brand/20 text-brand"
                  : "bg-steel-800 text-zinc-500",
              )}
            >
              {count(f)}
            </span>
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[860px] text-sm">
            <thead>
              <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Order #</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Vehicle</th>
                <th className="px-5 py-3 font-medium">Service</th>
                <th className="px-5 py-3 font-medium">Mechanic</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Est.</th>
                <th className="px-5 py-3 text-right font-medium">Actual</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((w) => (
                <tr
                  key={w.id}
                  className="border-b border-steel-800 last:border-0 transition-colors hover:bg-steel-800/40"
                >
                  <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs font-medium text-brand">
                    {w.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-zinc-200">
                    {customerById(w.customerId)?.name}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-zinc-300">
                    {vehicleLabel(vehicleById(w.vehicleId))}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-zinc-300">
                    {w.serviceType}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">
                    {w.mechanic}
                  </td>
                  <td className="px-5 py-3.5">
                    <StatusBadge status={w.status} />
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right text-zinc-300">
                    {formatCurrency(w.estimatedCost)}
                  </td>
                  <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-white">
                    {w.actualCost != null ? formatCurrency(w.actualCost) : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-zinc-500">
            No work orders with this status.
          </p>
        )}
      </Card>
    </AppShell>
  );
}
