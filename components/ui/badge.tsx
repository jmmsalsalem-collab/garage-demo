import { cn } from "@/lib/utils";
import type { WorkOrderStatus, Loyalty } from "@/lib/data";

const STATUS_STYLES: Record<WorkOrderStatus, string> = {
  "In Progress": "bg-blue-500/15 text-blue-300 border-blue-500/30",
  "Waiting Parts": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Completed: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Picked Up": "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
};

const LOYALTY_STYLES: Record<Loyalty, string> = {
  VIP: "bg-brand/15 text-brand border-brand/30",
  Regular: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
  New: "bg-violet-500/15 text-violet-300 border-violet-500/30",
};

export function StatusBadge({ status }: { status: WorkOrderStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        STATUS_STYLES[status],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function LoyaltyBadge({ loyalty }: { loyalty: Loyalty }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        LOYALTY_STYLES[loyalty],
      )}
    >
      {loyalty}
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
        "inline-flex items-center rounded-full border border-steel-600 bg-steel-800 px-2.5 py-0.5 text-xs font-medium text-zinc-300",
        className,
      )}
    >
      {children}
    </span>
  );
}
