"use client";

import Link from "next/link";
import { Gauge } from "lucide-react";
import { useConfig } from "@/components/config-provider";

export function Logo({ className }: { className?: string }) {
  const { config } = useConfig();
  return (
    <Link
      href="/"
      className={`group flex items-center gap-2.5 ${className ?? ""}`}
      aria-label={`${config.businessName} home`}
    >
      <span className="relative grid h-9 w-9 place-items-center rounded-lg bg-brand text-brand-fg shadow-brand">
        <Gauge className="h-5 w-5" />
      </span>
      <span className="text-lg font-bold tracking-tight text-white">
        {config.businessName}
      </span>
    </Link>
  );
}
