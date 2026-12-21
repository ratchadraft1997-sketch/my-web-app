"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CloudSun, House, MapPin, Map as MapIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  {
    label: "หน้าแรก",
    href: "/",
    icon: House,
  },
  {
    label: "สถานที่",
    href: "/places",
    icon: MapPin,
  },
  {
    label: "เที่ยวแนะนำ",
    href: "/trips",
    icon: MapIcon,
  },
  {
    label: "อากาศ",
    href: "/weather",
    icon: CloudSun,
  },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-sand-dark/60 bg-white/95 shadow-[0_-4px_20px_rgba(30,64,175,0.06)] backdrop-blur-lg pb-safe">
      <div className="mx-auto flex h-16 max-w-md items-center justify-around px-2 sm:max-w-lg md:max-w-2xl">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-1 flex-col items-center justify-center py-1 text-center transition-colors",
                isActive
                  ? "text-brand-600 font-semibold"
                  : "text-slate-500 hover:text-brand-800 font-medium"
              )}
            >
              <div
                className={cn(
                  "flex h-8 w-14 items-center justify-center transition-all",
                  isActive ? "scale-110" : ""
                )}
              >
                <Icon
                  className={cn("h-6 w-6", isActive ? "stroke-[2.25]" : "stroke-[1.75]")}
                  fill={isActive ? "#d9ebff" : "none"}
                />
              </div>
              <span className="text-xs leading-tight mt-1">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

