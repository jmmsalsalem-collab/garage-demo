"use client";

import {
  CheckCircle2,
  DollarSign,
  FilePlus2,
  PackageMinus,
  UserPlus,
  type LucideIcon,
} from "lucide-react";
import { ACTIVITY, type Activity } from "@/lib/data";
import { useI18n } from "@/components/config-provider";

const ICONS: Record<Activity["type"], { icon: LucideIcon; cls: string }> = {
  completed: { icon: CheckCircle2, cls: "text-emerald-600 bg-emerald-50" },
  payment: { icon: DollarSign, cls: "text-brand bg-[rgb(var(--brand)/0.1)]" },
  new: { icon: FilePlus2, cls: "text-blue-600 bg-blue-50" },
  parts: { icon: PackageMinus, cls: "text-amber-600 bg-amber-50" },
  customer: { icon: UserPlus, cls: "text-violet-600 bg-violet-50" },
};

export function ActivityFeed() {
  const { lang } = useI18n();
  return (
    <ul className="divide-y divide-gray-100">
      {ACTIVITY.map((a) => {
        const { icon: Icon, cls } = ICONS[a.type];
        return (
          <li key={a.id} className="flex gap-3 px-2 py-3">
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${cls}`}
            >
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm leading-snug text-gray-700">
                {lang === "ar" ? a.textAr : a.text}
              </p>
              <p className="mt-0.5 text-xs text-gray-400">
                {lang === "ar" ? a.timeAr : a.time}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
