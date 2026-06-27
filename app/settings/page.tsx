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
import { useConfig, useI18n } from "@/components/config-provider";
import { AI_MODELS, DEFAULT_CONFIG, type GarageConfig } from "@/lib/config";
import { localizeService, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const PRESET_COLORS = ["#F97316", "#E11D48", "#D97706", "#16A34A", "#2563EB", "#7C3AED", "#DB2777", "#0D9488"];

export default function SettingsPage() {
  const { config, setConfig, reset } = useConfig();
  const { t, lang } = useI18n();
  const [draft, setDraft] = useState<GarageConfig>(config);
  const [saved, setSaved] = useState(false);
  const [showKey, setShowKey] = useState(false);

  useEffect(() => setDraft(config), [config]);

  function update<K extends keyof GarageConfig>(key: K, value: GarageConfig[K]) {
    setDraft((d) => ({ ...d, [key]: value }));
    setSaved(false);
  }
  function updateAI<K extends keyof GarageConfig["ai"]>(key: K, value: GarageConfig["ai"][K]) {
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
      {saved ? <><Check className="h-4 w-4" /> {t("saved")}</> : <><Save className="h-4 w-4" /> {t("save")}</>}
    </Button>
  );

  return (
    <AppShell
      title={t("settings")}
      subtitle={t("settingsSubtitle")}
      actions={
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw className="h-4 w-4" /> {t("reset")}
          </Button>
          {SaveBtn}
        </div>
      }
    >
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Business identity */}
        <Section title={t("businessIdentity")}>
          <div className="flex items-center gap-4">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-xl border border-dashed border-gray-300 bg-gray-50 text-gray-400">
              <ImageIcon className="h-6 w-6" />
            </div>
            <div className="text-sm text-gray-500">
              <p className="font-medium text-gray-700">{t("logoPlaceholder")}</p>
              <p>{t("uploadSoon")}</p>
            </div>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label={t("businessName")} full>
              <input className={fieldCls} value={draft.businessName} onChange={(e) => update("businessName", e.target.value)} />
            </Field>
            <Field label={t("phone")}>
              <input className={fieldCls} value={draft.phone} onChange={(e) => update("phone", e.target.value)} />
            </Field>
            <Field label={t("email")}>
              <input className={fieldCls} value={draft.email} onChange={(e) => update("email", e.target.value)} />
            </Field>
            <Field label={t("address")} full>
              <input className={fieldCls} value={draft.address} onChange={(e) => update("address", e.target.value)} />
            </Field>
          </div>
        </Section>

        {/* Appearance */}
        <Section title={t("colorTheme")}>
          <div className="flex flex-wrap items-center gap-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                onClick={() => update("primaryColor", c)}
                aria-label={c}
                className="relative h-9 w-9 rounded-full border-2 transition-transform hover:scale-110"
                style={{ backgroundColor: c, borderColor: draft.primaryColor.toLowerCase() === c.toLowerCase() ? "#111827" : "transparent" }}
              >
                {draft.primaryColor.toLowerCase() === c.toLowerCase() && (
                  <Check className="absolute inset-0 m-auto h-5 w-5 text-white" />
                )}
              </button>
            ))}
            <div className="ms-2 flex items-center gap-2">
              <input type="color" aria-label="color" value={draft.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} className="h-9 w-11 cursor-pointer rounded-lg border border-gray-200" />
              <input className={`${fieldCls} w-28 font-mono`} value={draft.primaryColor} onChange={(e) => update("primaryColor", e.target.value)} />
            </div>
          </div>

          <div className="mt-6">
            <label className={labelCls}>{t("language")}</label>
            <div className="inline-flex rounded-lg border border-gray-200 p-0.5">
              {(["en", "ar"] as Lang[]).map((l) => (
                <button
                  key={l}
                  onClick={() => update("lang", l)}
                  className={cn(
                    "rounded-md px-4 py-1.5 text-sm font-medium transition-colors",
                    l === "ar" && "font-ar",
                    draft.lang === l ? "bg-gray-900 text-white" : "text-gray-500 hover:text-gray-900",
                  )}
                >
                  {l === "en" ? "English" : "العربية"}
                </button>
              ))}
            </div>
          </div>
        </Section>

        {/* Mechanics */}
        <Section title={t("mechanicRoster")} action={
          <Button variant="outline" size="sm" onClick={() => update("mechanics", [...draft.mechanics, "New Mechanic"])}>
            <Plus className="h-4 w-4" /> {t("add")}
          </Button>
        }>
          <div className="space-y-2.5">
            {draft.mechanics.map((m, i) => (
              <div key={i} className="flex items-center gap-2">
                <input className={fieldCls} value={m} onChange={(e) => update("mechanics", draft.mechanics.map((x, idx) => (idx === i ? e.target.value : x)))} />
                <IconButton label="remove" onClick={() => update("mechanics", draft.mechanics.filter((_, idx) => idx !== i))} />
              </div>
            ))}
          </div>
        </Section>

        {/* Service rates */}
        <Section title={t("serviceRates")} action={
          <Button variant="outline" size="sm" onClick={() => update("serviceTypes", [...draft.serviceTypes, { name: "New Service", rate: 0 }])}>
            <Plus className="h-4 w-4" /> {t("add")}
          </Button>
        }>
          <div className="space-y-2.5">
            {draft.serviceTypes.map((s, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  className={fieldCls}
                  value={lang === "ar" ? localizeService(s.name, "ar") : s.name}
                  onChange={(e) => update("serviceTypes", draft.serviceTypes.map((x, idx) => (idx === i ? { ...x, name: e.target.value } : x)))}
                  readOnly={lang === "ar"}
                />
                <div className="relative w-32 shrink-0">
                  <span className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">KD</span>
                  <input type="number" min={0} className={`${fieldCls} ps-9 tnum`} value={s.rate} onChange={(e) => update("serviceTypes", draft.serviceTypes.map((x, idx) => (idx === i ? { ...x, rate: Number(e.target.value) } : x)))} />
                </div>
                <IconButton label="remove" onClick={() => update("serviceTypes", draft.serviceTypes.filter((_, idx) => idx !== i))} />
              </div>
            ))}
          </div>
        </Section>

        {/* AI Integration */}
        <Card className="overflow-hidden">
          <div className="flex items-center gap-3 border-b border-gray-100 bg-[rgb(var(--brand)/0.04)] px-6 py-4">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand text-white">
              <Sparkles className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold text-gray-900">{t("aiIntegration")}</h2>
              <p className="text-sm text-gray-500">{t("aiIntegrationDesc")}</p>
            </div>
          </div>
          <div className="space-y-5 p-6">
            <Field label={t("anthropicKey")} full>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  className={`${fieldCls} pe-11 font-mono`}
                  placeholder="sk-ant-..."
                  value={draft.ai.apiKey}
                  onChange={(e) => updateAI("apiKey", e.target.value)}
                />
                <button type="button" onClick={() => setShowKey((v) => !v)} aria-label="toggle" className="absolute end-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-gray-400 hover:text-gray-700">
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <p className="mt-1.5 text-xs text-gray-500">
                {t("keyHelp1")}{" "}
                <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">console.anthropic.com</a>
              </p>
            </Field>

            <Field label={t("aiModel")} full>
              <select className={fieldCls} value={draft.ai.model} onChange={(e) => updateAI("model", e.target.value)}>
                {AI_MODELS.map((m) => (<option key={m.id} value={m.id}>{m.label}</option>))}
              </select>
            </Field>

            <div className="flex items-center justify-between rounded-lg border border-gray-200 bg-gray-50/60 px-4 py-3">
              <div>
                <p className="text-sm font-medium text-gray-900">{t("enableAi")}</p>
                <p className="text-xs text-gray-500">{t("enableAiDesc")}</p>
              </div>
              <Toggle checked={draft.ai.enabled} onChange={(v) => updateAI("enabled", v)} />
            </div>

            {draft.ai.enabled && draft.ai.apiKey.trim() && (
              <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-700">
                <Check className="h-4 w-4" /> {t("willShowActive")}
              </div>
            )}
          </div>
        </Card>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={onReset}>
            <RotateCcw className="h-4 w-4" /> {t("resetDefaults")}
          </Button>
          {SaveBtn}
        </div>
      </div>
    </AppShell>
  );
}

function Section({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <Card className="p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <h2 className="text-[15px] font-semibold text-gray-900">{title}</h2>
        {action}
      </div>
      {children}
    </Card>
  );
}

function Field({ label, full, children }: { label: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label className={labelCls}>{label}</label>
      {children}
    </div>
  );
}

function IconButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={label} className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gray-200 text-gray-400 hover:border-red-300 hover:text-red-500">
      <Trash2 className="h-4 w-4" />
    </button>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className={cn("relative h-6 w-11 shrink-0 rounded-full transition-colors", checked ? "bg-brand" : "bg-gray-300")}>
      <span className={cn("absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform", checked ? "translate-x-[22px] rtl:-translate-x-[22px]" : "translate-x-0.5 rtl:-translate-x-0.5")} />
    </button>
  );
}
