"use client";

import { useI18n } from "@/components/config-provider";
import { cn } from "@/lib/utils";

export function LanguageToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white p-0.5 text-sm">
      <button
        onClick={() => setLang("en")}
        className={cn(
          "rounded-md px-2.5 py-1 font-medium transition-colors",
          lang === "en"
            ? "bg-gray-900 text-white"
            : "text-gray-500 hover:text-gray-900",
        )}
      >
        EN
      </button>
      <button
        onClick={() => setLang("ar")}
        className={cn(
          "rounded-md px-2.5 py-1 font-ar font-medium transition-colors",
          lang === "ar"
            ? "bg-gray-900 text-white"
            : "text-gray-500 hover:text-gray-900",
        )}
      >
        عربي
      </button>
    </div>
  );
}
