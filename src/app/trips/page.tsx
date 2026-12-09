import { CalendarDays, Compass, Sparkles } from "lucide-react";
import { CuratedTripCard } from "@/components/trips/CuratedTripCard";
import { getCuratedTrips } from "@/lib/services/trips";

export default function TripsPage() {
  const curatedTrips = getCuratedTrips();

  return (
    <div className="space-y-5 py-4">
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600">
          <CalendarDays className="h-4 w-4" />
          <span>วางแผนทริปเที่ยวนครนายก</span>
        </div>
        <h1 className="text-2xl font-black text-slate-900">แผนเที่ยวแนะนำ</h1>
        <p className="max-w-md text-xs text-slate-500">
          เลือกเส้นทางที่เหมาะกับเวลาและสไตล์การเดินทางของคุณ
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-xs text-emerald-900">
        <Compass className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
        <div className="space-y-0.5">
          <span className="font-bold text-emerald-800">
            มี {curatedTrips.length} เส้นทางให้เลือก
          </span>
          <p className="text-[11px] leading-relaxed text-emerald-950/80">
            เปิดดูจุดแวะตามลำดับและนำทางไปแต่ละสถานที่ด้วยแผนที่ได้ทันที
          </p>
        </div>
        <Sparkles className="ml-auto mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {curatedTrips.map((trip) => (
          <CuratedTripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </div>
  );
}
