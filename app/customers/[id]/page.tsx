"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Phone,
  Car as CarIcon,
  Wallet,
  CalendarClock,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, CardHeader } from "@/components/ui/card";
import { StatusBadge, LoyaltyBadge } from "@/components/ui/badge";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { useI18n } from "@/components/config-provider";
import {
  customerById,
  customerName,
  vehiclesForCustomer,
  ordersForCustomer,
  vehicleById,
  vehicleLabel,
} from "@/lib/data";
import { localizeService } from "@/lib/i18n";
import { formatKWD, formatDate, formatNumber } from "@/lib/utils";

export default function CustomerDetailPage() {
  const params = useParams();
  const { t, lang, isRTL } = useI18n();
  const id = String(params.id);
  const customer = customerById(id);

  if (!customer) {
    return (
      <AppShell title={t("customers")}>
        <p className="text-gray-500">{t("noResults")}</p>
      </AppShell>
    );
  }

  const vehicles = vehiclesForCustomer(customer.id);
  const orders = ordersForCustomer(customer.id).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );
  const Back = isRTL ? ArrowRight : ArrowLeft;

  return (
    <AppShell title={customerName(customer, lang)} subtitle={t("customerProfile")}>
      <Link
        href="/customers"
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900"
      >
        <Back className="h-4 w-4" /> {t("backToCustomers")}
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-gray-100 text-lg font-bold text-gray-700">
                {customer.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-gray-900">
                  {customerName(customer, lang)}
                </h2>
                <LoyaltyBadge loyalty={customer.loyalty} />
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <Row icon={Phone} label={t("phone")} value={customer.phone} mono />
              <Row icon={Mail} label={t("email")} value={customer.email} />
              <Row icon={Wallet} label={t("totalSpent")} value={formatKWD(customer.totalSpent, lang)} />
              <Row icon={CalendarClock} label={t("lastVisit")} value={formatDate(customer.lastVisit, lang)} />
              <Row icon={CarIcon} label={t("vehicles")} value={`${formatNumber(vehicles.length, lang)} ${t("onRecord")}`} />
            </dl>
          </Card>

          <Card>
            <CardHeader title={t("vehicles")} />
            <div className="divide-y divide-gray-100">
              {vehicles.map((v) => (
                <div key={v.id} className="px-6 py-4">
                  <p className="font-medium text-gray-900">{vehicleLabel(v)}</p>
                  <p className="mt-0.5 font-mono text-xs text-gray-400">
                    {t("vin")} {v.vin}
                  </p>
                  <div className="mt-2 flex gap-4 text-xs text-gray-500 tnum">
                    <span>{formatNumber(v.mileage, lang)} {t("mi")}</span>
                    <span>{t("nextService")} {formatDate(v.nextServiceDue, lang)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <Card className="lg:col-span-2">
          <CardHeader title={t("workOrderHistory")} subtitle={`${formatNumber(orders.length, lang)} ${t("jobs")}`} />
          <Table minWidth={560}>
            <Thead>
              <Th>{t("orderNo")}</Th>
              <Th>{t("date")}</Th>
              <Th>{t("service")}</Th>
              <Th>{t("vehicle")}</Th>
              <Th>{t("status")}</Th>
              <Th end>{t("total")}</Th>
            </Thead>
            <Tbody>
              {orders.map((w, i) => (
                <Tr key={w.id} index={i}>
                  <Td mono className="text-brand">{w.id}</Td>
                  <Td className="text-gray-500">{formatDate(w.createdAt, lang)}</Td>
                  <Td className="text-gray-900">{localizeService(w.serviceType, lang)}</Td>
                  <Td className="text-gray-500">{vehicleLabel(vehicleById(w.vehicleId))}</Td>
                  <Td><StatusBadge status={w.status} /></Td>
                  <Td end className="font-medium text-gray-900">
                    {w.actualCost != null
                      ? formatKWD(w.actualCost, lang)
                      : `${formatKWD(w.estimatedCost, lang)} ${t("estimate")}`}
                  </Td>
                </Tr>
              ))}
            </Tbody>
          </Table>
        </Card>
      </div>
    </AppShell>
  );
}

function Row({
  icon: Icon,
  label,
  value,
  mono,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 shrink-0 text-brand" />
      <span className="text-gray-400">{label}</span>
      <span className={`ms-auto text-end font-medium text-gray-700 ${mono ? "tnum" : ""}`}>
        {value}
      </span>
    </div>
  );
}
