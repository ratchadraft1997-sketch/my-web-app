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
    <div className="space-y-6 pb-8">
      <div className="relative -mx-4 h-80 overflow-hidden bg-gradient-to-br from-forest-600 to-forest-900 sm:mx-0 sm:mt-4 sm:h-96 sm:rounded-[2rem]">
        <Image
          src={trip.coverImage}
          alt={trip.title}
          fill
          preload
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-forest-950/90" />
        <Link
          href="/trips"
          aria-label="กลับไปแผนเที่ยวแนะนำ"
          className="absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-forest-900 shadow-md backdrop-blur-md hover:bg-white"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="absolute inset-x-5 bottom-5 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-forest-700/90 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sun" />
              แผนเที่ยวแนะนำ
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/50 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
              <Clock className="h-3.5 w-3.5 text-forest-200" />
              {trip.duration}
            </span>
          </div>
          <h1 className="text-[1.75rem] font-bold leading-tight text-white drop-shadow-md sm:text-3xl">
            {trip.title}
          </h1>
        </div>
      </div>

      <section className="space-y-4">
        <p className="text-[15px] leading-relaxed text-slate-700">
          {trip.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {trip.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-forest-50 px-3 py-1 text-[13px] font-medium text-forest-800"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          {trip.estimatedBudget && (
            <div className="flex items-center gap-2 rounded-2xl bg-amber-50 p-4 text-sm text-amber-900">
              <Banknote className="h-4 w-4 shrink-0 text-amber-600" />
              <div>
                <span className="block text-xs text-amber-700/80">
                  งบประมาณโดยประมาณ
                </span>
                <span className="font-bold">{trip.estimatedBudget}</span>
              </div>
            </div>
          )}
          <div className="flex items-center gap-2 rounded-2xl bg-forest-50 p-4 text-sm text-forest-900">
            <MapPin className="h-4 w-4 shrink-0 text-forest-600" />
            <div>
              <span className="block text-xs text-forest-700/80">
                จำนวนจุดแวะ
              </span>
              <span className="font-bold">{trip.items.length} สถานที่</span>
            </div>
          </div>
        </div>

        {trip.bestTimeToVisit && (
          <p className="rounded-2xl bg-sand p-4 text-sm leading-relaxed text-slate-700">
            💡 <strong>ช่วงเวลาน่าเที่ยว:</strong> {trip.bestTimeToVisit}
          </p>
        )}
      </section>

      <section className="space-y-3 pt-1">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-forest-950">
              ลำดับเส้นทาง
            </h2>
            <p className="text-sm text-slate-500">
              เลือกเปิดแผนที่ของแต่ละจุด หรือดูเส้นทางทั้งหมด
            </p>
          </div>
          <a
            href={routeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest-700 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-forest-800"
          >
            <Navigation className="h-4 w-4" />
            นำทางทั้งทริป
          </a>
        </div>

        <TripTimeline items={trip.items} />
      </section>
    </div>
  );
}
