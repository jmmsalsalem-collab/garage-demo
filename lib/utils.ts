import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Convert a hex color (#rrggbb) to an "r g b" string for CSS color-mix / rgb() usage. */
export function hexToRgb(hex: string): string {
  const m = hex.replace("#", "").match(/.{1,2}/g);
  if (!m || m.length < 3) return "249 115 22";
  const [r, g, b] = m.map((x) => parseInt(x, 16));
  return `${r} ${g} ${b}`;
}
