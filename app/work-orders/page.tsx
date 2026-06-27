"use client";

import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { StatusBadge } from "@/components/ui/badge";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { NewWorkOrderButton } from "@/components/work-order-modal";
import { useI18n } from "@/components/config-provider";
import {
  WORK_ORDERS,
  STATUSES,
  customerById,
  customerName,
  vehicleById,
  vehicleLabel,
  type WorkOrderStatus,
} from "@/lib/data";
import { localizeService, localizeMechanic } from "@/lib/i18n";
import { formatKWD, formatNumber, cn } from "@/lib/utils";

type Filter = "All" | WorkOrderStatus;

export default function WorkOrdersPage() {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("All");

  const rows = WORK_ORDERS.filter((w) => filter === "All" || w.status === filter);
  const count = (f: Filter) =>
    f === "All" ? WORK_ORDERS.length : WORK_ORDERS.filter((w) => w.status === f).length;

  const filters: Filter[] = ["All", ...STATUSES];
  const open = count("In Progress") + count("Waiting Parts");

  return (
    <AppShell
      title={t("workOrders")}
      subtitle={`${formatNumber(WORK_ORDERS.length, lang)} ${t("jobs")} · ${formatNumber(open, lang)} ${t("open")}`}
      actions={<NewWorkOrderButton />}
    >
      <div className="mb-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors",
              filter === f
                ? "border-gray-900 bg-gray-900 text-white"
                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50",
            )}
          >
            {f === "All" ? t("all") : t(f)}
            <span
              className={cn(
                "rounded-full px-1.5 text-xs tnum",
                filter === f ? "bg-white/20 text-white" : "bg-gray-100 text-gray-500",
              )}
            >
              {formatNumber(count(f), lang)}
            </span>
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <Table minWidth={860}>
          <Thead>
            <Th>{t("orderNo")}</Th>
            <Th>{t("customer")}</Th>
            <Th>{t("vehicle")}</Th>
            <Th>{t("service")}</Th>
            <Th>{t("mechanic")}</Th>
            <Th>{t("status")}</Th>
            <Th end>{t("estimate")}</Th>
            <Th end>{t("actual")}</Th>
          </Thead>
          <Tbody>
            {rows.map((w, i) => (
              <Tr key={w.id} index={i}>
                <Td mono className="font-medium text-brand">{w.id}</Td>
                <Td className="font-medium text-gray-900">{customerName(customerById(w.customerId), lang)}</Td>
                <Td>{vehicleLabel(vehicleById(w.vehicleId))}</Td>
                <Td>{localizeService(w.serviceType, lang)}</Td>
                <Td className="text-gray-500">{localizeMechanic(w.mechanic, lang)}</Td>
                <Td><StatusBadge status={w.status} /></Td>
                <Td end>{formatKWD(w.estimatedCost, lang)}</Td>
                <Td end className="font-medium text-gray-900">
                  {w.actualCost != null ? formatKWD(w.actualCost, lang) : "—"}
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
        {rows.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-gray-500">{t("noOrders")}</p>
        )}
      </Card>
    </AppShell>
  );
}
