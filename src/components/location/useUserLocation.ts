"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import type { LatLng } from "@/lib/geo";

const STORAGE_KEY = "nakhon_nayok_location";
const EVENT = "nakhon_nayok_location_updated";

let cachedRaw: string | null = null;
let cachedValue: LatLng | null = null;

function subscribe(callback: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(EVENT, callback);
  };
}

function getSnapshot(): LatLng | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      const parsed = raw ? (JSON.parse(raw) as LatLng) : null;
      cachedValue =
        parsed && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lng) ? parsed : null;
    }
  } catch {
    cachedValue = null;
  }
  return cachedValue;
}

const getServerSnapshot = () => null;

export type LocationStatus = "idle" | "loading" | "denied" | "unavailable";

/** The user's saved position. Location is requested only when `request` is called. */
export function useUserLocation() {
  const location = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [status, setStatus] = useState<LocationStatus>("idle");

  const request = useCallback(() => {
    if (!("geolocation" in navigator)) {
      setStatus("unavailable");
      return;
    }
    setStatus("loading");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        try {
          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ lat: pos.coords.latitude, lng: pos.coords.longitude })
          );
          window.dispatchEvent(new CustomEvent(EVENT));
        } catch {
          // storage unavailable: nothing to persist
        }
        setStatus("idle");
      },
      (err) => setStatus(err.code === err.PERMISSION_DENIED ? "denied" : "unavailable"),
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 10 * 60 * 1000 }
    );
  }, []);

  return { location, status, request };
}
