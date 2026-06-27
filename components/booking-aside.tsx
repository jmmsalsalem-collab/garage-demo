"use client";

import { Clock, MapPin, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import { useConfig } from "@/components/config-provider";

export function BookingAside() {
  const { config } = useConfig();

  return (
    <aside className="space-y-5">
      <div className="rounded-2xl border border-steel-700 bg-steel-850 p-6">
        <h2 className="font-semibold text-white">What to expect</h2>
        <ul className="mt-4 space-y-3 text-sm text-zinc-400">
          <li className="flex gap-2.5">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            A free, no-obligation estimate before any work begins.
          </li>
          <li className="flex gap-2.5">
            <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            Live text updates while your car is in the shop.
          </li>
          <li className="flex gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            Most routine services completed the same day.
          </li>
        </ul>
      </div>

      <div className="rounded-2xl border border-steel-700 bg-steel-850 p-6">
        <h2 className="font-semibold text-white">Reach us directly</h2>
        <ul className="mt-4 space-y-3 text-sm text-zinc-300">
          <li className="flex gap-2.5">
            <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <a
              href={`tel:${config.phone.replace(/[^+\d]/g, "")}`}
              className="hover:text-white"
            >
              {config.phone}
            </a>
          </li>
          <li className="flex gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
            <span>{config.address}</span>
          </li>
        </ul>
        <div className="mt-5 space-y-2 border-t border-steel-700 pt-4">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500">
            <Clock className="h-3.5 w-3.5" /> Hours
          </h3>
          {config.hours.map((h) => (
            <div
              key={h.day}
              className="flex justify-between gap-4 text-sm text-zinc-300"
            >
              <span className="text-zinc-400">{h.day}</span>
              <span className="font-medium">{h.time}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-brand/30 bg-brand/5 p-6">
        <p className="text-sm text-zinc-300">
          <span className="font-semibold text-white">Not sure what you need?</span>{" "}
          Tap the chat bubble and ask Max, our AI mechanic, for a quick opinion
          before you book.
        </p>
      </div>
    </aside>
  );
}
