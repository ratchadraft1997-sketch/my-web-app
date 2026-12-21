import {
  Coffee,
  Fuel,
  Hospital,
  Landmark,
  MapPin,
  Mountain,
  Sailboat,
  ShieldCheck,
  Waves,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CategoryVisual {
  Icon: LucideIcon;
  /** stroke colour */
  color: string;
  /** soft fill inside the icon shape */
  fill: string;
}

const VISUALS: Record<string, CategoryVisual> = {
  waterfalls: { Icon: Waves, color: "#0b8bd6", fill: "#d4efff" },
  nature: { Icon: Mountain, color: "#16a34a", fill: "#cdf3d8" },
  temples: { Icon: Landmark, color: "#d97706", fill: "#fde9c2" },
  cafes: { Icon: Coffee, color: "#c2410c", fill: "#fde0cd" },
  activities: { Icon: Sailboat, color: "#db2777", fill: "#fcd9ea" },
  hospitals: { Icon: Hospital, color: "#dc2626", fill: "#fddcdc" },
  police: { Icon: ShieldCheck, color: "#4f46e5", fill: "#dfe1ff" },
  "gas-stations": { Icon: Fuel, color: "#0d9488", fill: "#ccf3ee" },
};

const FALLBACK: CategoryVisual = { Icon: MapPin, color: "#1d6ae8", fill: "#d9ebff" };

const SIZES = { sm: "h-4 w-4", md: "h-6 w-6", lg: "h-8 w-8" } as const;

export function getCategoryVisual(slug?: string | null): CategoryVisual {
  return (slug && VISUALS[slug]) || FALLBACK;
}

export function CategoryIcon({
  slug,
  size = "md",
  className,
  inverse = false,
}: {
  slug?: string | null;
  size?: keyof typeof SIZES;
  className?: string;
  /** white icon for use on a solid coloured background */
  inverse?: boolean;
}) {
  const visual = getCategoryVisual(slug);
  const { Icon } = visual;
  const color = inverse ? "#ffffff" : visual.color;
  const fill = inverse ? "rgba(255,255,255,0.25)" : visual.fill;
  return (
    <Icon
      aria-hidden
      className={cn(SIZES[size], "shrink-0", className)}
      color={color}
      fill={fill}
      strokeWidth={size === "sm" ? 2.25 : 2}
    />
  );
}
