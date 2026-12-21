import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Navigation, StickyNote } from "lucide-react";
import type { TripPlaceItem } from "@/types/trip";

export function TripTimeline({ items }: { items: TripPlaceItem[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-sand-dark bg-white p-8 text-center">
        <h3 className="text-base font-bold text-slate-800">
          ยังไม่มีสถานที่ในแผนเที่ยวนี้
        </h3>
      </div>
    );
  }

  return (
    <div className="relative space-y-4 pl-10 before:absolute before:bottom-6 before:left-[15px] before:top-6 before:border-l-2 before:border-dashed before:border-forest-200">
      {items.map((item, index) => (
        <div key={item.id} className="relative">
          <div className="absolute -left-10 top-5 flex h-8 w-8 items-center justify-center rounded-full bg-forest-700 text-sm font-bold text-white shadow-md ring-4 ring-cream">
            {index + 1}
          </div>

          <div className="rounded-3xl bg-white p-3.5 shadow-sm ring-1 ring-sand-dark/60 transition-shadow hover:shadow-md">
            <div className="flex gap-3.5">
              <Link
                href={`/places/${item.placeSlug}`}
                className="relative block h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-forest-600 to-forest-900 sm:h-28 sm:w-32"
              >
                <Image
                  src={item.coverImage}
                  alt={item.placeName}
                  fill
                  sizes="130px"
                  className="object-cover transition-transform duration-300 hover:scale-105"
                />
                {item.categoryIcon && (
                  <span className="absolute left-2 top-2 rounded-lg bg-white/90 px-1.5 py-0.5 text-xs backdrop-blur-xs">
                    {item.categoryIcon}
                  </span>
                )}
              </Link>

              <div className="min-w-0 flex-1 space-y-1.5">
                {item.timeSlot && (
                  <div className="mb-0.5 flex items-center gap-1 text-[13px] font-semibold text-forest-600">
                    <Clock className="h-3.5 w-3.5" />
                    <span>{item.timeSlot}</span>
                  </div>
                )}
                <Link
                  href={`/places/${item.placeSlug}`}
                  className="line-clamp-2 text-[15px] font-bold leading-snug text-slate-900 transition-colors hover:text-forest-700"
                >
                  {item.placeName}
                </Link>
                <div className="flex items-center gap-1 text-[13px] text-slate-500">
                  <MapPin className="h-3 w-3 text-slate-400" />
                  <span>อ.{item.district || "เมืองนครนายก"} จ.นครนายก</span>
                </div>

                {item.note && (
                  <div className="flex items-start gap-1.5 rounded-xl bg-sand/70 p-2.5 text-[13px] text-slate-700">
                    <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="leading-relaxed">{item.note}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1.5">
                  {item.googleMapsUrl && (
                    <a
                      href={item.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-forest-50 px-3 py-1.5 text-[13px] font-semibold text-forest-700 transition-colors hover:bg-forest-100"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      เปิดแผนที่
                    </a>
                  )}
                  <Link
                    href={`/places/${item.placeSlug}`}
                    className="px-1 text-[13px] font-medium text-slate-500 hover:text-slate-800"
                  >
                    ดูรายละเอียด
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
