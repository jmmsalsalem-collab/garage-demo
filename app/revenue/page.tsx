"use client";

import { DollarSign, TrendingUp, CalendarRange, Trophy } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, CardHeader } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { RevenueBars, BreakdownBars } from "@/components/charts";
import { Table, Thead, Th, Tbody, Tr, Td } from "@/components/ui/table";
import { useI18n } from "@/components/config-provider";
import { MONTHLY_REVENUE, REVENUE_BY_MECHANIC } from "@/lib/data";
import { localizeService, localizeMechanic, localizeMonth } from "@/lib/i18n";
import { formatKWD, formatNumber } from "@/lib/utils";

export default function RevenuePage() {
  const { t, lang } = useI18n();

  const total = MONTHLY_REVENUE.reduce((s, m) => s + m.total, 0);
  const avg = Math.round(total / MONTHLY_REVENUE.length);
  const best = MONTHLY_REVENUE.reduce((a, b) => (b.total > a.total ? b : a));
  const first = MONTHLY_REVENUE[0].total;
  const last = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1].total;
  const prev = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 2].total;
  const yoy = ((last - first) / first) * 100;

  const byService: Record<string, number> = {};
  for (const m of MONTHLY_REVENUE) {
    for (const [svc, amt] of Object.entries(m.byService)) {
      byService[svc] = (byService[svc] ?? 0) + amt;
    }
  }
  const serviceList = Object.entries(byService)
    .map(([name, value]) => ({ label: localizeService(name, lang), value }))
    .sort((a, b) => b.value - a.value);

  const months = MONTHLY_REVENUE.map((m) => ({
    label: lang === "ar" ? localizeMonth(m.month, lang).split(" ")[0] : m.month.split(" ")[0],
    value: m.total,
  }));

  return (
    <AppShell title={t("revenue")} subtitle={t("last12Months")}>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label={t("twelveMonthRevenue")} value={formatKWD(total, lang)} icon={DollarSign} delta={yoy} hint={t("yoy")} />
        <KpiCard label={t("avgPerMonth")} value={formatKWD(avg, lang)} icon={CalendarRange} />
        <KpiCard label={t("bestMonth")} value={formatKWD(best.total, lang)} icon={Trophy} hint={localizeMonth(best.month, lang)} />
        <KpiCard label={t("currentMonth")} value={formatKWD(last, lang)} icon={TrendingUp} delta={((last - prev) / prev) * 100} hint={t("vsMay")} />
      </div>

      <Card className="mt-6">
        <CardHeader title={t("monthlyTrend")} subtitle={lang === "ar" ? "يوليو ٢٠٢٥ – يونيو ٢٠٢٦" : "Jul 2025 – Jun 2026"} />
        <div className="p-5">
          <RevenueBars data={months} height={260} />
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader title={t("revenueByService")} subtitle={t("twelveMonthTotal")} />
          <div className="p-6">
            <BreakdownBars data={serviceList} />
          </div>
        </Card>

        <Card>
          <CardHeader title={t("revenueByMechanic")} subtitle={t("currentMonth")} />
          <div className="p-6">
            <BreakdownBars
              data={REVENUE_BY_MECHANIC.map((m) => ({
                label: localizeMechanic(m.mechanic, lang),
                value: m.amount,
                sub: `${formatNumber(m.jobs, lang)} ${t("jobs")}`,
              }))}
            />
          </div>
        </Card>
      </div>

      <Card className="mt-6 overflow-hidden">
        <CardHeader title={t("monthlyBreakdown")} />
        <Table minWidth={640}>
          <Thead>
            <Th>{t("month")}</Th>
            <Th end>{t("revenue")}</Th>
            <Th end>{t("topService")}</Th>
            <Th end>{t("vsPrev")}</Th>
          </Thead>
          <Tbody>
            {MONTHLY_REVENUE.map((m, i) => {
              const pv = i > 0 ? MONTHLY_REVENUE[i - 1].total : m.total;
              const delta = ((m.total - pv) / pv) * 100;
              const top = Object.entries(m.byService).sort((a, b) => b[1] - a[1])[0][0];
              return (
                <Tr key={m.month} index={i}>
                  <Td className="font-medium text-gray-900">{localizeMonth(m.month, lang)}</Td>
                  <Td end className="text-gray-700">{formatKWD(m.total, lang)}</Td>
                  <Td end className="text-gray-500">{localizeService(top, lang)}</Td>
                  <Td end className={`font-medium tnum ${delta >= 0 ? "text-emerald-600" : "text-red-600"}`}>
                    {delta >= 0 ? "+" : ""}{delta.toFixed(1)}%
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
