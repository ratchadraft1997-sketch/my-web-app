import Image from "next/image";
import Link from "next/link";
import { Clock, Banknote, ChevronRight, MapPin } from "lucide-react";
import { TripPlan } from "@/types/trip";

interface CuratedTripCardProps {
  trip: TripPlan;
}

export function CuratedTripCard({ trip }: CuratedTripCardProps) {
  return (
    <Link
      href={`/trips/${trip.id}`}
      className="group block overflow-hidden rounded-[1.75rem] bg-white shadow-[0_8px_28px_-14px_rgba(20,67,46,0.45)] ring-1 ring-sand-dark/50 transition-all hover:-translate-y-0.5 active:scale-[0.99]"
    >
      <div className="relative h-60 w-full overflow-hidden bg-gradient-to-br from-forest-600 to-forest-900">
        <Image
          src={trip.coverImage}
          alt={trip.title}
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/10 to-black/10" />

        <div className="absolute left-4 right-4 top-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-forest-900 backdrop-blur-md">
            <Clock className="h-3.5 w-3.5 text-forest-600" />
            {trip.duration}
          </span>
          {trip.estimatedBudget && (
            <span className="inline-flex items-center gap-1 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              <Banknote className="h-3.5 w-3.5 text-sun" />
              {trip.estimatedBudget}
            </span>
          )}
        </div>

        <div className="absolute inset-x-4 bottom-4">
          <div className="flex items-center gap-1 text-xs font-medium text-white/85">
            <MapPin className="h-3.5 w-3.5" />
            {trip.items.length} จุดแวะ
          </div>
          <h3 className="mt-0.5 line-clamp-2 text-xl font-bold leading-snug text-white drop-shadow-sm">
            {trip.title}
          </h3>
        </div>
      </div>

      <div className="space-y-3 p-4">
        <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{trip.description}</p>

        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-[13px] text-slate-700">
          {trip.items.map((item, index) => (
            <li key={item.id} className="flex items-center gap-1.5">
              {index > 0 && <span aria-hidden className="text-forest-300">→</span>}
              <span className="max-w-[9rem] truncate">{item.placeName.split("(")[0].trim()}</span>
            </li>
          ))}
        </ol>

        <div className="flex items-center justify-between border-t border-sand pt-3 text-sm font-semibold text-forest-700">
          <span>ดูแผนเที่ยวและนำทาง</span>
          <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </Link>
  );
}
