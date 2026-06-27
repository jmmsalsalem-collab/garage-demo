import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(n: number, opts?: { compact?: boolean }): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: opts?.compact ? 1 : 0,
    notation: opts?.compact ? "compact" : "standard",
  }).format(n);
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString("en-US", {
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
