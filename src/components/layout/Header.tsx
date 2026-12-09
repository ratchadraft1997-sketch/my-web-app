import Link from "next/link";
import { Sparkles } from "lucide-react";
import { AppLogo } from "@/components/layout/AppLogo";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-md items-center justify-between gap-2 px-3 sm:max-w-lg md:max-w-2xl">
        <Link
          href="/"
          aria-label="Nakhon Nayok Trip - หน้าแรก"
          className="flex items-center rounded-xl transition-transform hover:scale-105"
        >
          <AppLogo size={40} />
        </Link>

        <Link
          href="/trips"
          className="flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-50 px-2.5 py-1.5 text-[10px] font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
        >
          <Sparkles className="h-3.5 w-3.5" />
          <span>เที่ยวแนะนำ</span>
        </Link>
      </div>
    </header>
  );
}
