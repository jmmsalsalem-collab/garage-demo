import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function KpiCard({
  label,
  value,
  icon: Icon,
  delta,
  hint,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  delta?: number;
  hint?: string;
}) {
  const up = (delta ?? 0) >= 0;
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{label}</span>
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-[rgb(var(--brand)/0.1)] text-brand">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className="mt-3 text-2xl font-semibold tracking-tight text-gray-900 tnum sm:text-[28px]">
        {value}
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        {delta != null && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-medium tnum",
              up ? "text-emerald-600" : "text-red-600",
            )}
          >
            {up ? (
              <ArrowUpRight className="h-3.5 w-3.5" />
            ) : (
              <ArrowDownRight className="h-3.5 w-3.5" />
            )}
            {Math.abs(delta).toFixed(1)}%
          </span>
        )}
        {hint && <span className="text-gray-400">{hint}</span>}
      </div>
    </div>
  );
}
