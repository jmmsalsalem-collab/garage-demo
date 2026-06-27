"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Car,
  Package,
  TrendingUp,
  Sparkles,
  Settings,
  Gauge,
  type LucideIcon,
} from "lucide-react";
import { useConfig, useI18n } from "@/components/config-provider";
import type { DictKey } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const NAV: { href: string; key: DictKey; icon: LucideIcon; ai?: boolean }[] = [
  { href: "/", key: "dashboard", icon: LayoutDashboard },
  { href: "/work-orders", key: "workOrders", icon: ClipboardList },
  { href: "/customers", key: "customers", icon: Users },
  { href: "/vehicles", key: "vehicles", icon: Car },
  { href: "/inventory", key: "inventory", icon: Package },
  { href: "/revenue", key: "revenue", icon: TrendingUp },
  { href: "/ai", key: "aiAssistant", icon: Sparkles, ai: true },
  { href: "/settings", key: "settings", icon: Settings },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { config, aiActive } = useConfig();
  const { t } = useI18n();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="flex h-full flex-col bg-ink text-gray-400 scrollbar-dark">
      {/* Brand */}
      <div className="flex h-16 items-center gap-3 px-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
          <Gauge className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold leading-tight text-white">
            {config.businessName}
          </p>
          <p className="text-[11px] leading-tight text-gray-500">
            {t("garageCRM")}
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-3">
        {NAV.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-ink-800 text-white"
                  : "text-gray-400 hover:bg-ink-800/60 hover:text-gray-200",
              )}
            >
              {active && (
                <span className="absolute inset-y-1.5 start-0 w-0.5 rounded-full bg-brand" />
              )}
              <item.icon
                className={cn(
                  "h-[18px] w-[18px]",
                  active ? "text-white" : "text-gray-500 group-hover:text-gray-300",
                )}
              />
              {t(item.key)}
              {item.ai && (
                <span
                  className={cn(
                    "ms-auto h-2 w-2 rounded-full",
                    aiActive ? "bg-emerald-400" : "bg-gray-600",
                  )}
                />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / user */}
      <div className="border-t border-ink-700 p-3">
        <div className="flex items-center gap-3 rounded-lg px-2 py-1.5">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-ink-700 text-sm font-semibold text-gray-200">
            JT
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">Jordan Tate</p>
            <p className="truncate text-xs text-gray-500">{t("shopOwner")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
