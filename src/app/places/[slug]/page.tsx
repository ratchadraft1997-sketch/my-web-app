import type { ReactNode } from "react";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Star,
  MapPin,
  Clock,
  Ticket,
  Phone,
  Navigation,
  type LucideIcon,
} from "lucide-react";
import { getPlaceBySlug } from "@/lib/services/places";
import { EmergencyContacts } from "@/components/safety/EmergencyContacts";
import { FavoriteButton } from "@/components/places/FavoriteButton";
import { getCategoryVisual } from "@/components/places/CategoryIcon";
import { DistanceFact } from "@/components/location/PlaceDistance";

interface PlaceDetailPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PlaceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const place = await getPlaceBySlug(slug);

  if (!place) {
    return {
      title: "ไม่พบสถานที่ท่องเที่ยว | Nakhon Nayok Trip",
    };
  }

  return {
    title: `${place.name} - เที่ยวนครนายก | Nakhon Nayok Trip`,
    description: place.highlight || place.description.slice(0, 150),
    openGraph: {
      title: `${place.name} | Nakhon Nayok Trip`,
      description: place.highlight || place.description.slice(0, 150),
      images: [{ url: place.cover_image }],
    },
  };
}

export default async function PlaceDetailPage({ params }: PlaceDetailPageProps) {
  const { slug } = await params;
  const place = await getPlaceBySlug(slug);

  if (!place) {
    notFound();
  }

  const weatherSummary = place.weather_pattern ||
    (place.category?.slug === "waterfalls"
      ? "อากาศเย็นและชื้น เหมาะสำหรับชมธรรมชาติช่วงเช้า"
      : place.category?.slug === "cafes"
        ? "อากาศเย็นตอนเช้า - เย็น เหมาะสำหรับนั่งคาเฟ่"
        : place.category?.slug === "activities"
          ? "อากาศดีเหมาะกับกีฬากลางแจ้งและล่องแก่ง"
          : "อากาศทั่วไป เหมาะสำหรับเที่ยวเช้า-บ่าย");

  const bestVisit = place.best_time_to_visit || "ช่วงเช้า 08:00 - 11:00 น. เหมาะสำหรับบรรยากาศที่สวยและอากาศไม่ร้อน";
  const mapEmbedUrl = place.latitude && place.longitude
    ? `https://www.google.com/maps?q=${place.latitude},${place.longitude}&z=14&output=embed`
    : undefined;
  const nearbyHighlights = place.nearby_highlights?.length ? place.nearby_highlights : ["ธรรมชาติ", "ถ่ายรูป", "พักผ่อน"];
  const vibeTags = place.vibes?.length ? place.vibes : ["ธรรมชาติ", "ชิล", "ถ่ายรูป"];
  const nearbyRecommendations = place.nearby_recommendations?.length
    ? place.nearby_recommendations
    : [
        { name: "ร้านอาหารใกล้เคียง", kind: "Food", distance: "5-10 นาที", note: "เหมาะสำหรับพักทานอาหารหลังเที่ยว" },
        { name: "จุดถ่ายรูปต่อ", kind: "Photo", distance: "3-8 นาที", note: "มุมสวยและแสงเย็นเหมาะสำหรับถ่าย" },
        { name: "สถานที่ต่อไป", kind: "Next stop", distance: "10-20 นาที", note: "ผสานทริปให้เดินทางต่อได้อย่างมีประสิทธิภาพ" },
      ];

  const directionsUrl = place.latitude && place.longitude
    ? `https://www.google.com/maps/dir/?api=1&destination=${place.latitude},${place.longitude}`
    : place.google_maps_url;

  // สถานีตำรวจไม่มีค่าเข้าชมและไม่ต้องวางแผนการไปแบบที่เที่ยว
  const isPoliceStation = place.category?.slug === "police";
  const quickFacts: { icon: LucideIcon; label: string; value: ReactNode; color: string }[] = [
    { icon: Clock, label: "เวลาเปิด-ปิด", value: place.opening_hours || "เปิดทุกวัน", color: "#16a34a" },
    ...(isPoliceStation
      ? []
      : [{ icon: Ticket, label: "ค่าเข้าชม", value: place.fee || "ไม่มีค่าเข้าชม", color: "#7c3aed" }]),
    {
      icon: MapPin,
      label: "ระยะทาง",
      value: <DistanceFact lat={place.latitude} lng={place.longitude} />,
      color: "#9333ea",
    },
  ];
  const categoryVisual = getCategoryVisual(place.category?.slug);

  return (
    <div className="space-y-6 pb-28">
      {/* Hero */}
      <section className="-mx-4 sm:mx-0">
        <div className="relative h-[19rem] w-full overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900 sm:mt-4 sm:h-[24rem] sm:rounded-[2rem]">
          <Image
            src={place.cover_image}
            alt={place.name}
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/30 to-transparent" />
          <div className="absolute inset-x-4 top-[max(1rem,env(safe-area-inset-top))] flex items-center justify-between">
            <Link
              href="/places"
              aria-label="กลับไปหน้าสถานที่"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-slate-900 shadow-md transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-5 w-5" />
            </Link>
            <FavoriteButton place={place} variant="icon" />
          </div>
        </div>

        <div className="relative z-10 -mt-7 rounded-t-[2rem] bg-cream px-4 pt-5 sm:px-6">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <h1 className="text-[1.6rem] font-bold leading-tight text-brand-950">{place.name}</h1>
              {place.rating > 0 && (
                <div className="flex items-center gap-1 text-sm">
                  <Star className="h-4 w-4 fill-sun text-sun" />
                  <span className="font-bold text-slate-900">{place.rating.toFixed(1)}</span>
                  <span className="text-slate-500">
                    ({place.review_count.toLocaleString("th-TH")} รีวิว)
                  </span>
                </div>
              )}
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1.5 pt-1">
              {place.category && (
                <span
                  className="rounded-full px-3 py-1 text-xs font-semibold"
                  style={{ backgroundColor: categoryVisual.fill, color: categoryVisual.color }}
                >
                  {place.category.name}
                </span>
              )}
              {place.crowd_level && (
                <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                  {place.crowd_level}
                </span>
              )}
            </div>
          </div>
          {place.highlight && (
            <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{place.highlight}</p>
          )}
        {/* Credits */}
        <div className="space-y-0.5 pt-3 text-xs text-slate-500">
          {place.image_credit ? (
            <p>
              ภาพโดย{" "}
              <a
                href={place.image_credit.source_url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand-700 underline underline-offset-2"
              >
                {place.image_credit.author} · Wikimedia Commons
              </a>
              {" · "}
              <a
                href={place.image_credit.license_url}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2"
              >
                {place.image_credit.license}
              </a>
            </p>
          ) : (
            <p>
              {place.cover_image.startsWith("/places/") ? (
                "ภาพถ่ายจากผู้ใช้"
              ) : (
                <>
                  ภาพประกอบ ·{" "}
                  {place.google_maps_url ? (
                    <a
                      href={place.google_maps_url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-brand-700 underline underline-offset-2"
                    >
                      ดูภาพสถานที่จริงบน Google Maps
                    </a>
                  ) : (
                    "ตรวจสอบภาพสถานที่จริงบน Google Maps"
                  )}
                </>
              )}
            </p>
          )}
          {place.data_source_url && (
            <p>
              ข้อมูลตำแหน่ง ©{" "}
              <a
                href={place.data_source_url}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-brand-700 underline underline-offset-2"
              >
                OpenStreetMap contributors
              </a>
            </p>
          )}
        </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className={`grid gap-2.5 ${quickFacts.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}>
        {quickFacts.map(({ icon: Icon, label, value, color }) => (
          <div key={label} className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-sand-dark/60">
            <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
              <Icon className="h-4 w-4 shrink-0" style={{ color }} />
              {label}
            </div>
            <div className="mt-1 line-clamp-4 text-[13px] font-semibold leading-snug text-slate-900">
              {value}
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold text-brand-950">เกี่ยวกับสถานที่</h2>
        <p className="whitespace-pre-line text-[15px] leading-relaxed text-slate-700">
          {place.description}
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          {vibeTags.map((tag) => (
            <span key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-[13px] font-medium text-brand-800">
              #{tag}
            </span>
          ))}
        </div>
      </section>

      {!isPoliceStation && (
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-brand-950">วางแผนการไป</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl bg-sand p-4">
            <div className="text-sm font-semibold text-brand-900">🌤️ อากาศ</div>
            <p className="mt-1 text-sm leading-relaxed text-slate-700">{weatherSummary}</p>
          </div>
          <div className="rounded-2xl bg-amber-50 p-4">
            <div className="text-sm font-semibold text-amber-900">⏰ ช่วงเวลาที่เหมาะ</div>
            <p className="mt-1 text-sm leading-relaxed text-amber-950/80">{bestVisit}</p>
          </div>
          {place.crowd_level && (
            <div className="rounded-2xl bg-white p-4 ring-1 ring-sand-dark/60 sm:col-span-2">
              <div className="text-sm font-semibold text-slate-800">👥 ความคึกคัก</div>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {place.crowd_level} — เหมาะกับการไปในช่วง {place.crowd_level === "เงียบ" ? "เช้า" : "เช้า-บ่าย"}
              </p>
            </div>
          )}
        </div>
      </section>
      )}

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-brand-950">แวะต่อใกล้ ๆ</h2>
        <div className="flex flex-wrap gap-2">
          {nearbyHighlights.map((item) => (
            <span key={item} className="rounded-full bg-white px-3 py-1 text-[13px] font-medium text-brand-800 ring-1 ring-brand-200">
              {item}
            </span>
          ))}
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          {nearbyRecommendations.map((item) => (
            <div key={`${item.name}-${item.kind}`} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-sand-dark/60">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-brand-700">{item.kind}</span>
                <span className="text-slate-500">{item.distance}</span>
              </div>
              <div className="mt-1.5 text-[15px] font-semibold text-slate-900">{item.name}</div>
              <p className="mt-1 text-[13px] leading-relaxed text-slate-600">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-bold text-brand-950">ข้อมูลติดต่อและที่ตั้ง</h2>
        <div className="divide-y divide-sand rounded-3xl bg-white px-5 shadow-sm ring-1 ring-sand-dark/60">
          {place.phone && (
            <div className="flex items-start gap-3 py-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
              <div>
                <span className="block text-xs text-slate-500">เบอร์โทรศัพท์</span>
                <a href={`tel:${place.phone}`} className="text-[15px] font-semibold text-brand-700 hover:underline">
                  {place.phone}
                </a>
              </div>
            </div>
          )}
          <div className="flex items-start gap-3 py-4">
            <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-600" />
            <div>
              <span className="block text-xs text-slate-500">ที่อยู่</span>
              <span className="text-[15px] font-semibold text-slate-800">
                {place.address ? `${place.address}, ` : ""}อ.{place.district || "เมืองนครนายก"} จ.นครนายก
              </span>
            </div>
          </div>
        </div>

        {mapEmbedUrl && (
          <div className="h-64 w-full overflow-hidden rounded-3xl shadow-sm ring-1 ring-sand-dark/60">
            <iframe
              title={`${place.name} location map`}
              src={mapEmbedUrl}
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        )}
      </section>

      <EmergencyContacts compact />

      <div className="bottom-safe pointer-events-none fixed inset-x-0 z-30 px-4">
        <div className="pointer-events-auto mx-auto flex max-w-md gap-3 sm:max-w-lg md:max-w-2xl">
          <FavoriteButton place={place} variant="bar" />
          {directionsUrl && (
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 text-base font-semibold text-white shadow-[0_12px_30px_-10px_rgba(15,30,70,0.7)] transition-colors hover:bg-brand-700 active:scale-[0.99]"
            >
              <Navigation className="h-5 w-5" fill="currentColor" />
              นำทาง
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
