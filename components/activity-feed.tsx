import {
  CheckCircle2,
  DollarSign,
  FilePlus2,
  PackageMinus,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { ACTIVITY, type Activity } from "@/lib/data";

const ICONS: Record<Activity["type"], { icon: LucideIcon; cls: string }> = {
  completed: { icon: CheckCircle2, cls: "text-emerald-400 bg-emerald-500/10" },
  payment: { icon: DollarSign, cls: "text-brand bg-brand/10" },
  new: { icon: FilePlus2, cls: "text-blue-400 bg-blue-500/10" },
  parts: { icon: PackageMinus, cls: "text-amber-400 bg-amber-500/10" },
  customer: { icon: UserPlus, cls: "text-violet-400 bg-violet-500/10" },
};

export function ActivityFeed() {
  return (
    <ul className="space-y-1">
      {ACTIVITY.map((a) => {
        const { icon: Icon, cls } = ICONS[a.type];
        return (
          <li
            key={a.id}
            className="flex gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-steel-800/60"
          >
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${cls}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm leading-snug text-zinc-200">{a.text}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{a.time}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
