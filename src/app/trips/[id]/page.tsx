import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Banknote,
  Clock,
  MapPin,
  Navigation,
  Sparkles,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { TripTimeline } from "@/components/trips/TripTimeline";
import {
  generateGoogleMapsRouteUrl,
  getCuratedTripById,
} from "@/lib/services/trips";

interface TripPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: TripPageProps): Promise<Metadata> {
  const { id } = await params;
  const trip = getCuratedTripById(id);

  return {
    title: trip
      ? `${trip.title} | Nakhon Nayok Trip`
      : "ไม่พบแผนเที่ยว | Nakhon Nayok Trip",
    description: trip?.description,
  };
}

export default async function TripDetailPage({ params }: TripPageProps) {
  const { id } = await params;
  const trip = getCuratedTripById(id);

  if (!trip) {
    notFound();
  }

  const routeUrl = generateGoogleMapsRouteUrl(trip.items);

  return (
    <div className="space-y-5 pb-8 pt-2">
      <Link
        href="/trips"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 transition-colors hover:text-emerald-700"
      >
        <ArrowLeft className="h-4 w-4" />
        กลับไปแผนเที่ยวแนะนำ
      </Link>

      <div className="relative h-56 w-full overflow-hidden rounded-3xl bg-slate-100 shadow-md sm:h-64">
        <Image
          src={trip.coverImage}
          alt={trip.title}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-black/20" />
        <div className="absolute bottom-4 left-4 right-4 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600/90 px-3 py-1 text-xs font-bold text-white backdrop-blur-md">
              <Sparkles className="h-3 w-3 text-amber-300" />
              แผนเที่ยวแนะนำ
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
              <Clock className="h-3 w-3 text-emerald-400" />
              {trip.duration}
            </span>
          </div>
          <h1 className="text-xl font-black text-white drop-shadow-md sm:text-2xl">
            {trip.title}
          </h1>
        </div>
      </div>

      <Card className="space-y-3">
        <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
          {trip.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {trip.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid gap-2 border-t border-slate-100 pt-3 sm:grid-cols-2">
          {trip.estimatedBudget && (
            <div className="flex items-center gap-2 rounded-2xl border border-amber-100 bg-amber-50/70 p-2.5 text-xs text-amber-900">
              <Banknote className="h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="block text-[10px] text-amber-700/80">
                  งบประมาณโดยประมาณ
                </span>
                <span className="font-bold">{trip.estimatedBudget}</span>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-2.5 text-xs text-emerald-900">
            <MapPin className="h-4 w-4 shrink-0 text-emerald-600" />
            <div>
              <span className="block text-[10px] text-emerald-700/80">
                จำนวนจุดแวะ
              </span>
              <span className="font-bold">{trip.items.length} สถานที่</span>
            </div>
          </div>
        </div>

        {trip.bestTimeToVisit && (
          <p className="rounded-2xl bg-slate-50 p-2.5 text-[11px] text-slate-600">
            💡 <strong>ช่วงเวลาน่าเที่ยว:</strong> {trip.bestTimeToVisit}
          </p>
        )}
      </Card>

      <section className="space-y-3 pt-1">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              ลำดับเส้นทาง
            </h2>
            <p className="text-[11px] text-slate-500">
              เลือกเปิดแผนที่ของแต่ละจุด หรือดูเส้นทางทั้งหมด
            </p>
          </div>
          <a
            href={routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-2xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white shadow-md transition-colors hover:bg-emerald-700"
          >
            <Navigation className="h-3.5 w-3.5" />
            นำทางทั้งทริป
          </a>
        </div>

        <TripTimeline items={trip.items} />
      </section>
    </div>
  );
}
