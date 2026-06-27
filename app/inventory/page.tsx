"use client";

import { AlertTriangle, Package } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { useI18n } from "@/components/config-provider";
import { INVENTORY, partName } from "@/lib/data";
import { formatKWD, formatNumber, cn } from "@/lib/utils";

export default function InventoryPage() {
  const { t, lang } = useI18n();
  const low = INVENTORY.filter((p) => p.inStock <= p.reorderLevel);
  const stockValue = INVENTORY.reduce((s, p) => s + p.inStock * p.unitCost, 0);
  const rows = [...INVENTORY].sort(
    (a, b) => a.inStock - a.reorderLevel - (b.inStock - b.reorderLevel),
  );

  return (
    <AppShell
      title={t("inventory")}
      subtitle={`${formatNumber(INVENTORY.length, lang)} ${t("partsTracked")}`}
    >
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <KpiCard label={t("partsSKUs")} value={formatNumber(INVENTORY.length, lang)} icon={Package} />
        <KpiCard label={t("lowReorder")} value={formatNumber(low.length, lang)} icon={AlertTriangle} hint={t("atBelowLevel")} />
        <KpiCard label={t("stockValue")} value={formatKWD(Math.round(stockValue), lang)} icon={Package} />
      </div>

      {low.length > 0 && (
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <span className="font-semibold tnum">{formatNumber(low.length, lang)}</span>{" "}
            {t("lowAlertA")} {low.map((p) => partName(p, lang)).join("، ")}.
          </p>
        </div>
      )}

      <Card className="overflow-hidden">
        <Table minWidth={820}>
          <Thead>
            <Th>{t("part")}</Th>
            <Th>{t("partNo")}</Th>
            <Th end>{t("inStock")}</Th>
            <Th end>{t("reorderAt")}</Th>
            <Th>{t("supplier")}</Th>
            <Th end>{t("unitCost")}</Th>
          </Thead>
          <Tbody>
            {rows.map((p, i) => {
              const isLow = p.inStock <= p.reorderLevel;
              return (
                <Tr key={p.id} index={i}>
                  <Td className="font-medium text-gray-900">{partName(p, lang)}</Td>
                  <Td mono className="text-gray-400">{p.partNo}</Td>
                  <Td end>
                    <span
                      className={cn(
                        "inline-flex min-w-[2.25rem] justify-center rounded-md px-2 py-0.5 font-medium tnum",
                        isLow ? "bg-red-50 text-red-700" : "text-gray-700",
                      )}
                    >
                      {formatNumber(p.inStock, lang)}
                    </span>
                  </Td>
                  <Td end className="text-gray-500">{formatNumber(p.reorderLevel, lang)}</Td>
                  <Td>{p.supplier}</Td>
                  <Td end className="text-gray-700">{formatKWD(p.unitCost, lang)}</Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </Card>
    </AppShell>
  );
}
