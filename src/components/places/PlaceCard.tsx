import Link from "next/link";
import Image from "next/image";
import { Clock3, Star, MapPin, Ticket } from "lucide-react";
import { Place } from "@/types/database";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "@/components/places/CategoryIcon";

interface PlaceCardProps {
  place: Place;
  compact?: boolean;
  className?: string;
}

export function PlaceCard({ place, compact = false, className }: PlaceCardProps) {
  return (
    <Link
      href={`/places/${place.slug}`}
      className={cn(
        "group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_6px_24px_-12px_rgba(30,64,175,0.35)] ring-1 ring-sand-dark/50 transition-all hover:-translate-y-0.5 hover:shadow-[0_14px_32px_-14px_rgba(30,64,175,0.45)] active:scale-[0.99]",
        className
      )}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900",
          compact ? "aspect-[16/10]" : "aspect-[4/3]"
        )}
      >
        {place.cover_image && (
          <Image
            src={place.cover_image}
            alt={place.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/10" />

        {place.category && (
          <div className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-brand-900 shadow-sm backdrop-blur-md">
            <CategoryIcon slug={place.category.slug} size="sm" />
            <span className="max-w-[9rem] truncate">{place.category.name}</span>
          </div>
        )}

        {place.rating > 0 && (
          <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-xs font-bold text-white backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-sun text-sun" />
            <span>{place.rating.toFixed(1)}</span>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="flex items-center gap-1 text-xs font-medium text-white/85">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{place.district || "นครนายก"}</span>
            {place.crowd_level && (
              <>
                <span aria-hidden className="mx-1 text-white/50">•</span>
                <span className="truncate">{place.crowd_level}</span>
              </>
            )}
          </div>
          <h3 className="mt-0.5 line-clamp-2 text-lg font-bold leading-snug text-white drop-shadow-sm">
            {place.name}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        {place.highlight && !compact && (
          <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{place.highlight}</p>
        )}

        {place.vibes && place.vibes.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {place.vibes.slice(0, 3).map((vibe) => (
              <span
                key={vibe}
                className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700"
              >
                {vibe}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto grid grid-cols-2 gap-2 border-t border-sand pt-2.5 text-[13px] text-slate-600">
          <span className="flex min-w-0 items-center gap-1.5">
            <Clock3 className="h-4 w-4 shrink-0 text-brand-600" />
            <span className="truncate">{place.opening_hours || "ตรวจสอบเวลาก่อนไป"}</span>
          </span>
          <span className="flex min-w-0 items-center gap-1.5">
            <Ticket className="h-4 w-4 shrink-0 text-brand-600" />
            <span className="truncate">{place.fee || "เข้าชมฟรี"}</span>
          </span>
        </div>
      </div>
    </Link>
  );
}
