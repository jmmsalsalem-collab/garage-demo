import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Lang = "en" | "ar";

/** Format an amount in Kuwaiti Dinar (KWD). */
export function formatKWD(n: number, lang: Lang = "en"): string {
  const digits = Math.abs(n) < 100 && !Number.isInteger(n) ? 1 : 0;
  const num = n.toLocaleString(lang === "ar" ? "ar-KW" : "en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: digits,
  });
  return lang === "ar" ? `${num} د.ك` : `KD ${num}`;
}

// Back-compat alias used across the app.
export const formatCurrency = formatKWD;

export function formatNumber(n: number, lang: Lang = "en"): string {
  return n.toLocaleString(lang === "ar" ? "ar-KW" : "en-US");
}

export function formatDate(iso: string, lang: Lang = "en"): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(lang === "ar" ? "ar-KW" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Whole days between an ISO date and 2026-06-27 (the demo "today"). */
export function daysAgo(iso: string): number {
  const today = new Date("2026-06-27T00:00:00").getTime();
  const then = new Date(iso + "T00:00:00").getTime();
  return Math.round((today - then) / 86_400_000);
}

/** Convert a hex color (#rrggbb) to an "r g b" string for CSS color-mix / rgb() usage. */
export function hexToRgb(hex: string): string {
  const m = hex.replace("#", "").match(/.{1,2}/g);
  if (!m || m.length < 3) return "249 115 22";
  const [r, g, b] = m.map((x) => parseInt(x, 16));
  return `${r} ${g} ${b}`;
}
