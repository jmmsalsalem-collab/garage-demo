import {
  DollarSign,
  Wrench,
  Car,
  Receipt,
  Smile,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardHeader } from "@/components/ui/card";
import { BarChart, DonutChart } from "@/components/charts";
import { ActivityFeed } from "@/components/activity-feed";
import { AskAiButton } from "@/components/ask-ai-button";
import { NewWorkOrderButton } from "@/components/work-order-modal";
import {
  dashboardStats,
  jobsByService,
  WEEKLY_REVENUE,
} from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function DashboardPage() {
  const stats = dashboardStats();
  const weekly = WEEKLY_REVENUE.map((w) => ({
    label: w.week.replace("Week ", "W"),
    value: w.amount,
  }));

  return (
    <AppShell
      title="Dashboard"
      subtitle="Friday, June 27, 2026 · Shop overview"
      actions={<NewWorkOrderButton />}
    >
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <KpiCard
          label="Revenue (June)"
          value={formatCurrency(stats.monthRevenue)}
          icon={DollarSign}
          delta={stats.revenueDelta}
          hint="vs May"
        />
        <KpiCard
          label="Open Work Orders"
          value={String(stats.openOrders)}
          icon={Wrench}
          hint="in progress + waiting"
        />
        <KpiCard
          label="Cars In Shop"
          value={String(stats.inShop)}
          icon={Car}
          hint="on the lot now"
        />
        <KpiCard
          label="Avg Repair Value"
          value={formatCurrency(stats.avgRepair)}
          icon={Receipt}
          delta={4.2}
        />
        <KpiCard
          label="Satisfaction"
          value={`${stats.satisfaction}%`}
          icon={Smile}
          delta={1.5}
          hint="last 30 days"
        />
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Revenue by week"
            subtitle="Current month"
            action={
              <span className="text-lg font-bold text-white">
                {formatCurrency(
                  WEEKLY_REVENUE.reduce((s, w) => s + w.amount, 0),
                )}
              </span>
            }
          />
          <div className="p-5">
            <BarChart data={weekly} height={220} />
          </div>
        </Card>

        <Card>
          <CardHeader title="Jobs by service type" />
          <div className="p-5">
            <DonutChart data={jobsByService()} />
          </div>
        </Card>
      </div>

      {/* Activity */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title="Recent activity"
            subtitle="Live shop events"
          />
          <div className="p-3">
            <ActivityFeed />
          </div>
        </Card>

        <Card>
          <CardHeader title="Today at a glance" />
          <div className="space-y-3 p-5 text-sm">
            <Glance label="Appointments booked" value="9" />
            <Glance label="Jobs completed" value="6" />
            <Glance label="Cars picked up" value="4" />
            <Glance label="Parts orders placed" value="3" />
            <Glance label="Bays in use" value="5 / 6" />
            <Glance label="Techs on shift" value="5" />
          </div>
        </Card>
      </div>

      <AskAiButton />
    </AppShell>
  );
}

function Glance({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-steel-800 pb-3 last:border-0 last:pb-0">
      <span className="text-zinc-400">{label}</span>
      <span className="font-semibold text-white">{value}</span>
    </div>
  );
}
