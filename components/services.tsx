"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ServiceIcon } from "@/components/icon-map";
import { useConfig } from "@/components/config-provider";

export function Services() {
  const { config } = useConfig();

  return (
    <section id="services" className="scroll-mt-20 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand">
            What we do
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Full-service care for every make &amp; model
          </h2>
          <p className="mt-4 text-lg text-zinc-400">
            From a quick oil change to a full engine rebuild — transparent
            pricing, expert techs, and an AI mechanic who explains every step.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {config.services.map((service) => (
            <Link
              key={service.name}
              href="/book"
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-steel-700/80 bg-steel-850 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-brand"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-brand/10 blur-2xl transition-opacity duration-300 group-hover:opacity-100 opacity-0" />
              <div className="grid h-12 w-12 place-items-center rounded-xl border border-steel-600 bg-steel-800 text-brand transition-colors group-hover:border-brand/50">
                <ServiceIcon name={service.icon} className="h-6 w-6" />
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-white">
                  {service.name}
                </h3>
                <span className="rounded-full border border-steel-600 bg-steel-800 px-2.5 py-1 text-xs font-medium text-zinc-300">
                  {service.price}
                </span>
              </div>

              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-zinc-400">
                {service.description}
              </p>

              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                Book this service
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
