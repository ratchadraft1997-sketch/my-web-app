import Image from "next/image";
import Link from "next/link";
import { Clock, Banknote, Sparkles, ChevronRight, MapPin } from "lucide-react";
import { TripPlan } from "@/types/trip";

interface CuratedTripCardProps {
  trip: TripPlan;
}

export function CuratedTripCard({ trip }: CuratedTripCardProps) {
  return (
    <div className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xs transition-all hover:border-emerald-200 hover:shadow-md">
      {/* Cover Image */}
      <div className="relative h-48 w-full overflow-hidden bg-slate-100 sm:h-52">
        <Image
          src={trip.coverImage}
          alt={trip.title}
          fill
          sizes="(max-width: 768px) 100vw, 500px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-black/20" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-3 py-1 text-[11px] font-bold text-white backdrop-blur-md shadow-xs">
            <Sparkles className="h-3 w-3 text-amber-300" />
            <span>แผนเที่ยวแนะนำ</span>
          </div>

          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md">
            <Clock className="h-3 w-3 text-emerald-400" />
            <span>{trip.duration}</span>
          </span>
        </div>

        {/* Bottom Title on Image */}
        <div className="absolute bottom-3 left-3 right-3">
          <h3 className="text-base font-bold text-white drop-shadow-sm line-clamp-1">
            {trip.title}
          </h3>
          {trip.estimatedBudget && (
            <div className="flex items-center gap-1 text-[11px] text-emerald-200 mt-0.5">
              <Banknote className="h-3.5 w-3.5" />
              <span>งบประมาณ {trip.estimatedBudget}</span>
            </div>
          )}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-3.5">
        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
          {trip.description}
        </p>

        {/* Stops Preview Sequence */}
        <div className="space-y-1.5 rounded-2xl bg-slate-50 p-3 border border-slate-100">
          <div className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
            <MapPin className="h-3 w-3 text-emerald-600" />
            <span>เส้นทางท่องเที่ยว ({trip.items.length} จุดแวะ):</span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {trip.items.map((item, index) => (
              <span
                key={item.id}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-600 bg-white border border-slate-200/70 rounded-lg px-2 py-0.5"
              >
                <span className="text-[10px] text-emerald-600 font-bold">{index + 1}.</span>
                <span className="truncate max-w-[120px]">{item.placeName.split("(")[0].trim()}</span>
              </span>
            ))}
          </div>
        </div>

        <Link
          href={`/trips/${trip.id}`}
          className="inline-flex h-10 w-full items-center justify-center rounded-xl bg-emerald-600 px-4 text-xs font-bold text-white shadow-xs transition-colors hover:bg-emerald-700"
        >
          <span>ดูแผนเที่ยวและนำทาง</span>
          <ChevronRight className="ml-1 h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
}
