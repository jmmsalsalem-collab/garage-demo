"use client";

import { DollarSign, Wrench, Car, Receipt, Smile } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardHeader } from "@/components/ui/card";
import { RevenueBars, ServiceDonut } from "@/components/charts";
import { ActivityFeed } from "@/components/activity-feed";
import { AskAiButton } from "@/components/ask-ai-button";
import { NewWorkOrderButton } from "@/components/work-order-modal";
import { useI18n } from "@/components/config-provider";
import { dashboardStats, jobsByService, WEEKLY_REVENUE } from "@/lib/data";
import { localizeService } from "@/lib/i18n";
import { formatKWD, formatNumber } from "@/lib/utils";

export default function DashboardPage() {
  const { t, lang } = useI18n();
  const stats = dashboardStats();

  const weekly = WEEKLY_REVENUE.map((w, i) => ({
    label: lang === "ar" ? `أ${formatNumber(i + 1, lang)}` : `W${i + 1}`,
    value: w.amount,
  }));
  const services = jobsByService().map((s) => ({
    name: localizeService(s.name, lang),
    value: s.value,
  }));
  const weeklyTotal = WEEKLY_REVENUE.reduce((s, w) => s + w.amount, 0);

  return (
    <AppShell
      title={t("dashboard")}
      subtitle={`${t("todayDate")} · ${t("shopOverview")}`}
      actions={<NewWorkOrderButton />}
    >
      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <KpiCard label={t("revenueMonth")} value={formatKWD(stats.monthRevenue, lang)} icon={DollarSign} delta={stats.revenueDelta} hint={t("vsMay")} />
        <KpiCard label={t("openWorkOrders")} value={formatNumber(stats.openOrders, lang)} icon={Wrench} hint={t("inProgressWaiting")} />
        <KpiCard label={t("carsInShop")} value={formatNumber(stats.inShop, lang)} icon={Car} hint={t("onLotNow")} />
        <KpiCard label={t("avgRepairValue")} value={formatKWD(stats.avgRepair, lang)} icon={Receipt} delta={4.2} />
        <KpiCard label={t("satisfaction")} value={`${formatNumber(stats.satisfaction, lang)}%`} icon={Smile} delta={1.5} hint={t("last30Days")} />
      </div>

      {/* Charts */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader
            title={t("revenueByWeek")}
            subtitle={t("currentMonth")}
            action={
              <span className="text-lg font-semibold text-gray-900 tnum">
                {formatKWD(weeklyTotal, lang)}
              </span>
            }
          />
          <div className="p-5">
            <RevenueBars data={weekly} height={220} />
          </div>
        </Card>

        <Card>
          <CardHeader title={t("jobsByService")} />
          <div className="p-5">
            <ServiceDonut data={services} />
          </div>
        </Card>
      </div>

      {/* Activity */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader title={t("recentActivity")} subtitle={t("liveShopEvents")} />
          <div className="p-3">
            <ActivityFeed />
          </div>
        </Card>

        <Card>
          <CardHeader title={t("todayAtAGlance")} />
          <div className="divide-y divide-gray-100 px-6 py-2 text-sm">
            <Glance label={t("apptsBooked")} value={formatNumber(9, lang)} />
            <Glance label={t("jobsCompleted")} value={formatNumber(6, lang)} />
            <Glance label={t("carsPickedUp")} value={formatNumber(4, lang)} />
            <Glance label={t("partsOrdered")} value={formatNumber(3, lang)} />
            <Glance label={t("baysInUse")} value={`${formatNumber(5, lang)} / ${formatNumber(6, lang)}`} />
            <Glance label={t("techsOnShift")} value={formatNumber(5, lang)} />
          </div>
        </Card>
      </div>

      <AskAiButton />
    </AppShell>
  );
}

function Glance({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-gray-500">{label}</span>
      <span className="font-semibold text-gray-900 tnum">{value}</span>
    </div>
  );
}
