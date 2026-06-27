"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { useI18n } from "@/components/config-provider";

export function AskAiButton() {
  const { t } = useI18n();
  return (
    <Link
      href="/ai"
      aria-label={t("aiAssistant")}
      className="group fixed bottom-5 end-5 z-40 flex items-center gap-2 rounded-full bg-brand py-3 pe-5 ps-4 text-sm font-semibold text-white shadow-pop transition-transform duration-200 hover:scale-105 active:scale-95"
    >
      <span className="relative grid place-items-center">
        <span className="absolute h-8 w-8 animate-pulse-ring rounded-full bg-brand/50" />
        <Sparkles className="relative h-5 w-5" />
      </span>
      {t("aiAssistant")}
    </Link>
  );
}
