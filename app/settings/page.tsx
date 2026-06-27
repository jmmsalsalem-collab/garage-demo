"use client";

import { useEffect, useState } from "react";
import {
  Check,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  Image as ImageIcon,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { fieldCls, labelCls } from "@/components/ui/field";
import { useConfig } from "@/components/config-provider";
import { AI_MODELS, DEFAULT_CONFIG, type GarageConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const PRESET_COLORS = [
  "#f97316",
  "#ef4444",
  "#eab308",
  "#22c55e",
  "#3b82f6",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
];

export default function SettingsPage() {
  const { config, setConfig, reset } = useConfig();
  const [draft, setDraft] = useState<GarageConfig>(config);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => setDraft(config), [config]);

  function update<K extends keyof GarageConfig>(key: K, value: GarageConfig[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  }

  function updateAI<K extends keyof GarageConfig["ai"]>(
    key: K,
    value: GarageConfig["ai"][K],
  ) {
    setDraft((d) => ({ ...d, ai: { ...d.ai, [key]: value } }));
    setSaved(false);
  }

  function onSave() {
    setConfig(draft);
    setSaved(true);
  }

  function onReset() {
    reset();
    setDraft(DEFAULT_CONFIG);
    setSaved(false);
  }

  const SaveBtn = (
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
  );

  return (
    <AppShell
      title="Settings"
      subtitle="Customize your garage CRM template"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw className="h-4 w-4" /> Reset
          </Button>
          {SaveBtn}
        </div>
      }
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Business identity */}
        <Section title="Business identity">
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-dashed border-steel-600 bg-steel-900 text-zinc-500">
              <ImageIcon className="h-6 w-6" />
            </div>
            <div className="text-sm text-zinc-400">
              <p className="font-medium text-zinc-300">Logo placeholder</p>
              <p>Upload coming soon — uses the initials mark for now.</p>
            </div>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Business name" full>
              <input
                className={fieldCls}
                value={draft.businessName}
                onChange={(e) => update("businessName", e.target.value)}
              />
            </Field>
            <Field label="Phone">
              <input
                className={fieldCls}
                value={draft.phone}
                onChange={(e) => update("phone", e.target.value)}
              />
            </Field>
            <Field label="Email">
              <input
                className={fieldCls}
                value={draft.email}
                onChange={(e) => update("email", e.target.value)}
              />
            </Field>
            <Field label="Address" full>
              <input
                className={fieldCls}
                value={draft.address}
                onChange={(e) => update("address", e.target.value)}
              />
            </Field>
          </div>
        </Section>

        {/* Brand color */}
        <Section title="Color theme">
          <div className="flex flex-wrap items-center gap-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => update("primaryColor", c)}
                aria-label={`Use ${c}`}
                className="relative h-9 w-9 rounded-full border-2 transition-transform hover:scale-110"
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
                className="h-9 w-11 cursor-pointer rounded-lg border border-steel-600 bg-steel-900"
              />
              <input
                className={`${fieldCls} w-28`}
                value={draft.primaryColor}
                onChange={(e) => update("primaryColor", e.target.value)}
              />
            </div>
          </div>
        </Section>

        {/* Mechanic roster */}
        <Section
          title="Mechanic roster"
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => update("mechanics", [...draft.mechanics, "New Mechanic"])}
            >
              <Plus className="h-4 w-4" /> Add
            </Button>
          }
        >
          <div className="space-y-2.5">
            {draft.mechanics.map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  className={fieldCls}
                  value={m}
                  onChange={(e) =>
                    update(
                      "mechanics",
                      draft.mechanics.map((x, idx) =>
                        idx === i ? e.target.value : x,
                      ),
                    )
                  }
                />
                <IconButton
                  label={`Remove ${m}`}
                  onClick={() =>
                    update(
                      "mechanics",
                      draft.mechanics.filter((_, idx) => idx !== i),
                    )
                  }
                />
              </div>
            ))}
          </div>
        </Section>

        {/* Service types + labor rates */}
        <Section
          title="Service types & labor rates"
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                update("serviceTypes", [
                  ...draft.serviceTypes,
                  { name: "New Service", rate: 0 },
                ])
              }
            >
              <Plus className="h-4 w-4" /> Add
            </Button>
          }
        >
          <div className="space-y-2.5">
            {draft.serviceTypes.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  className={fieldCls}
                  value={s.name}
                  onChange={(e) =>
                    update(
                      "serviceTypes",
                      draft.serviceTypes.map((x, idx) =>
                        idx === i ? { ...x, name: e.target.value } : x,
                      ),
                    )
                  }
                />
                <div className="relative w-32 shrink-0">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-zinc-500">
                    $
                  </span>
                  <input
                    type="number"
                    min={0}
                    className={`${fieldCls} pl-7`}
                    value={s.rate}
                    onChange={(e) =>
                      update(
                        "serviceTypes",
                        draft.serviceTypes.map((x, idx) =>
                          idx === i
                            ? { ...x, rate: Number(e.target.value) }
                            : x,
                        ),
                      )
                    }
                  />
                </div>
                <IconButton
                  label={`Remove ${s.name}`}
                  onClick={() =>
                    update(
                      "serviceTypes",
                      draft.serviceTypes.filter((_, idx) => idx !== i),
                    )
                  }
                />
              </div>
            ))}
          </div>
        </Section>

        {/* AI Integration */}
        <Card className="overflow-hidden border-brand/30">
          <div className="flex items-center gap-3 border-b border-steel-700/70 bg-brand/5 px-5 py-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-brand-fg">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold text-white">AI Integration</h2>
              <p className="text-sm text-zinc-400">
                Power the AI Assistant with your own Anthropic key
              </p>
            </div>
          </div>
          <div className="space-y-5 p-5">
            <Field label="Anthropic API Key" full>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  className={`${fieldCls} pr-11 font-mono`}
                  placeholder="sk-ant-..."
                  value={draft.ai.apiKey}
                  onChange={(e) => updateAI("apiKey", e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  aria-label={showKey ? "Hide key" : "Show key"}
                  className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-zinc-500 hover:text-white"
                >
                  {showKey ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-zinc-500">
                Your key is stored locally and never sent to our servers. Get a
                key at{" "}
                <a
                  href="https://console.anthropic.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand hover:underline"
                >
                  console.anthropic.com
                </a>
                .
              </p>
            </Field>

            <Field label="AI Model" full>
              <select
                className={fieldCls}
                value={draft.ai.model}
                onChange={(e) => updateAI("model", e.target.value)}
              >
                {AI_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label}
                  </option>
                ))}
              </select>
            </Field>

            <div className="flex items-center justify-between rounded-lg border border-steel-700 bg-steel-900/60 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-white">
                  Enable AI Assistant
                </p>
                <p className="text-xs text-zinc-500">
                  Turns the assistant from locked demo to active.
                </p>
              </div>
              <Toggle
                checked={draft.ai.enabled}
                onChange={(v) => updateAI("enabled", v)}
              />
            </div>

            {draft.ai.enabled && draft.ai.apiKey.trim() && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm text-emerald-300">
                <Check className="h-4 w-4" /> AI Assistant will show as{" "}
                <strong>Active</strong> once you save.
              </div>
            )}
          </div>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4" /> Reset to defaults
          </Button>
          {SaveBtn}
        </div>
      </div>
    </AppShell>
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
    <Card className="p-5 sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-white">{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

function Field({
  label,
  full,
  children,
}: {
  label: string;
  full?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function IconButton({
  label,
  onClick,
}: {
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-steel-600 text-zinc-400 hover:border-red-500/50 hover:text-red-400"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function Toggle({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors",
        checked ? "bg-brand" : "bg-steel-600",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform",
          checked ? "translate-x-[22px]" : "translate-x-0.5",
        )}
      />
    </button>
  );
}
