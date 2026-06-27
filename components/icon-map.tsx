import {
  Activity,
  Circle,
  CircleDot,
  Cog,
  Disc3,
  Droplet,
  Snowflake,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  droplet: Droplet,
  disc: Disc3,
  activity: Activity,
  "circle-dot": CircleDot,
  cog: Cog,
  snowflake: Snowflake,
  wrench: Wrench,
  circle: Circle,
};

export const ICON_KEYS = Object.keys(MAP);

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = MAP[name] ?? Wrench;
  return <Icon className={className} aria-hidden />;
}
