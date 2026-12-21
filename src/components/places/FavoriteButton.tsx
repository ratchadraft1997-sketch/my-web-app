"use client";

import { useSyncExternalStore, type MouseEvent } from "react";
import { Heart } from "lucide-react";
import { Place } from "@/types/database";

const FAVORITES_STORAGE_KEY = "nakhon_nayok_favorites";
const FAVORITES_EVENT = "nakhon_nayok_favorites_updated";
const EMPTY_FAVORITES: string[] = [];

function subscribeFavorites(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handleStorage = (e: StorageEvent) => {
    if (e.key === FAVORITES_STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  window.addEventListener(FAVORITES_EVENT, callback);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(FAVORITES_EVENT, callback);
  };
}

let cachedRaw: string | null = null;
let cachedSlugs: string[] = [];

function getFavoritesSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_FAVORITES;
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedSlugs = raw ? (JSON.parse(raw) as string[]) : [];
    }
  } catch {
    cachedSlugs = [];
  }
  return cachedSlugs;
}

function getServerFavoritesSnapshot(): string[] {
  return EMPTY_FAVORITES;
}

export function FavoriteButton({
  place,
  variant = "pill",
}: {
  place: Place;
  /** pill: label + heart, icon: round heart only, bar: full-width bottom bar button */
  variant?: "pill" | "icon" | "bar";
}) {
  const favorites = useSyncExternalStore(
    subscribeFavorites,
    getFavoritesSnapshot,
    getServerFavoritesSnapshot
  );
  const isFavorite = favorites.includes(place.slug);

  const toggleFavorite = (e: MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (typeof window === "undefined") return;

    try {
      const current = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "[]") as string[];
      const next = isFavorite
        ? current.filter((slug) => slug !== place.slug)
        : [...new Set([...current, place.slug])];

      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new CustomEvent(FAVORITES_EVENT));
    } catch {
      // ignore unavailable storage
    }
  };

  const heart = (
    <Heart
      className={`h-5 w-5 ${isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-500"}`}
    />
  );
  const label = isFavorite ? "บันทึกไว้แล้ว" : "บันทึก";

  if (variant === "icon") {
    return (
      <button
        type="button"
        onClick={toggleFavorite}
        aria-label={label}
        aria-pressed={isFavorite}
        className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 shadow-md transition-transform active:scale-90"
      >
        {heart}
      </button>
    );
  }

  if (variant === "bar") {
    return (
      <button
        type="button"
        onClick={toggleFavorite}
        aria-pressed={isFavorite}
        className={`flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-white text-base font-semibold ring-2 transition-colors ${
          isFavorite ? "text-rose-700 ring-rose-200" : "text-brand-700 ring-brand-200 hover:bg-brand-50"
        }`}
      >
        {heart}
        <span>{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleFavorite}
      aria-pressed={isFavorite}
      className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold shadow-md backdrop-blur-md transition-all ${
        isFavorite
          ? "bg-rose-50 text-rose-700"
          : "bg-white/90 text-slate-800 hover:bg-white"
      }`}
    >
      {heart}
      <span>{label}</span>
    </button>
  );
}
