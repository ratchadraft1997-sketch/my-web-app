import { Cloud, CloudFog, CloudLightning, CloudRain, CloudSun, HelpCircle, Sun } from "lucide-react";
import { describeWeatherCode, type WeatherKind } from "@/lib/services/weather";
import { cn } from "@/lib/utils";

const ICONS: Record<WeatherKind, { Icon: typeof Sun; color: string; fill: string }> = {
  clear: { Icon: Sun, color: "#f59e0b", fill: "#fde68a" },
  partly: { Icon: CloudSun, color: "#0ea5e9", fill: "#e0f2fe" },
  cloudy: { Icon: Cloud, color: "#64748b", fill: "#e2e8f0" },
  fog: { Icon: CloudFog, color: "#64748b", fill: "#e2e8f0" },
  rain: { Icon: CloudRain, color: "#2563eb", fill: "#dbeafe" },
  storm: { Icon: CloudLightning, color: "#7c3aed", fill: "#ede9fe" },
  unknown: { Icon: HelpCircle, color: "#94a3b8", fill: "none" },
};

export function WeatherIcon({ code, className }: { code: number; className?: string }) {
  const { kind } = describeWeatherCode(code);
  const { Icon, color, fill } = ICONS[kind];
  return <Icon aria-hidden className={cn("h-8 w-8 shrink-0", className)} color={color} fill={fill} />;
}
