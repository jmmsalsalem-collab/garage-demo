"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { useConfig, useI18n } from "@/components/config-provider";
import type { Lang } from "@/lib/i18n";
import { formatKWD, formatNumber } from "@/lib/utils";

// Refined, restrained palette for categorical charts. Brand leads.
function palette(brand: string) {
  return [brand, "#0F1117", "#64748B", "#94A3B8", "#CBD5E1", "#A8A29E", "#D6D3D1", "#E2E8F0"];
}

function ChartTooltip({
  active,
  payload,
  label,
  lang,
  currency,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
  lang: Lang;
  currency?: boolean;
}) {
  if (!active || !payload?.length) return null;
  const v = payload[0].value;
  return (
    <div className="rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs shadow-pop">
      {label && <div className="mb-0.5 font-medium text-gray-500">{label}</div>}
      <div className="font-semibold text-gray-900 tnum">
        {currency ? formatKWD(v, lang) : formatNumber(v, lang)}
      </div>
    </div>
  );
}

// ---- Vertical bars (revenue trends) -------------------------------------
export function RevenueBars({
  data,
  height = 240,
}: {
  data: { label: string; value: number }[];
  height?: number;
}) {
  const { config } = useConfig();
  const { lang } = useI18n();
  const brand = config.primaryColor;

  return (
    <div dir="ltr" style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <BarChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 8 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F3F5" />
          <XAxis
            dataKey="label"
            tickLine={false}
            axisLine={false}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            dy={6}
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            width={44}
            tick={{ fill: "#9CA3AF", fontSize: 12 }}
            tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : `${v}`)}
          />
          <Tooltip
            cursor={{ fill: "rgba(0,0,0,0.03)" }}
            content={<ChartTooltip lang={lang} currency />}
          />
          <Bar
            dataKey="value"
            radius={[6, 6, 0, 0]}
            maxBarSize={48}
            fill={brand}
            isAnimationActive={false}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

// ---- Donut (jobs by service type) ---------------------------------------
export function ServiceDonut({
  data,
  height = 240,
}: {
  data: { name: string; value: number }[];
  height?: number;
}) {
  const { config } = useConfig();
  const { lang } = useI18n();
  const colors = palette(config.primaryColor);
  const total = data.reduce((s, d) => s + d.value, 0);

  return (
    <div className="flex flex-col items-center gap-5">
      <div dir="ltr" style={{ width: 180, height }} className="relative shrink-0">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={84}
              paddingAngle={2}
              stroke="none"
              isAnimationActive={false}
            >
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Pie>
            <Tooltip content={<ChartTooltip lang={lang} />} />
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-semibold text-gray-900 tnum">{total}</span>
          <span className="text-[11px] text-gray-400">{lang === "ar" ? "مهمة" : "jobs"}</span>
        </div>
      </div>

      <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-2">
        {data.map((d, i) => (
          <li key={d.name} className="flex items-center gap-2 text-sm">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ background: colors[i % colors.length] }}
            />
            <span className="truncate text-gray-600">{d.name}</span>
            <span className="ms-auto font-medium text-gray-400 tnum">{d.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- Horizontal breakdown bars (by service / by mechanic) ---------------
export function BreakdownBars({
  data,
}: {
  data: { label: string; value: number; sub?: string }[];
}) {
  const { config } = useConfig();
  const { lang } = useI18n();
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-4">
      {data.map((d) => (
        <li key={d.label}>
          <div className="mb-1.5 flex items-center justify-between gap-3 text-sm">
            <span className="truncate font-medium text-gray-700">{d.label}</span>
            <span className="shrink-0 text-gray-500 tnum">
              {formatKWD(d.value, lang)}
              {d.sub && <span className="ms-2 text-gray-400">{d.sub}</span>}
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-gray-100">
            <div
              className="h-full rounded-full"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: config.primaryColor,
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
