import Link from "next/link";
import Image from "next/image";
import { Star } from "lucide-react";
import { Place } from "@/types/database";
import { cn } from "@/lib/utils";

/** Small photo card for horizontal carousels (home "สถานที่ยอดนิยม"). */
export function PlaceMiniCard({ place, className }: { place: Place; className?: string }) {
  return (
    <Link
      href={`/places/${place.slug}`}
      className={cn(
        "group block overflow-hidden rounded-2xl bg-white shadow-[0_8px_22px_-14px_rgba(30,64,175,0.5)] ring-1 ring-sand-dark/50 transition-transform active:scale-[0.98]",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-brand-500 to-brand-800">
        {place.cover_image && (
          <Image
            src={place.cover_image}
            alt={place.name}
            fill
            sizes="160px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </div>
      <div className="space-y-1 p-3">
        <h3 className="line-clamp-1 text-[15px] font-bold text-slate-900">{place.name}</h3>
        {place.rating > 0 ? (
          <div className="flex items-center gap-1 text-[13px]">
            <Star className="h-4 w-4 fill-sun text-sun" />
            <span className="font-semibold text-slate-800">{place.rating.toFixed(1)}</span>
            <span className="text-slate-500">({place.review_count.toLocaleString("th-TH")})</span>
          </div>
        ) : (
          <div className="text-[13px] text-slate-500">อ.{place.district || "เมืองนครนายก"}</div>
        )}
      </div>
    </Link>
  );
}
