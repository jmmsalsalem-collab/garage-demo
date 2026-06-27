"use client";

import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Logo } from "@/components/logo";
import { useConfig } from "@/components/config-provider";

export function Footer() {
  const { config } = useConfig();

  return (
    <footer
      id="hours"
      className="border-t border-steel-800 bg-steel-900/50"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-400">
            {config.tagline}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Visit us
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-zinc-300">
            <li className="flex gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <span>{config.address}</span>
            </li>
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
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`mailto:${config.email}`} className="hover:text-white">
                {config.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-zinc-500">
            <Clock className="h-4 w-4" /> Hours
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {config.hours.map((h) => (
              <li
                key={h.day}
                className="flex justify-between gap-4 text-zinc-300"
              >
                <span className="text-zinc-400">{h.day}</span>
                <span className="font-medium">{h.time}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
            Quick links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-zinc-300">
            <li>
              <Link href="/#services" className="hover:text-white">
                Our services
              </Link>
            </li>
            <li>
              <Link href="/book" className="hover:text-white">
                Book an appointment
              </Link>
            </li>
            <li>
              <Link href="/settings" className="hover:text-white">
                Customize template
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-steel-800">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <p>
            © {2026} {config.businessName}. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5">
            Built with
            <span className="text-brand">Claude</span>
            · AI-powered auto care
          </p>
        </div>
      </div>
    </footer>
  );
}
