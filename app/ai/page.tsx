"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  Bot,
  User,
  Send,
  Lock,
  KeyRound,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { useConfig } from "@/components/config-provider";
import {
  WORK_ORDERS,
  INVENTORY,
  MONTHLY_REVENUE,
  vehicleById,
  vehicleLabel,
} from "@/lib/data";
import { formatCurrency, daysAgo, cn } from "@/lib/utils";

const SUGGESTIONS = [
  "Which mechanic has the most open jobs?",
  "Show VIP customers due for service",
  "What was our best service line this quarter?",
];

export default function AIPage() {
  const { aiActive, config } = useConfig();
  const [extra, setExtra] = useState<{ q: string; a: string }[]>([]);
  const [input, setInput] = useState("");

  // ---- Live-data-derived demo answers -----------------------------------
  const openLong = WORK_ORDERS.filter(
    (w) =>
      (w.status === "In Progress" || w.status === "Waiting Parts") &&
      daysAgo(w.createdAt) > 3,
  ).sort((a, b) => daysAgo(b.createdAt) - daysAgo(a.createdAt));

  const thisMonth = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 1];
  const lastMonth = MONTHLY_REVENUE[MONTHLY_REVENUE.length - 2];
  const revDelta = thisMonth.total - lastMonth.total;
  const revPct = (revDelta / lastMonth.total) * 100;

  const lowParts = INVENTORY.filter((p) => p.inStock <= p.reorderLevel).sort(
    (a, b) => a.inStock - a.reorderLevel - (b.inStock - b.reorderLevel),
  );

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!aiActive || !input.trim()) return;
    const q = input.trim();
    setInput("");
    setExtra((prev) => [
      ...prev,
      {
        q,
        a: `Based on your current shop data, here's what I found. There are ${openLong.length + 2} active work orders, ${formatCurrency(
          thisMonth.total,
        )} in revenue this month, and ${lowParts.length} parts below reorder level. Ask me to break any of these down further.`,
      },
    ]);
  }

  return (
    <AppShell title="AI Assistant" subtitle="Natural-language insights for your garage">
      {/* Agent header card */}
      <div className="mb-5 flex flex-col gap-4 rounded-2xl border border-steel-700/80 bg-gradient-to-br from-steel-850 to-steel-900 p-5 sm:flex-row sm:items-center">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-brand-fg shadow-brand">
          <Sparkles className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-bold text-white">AutoPulse AI Agent</h2>
          <p className="text-sm text-zinc-400">
            Ask questions about work orders, revenue, customers, and inventory in
            plain English.
          </p>
        </div>
        {aiActive ? (
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-sm font-medium text-emerald-300 sm:self-auto">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Active · {config.ai.model}
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-300 sm:self-auto">
            <KeyRound className="h-3.5 w-3.5" />
            Add API Key to Activate
          </span>
        )}
      </div>

      {/* Chat surface */}
      <div className="overflow-hidden rounded-2xl border border-steel-700/80 bg-steel-850">
        <div className="space-y-6 p-5 sm:p-6">
          {/* Example 1 — open work orders */}
          <UserMsg>Which work orders have been open more than 3 days?</UserMsg>
          <BotMsg>
            <p>
              You have <strong className="text-white">{openLong.length} work orders</strong>{" "}
              open longer than 3 days. The transmission job on the Jeep is the
              oldest — worth a status check with the customer:
            </p>
            <div className="mt-3 overflow-hidden rounded-lg border border-steel-700">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-steel-700 bg-steel-900/60 text-left text-xs uppercase tracking-wide text-zinc-500">
                    <th className="px-3 py-2 font-medium">Order</th>
                    <th className="px-3 py-2 font-medium">Vehicle</th>
                    <th className="px-3 py-2 font-medium">Status</th>
                    <th className="px-3 py-2 text-right font-medium">Days</th>
                  </tr>
                </thead>
                <tbody>
                  {openLong.map((w) => (
                    <tr
                      key={w.id}
                      className="border-b border-steel-800 last:border-0"
                    >
                      <td className="px-3 py-2 font-mono text-xs text-brand">
                        {w.id}
                      </td>
                      <td className="px-3 py-2 text-zinc-300">
                        {vehicleLabel(vehicleById(w.vehicleId))}
                      </td>
                      <td className="px-3 py-2 text-zinc-400">{w.status}</td>
                      <td className="px-3 py-2 text-right font-medium text-white">
                        {daysAgo(w.createdAt)}d
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BotMsg>

          {/* Example 2 — revenue vs last month */}
          <UserMsg>What&apos;s our revenue vs last month?</UserMsg>
          <BotMsg>
            <p>
              June is tracking{" "}
              <strong className={revDelta >= 0 ? "text-emerald-400" : "text-red-400"}>
                {revDelta >= 0 ? "up" : "down"} {formatCurrency(Math.abs(revDelta))} (
                {revPct >= 0 ? "+" : ""}
                {revPct.toFixed(1)}%)
              </strong>{" "}
              compared to May — your strongest month this year.
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <CompareCard label="May '26" value={formatCurrency(lastMonth.total)} />
              <CompareCard
                label="June '26"
                value={formatCurrency(thisMonth.total)}
                up={revDelta >= 0}
                highlight
              />
            </div>
            <p className="mt-3 text-zinc-400">
              AC Service drove most of the gain (+{formatCurrency(
                thisMonth.byService["AC Service"] - lastMonth.byService["AC Service"],
              )}{" "}
              MoM) as the weather warmed up.
            </p>
          </BotMsg>

          {/* Example 3 — low parts */}
          <UserMsg>Which parts are running low?</UserMsg>
          <BotMsg>
            <p>
              <strong className="text-white">{lowParts.length} parts</strong> are at
              or below their reorder level. I&apos;d prioritize these for your next
              supplier order:
            </p>
            <ul className="mt-3 space-y-2">
              {lowParts.slice(0, 4).map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-3 rounded-lg border border-amber-500/20 bg-amber-500/[0.06] px-3 py-2 text-sm"
                >
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
                  <span className="flex-1 text-zinc-200">{p.name}</span>
                  <span className="text-zinc-400">
                    <span className="font-medium text-amber-300">{p.inStock}</span>{" "}
                    / {p.reorderLevel} ({p.supplier})
                  </span>
                </li>
              ))}
            </ul>
            {lowParts.length > 4 && (
              <p className="mt-2 text-xs text-zinc-500">
                + {lowParts.length - 4} more below reorder level.
              </p>
            )}
          </BotMsg>

          {/* User-submitted (active mode) extras */}
          {extra.map((x, i) => (
            <div key={i} className="space-y-6">
              <UserMsg>{x.q}</UserMsg>
              <BotMsg>
                <p>{x.a}</p>
              </BotMsg>
            </div>
          ))}
        </div>

        {/* Banner + composer */}
        {!aiActive ? (
          <div className="border-t border-steel-700 bg-steel-900/60 p-5">
            <div className="mb-3 flex items-start gap-3 rounded-xl border border-brand/30 bg-brand/5 px-4 py-3 text-sm text-zinc-200">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <p>
                Connect your API key in{" "}
                <Link href="/settings" className="font-semibold text-brand hover:underline">
                  Settings
                </Link>{" "}
                to activate live responses on your real shop data.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-steel-700 bg-steel-900 px-3.5 py-2.5 opacity-60">
              <Lock className="h-4 w-4 text-zinc-500" />
              <span className="flex-1 text-sm text-zinc-500">
                Ask about your garage data…
              </span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-steel-700 text-zinc-500">
                <Send className="h-4 w-4" />
              </span>
            </div>
          </div>
        ) : (
          <div className="border-t border-steel-700 bg-steel-900/60 p-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="rounded-full border border-steel-600 bg-steel-800 px-3 py-1.5 text-xs text-zinc-300 hover:border-brand/60 hover:text-white"
                >
                  {s}
                </button>
              ))}
            </div>
            <form
              onSubmit={onSubmit}
              className="flex items-center gap-2 rounded-xl border border-steel-600 bg-steel-900 px-3.5 py-2.5 focus-within:border-brand/60"
            >
              <Sparkles className="h-4 w-4 text-brand" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about your garage data…"
                className="flex-1 bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="Send"
                className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-brand-fg disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-emerald-400/80">
              <CheckCircle2 className="h-3 w-3" /> Connected · responses run locally
              against your shop data in this demo.
            </p>
          </div>
        )}
      </div>
    </AppShell>
  );
}

function UserMsg({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-row-reverse gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-steel-700 text-zinc-300">
        <User className="h-4 w-4" />
      </span>
      <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-brand px-4 py-2.5 text-sm text-brand-fg">
        {children}
      </div>
    </div>
  );
}

function BotMsg({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-brand-fg">
        <Bot className="h-4 w-4" />
      </span>
      <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-steel-700 bg-steel-800 px-4 py-3 text-sm leading-relaxed text-zinc-200">
        {children}
      </div>
    </div>
  );
}

function CompareCard({
  label,
  value,
  up,
  highlight,
}: {
  label: string;
  value: string;
  up?: boolean;
  highlight?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border px-3 py-2.5",
        highlight
          ? "border-brand/40 bg-brand/10"
          : "border-steel-700 bg-steel-900/60",
      )}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs text-zinc-400">{label}</span>
        {up != null &&
          (up ? (
            <TrendingUp className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <TrendingDown className="h-3.5 w-3.5 text-red-400" />
          ))}
      </div>
      <div className="mt-1 text-lg font-bold text-white">{value}</div>
    </div>
  );
}
