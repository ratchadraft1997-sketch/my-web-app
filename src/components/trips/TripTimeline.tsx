import Image from "next/image";
import Link from "next/link";
import { Clock, MapPin, Navigation, StickyNote } from "lucide-react";
import type { TripPlaceItem } from "@/types/trip";

export function TripTimeline({ items }: { items: TripPlaceItem[] }) {
  if (items.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-8 text-center">
        <h3 className="text-sm font-bold text-slate-800">
          ยังไม่มีสถานที่ในแผนเที่ยวนี้
        </h3>
      </div>
    );
  }

  return (
    <div className="relative space-y-4 pl-6 before:absolute before:bottom-4 before:left-3 before:top-4 before:w-0.5 before:bg-slate-200 sm:pl-8 sm:before:left-4">
      {items.map((item, index) => (
        <div key={item.id} className="relative">
          <div className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full border-2 border-emerald-500 bg-white text-xs font-bold text-emerald-700 shadow-xs sm:-left-8 sm:h-8 sm:w-8">
            {index + 1}
          </div>

          <div className="rounded-3xl border border-slate-100 bg-white p-4 shadow-xs transition-colors hover:border-emerald-200">
            <div className="flex flex-col gap-3.5 sm:flex-row">
              <Link
                href={`/places/${item.placeSlug}`}
                className="relative block h-28 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-100 sm:w-32"
              >
                <Image
                  src={item.coverImage}
                  alt={item.placeName}
                  fill
                  sizes="(max-width: 640px) 100vw, 130px"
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
                  <div className="mb-0.5 flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                    <Clock className="h-3 w-3" />
                    <span>{item.timeSlot}</span>
                  </div>
                )}
                <Link
                  href={`/places/${item.placeSlug}`}
                  className="line-clamp-1 text-sm font-bold text-slate-900 transition-colors hover:text-emerald-700"
                >
                  {item.placeName}
                </Link>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <MapPin className="h-3 w-3 text-slate-400" />
                  <span>อ.{item.district || "เมืองนครนายก"} จ.นครนายก</span>
                </div>

                {item.note && (
                  <div className="flex items-start gap-1.5 rounded-xl border border-slate-100 bg-slate-50 p-2 text-xs text-slate-600">
                    <StickyNote className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                    <span className="leading-relaxed">{item.note}</span>
                  </div>
                )}

                <div className="flex items-center gap-2 pt-2">
                  {item.googleMapsUrl && (
                    <a
                      href={item.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700 transition-colors hover:bg-emerald-100"
                    >
                      <Navigation className="h-3.5 w-3.5" />
                      เปิดแผนที่
                    </a>
                  )}
                  <Link
                    href={`/places/${item.placeSlug}`}
                    className="px-1 text-xs font-medium text-slate-500 hover:text-slate-800"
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
