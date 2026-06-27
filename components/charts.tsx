"use client";

import { useState } from "react";
import { formatCurrency } from "@/lib/utils";

// Palette for categorical charts (donut, mechanic bars). Brand color leads.
const PALETTE = [
  "rgb(var(--brand))",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#a855f7",
  "#ec4899",
  "#14b8a6",
  "#ef4444",
];

// ---- Vertical bar chart (revenue by week / by month) --------------------
export function BarChart({
  data,
  height = 200,
  currency = true,
}: {
  data: { label: string; value: number }[];
  height?: number;
  currency?: boolean;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);

  return (
    <div className="w-full">
      <div
        className="flex items-end gap-3"
        style={{ height }}
        onMouseLeave={() => setHover(null)}
      >
        {data.map((d, i) => {
          const h = Math.max((d.value / max) * (height - 28), 4);
          const active = hover === i;
          return (
            <div
              key={d.label}
              className="group relative flex flex-1 flex-col items-center justify-end"
              onMouseEnter={() => setHover(i)}
            >
              {active && (
                <div className="absolute -top-1 z-10 -translate-y-full whitespace-nowrap rounded-lg border border-steel-600 bg-steel-800 px-2.5 py-1 text-xs font-medium text-white shadow-lg">
                  {currency ? formatCurrency(d.value) : d.value}
                </div>
              )}
              <div
                className="w-full max-w-[56px] rounded-t-md transition-all duration-200"
                style={{
                  height: h,
                  background: active
                    ? "rgb(var(--brand))"
                    : "rgb(var(--brand) / 0.55)",
                }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 flex gap-3">
        {data.map((d) => (
          <div
            key={d.label}
            className="flex-1 text-center text-xs text-zinc-500"
          >
            {d.label}
          </div>
        ))}
      </div>
    </div>
  );
}

// ---- Donut chart (jobs by service type) ---------------------------------
export function DonutChart({
  data,
  size = 180,
}: {
  data: { name: string; value: number }[];
  size?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const r = size / 2;
  const stroke = size * 0.16;
  const radius = r - stroke / 2;
  const circ = 2 * Math.PI * radius;

  let offset = 0;
  const segments = data.map((d, i) => {
    const frac = d.value / total;
    const seg = {
      ...d,
      color: PALETTE[i % PALETTE.length],
      dash: frac * circ,
      gap: circ - frac * circ,
      rotation: (offset / total) * 360,
      pct: Math.round(frac * 100),
    };
    offset += d.value;
    return seg;
  });

  const focus = hover != null ? segments[hover] : null;

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          {segments.map((s, i) => (
            <circle
              key={s.name}
              cx={r}
              cy={r}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth={hover === i ? stroke + 4 : stroke}
              strokeDasharray={`${s.dash} ${s.gap}`}
              strokeDashoffset={-(s.rotation / 360) * circ}
              className="cursor-pointer transition-[stroke-width] duration-150"
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-white">
            {focus ? `${focus.pct}%` : total}
          </span>
          <span className="max-w-[80px] text-center text-[11px] leading-tight text-zinc-400">
            {focus ? focus.name : "total jobs"}
          </span>
        </div>
      </div>

      <ul className="grid w-full grid-cols-2 gap-x-6 gap-y-2">
        {segments.map((s, i) => (
          <li
            key={s.name}
            className="flex items-center gap-2 text-sm"
            onMouseEnter={() => setHover(i)}
            onMouseLeave={() => setHover(null)}
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-sm"
              style={{ background: s.color }}
            />
            <span className="truncate text-zinc-300">{s.name}</span>
            <span className="ml-auto font-medium text-zinc-500">{s.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---- Horizontal bar list (revenue by mechanic) --------------------------
export function HBarList({
  data,
}: {
  data: { label: string; value: number; sub?: string }[];
}) {
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className="space-y-4">
      {data.map((d, i) => (
        <li key={d.label}>
          <div className="mb-1.5 flex items-center justify-between text-sm">
            <span className="font-medium text-zinc-200">{d.label}</span>
            <span className="text-zinc-400">
              {formatCurrency(d.value)}
              {d.sub && <span className="ml-2 text-zinc-600">{d.sub}</span>}
            </span>
          </div>
          <div className="h-2.5 overflow-hidden rounded-full bg-steel-800">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${(d.value / max) * 100}%`,
                background: PALETTE[i % PALETTE.length],
              }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
