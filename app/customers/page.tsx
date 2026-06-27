"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ChevronRight } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { LoyaltyBadge } from "@/components/ui/badge";
import { fieldCls } from "@/components/ui/field";
import {
  CUSTOMERS,
  vehiclesForCustomer,
  vehicleLabel,
  type Loyalty,
} from "@/lib/data";
import { formatCurrency, formatDate, cn } from "@/lib/utils";

type Filter = "All" | Loyalty;
const FILTERS: Filter[] = ["All", "VIP", "Regular", "New"];

export default function CustomersPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");

  const rows = CUSTOMERS.filter((c) => {
    const matchesFilter = filter === "All" || c.loyalty === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q) ||
      c.phone.includes(q);
    return matchesFilter && matchesQuery;
  });

  return (
    <AppShell
      title="Customers"
      subtitle={`${CUSTOMERS.length} customers on record`}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name, email, or phone…"
            className={`${fieldCls} pl-10`}
          />
        </div>
        <div className="flex gap-2">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors",
                filter === f
                  ? "border-brand bg-brand/10 text-white"
                  : "border-steel-700 bg-steel-850 text-zinc-400 hover:text-white",
              )}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] text-sm">
            <thead>
              <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Contact</th>
                <th className="px-5 py-3 font-medium">Vehicles</th>
                <th className="px-5 py-3 font-medium">Last Visit</th>
                <th className="px-5 py-3 text-right font-medium">Total Spent</th>
                <th className="px-5 py-3 font-medium">Loyalty</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => {
                const vehicles = vehiclesForCustomer(c.id);
                return (
                  <tr
                    key={c.id}
                    className="group border-b border-steel-800 last:border-0 transition-colors hover:bg-steel-800/40"
                  >
                    <td className="px-5 py-3.5">
                      <Link
                        href={`/customers/${c.id}`}
                        className="flex items-center gap-3"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-steel-700 text-xs font-semibold text-zinc-200">
                          {c.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                        <span className="font-medium text-white group-hover:text-brand">
                          {c.name}
                        </span>
                      </Link>
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">
                      <div className="text-zinc-300">{c.phone}</div>
                      <div className="text-xs">{c.email}</div>
                    </td>
                    <td className="px-5 py-3.5 text-zinc-300">
                      {vehicles.length === 1
                        ? vehicleLabel(vehicles[0])
                        : `${vehicles.length} vehicles`}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">
                      {formatDate(c.lastVisit)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-white">
                      {formatCurrency(c.totalSpent)}
                    </td>
                    <td className="px-5 py-3.5">
                      <LoyaltyBadge loyalty={c.loyalty} />
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/customers/${c.id}`}
                        className="inline-grid h-8 w-8 place-items-center rounded-lg text-zinc-500 hover:bg-steel-700 hover:text-white"
                        aria-label={`View ${c.name}`}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {rows.length === 0 && (
          <p className="px-5 py-10 text-center text-sm text-zinc-500">
            No customers match your search.
          </p>
        )}
      </Card>
    </AppShell>
  );
}
