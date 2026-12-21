import { CalendarDays, Compass, Sparkles } from "lucide-react";
import { CuratedTripCard } from "@/components/trips/CuratedTripCard";
import { getCuratedTrips } from "@/lib/services/trips";

export default function TripsPage() {
  const curatedTrips = getCuratedTrips();

  return (
    <div className="space-y-6 py-5">
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-forest-600">
          <CalendarDays className="h-4 w-4" />
          <span>วางแผนทริปเที่ยวนครนายก</span>
        </div>
        <h1 className="text-[1.75rem] font-bold leading-tight text-forest-950">แผนเที่ยวแนะนำ</h1>
        <p className="max-w-md text-[15px] text-slate-600">
          เลือกเส้นทางที่เหมาะกับเวลาและสไตล์การเดินทางของคุณ
        </p>
      </div>

      <div className="flex items-start gap-2.5 rounded-3xl bg-forest-800 p-5 text-sm text-white">
        <Compass className="mt-0.5 h-5 w-5 shrink-0 text-forest-200" />
        <div className="space-y-0.5">
          <span className="text-base font-semibold">
            มี {curatedTrips.length} เส้นทางให้เลือก
          </span>
          <p className="leading-relaxed text-forest-100">
            เปิดดูจุดแวะตามลำดับและนำทางไปแต่ละสถานที่ด้วยแผนที่ได้ทันที
          </p>
        </div>
        <Sparkles className="ml-auto mt-0.5 h-5 w-5 shrink-0 text-sun" />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {curatedTrips.map((trip) => (
          <CuratedTripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </div>
  );
}
