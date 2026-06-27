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
import { Card } from "@/components/ui/card";
import { useConfig, useI18n } from "@/components/config-provider";
import {
  WORK_ORDERS,
  INVENTORY,
  MONTHLY_REVENUE,
  partName,
  vehicleById,
  vehicleLabel,
} from "@/lib/data";
import { formatKWD, formatNumber, daysAgo, cn } from "@/lib/utils";

export default function AIPage() {
  const { aiActive, config } = useConfig();
  const { t, lang } = useI18n();
  const ar = lang === "ar";
  const [extra, setExtra] = useState<{ q: string; a: string }[]>([]);
  const [input, setInput] = useState("");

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

  const SUGGESTIONS = ar
    ? ["أي فني لديه أكثر المهام المفتوحة؟", "اعرض كبار العملاء المستحقين للصيانة", "ما أفضل خدمة هذا الربع؟"]
    : ["Which mechanic has the most open jobs?", "Show VIP customers due for service", "What was our best service line this quarter?"];

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!aiActive || !input.trim()) return;
    const q = input.trim();
    setInput("");
    const a = ar
      ? `بناءً على بيانات ورشتك الحالية: لديك ${formatNumber(openLong.length + 2, lang)} أوامر عمل نشطة، و${formatKWD(thisMonth.total, lang)} إيرادات هذا الشهر، و${formatNumber(lowParts.length, lang)} قطعة تحت حد الطلب. اطلب تفصيل أي منها.`
      : `Based on your current shop data: you have ${openLong.length + 2} active work orders, ${formatKWD(thisMonth.total, lang)} in revenue this month, and ${lowParts.length} parts below reorder level. Ask me to break any of these down further.`;
    setExtra((prev) => [...prev, { q, a }]);
  }

  return (
    <AppShell title={t("aiAssistant")} subtitle={t("aiSubtitle")}>
      {/* Agent header */}
      <Card className="mb-5 flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand text-white">
          <Sparkles className="h-6 w-6" />
        </span>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900">{t("aiAgentName")}</h2>
          <p className="text-sm text-gray-500">{t("aiAgentDesc")}</p>
        </div>
        {aiActive ? (
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-700 sm:self-auto">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            {t("active")} · {config.ai.model}
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 self-start rounded-full border border-amber-200 bg-amber-50 px-3 py-1.5 text-sm font-medium text-amber-700 sm:self-auto">
            <KeyRound className="h-3.5 w-3.5" />
            {t("addApiKey")}
          </span>
        )}
      </Card>

      {/* Chat surface */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
        <div className="space-y-6 p-5 sm:p-6">
          {/* Q1 */}
          <UserMsg>{t("q1")}</UserMsg>
          <BotMsg>
            <p>
              {ar ? (
                <>لديك <strong className="text-gray-900">{formatNumber(openLong.length, lang)} أوامر عمل</strong> مفتوحة لأكثر من ٣ أيام. أمر ناقل الحركة على اللاندكروزر هو الأقدم — يُفضّل متابعة العميل:</>
              ) : (
                <>You have <strong className="text-gray-900">{openLong.length} work orders</strong> open longer than 3 days. The transmission job on the Land Cruiser is the oldest — worth a status check:</>
              )}
            </p>
            <div className="mt-3 overflow-hidden rounded-lg border border-gray-200">
              <table className="w-full text-sm tnum">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50 text-start text-xs uppercase tracking-wide text-gray-400">
                    <th className="px-3 py-2 text-start font-medium">{t("orderNo")}</th>
                    <th className="px-3 py-2 text-start font-medium">{t("vehicle")}</th>
                    <th className="px-3 py-2 text-start font-medium">{t("status")}</th>
                    <th className="px-3 py-2 text-end font-medium">{ar ? "أيام" : "Days"}</th>
                  </tr>
                </thead>
                <tbody>
                  {openLong.map((w) => (
                    <tr key={w.id} className="border-b border-gray-100 last:border-0">
                      <td className="px-3 py-2 font-mono text-xs text-brand">{w.id}</td>
                      <td className="px-3 py-2 text-gray-600">{vehicleLabel(vehicleById(w.vehicleId))}</td>
                      <td className="px-3 py-2 text-gray-500">{t(w.status)}</td>
                      <td className="px-3 py-2 text-end font-medium text-gray-900">
                        {formatNumber(daysAgo(w.createdAt), lang)}{ar ? "ي" : "d"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </BotMsg>

          {/* Q2 */}
          <UserMsg>{t("q2")}</UserMsg>
          <BotMsg>
            <p>
              {ar ? (
                <>إيرادات يونيو <strong className={revDelta >= 0 ? "text-emerald-600" : "text-red-600"}>{revDelta >= 0 ? "أعلى بـ" : "أقل بـ"} {formatKWD(Math.abs(revDelta), lang)} ({revPct >= 0 ? "+" : ""}{revPct.toFixed(1)}%)</strong> مقارنة بمايو — أقوى أشهرك هذا العام.</>
              ) : (
                <>June is tracking <strong className={revDelta >= 0 ? "text-emerald-600" : "text-red-600"}>{revDelta >= 0 ? "up" : "down"} {formatKWD(Math.abs(revDelta), lang)} ({revPct >= 0 ? "+" : ""}{revPct.toFixed(1)}%)</strong> compared to May — your strongest month this year.</>
              )}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <CompareCard label={ar ? "مايو" : "May '26"} value={formatKWD(lastMonth.total, lang)} />
              <CompareCard label={ar ? "يونيو" : "June '26"} value={formatKWD(thisMonth.total, lang)} up={revDelta >= 0} highlight />
            </div>
            <p className="mt-3 text-gray-500">
              {ar
                ? `خدمة التكييف قادت معظم النمو (+${formatKWD(thisMonth.byService["AC Service"] - lastMonth.byService["AC Service"], lang)} شهرياً) مع ارتفاع الحرارة.`
                : `AC Service drove most of the gain (+${formatKWD(thisMonth.byService["AC Service"] - lastMonth.byService["AC Service"], lang)} MoM) as the weather warmed up.`}
            </p>
          </BotMsg>

          {/* Q3 */}
          <UserMsg>{t("q3")}</UserMsg>
          <BotMsg>
            <p>
              {ar ? (
                <><strong className="text-gray-900">{formatNumber(lowParts.length, lang)} قطعة</strong> عند أو تحت حد الطلب. أنصح بإعطائها الأولوية في طلب التوريد القادم:</>
              ) : (
                <><strong className="text-gray-900">{lowParts.length} parts</strong> are at or below their reorder level. I&apos;d prioritize these for your next supplier order:</>
              )}
            </p>
            <ul className="mt-3 space-y-2">
              {lowParts.slice(0, 4).map((p) => (
                <li key={p.id} className="flex items-center gap-3 rounded-lg border border-amber-100 bg-amber-50/60 px-3 py-2 text-sm">
                  <AlertTriangle className="h-4 w-4 shrink-0 text-amber-500" />
                  <span className="flex-1 text-gray-700">{partName(p, lang)}</span>
                  <span className="text-gray-500 tnum">
                    <span className="font-medium text-amber-700">{formatNumber(p.inStock, lang)}</span> / {formatNumber(p.reorderLevel, lang)} ({p.supplier})
                  </span>
                </li>
              ))}
            </ul>
          </BotMsg>

          {extra.map((x, i) => (
            <div key={i} className="space-y-6">
              <UserMsg>{x.q}</UserMsg>
              <BotMsg><p>{x.a}</p></BotMsg>
            </div>
          ))}
        </div>

        {/* Banner + composer */}
        {!aiActive ? (
          <div className="border-t border-gray-100 bg-gray-50/60 p-5">
            <div className="mb-3 flex items-start gap-3 rounded-xl border border-[rgb(var(--brand)/0.25)] bg-[rgb(var(--brand)/0.05)] px-4 py-3 text-sm text-gray-700">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <p>
                {t("connectBanner1")}{" "}
                <Link href="/settings" className="font-semibold text-brand hover:underline">
                  {t("settings")}
                </Link>{" "}
                {t("connectBanner2")}
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 opacity-70">
              <Lock className="h-4 w-4 text-gray-400" />
              <span className="flex-1 text-sm text-gray-400">{t("askPlaceholder")}</span>
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gray-100 text-gray-400">
                <Send className="h-4 w-4" />
              </span>
            </div>
          </div>
        ) : (
          <div className="border-t border-gray-100 bg-gray-50/60 p-5">
            <div className="mb-3 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="rounded-full border border-gray-200 bg-white px-3 py-1.5 text-xs text-gray-600 hover:border-brand/50 hover:text-gray-900"
                >
                  {s}
                </button>
              ))}
            </div>
            <form onSubmit={onSubmit} className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 focus-within:border-brand/60">
              <Sparkles className="h-4 w-4 text-brand" />
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("askPlaceholder")}
                className="flex-1 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none"
              />
              <button type="submit" disabled={!input.trim()} aria-label="Send" className="grid h-8 w-8 place-items-center rounded-lg bg-brand text-white disabled:opacity-40">
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-emerald-600">
              <CheckCircle2 className="h-3 w-3" /> {t("connectedNote")}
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
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gray-100 text-gray-500">
        <User className="h-4 w-4" />
      </span>
      <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-brand px-4 py-2.5 text-sm text-white">
        {children}
      </div>
    </div>
  );
}

function BotMsg({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand text-white">
        <Bot className="h-4 w-4" />
      </span>
      <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-gray-200 bg-gray-50 px-4 py-3 text-sm leading-relaxed text-gray-700">
        {children}
      </div>
    </div>
  );
}

function CompareCard({ label, value, up, highlight }: { label: string; value: string; up?: boolean; highlight?: boolean }) {
  return (
    <div className={cn("rounded-lg border px-3 py-2.5", highlight ? "border-[rgb(var(--brand)/0.3)] bg-[rgb(var(--brand)/0.06)]" : "border-gray-200 bg-white")}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-500">{label}</span>
        {up != null && (up ? <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> : <TrendingDown className="h-3.5 w-3.5 text-red-500" />)}
      </div>
      <div className="mt-1 text-lg font-semibold text-gray-900 tnum">{value}</div>
    </div>
  );
}
