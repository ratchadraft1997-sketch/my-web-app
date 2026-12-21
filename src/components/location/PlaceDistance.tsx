"use client";

import { distanceKm, formatDistance } from "@/lib/geo";
import { useUserLocation } from "./useUserLocation";

/** Straight-line distance from the saved user location, or `fallback` when unknown. */
export function PlaceDistance({
  lat,
  lng,
  fallback,
}: {
  lat?: number | null;
  lng?: number | null;
  fallback: string;
}) {
  const { location } = useUserLocation();
  if (!location || lat == null || lng == null) return <>{fallback}</>;
  return <>{formatDistance(distanceKm(location, { lat, lng }))}</>;
}

/** Fact card value: distance if known, otherwise a tap-to-locate button. */
export function DistanceFact({ lat, lng }: { lat?: number | null; lng?: number | null }) {
  const { location, status, request } = useUserLocation();
  if (lat == null || lng == null) return <>-</>;
  if (location) return <>{formatDistance(distanceKm(location, { lat, lng }))}</>;
  return (
    <button
      type="button"
      onClick={request}
      className="text-left text-[13px] font-semibold text-brand-700 underline underline-offset-2"
    >
      {status === "loading"
        ? "กำลังหาตำแหน่ง…"
        : status === "denied"
          ? "ไม่ได้รับอนุญาต"
          : "แตะเพื่อดูระยะ"}
    </button>
  );
}
