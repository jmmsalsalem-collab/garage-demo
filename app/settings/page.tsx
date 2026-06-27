"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Check,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  ArrowLeft,
} from "lucide-react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { useConfig } from "@/components/config-provider";
import { ICON_KEYS, ServiceIcon } from "@/components/icon-map";
import { DEFAULT_CONFIG, type GarageConfig } from "@/lib/config";

const PRESET_COLORS = [
  "#f97316", // orange
  "#ef4444", // red
  "#eab308", // amber
  "#22c55e", // green
  "#3b82f6", // blue
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#14b8a6", // teal
];

const field =
  "w-full rounded-lg border border-steel-600 bg-steel-900 px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand";
const label = "mb-1.5 block text-sm font-medium text-zinc-300";

export default function SettingsPage() {
  const { config, setConfig, reset } = useConfig();
  const [draft, setDraft] = useState<GarageConfig>(config);
  const [saved, setSaved] = useState(false);

  // Keep the local draft in sync once the stored config loads.
  useEffect(() => {
    setDraft(config);
  }, [config]);

  function update<K extends keyof GarageConfig>(key: K, value: GarageConfig[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  }

  function updateService(i: number, key: keyof GarageConfig["services"][number], value: string) {
    setDraft((d) => {
      const services = d.services.map((s, idx) =>
        idx === i ? { ...s, [key]: value } : s,
      );
      return { ...d, services };
    });
    setSaved(false);
  }

  function addService() {
    update("services", [
      ...draft.services,
      { name: "New Service", icon: "wrench", price: "from $0", description: "Describe this service." },
    ]);
  }

  function removeService(i: number) {
    update(
      "services",
      draft.services.filter((_, idx) => idx !== i),
    );
  }

  function updateHour(i: number, key: "day" | "time", value: string) {
    setDraft((d) => {
      const hours = d.hours.map((h, idx) =>
        idx === i ? { ...h, [key]: value } : h,
      );
      return { ...d, hours };
    });
    setSaved(false);
  }

  function onSave() {
    setConfig(draft);
    setSaved(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function onReset() {
    reset();
    setDraft(DEFAULT_CONFIG);
    setSaved(false);
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" /> Back to site
          </Link>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-white">
                Template settings
              </h1>
              <p className="mt-2 max-w-xl text-zinc-400">
                Rebrand this demo in seconds. Changes save to your browser and
                apply across the whole site instantly.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onReset}>
                <RotateCcw className="h-4 w-4" /> Reset
              </Button>
              <Button size="sm" onClick={onSave}>
                {saved ? (
                  <>
                    <Check className="h-4 w-4" /> Saved
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" /> Save changes
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Business identity */}
          <Section title="Business identity">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={label} htmlFor="businessName">
                  Business name
                </label>
                <input
                  id="businessName"
                  className={field}
                  value={draft.businessName}
                  onChange={(e) => update("businessName", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="tagline">
                  Tagline
                </label>
                <textarea
                  id="tagline"
                  rows={2}
                  className={field}
                  value={draft.tagline}
                  onChange={(e) => update("tagline", e.target.value)}
                />
              </div>
              <div>
                <label className={label} htmlFor="phone">
                  Phone number
                </label>
                <input
                  id="phone"
                  className={field}
                  value={draft.phone}
                  onChange={(e) => update("phone", e.target.value)}
                />
              </div>
              <div>
                <label className={label} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  className={field}
                  value={draft.email}
                  onChange={(e) => update("email", e.target.value)}
                />
              </div>
              <div className="sm:col-span-2">
                <label className={label} htmlFor="address">
                  Address
                </label>
                <input
                  id="address"
                  className={field}
                  value={draft.address}
                  onChange={(e) => update("address", e.target.value)}
                />
              </div>
            </div>
          </Section>

          {/* Brand color */}
          <Section title="Brand color">
            <div className="flex flex-wrap items-center gap-3">
              {PRESET_COLORS.map((c) => (
                <button
                  key={c}
                  onClick={() => update("primaryColor", c)}
                  aria-label={`Use ${c}`}
                  className="relative h-10 w-10 rounded-full border-2 transition-transform hover:scale-110"
                  style={{
                    backgroundColor: c,
                    borderColor:
                      draft.primaryColor.toLowerCase() === c.toLowerCase()
                        ? "#fff"
                        : "transparent",
                  }}
                >
                  {draft.primaryColor.toLowerCase() === c.toLowerCase() && (
                    <Check className="absolute inset-0 m-auto h-5 w-5 text-white" />
                  )}
                </button>
              ))}
              <div className="ml-2 flex items-center gap-2">
                <input
                  type="color"
                  aria-label="Custom color"
                  value={draft.primaryColor}
                  onChange={(e) => update("primaryColor", e.target.value)}
                  className="h-10 w-12 cursor-pointer rounded-lg border border-steel-600 bg-steel-900"
                />
                <input
                  className={`${field} w-28`}
                  value={draft.primaryColor}
                  onChange={(e) => update("primaryColor", e.target.value)}
                />
              </div>
            </div>
          </Section>

          {/* Services */}
          <Section
            title="Services"
            action={
              <Button variant="outline" size="sm" onClick={addService}>
                <Plus className="h-4 w-4" /> Add service
              </Button>
            }
          >
            <div className="space-y-4">
              {draft.services.map((s, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-steel-700 bg-steel-900/60 p-4"
                >
                  <div className="grid gap-3 sm:grid-cols-[auto_1fr_auto]">
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-500">
                        Icon
                      </label>
                      <div className="flex items-center gap-2">
                        <span className="grid h-10 w-10 place-items-center rounded-lg border border-steel-600 bg-steel-800 text-brand">
                          <ServiceIcon name={s.icon} className="h-5 w-5" />
                        </span>
                        <select
                          className={`${field} w-32`}
                          value={s.icon}
                          onChange={(e) =>
                            updateService(i, "icon", e.target.value)
                          }
                        >
                          {ICON_KEYS.map((k) => (
                            <option key={k} value={k}>
                              {k}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-500">
                        Name
                      </label>
                      <input
                        className={field}
                        value={s.name}
                        onChange={(e) =>
                          updateService(i, "name", e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs text-zinc-500">
                        Price
                      </label>
                      <input
                        className={`${field} w-28`}
                        value={s.price}
                        onChange={(e) =>
                          updateService(i, "price", e.target.value)
                        }
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-end gap-3">
                    <div className="flex-1">
                      <label className="mb-1.5 block text-xs text-zinc-500">
                        Description
                      </label>
                      <input
                        className={field}
                        value={s.description}
                        onChange={(e) =>
                          updateService(i, "description", e.target.value)
                        }
                      />
                    </div>
                    <button
                      onClick={() => removeService(i)}
                      aria-label={`Remove ${s.name}`}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-steel-600 text-zinc-400 hover:border-red-500/50 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          {/* Hours */}
          <Section title="Business hours">
            <div className="space-y-3">
              {draft.hours.map((h, i) => (
                <div key={i} className="grid grid-cols-2 gap-3">
                  <input
                    className={field}
                    value={h.day}
                    onChange={(e) => updateHour(i, "day", e.target.value)}
                    placeholder="Mon – Fri"
                  />
                  <input
                    className={field}
                    value={h.time}
                    onChange={(e) => updateHour(i, "time", e.target.value)}
                    placeholder="7:00 AM – 6:00 PM"
                  />
                </div>
              ))}
            </div>
          </Section>

          <div className="mt-8 flex justify-end gap-2">
            <Button variant="outline" onClick={onReset}>
              <RotateCcw className="h-4 w-4" /> Reset to defaults
            </Button>
            <Button onClick={onSave}>
              {saved ? (
                <>
                  <Check className="h-4 w-4" /> Saved
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" /> Save changes
                </>
              )}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8 rounded-2xl border border-steel-700 bg-steel-850 p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
