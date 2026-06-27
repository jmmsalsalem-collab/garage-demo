"use client";

import { useState } from "react";
import { CalendarCheck, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useConfig } from "@/components/config-provider";

const fieldCls =
  "w-full rounded-lg border border-steel-600 bg-steel-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const labelCls =
  "mb-1.5 block text-sm font-medium text-zinc-300";

export function BookingForm() {
  const { config } = useConfig();
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState<null | { name: string; service: string }>(
    null,
  );

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setSubmitting(true);
    // Demo: simulate a network request. No backend is wired up.
    setTimeout(() => {
      setSubmitting(false);
      setDone({
        name: String(data.get("name") || "there"),
        service: String(data.get("service") || "service"),
      });
    }, 900);
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-400">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 text-2xl font-bold text-white">
          You&apos;re booked, {done.name.split(" ")[0]}!
        </h3>
        <p className="mx-auto mt-2 max-w-md text-zinc-400">
          We&apos;ve received your request for{" "}
          <span className="font-medium text-brand">{done.service}</span>. A
          service advisor from {config.businessName} will text you shortly to
          confirm your time.
        </p>
        <Button
          variant="outline"
          className="mt-6"
          onClick={() => setDone(null)}
        >
          Book another appointment
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border border-steel-700 bg-steel-850 p-6 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            name="name"
            required
            placeholder="Jordan Rivera"
            className={fieldCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="phone">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(415) 555-0123"
            className={fieldCls}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="make">
            Vehicle make &amp; model
          </label>
          <input
            id="make"
            name="make"
            required
            placeholder="Toyota Camry"
            className={fieldCls}
          />
        </div>
        <div>
          <label className={labelCls} htmlFor="year">
            Year &amp; mileage
          </label>
          <input
            id="year"
            name="year"
            placeholder="2018 · 84,000 mi"
            className={fieldCls}
          />
        </div>

        <div>
          <label className={labelCls} htmlFor="service">
            Service needed
          </label>
          <select id="service" name="service" required className={fieldCls}>
            {config.services.map((s) => (
              <option key={s.name} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Not sure / other">Not sure — diagnose it</option>
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="date">
            Preferred date
          </label>
          <input
            id="date"
            name="date"
            type="date"
            required
            className={`${fieldCls} [color-scheme:dark]`}
          />
        </div>

        <div className="sm:col-span-2">
          <label className={labelCls} htmlFor="notes">
            Anything we should know? (optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={3}
            placeholder="Describe the symptoms — noises, lights, when it happens…"
            className={fieldCls}
          />
        </div>
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="mt-7 w-full"
      >
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending request…
          </>
        ) : (
          <>
            <CalendarCheck className="h-5 w-5" /> Request appointment
          </>
        )}
      </Button>
      <p className="mt-3 text-center text-xs text-zinc-500">
        Demo form — submissions aren&apos;t stored. We&apos;ll confirm by text
        in a real booking.
      </p>
    </form>
  );
}
