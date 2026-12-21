"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search } from "lucide-react";
import { AppLogo } from "@/components/layout/AppLogo";

export function Header() {
  const pathname = usePathname();
  // Home and place detail pages open with a full-bleed photo instead of the bar
  if (pathname === "/" || /^\/places\/[^/]+$/.test(pathname)) return null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-sand-dark/60 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-md items-center justify-between gap-2 px-4 sm:max-w-lg md:max-w-2xl">
        <Link
          href="/"
          aria-label="Nakhon Nayok Trip - หน้าแรก"
          className="flex items-center gap-2.5 rounded-xl"
        >
          <AppLogo size={36} />
          <span className="leading-tight">
            <span className="block text-[15px] font-bold text-brand-900">เที่ยวนครนายก</span>
            <span className="block text-xs font-medium text-brand-600/80">Nakhon Nayok Trip</span>
          </span>
        </Link>

        <Link
          href="/places"
          aria-label="ค้นหาสถานที่"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-brand-700 shadow-sm ring-1 ring-sand-dark/70 transition-colors hover:bg-brand-50"
        >
          <Search className="h-[18px] w-[18px]" />
        </Link>
      </div>
    </header>
  );
}
