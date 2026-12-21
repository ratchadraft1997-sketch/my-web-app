import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  CloudSun,
  Route,
  Search,
  Siren,
  type LucideIcon,
} from "lucide-react";
import { getPlaces } from "@/lib/services/places";
import { getForecast } from "@/lib/services/weather";
import { getVerifiedPlacePhoto } from "@/lib/data/placesData";
import { AppLogo } from "@/components/layout/AppLogo";
import { CategoryIcon } from "@/components/places/CategoryIcon";
import { PlaceMiniCard } from "@/components/places/PlaceMiniCard";
import { WeatherIcon } from "@/components/weather/WeatherIcon";
import { EmergencyContacts } from "@/components/safety/EmergencyContacts";

type QuickLink =
  | { label: string; href: string; category: string }
  | { label: string; href: string; Icon: LucideIcon; color: string; fill: string };

const QUICK_LINKS: QuickLink[] = [
  { label: "น้ำตก", href: "/places?category=waterfalls", category: "waterfalls" },
  { label: "ธรรมชาติ", href: "/places?category=nature", category: "nature" },
  { label: "วัด", href: "/places?category=temples", category: "temples" },
  { label: "คาเฟ่", href: "/places?category=cafes", category: "cafes" },
  { label: "กิจกรรม", href: "/places?category=activities", category: "activities" },
  { label: "วางแผนเที่ยว", href: "/trips", Icon: CalendarDays, color: "#4f46e5", fill: "#e0e7ff" },
  { label: "สภาพอากาศ", href: "/weather", Icon: CloudSun, color: "#0ea5e9", fill: "#fde68a" },
  { label: "ฉุกเฉิน", href: "#emergency", Icon: Siren, color: "#dc2626", fill: "#fddcdc" },
];

export default async function HomePage() {
  const [featuredPlaces, forecast] = await Promise.all([
    getPlaces({ featuredOnly: true }),
    getForecast(),
  ]);
  const heroCredit = getVerifiedPlacePhoto("ka-ang-waterfall")?.credit;
  const today = forecast?.[0];

  return (
    <div className="space-y-8 pb-4">
      {/* Hero */}
      <section className="-mx-4 sm:mx-0">
        <div className="relative h-[21rem] w-full overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900 sm:mt-4 sm:rounded-[2rem]">
          <Image
            src="/places/ka-ang-waterfall.jpg"
            alt="น้ำตกกะอาง นครนายก"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-brand-950/75 via-brand-950/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/30 to-transparent" />

          <div className="absolute inset-x-5 top-[max(1rem,env(safe-area-inset-top))] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AppLogo size={34} />
              <span className="text-[15px] font-bold text-white drop-shadow">Nakhon Nayok Trip</span>
            </div>
            {today && (
              <Link
                href="/weather"
                className="flex items-center gap-1 rounded-full bg-white/90 py-1 pl-1.5 pr-3 text-sm font-bold text-slate-800 shadow-md backdrop-blur-md"
              >
                <WeatherIcon code={today.code} className="h-6 w-6" />
                {today.maxC}°
              </Link>
            )}
          </div>

          <div className="absolute inset-x-5 top-[5.25rem]">
            <h1 className="text-[2.75rem] font-bold leading-[1.1] text-white drop-shadow-md">
              เที่ยว
              <br />
              นครนายก
            </h1>
            <p className="mt-2 text-[15px] font-medium leading-snug text-white/95 drop-shadow">
              ธรรมชาติใกล้กรุงเทพ
              <br />
              เที่ยวได้ตลอดทั้งปี
            </p>
          </div>

          {heroCredit && (
            <span className="absolute bottom-10 right-3 rounded-full bg-black/35 px-2.5 py-0.5 text-[11px] text-white/90 backdrop-blur-sm">
              ภาพ: {heroCredit.author} · {heroCredit.license}
            </span>
          )}
        </div>

        <div className="relative z-10 -mt-7 px-4 sm:px-6">
          <Link
            href="/places"
            className="flex h-14 items-center gap-3 rounded-full bg-white px-5 text-[15px] text-slate-400 shadow-[0_12px_30px_-12px_rgba(30,64,175,0.55)] ring-1 ring-sand-dark/60 transition-transform active:scale-[0.99]"
          >
            <Search className="h-5 w-5 text-slate-700" />
            <span>ค้นหาสถานที่, น้ำตก, คาเฟ่...</span>
          </Link>
        </div>
      </section>

      {/* Quick links */}
      <section className="grid grid-cols-4 gap-2.5">
        {QUICK_LINKS.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex aspect-square flex-col items-center justify-center gap-1.5 rounded-2xl bg-white px-1 text-center shadow-[0_8px_20px_-14px_rgba(30,64,175,0.5)] ring-1 ring-sand-dark/60 transition-transform active:scale-95"
          >
            {"category" in item ? (
              <CategoryIcon slug={item.category} size="lg" />
            ) : (
              <item.Icon aria-hidden className="h-8 w-8" color={item.color} fill={item.fill} />
            )}
            <span className="text-xs font-semibold leading-tight text-slate-800">{item.label}</span>
          </Link>
        ))}
      </section>

      {/* Popular places */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-brand-950">สถานที่ยอดนิยม</h2>
          <Link
            href="/places"
            className="flex items-center text-sm font-semibold text-brand-600 hover:text-brand-800"
          >
            ดูทั้งหมด
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-3">
          {featuredPlaces.slice(0, 8).map((place) => (
            <PlaceMiniCard key={place.id} place={place} className="w-40 shrink-0 snap-start" />
          ))}
        </div>
      </section>

      {/* Plan banner */}
      <Link
        href="/trips"
        className="relative flex min-h-[8.5rem] items-center overflow-hidden rounded-3xl bg-gradient-to-r from-sky-100 via-brand-100 to-brand-200 p-5 shadow-[0_10px_26px_-16px_rgba(30,64,175,0.6)] transition-transform active:scale-[0.99]"
      >
        <div className="relative z-10 max-w-[60%]">
          <p className="text-lg font-bold leading-tight text-brand-900">วางแผนเที่ยว</p>
          <p className="text-[1.65rem] font-bold leading-tight text-brand-700">นครนายก</p>
          <p className="mt-1 text-[13px] text-slate-600">เส้นทางแนะนำ จัดไว้ให้แล้ว แค่เลือกแล้วไป</p>
        </div>
        <div className="absolute inset-y-0 right-0 w-[42%]">
          <Image
            src="/places/khao-chong-lom.jpg"
            alt=""
            fill
            sizes="200px"
            className="object-cover [mask-image:linear-gradient(to_right,transparent,black_35%)]"
          />
        </div>
        <span className="absolute bottom-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-brand-700 shadow-md">
          <ChevronRight className="h-5 w-5" />
        </span>
      </Link>

      {/* Practical info */}
      <section id="emergency" className="scroll-mt-4 space-y-4 rounded-[2rem] bg-sand p-5">
        <div className="flex items-center gap-2">
          <Route className="h-5 w-5 text-brand-700" />
          <h2 className="text-lg font-bold text-brand-950">ข้อมูลสำคัญระหว่างทาง</h2>
        </div>
        <div className="grid grid-cols-3 gap-2.5">
          {[
            { slug: "gas-stations", label: "ปั๊มน้ำมัน" },
            { slug: "hospitals", label: "โรงพยาบาล" },
            { slug: "police", label: "สถานีตำรวจ" },
          ].map((item) => (
            <Link
              key={item.slug}
              href={`/places?category=${item.slug}`}
              className="flex flex-col items-center gap-1.5 rounded-2xl bg-white p-3 text-center shadow-sm transition-colors hover:bg-brand-50"
            >
              <CategoryIcon slug={item.slug} size="md" />
              <span className="text-xs font-semibold text-slate-800">{item.label}</span>
            </Link>
          ))}
        </div>
        <EmergencyContacts compact />
      </section>
    </div>
  );
}
