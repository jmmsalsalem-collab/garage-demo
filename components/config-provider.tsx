"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import {
  CONFIG_STORAGE_KEY,
  DEFAULT_CONFIG,
  type GarageConfig,
} from "@/lib/config";
import { hexToRgb } from "@/lib/utils";
import { translate, type DictKey, type Lang } from "@/lib/i18n";

type ConfigContextValue = {
  config: GarageConfig;
  setConfig: (next: GarageConfig) => void;
  setLang: (lang: Lang) => void;
  reset: () => void;
  loaded: boolean;
  /** AI assistant is "active" when enabled and a key has been entered. */
  aiActive: boolean;
};

const ConfigContext = createContext<ConfigContextValue | null>(null);

function applyBrandColor(hex: string) {
  if (typeof document === "undefined") return;
  document.documentElement.style.setProperty("--brand", hexToRgb(hex));
}

function applyLang(lang: Lang) {
  if (typeof document === "undefined") return;
  const el = document.documentElement;
  el.lang = lang;
  el.dir = lang === "ar" ? "rtl" : "ltr";
  el.classList.toggle("font-ar", lang === "ar");
}

function readStored(): GarageConfig {
  if (typeof window === "undefined") return DEFAULT_CONFIG;
  try {
    const raw = window.localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const parsed = JSON.parse(raw);
    // Merge so newly added default fields survive older saved blobs.
    return {
      ...DEFAULT_CONFIG,
      ...parsed,
      ai: { ...DEFAULT_CONFIG.ai, ...(parsed.ai ?? {}) },
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}

// useLayoutEffect on the client, no-op on the server to avoid warnings.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfigState] = useState<GarageConfig>(DEFAULT_CONFIG);
  const [loaded, setLoaded] = useState(false);

  useIsoLayoutEffect(() => {
    const stored = readStored();
    setConfigState(stored);
    applyBrandColor(stored.primaryColor);
    applyLang(stored.lang);
    setLoaded(true);
  }, []);

  const persist = (next: GarageConfig) => {
    try {
      window.localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* ignore quota / private-mode errors */
    }
  };

  const setConfig = (next: GarageConfig) => {
    setConfigState(next);
    applyBrandColor(next.primaryColor);
    applyLang(next.lang);
    persist(next);
  };

  const setLang = (lang: Lang) => {
    setConfigState((prev) => {
      const next = { ...prev, lang };
      applyLang(lang);
      persist(next);
      return next;
    });
  };

  const reset = () => {
    try {
      window.localStorage.removeItem(CONFIG_STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setConfigState(DEFAULT_CONFIG);
    applyBrandColor(DEFAULT_CONFIG.primaryColor);
    applyLang(DEFAULT_CONFIG.lang);
  };

  const aiActive = config.ai.enabled && config.ai.apiKey.trim().length > 0;

  return (
    <ConfigContext.Provider
      value={{ config, setConfig, setLang, reset, loaded, aiActive }}
    >
      {children}
    </ConfigContext.Provider>
  );
}

export function useConfig() {
  const ctx = useContext(ConfigContext);
  if (!ctx) throw new Error("useConfig must be used within ConfigProvider");
  return ctx;
}

/** Translation + direction helper bound to the active language. */
export function useI18n() {
  const { config, setLang } = useConfig();
  const lang = config.lang;
  return {
    lang,
    dir: (lang === "ar" ? "rtl" : "ltr") as "rtl" | "ltr",
    isRTL: lang === "ar",
    t: (key: DictKey) => translate(lang, key),
    setLang,
  };
}
