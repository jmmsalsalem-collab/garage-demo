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
} from "lucide-react";
import { useConfig } from "@/components/config-provider";
import { cn } from "@/lib/utils";

export const NAV = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/work-orders", label: "Work Orders", icon: ClipboardList },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/vehicles", label: "Vehicles", icon: Car },
  { href: "/inventory", label: "Inventory", icon: Package },
  { href: "/revenue", label: "Revenue", icon: TrendingUp },
  { href: "/ai", label: "AI Assistant", icon: Sparkles, ai: true },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { config, aiActive } = useConfig();

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <div className="flex h-full flex-col bg-steel-900">
      {/* Brand */}
      <div className="flex h-16 items-center gap-2.5 border-b border-steel-800 px-5">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-brand-fg shadow-brand">
          <Gauge className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold leading-tight text-white">
            {config.businessName}
          </p>
          <p className="text-[11px] leading-tight text-zinc-500">
            Garage CRM
          </p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {NAV.map((item) => {
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-brand/10 text-white"
                  : "text-zinc-400 hover:bg-steel-800 hover:text-white",
              )}
            >
              <span
                className={cn(
                  "relative",
                  active ? "text-brand" : "text-zinc-500 group-hover:text-zinc-300",
                )}
              >
                <item.icon className="h-[18px] w-[18px]" />
              </span>
              {item.label}
              {item.ai && (
                <span
                  className={cn(
                    "ml-auto h-2 w-2 rounded-full",
                    aiActive ? "bg-emerald-400" : "bg-zinc-600",
                  )}
                  title={aiActive ? "AI active" : "AI inactive"}
                />
              )}
              {active && !item.ai && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-brand" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer / user */}
      <div className="border-t border-steel-800 p-3">
        <div className="flex items-center gap-3 rounded-lg px-3 py-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-steel-700 text-sm font-semibold text-zinc-200">
            JT
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-white">Jordan Tate</p>
            <p className="truncate text-xs text-zinc-500">Shop Owner</p>
          </div>
        </div>
      </div>
    </div>
  );
}
