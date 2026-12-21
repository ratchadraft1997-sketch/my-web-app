"use client";

import { LocateFixed, Loader2 } from "lucide-react";
import { useUserLocation } from "./useUserLocation";

export function LocationButton() {
  const { location, status, request } = useUserLocation();

  return (
    <div className="flex flex-col items-end">
      <button
        type="button"
        onClick={request}
        disabled={status === "loading"}
        className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[13px] font-semibold text-brand-700 shadow-sm ring-1 ring-sand-dark/70 transition-colors hover:bg-brand-50 disabled:opacity-60"
      >
        {status === "loading" ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : (
          <LocateFixed className="h-4 w-4" />
        )}
        {location ? "อัปเดตตำแหน่ง" : "ใช้ตำแหน่งของฉัน"}
      </button>
      {status === "denied" && (
        <span className="mt-1 text-xs text-rose-600">ไม่ได้รับอนุญาตให้ใช้ตำแหน่ง</span>
      )}
      {status === "unavailable" && (
        <span className="mt-1 text-xs text-rose-600">หาตำแหน่งไม่ได้ ลองใหม่อีกครั้ง</span>
      )}
    </div>
  );
}
