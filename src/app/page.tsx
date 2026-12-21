import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Search, Fuel, Hospital, Route } from "lucide-react";
import { getCategories } from "@/lib/services/categories";
import { getPlaces } from "@/lib/services/places";
import { getCuratedTrips } from "@/lib/services/trips";
import { getVerifiedPlacePhoto } from "@/lib/data/placesData";
import { PlaceCard } from "@/components/places/PlaceCard";
import { CuratedTripCard } from "@/components/trips/CuratedTripCard";
import { EmergencyContacts } from "@/components/safety/EmergencyContacts";

const PRACTICAL_SLUGS = new Set(["hospitals", "police", "gas-stations"]);

function SectionHeader({ title, subtitle, href, linkLabel = "ดูทั้งหมด" }: {
  title: string;
  subtitle?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <h2 className="text-xl font-bold text-forest-950">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center text-sm font-semibold text-forest-700 hover:text-forest-900"
        >
          <span>{linkLabel}</span>
          <ChevronRight className="h-4 w-4" />
        </Link>
      )}
    </div>
  );
}

export default async function HomePage() {
  const [categories, featuredPlaces] = await Promise.all([
    getCategories(),
    getPlaces({ featuredOnly: true }),
  ]);
  const curatedTrips = getCuratedTrips();
  const heroCredit = getVerifiedPlacePhoto("ka-ang-waterfall")?.credit;
  const travelCategories = categories.filter((cat) => !PRACTICAL_SLUGS.has(cat.slug));

  return (
    <div className="space-y-9 pb-4">
      {/* Hero */}
      <section className="relative -mx-4 overflow-hidden sm:mx-0 sm:mt-4 sm:rounded-[2rem]">
        <div className="relative h-[26rem] w-full sm:h-[28rem]">
          <Image
            src="/places/ka-ang-waterfall.jpg"
            alt="น้ำตกกะอาง นครนายก"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-950/40 via-forest-950/10 to-forest-950/90" />
        </div>

        <div className="absolute inset-x-0 bottom-0 space-y-4 p-5 pb-6">
          <span className="inline-flex rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md">
            ห่างกรุงเทพฯ เพียง 2 ชั่วโมง
          </span>
          <h1 className="text-[2rem] font-bold leading-[1.2] text-white drop-shadow sm:text-4xl">
            น้ำตก ขุนเขา
            <br />
            <span className="text-sun">และคาเฟ่ริมธาร</span>
          </h1>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/90">
            วางแผนทริปนครนายกของคุณ ค้นหาที่เที่ยว ดูเส้นทางแนะนำ แล้วออกเดินทางได้เลย
          </p>

          <Link
            href="/places"
            className="flex h-13 items-center gap-3 rounded-full bg-white px-5 text-[15px] text-slate-400 shadow-lg transition-transform active:scale-[0.99]"
          >
            <Search className="h-5 w-5 text-forest-600" />
            <span>อยากไปเที่ยวที่ไหนดี?</span>
          </Link>
        </div>

        {heroCredit && (
          <span className="absolute right-3 top-3 rounded-full bg-black/30 px-2.5 py-0.5 text-xs text-white/85 backdrop-blur-sm">
            ภาพ: {heroCredit.author} · {heroCredit.license}
          </span>
        )}
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <SectionHeader title="เที่ยวแบบไหนดี" href="/places" />
        <div className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1">
          {travelCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/places?category=${cat.slug}`}
              className="group flex w-20 shrink-0 flex-col items-center gap-2 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-[0_6px_18px_-10px_rgba(20,67,46,0.5)] ring-1 ring-sand-dark/70 transition-all group-hover:bg-forest-50 group-active:scale-95">
                {cat.icon || "📍"}
              </span>
              <span className="line-clamp-2 text-[13px] font-medium leading-tight text-slate-700">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured places */}
      <section className="space-y-4">
        <SectionHeader
          title="ที่เที่ยวยอดนิยม"
          subtitle="ไฮไลท์ที่ไม่ควรพลาดในนครนายก"
          href="/places"
        />
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-3">
          {featuredPlaces.slice(0, 8).map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              compact
              className="w-[17.5rem] shrink-0 snap-start"
            />
          ))}
        </div>
      </section>

      {/* Curated trips */}
      {curatedTrips.length > 0 && (
        <section className="space-y-4">
          <SectionHeader
            title="แผนเที่ยวแนะนำ"
            subtitle="เส้นทางที่จัดไว้ให้แล้ว แค่เลือกแล้วไป"
            href="/trips"
          />
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {curatedTrips.slice(0, 2).map((trip) => (
              <CuratedTripCard key={trip.id} trip={trip} />
            ))}
          </div>
        </section>
      )}

      {/* Practical info */}
      <section className="space-y-4 rounded-[2rem] bg-sand p-5">
        <div className="flex items-center gap-2">
          <Route className="h-5 w-5 text-forest-700" />
          <h2 className="text-lg font-bold text-forest-950">ข้อมูลสำคัญระหว่างทาง</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/places?category=gas-stations"
            className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm transition-colors hover:bg-forest-50"
          >
            <Fuel className="h-6 w-6 shrink-0 text-forest-600" />
            <span className="text-sm font-semibold text-slate-800">ปั๊มน้ำมัน</span>
          </Link>
          <Link
            href="/places?category=hospitals"
            className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm transition-colors hover:bg-forest-50"
          >
            <Hospital className="h-6 w-6 shrink-0 text-rose-600" />
            <span className="text-sm font-semibold text-slate-800">โรงพยาบาล</span>
          </Link>
        </div>
        <EmergencyContacts compact />
      </section>
    </div>
  );
}
