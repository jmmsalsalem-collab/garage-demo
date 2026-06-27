"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/components/config-provider";
import type { WorkOrderStatus, Loyalty } from "@/lib/data";

const STATUS_STYLES: Record<WorkOrderStatus, { wrap: string; dot: string }> = {
  "In Progress": { wrap: "text-blue-700 bg-blue-50 border-blue-100", dot: "bg-blue-500" },
  "Waiting Parts": { wrap: "text-amber-700 bg-amber-50 border-amber-100", dot: "bg-amber-500" },
  Completed: { wrap: "text-emerald-700 bg-emerald-50 border-emerald-100", dot: "bg-emerald-500" },
  "Picked Up": { wrap: "text-gray-600 bg-gray-100 border-gray-200", dot: "bg-gray-400" },
};

const LOYALTY_STYLES: Record<Loyalty, string> = {
  VIP: "text-brand bg-[rgb(var(--brand)/0.08)] border-[rgb(var(--brand)/0.2)]",
  Regular: "text-gray-600 bg-gray-100 border-gray-200",
  New: "text-violet-700 bg-violet-50 border-violet-100",
};

export function StatusBadge({ status }: { status: WorkOrderStatus }) {
  const { t } = useI18n();
  const s = STATUS_STYLES[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium",
        s.wrap,
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {t(status)}
    </span>
  );
}

export function LoyaltyBadge({ loyalty }: { loyalty: Loyalty }) {
  const { t } = useI18n();
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border px-2.5 py-0.5 text-xs font-medium",
        LOYALTY_STYLES[loyalty],
      )}
    >
      {t(loyalty)}
    </span>
  );
}

export function Pill({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5 text-xs font-medium text-gray-600",
        className,
      )}
    >
      {children}
    </span>
  );
}
