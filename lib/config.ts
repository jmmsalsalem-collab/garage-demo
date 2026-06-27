export type Service = {
  name: string;
  description: string;
  icon: string; // lucide icon key, see icon-map.tsx
  price: string;
};

export type Hour = { day: string; time: string };

export type GarageConfig = {
  businessName: string;
  tagline: string;
  primaryColor: string; // hex, e.g. "#f97316"
  phone: string;
  email: string;
  address: string;
  hours: Hour[];
  services: Service[];
};

export const DEFAULT_CONFIG: GarageConfig = {
  businessName: "AutoPulse AI",
  tagline:
    "Smarter diagnostics. Honest repairs. Your car, understood — powered by AI.",
  primaryColor: "#f97316",
  phone: "(415) 555-0192",
  email: "service@autopulse.ai",
  address: "1420 Industrial Blvd, San Francisco, CA 94124",
  hours: [
    { day: "Mon – Fri", time: "7:00 AM – 6:00 PM" },
    { day: "Saturday", time: "8:00 AM – 4:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  services: [
    {
      name: "Oil Change",
      icon: "droplet",
      price: "from $49",
      description:
        "Full-synthetic and conventional oil changes with a 21-point inspection on every visit.",
    },
    {
      name: "Brake Repair",
      icon: "disc",
      price: "from $189",
      description:
        "Pads, rotors, calipers, and fluid. We diagnose the squeal and fix it right the first time.",
    },
    {
      name: "Diagnostics",
      icon: "activity",
      price: "from $89",
      description:
        "Check-engine light on? Our techs read every code and explain what it actually means.",
    },
    {
      name: "Tire Service",
      icon: "circle-dot",
      price: "from $25",
      description:
        "Mounting, balancing, rotation, and alignment to keep your ride smooth and safe.",
    },
    {
      name: "Engine Repair",
      icon: "cog",
      price: "quote",
      description:
        "From timing belts to full rebuilds — major engine work backed by a 24-month warranty.",
    },
    {
      name: "AC Service",
      icon: "snowflake",
      price: "from $129",
      description:
        "Recharge, leak detection, and compressor repair to beat the heat all year round.",
    },
  ],
};

export const CONFIG_STORAGE_KEY = "autopulse.config.v1";
