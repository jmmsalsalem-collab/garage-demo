import { MECHANICS, SERVICE_TYPES } from "@/lib/data";
import type { Lang } from "@/lib/i18n";

export type ServiceRate = { name: string; rate: number };

export type AISettings = {
  apiKey: string;
  model: string;
  enabled: boolean;
};

export type GarageConfig = {
  businessName: string;
  address: string;
  phone: string;
  email: string;
  primaryColor: string; // hex
  lang: Lang;
  mechanics: string[];
  serviceTypes: ServiceRate[];
  ai: AISettings;
};

export const AI_MODELS = [
  { id: "claude-sonnet-4-6", label: "Claude Sonnet 4.6 (recommended)" },
  { id: "claude-opus-4-8", label: "Claude Opus 4.8" },
  { id: "claude-haiku-4-5", label: "Claude Haiku 4.5" },
];

export const DEFAULT_CONFIG: GarageConfig = {
  businessName: "AutoPulse AI",
  address: "Block 4, Shuwaikh Industrial Area, Kuwait City, Kuwait",
  phone: "+965 2222 0192",
  email: "service@autopulse.ai",
  primaryColor: "#F97316",
  lang: "en",
  mechanics: [...MECHANICS],
  serviceTypes: SERVICE_TYPES.map((s) => ({ ...s })),
  ai: {
    apiKey: "",
    model: "claude-sonnet-4-6",
    enabled: false,
  },
};

export const CONFIG_STORAGE_KEY = "autopulse.crm.config.v2";
