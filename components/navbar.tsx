"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { ButtonLink } from "@/components/ui/button";
import { useConfig } from "@/components/config-provider";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#why", label: "Why us" },
  { href: "/#hours", label: "Hours" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const { config } = useConfig();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors duration-300",
        scrolled
          ? "border-steel-700/70 bg-steel-950/80 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={`tel:${config.phone.replace(/[^+\d]/g, "")}`}
            className="flex items-center gap-2 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
          >
            <Phone className="h-4 w-4 text-brand" />
            {config.phone}
          </a>
          <ButtonLink href="/book" size="sm">
            Book now
          </ButtonLink>
        </div>

        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-steel-700 text-zinc-200 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-steel-700/70 bg-steel-950/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-3 py-2.5 text-base font-medium text-zinc-200 hover:bg-steel-800"
              >
                {l.label}
              </Link>
            ))}
            <ButtonLink
              href="/book"
              className="mt-2"
              onClick={() => setOpen(false)}
            >
              Book an appointment
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
