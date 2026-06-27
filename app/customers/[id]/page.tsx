import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Mail,
  Phone,
  Car as CarIcon,
  Wallet,
  CalendarClock,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, CardHeader } from "@/components/ui/card";
import { StatusBadge, LoyaltyBadge } from "@/components/ui/badge";
import {
  CUSTOMERS,
  customerById,
  vehiclesForCustomer,
  ordersForCustomer,
  vehicleById,
  vehicleLabel,
} from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export function generateStaticParams() {
  return CUSTOMERS.map((c) => ({ id: c.id }));
}

export default function CustomerDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const customer = customerById(params.id);
  if (!customer) notFound();

  const vehicles = vehiclesForCustomer(customer.id);
  const orders = ordersForCustomer(customer.id).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  );

  return (
    <AppShell title={customer.name} subtitle="Customer profile">
      <Link
        href="/customers"
        className="mb-5 inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" /> Back to customers
      </Link>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Profile */}
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-steel-700 text-lg font-bold text-white">
                {customer.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div>
                <h2 className="text-lg font-semibold text-white">
                  {customer.name}
                </h2>
                <LoyaltyBadge loyalty={customer.loyalty} />
              </div>
            </div>
            <dl className="mt-6 space-y-3 text-sm">
              <Row icon={Phone} label="Phone" value={customer.phone} />
              <Row icon={Mail} label="Email" value={customer.email} />
              <Row
                icon={Wallet}
                label="Total spent"
                value={formatCurrency(customer.totalSpent)}
              />
              <Row
                icon={CalendarClock}
                label="Last visit"
                value={formatDate(customer.lastVisit)}
              />
              <Row
                icon={CarIcon}
                label="Vehicles"
                value={`${vehicles.length} on record`}
              />
            </dl>
          </Card>

          <Card>
            <CardHeader title="Vehicles" />
            <div className="divide-y divide-steel-800">
              {vehicles.map((v) => (
                <div key={v.id} className="px-5 py-4">
                  <p className="font-medium text-white">{vehicleLabel(v)}</p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    VIN {v.vin}
                  </p>
                  <div className="mt-2 flex gap-4 text-xs text-zinc-400">
                    <span>{v.mileage.toLocaleString()} mi</span>
                    <span>Next service {formatDate(v.nextServiceDue)}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Work order history */}
        <Card className="lg:col-span-2">
          <CardHeader
            title="Work order history"
            subtitle={`${orders.length} jobs`}
          />
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-sm">
              <thead>
                <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                  <th className="px-5 py-3 font-medium">Order #</th>
                  <th className="px-5 py-3 font-medium">Date</th>
                  <th className="px-5 py-3 font-medium">Service</th>
                  <th className="px-5 py-3 font-medium">Vehicle</th>
                  <th className="px-5 py-3 font-medium">Status</th>
                  <th className="px-5 py-3 text-right font-medium">Total</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((w) => (
                  <tr
                    key={w.id}
                    className="border-b border-steel-800 last:border-0"
                  >
                    <td className="whitespace-nowrap px-5 py-3.5 font-mono text-xs text-brand">
                      {w.id}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">
                      {formatDate(w.createdAt)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-200">
                      {w.serviceType}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-zinc-400">
                      {vehicleLabel(vehicleById(w.vehicleId))}
                    </td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={w.status} />
                    </td>
                    <td className="whitespace-nowrap px-5 py-3.5 text-right font-medium text-white">
                      {w.actualCost != null
                        ? formatCurrency(w.actualCost)
                        : formatCurrency(w.estimatedCost) + " est"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}

function Row({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 shrink-0 text-brand" />
      <span className="text-zinc-500">{label}</span>
      <span className="ml-auto text-right font-medium text-zinc-200">
        {value}
      </span>
    </div>
  );
}
