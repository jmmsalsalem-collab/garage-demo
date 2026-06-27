"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { LoyaltyBadge } from "@/components/ui/badge";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { fieldCls } from "@/components/ui/field";
import { useI18n } from "@/components/config-provider";
import {
  CUSTOMERS,
  customerName,
  vehiclesForCustomer,
  vehicleLabel,
  type Loyalty,
} from "@/lib/data";
import { formatKWD, formatDate, formatNumber, cn } from "@/lib/utils";

type Filter = "All" | Loyalty;

export default function CustomersPage() {
  const { t, lang, isRTL } = useI18n();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const rows = CUSTOMERS.filter((c) => {
    const matchesFilter = filter === "All" || c.loyalty === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.nameAr.includes(query.trim()) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q);
    return matchesFilter && matchesQuery;
  });

  const filters: Filter[] = ["All", "VIP", "Regular", "New"];
  const Chevron = isRTL ? ChevronLeft : ChevronRight;

  return (
    <AppShell
      title={t("customers")}
      subtitle={`${formatNumber(CUSTOMERS.length, lang)} ${t("customersOnRecord")}`}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchCustomers")}
            className={`${fieldCls} ps-10`}
          />
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                filter === f
                  ? "border-gray-900 bg-gray-900 text-white"
                  : "border-gray-200 bg-white text-gray-600 hover:bg-gray-50",
              )}
            >
              {f === "All" ? t("all") : t(f)}
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        <Table minWidth={820}>
          <Thead>
            <Th>{t("customer")}</Th>
            <Th>{t("contact")}</Th>
            <Th>{t("vehicles")}</Th>
            <Th>{t("lastVisit")}</Th>
            <Th end>{t("totalSpent")}</Th>
            <Th>{t("loyalty")}</Th>
            <Th />
          </Thead>
          <Tbody>
            {rows.map((c, i) => {
              const vehicles = vehiclesForCustomer(c.id);
              return (
                <Tr key={c.id} index={i}>
                  <Td>
                    <Link href={`/customers/${c.id}`} className="group flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gray-100 text-xs font-semibold text-gray-600">
                        {c.name.split(" ").map((n) => n[0]).join("")}
                      </span>
                      <span className="font-medium text-gray-900 group-hover:text-brand">
                        {customerName(c, lang)}
                      </span>
                    </Link>
                  </Td>
                  <Td>
                    <div className="text-gray-700 tnum">{c.phone}</div>
                    <div className="text-xs text-gray-400">{c.email}</div>
                  </Td>
                  <Td>
                    {vehicles.length === 1
                      ? vehicleLabel(vehicles[0])
                      : `${formatNumber(vehicles.length, lang)} ${t("nVehicles")}`}
                  </Td>
                  <Td className="text-gray-500">{formatDate(c.lastVisit, lang)}</Td>
                  <Td end className="font-medium text-gray-900">{formatKWD(c.totalSpent, lang)}</Td>
                  <Td><LoyaltyBadge loyalty={c.loyalty} /></Td>
                  <Td end>
                    <Link
                      href={`/customers/${c.id}`}
                      className="inline-grid h-8 w-8 place-items-center rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-700"
                      aria-label={customerName(c, lang)}
                    >
                      <Chevron className="h-4 w-4" />
                    </Link>
                  </Td>
                </Tr>
              );
            })}
          </Tbody>
        </Table>
        {rows.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-gray-500">{t("noResults")}</p>
        )}
      </Card>
    </AppShell>
  );
}
