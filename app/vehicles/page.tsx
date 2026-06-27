"use client";

import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Pill } from "@/components/ui/badge";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { useI18n } from "@/components/config-provider";
import {
  VEHICLES,
  customerById,
  customerName,
  ordersForVehicle,
  vehicleLabel,
} from "@/lib/data";
import { formatDate, formatNumber, daysAgo } from "@/lib/utils";

export default function VehiclesPage() {
  const { t, lang } = useI18n();
  const rows = [...VEHICLES].sort((a, b) =>
    a.nextServiceDue.localeCompare(b.nextServiceDue),
  );

  return (
    <AppShell
      title={t("vehicles")}
      subtitle={`${formatNumber(VEHICLES.length, lang)} ${t("vehiclesOnRecord")}`}
    >
      <Card className="overflow-hidden">
        <Table minWidth={900}>
          <Thead>
            <Th>{t("vehicle")}</Th>
            <Th>{t("vin")}</Th>
            <Th>{t("owner")}</Th>
            <Th end>{t("mileage")}</Th>
            <Th center>{t("history")}</Th>
            <Th>{t("nextServiceDue")}</Th>
          </Thead>
          <Tbody>
            {rows.map((v, i) => {
              const owner = customerById(v.ownerId);
              const history = ordersForVehicle(v.id).length;
              const dueIn = -daysAgo(v.nextServiceDue);
              const soon = dueIn <= 14;
              return (
                <Tr key={v.id} index={i}>
                  <Td className="font-medium text-gray-900">{vehicleLabel(v)}</Td>
                  <Td mono className="text-gray-400">{v.vin}</Td>
                  <Td>{customerName(owner, lang)}</Td>
                  <Td end>{formatNumber(v.mileage, lang)} {t("mi")}</Td>
                  <Td center className="text-gray-500">{formatNumber(history, lang)}</Td>
                  <Td>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-700">{formatDate(v.nextServiceDue, lang)}</span>
                      {soon && (
                        <Pill className="border-amber-100 bg-amber-50 text-amber-700">
                          {dueIn <= 0
                            ? t("overdue")
                            : `${t("dueIn")} ${formatNumber(dueIn, lang)}${lang === "ar" ? "ي" : "d"}`}
                        </Pill>
                      )}
                    </div>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
      </Card>
    </AppShell>
  );
}
