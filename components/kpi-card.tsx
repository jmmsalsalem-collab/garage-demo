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
    <div className="rounded-2xl border border-steel-700/80 bg-steel-850 p-5 transition-colors hover:border-steel-600">
      <div className="flex items-start justify-between">
        <span className="text-sm text-zinc-400">{label}</span>
        <span className="grid h-9 w-9 place-items-center rounded-lg border border-steel-600 bg-steel-800 text-brand">
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>
      <div className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-[26px]">
        {value}
      </div>
      <div className="mt-1.5 flex items-center gap-2 text-xs">
        {delta != null && (
          <span
            className={cn(
              "inline-flex items-center gap-0.5 font-medium",
              up ? "text-emerald-400" : "text-red-400",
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
        {hint && <span className="text-zinc-500">{hint}</span>}
      </div>
    </div>
  );
}
