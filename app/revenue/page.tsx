import { DollarSign, TrendingUp, CalendarRange, Trophy } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card, CardHeader } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { BarChart, HBarList } from "@/components/charts";
import { MONTHLY_REVENUE, REVENUE_BY_MECHANIC } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";

export default function RevenuePage() {
  const total = MONTHLY_REVENUE.reduce((s, m) => s + m.total, 0);
  const avg = Math.round(total / MONTHLY_REVENUE.length);
  const best = MONTHLY_REVENUE.reduce((a, b) => (b.total > a.total ? b : a));
  const first = MONTHLY_REVENUE[0].total;
  const last = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1].total;
  const yoy = ((last - first) / first) * 100;

  // Sum revenue by service type across all 12 months.
  const byService: Record<string, number> = {};
  for (const m of MONTHLY_REVENUE) {
    for (const [svc, amt] of Object.entries(m.byService)) {
      byService[svc] = (byService[svc] ?? 0) + amt;
    }
  }
  const serviceList = Object.entries(byService)
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);

  const months = MONTHLY_REVENUE.map((m) => ({
    label: m.month.split(" ")[0],
    value: m.total,
  }));

  return (
    <AppShell title="Revenue" subtitle="Last 12 months">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard
          label="12-Month Revenue"
          value={formatCurrency(total)}
          icon={DollarSign}
          delta={yoy}
          hint="YoY"
        />
        <KpiCard
          label="Avg / Month"
          value={formatCurrency(avg)}
          icon={CalendarRange}
        />
        <KpiCard
          label="Best Month"
          value={formatCurrency(best.total)}
          icon={Trophy}
          hint={best.month}
        />
        <KpiCard
          label="Current Month"
          value={formatCurrency(last)}
          icon={TrendingUp}
          delta={((last - MONTHLY_REVENUE[10].total) / MONTHLY_REVENUE[10].total) * 100}
          hint="vs last month"
        />
      </div>

      <Card className="mt-6">
        <CardHeader
          title="Monthly revenue trend"
          subtitle="Jul 2025 – Jun 2026"
        />
        <div className="p-5">
          <BarChart data={months} height={240} />
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Revenue by service type"
            subtitle="12-month total"
          />
          <div className="p-5">
            <HBarList data={serviceList} />
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Revenue by mechanic"
            subtitle="Current month"
          />
          <div className="p-5">
            <HBarList
              data={REVENUE_BY_MECHANIC.map((m) => ({
                label: m.mechanic,
                value: m.amount,
                sub: `${m.jobs} jobs`,
              }))}
            />
          </div>
        </Card>
      </div>

      {/* Monthly table */}
      <Card className="mt-6 overflow-hidden">
        <CardHeader title="Monthly breakdown" />
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-steel-700/70 text-left text-xs uppercase tracking-wider text-zinc-500">
                <th className="px-5 py-3 font-medium">Month</th>
                <th className="px-5 py-3 text-right font-medium">Revenue</th>
                <th className="px-5 py-3 text-right font-medium">Top Service</th>
                <th className="px-5 py-3 text-right font-medium">vs Prev</th>
              </tr>
            </thead>
            <tbody>
              {MONTHLY_REVENUE.map((m, i) => {
                const prev = i > 0 ? MONTHLY_REVENUE[i - 1].total : m.total;
                const delta = ((m.total - prev) / prev) * 100;
                const top = Object.entries(m.byService).sort(
                  (a, b) => b[1] - a[1],
                )[0][0];
                return (
                  <tr
                    key={m.month}
                    className="border-b border-steel-800 last:border-0"
                  >
                    <td className="whitespace-nowrap px-5 py-3 font-medium text-white">
                      {m.month}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right text-zinc-200">
                      {formatCurrency(m.total)}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right text-zinc-400">
                      {top}
                    </td>
                    <td
                      className={`whitespace-nowrap px-5 py-3 text-right font-medium ${
                        delta >= 0 ? "text-emerald-400" : "text-red-400"
                      }`}
                    >
                      {delta >= 0 ? "+" : ""}
                      {delta.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </AppShell>
  );
}
