"use client";

import { ShieldCheck, Sparkles, Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { useConfig } from "@/components/config-provider";

export function Hero() {
  const { config } = useConfig();

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 brand-glow" />
      <div className="pointer-events-none absolute inset-0 bg-grid-steel [background-size:40px_40px] [mask-image:radial-gradient(70%_60%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-steel-700 bg-steel-800/60 px-3.5 py-1.5 text-xs font-medium text-zinc-300">
            <Sparkles className="h-3.5 w-3.5 text-brand" />
            AI-assisted diagnostics · No appointment surprises
          </div>

          <h1 className="animate-fade-up mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl">
            {config.businessName}
            <span className="mt-2 block bg-gradient-to-r from-brand to-amber-400 bg-clip-text text-transparent">
              auto care that explains itself
            </span>
          </h1>

          <p className="animate-fade-up mx-auto mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-zinc-400">
            {config.tagline}
          </p>

          <div className="animate-fade-up mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/book" size="lg">
              Book an appointment
            </ButtonLink>
            <ButtonLink href="#services" variant="outline" size="lg">
              Explore services
            </ButtonLink>
          </div>

          <div className="animate-fade-up mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-sm text-zinc-400">
            <span className="flex items-center gap-2">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-brand text-brand"
                  />
                ))}
              </span>
              4.9 · 1,200+ reviews
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" />
              24-month repair warranty
            </span>
            <span className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-brand" />
              ASE-certified techs
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
