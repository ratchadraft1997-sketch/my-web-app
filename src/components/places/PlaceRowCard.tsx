import Link from "next/link";
import Image from "next/image";
import { MapPin, Star } from "lucide-react";
import { Place } from "@/types/database";
import { getCategoryVisual } from "@/components/places/CategoryIcon";
import { FavoriteButton } from "@/components/places/FavoriteButton";
import { PlaceDistance } from "@/components/location/PlaceDistance";

/** Horizontal list card: photo left, details right, heart top-right. */
export function PlaceRowCard({ place }: { place: Place }) {
  const visual = getCategoryVisual(place.category?.slug);

  return (
    <div className="relative">
      <Link
        href={`/places/${place.slug}`}
        className="flex gap-3.5 rounded-3xl bg-white p-2.5 pr-12 shadow-[0_8px_24px_-16px_rgba(30,64,175,0.5)] ring-1 ring-sand-dark/50 transition-transform active:scale-[0.99]"
      >
        <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-500 to-brand-800">
          {place.cover_image && (
            <Image
              src={place.cover_image}
              alt={place.name}
              fill
              sizes="112px"
              className="object-cover"
            />
          )}
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-1 py-1">
          {place.category && (
            <span
              className="w-fit max-w-full truncate rounded-full px-2.5 py-0.5 text-xs font-semibold"
              style={{ backgroundColor: visual.fill, color: visual.color }}
            >
              {place.category.name}
            </span>
          )}
          <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-slate-900">
            {place.name}
          </h3>
          {place.rating > 0 && (
            <div className="flex items-center gap-1 text-[13px]">
              <Star className="h-4 w-4 fill-sun text-sun" />
              <span className="font-semibold text-slate-800">{place.rating.toFixed(1)}</span>
              <span className="text-slate-500">
                ({place.review_count.toLocaleString("th-TH")} รีวิว)
              </span>
            </div>
          )}
          <div className="flex items-center gap-1 text-[13px] text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              <PlaceDistance
                lat={place.latitude}
                lng={place.longitude}
                fallback={`อ.${place.district || "เมืองนครนายก"}`}
              />
            </span>
          </div>
        </div>
      </Link>
      <div className="absolute right-2.5 top-2.5">
        <FavoriteButton place={place} variant="icon" />
      </div>
    </div>
  );
}
