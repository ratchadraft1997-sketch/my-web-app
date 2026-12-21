import Image from "next/image";
import Link from "next/link";
import { ChevronRight, Search, MapPin, Route } from "lucide-react";
import { getCategories } from "@/lib/services/categories";
import { getPlaces } from "@/lib/services/places";
import { getCuratedTrips } from "@/lib/services/trips";
import { getVerifiedPlacePhoto } from "@/lib/data/placesData";
import { PlaceCard } from "@/components/places/PlaceCard";
import { CategoryIcon } from "@/components/places/CategoryIcon";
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
        <h2 className="text-xl font-bold text-brand-950">{title}</h2>
        {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {href && (
        <Link
          href={href}
          className="flex shrink-0 items-center text-sm font-semibold text-brand-700 hover:text-brand-900"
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
      <section className="-mx-4 sm:mx-0 sm:mt-4">
        <Link
          href="/places/ka-ang-waterfall"
          className="relative block h-[19rem] w-full overflow-hidden bg-gradient-to-br from-brand-600 to-brand-900 sm:h-[22rem] sm:rounded-[2rem]"
        >
          <Image
            src="/places/ka-ang-waterfall.jpg"
            alt="น้ำตกกะอาง นครนายก"
            fill
            preload
            fetchPriority="high"
            sizes="(max-width: 768px) 100vw, 672px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent via-40% to-transparent" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-900 shadow-sm backdrop-blur-md">
            <MapPin className="h-3.5 w-3.5 text-brand-600" />
            น้ำตกกะอาง · อ.บ้านนา
          </span>
          {heroCredit && (
            <span className="absolute bottom-10 right-3 rounded-full bg-black/35 px-2.5 py-0.5 text-xs text-white/90 backdrop-blur-sm">
              ภาพ: {heroCredit.author} · {heroCredit.license}
            </span>
          )}
        </Link>

        <div className="relative z-10 -mt-7 px-4 sm:px-6">
          <Link
            href="/places"
            className="flex h-14 items-center gap-3 rounded-full bg-white px-5 text-[15px] text-slate-400 shadow-[0_12px_30px_-12px_rgba(30,64,175,0.55)] ring-1 ring-sand-dark/60 transition-transform active:scale-[0.99]"
          >
            <Search className="h-5 w-5 text-brand-600" />
            <span>อยากไปเที่ยวที่ไหนดี?</span>
          </Link>
        </div>

        <div className="space-y-2 px-4 pt-6 sm:px-2">
          <p className="text-sm font-semibold text-brand-600">ห่างกรุงเทพฯ เพียง 2 ชั่วโมง</p>
          <h1 className="text-[2rem] font-bold leading-[1.2] text-brand-950 sm:text-4xl">
            น้ำตก ขุนเขา
            <br />
            <span className="text-brand-600">และคาเฟ่ริมธาร</span>
          </h1>
          <span aria-hidden className="block h-1 w-20 rounded-full bg-gradient-to-r from-brand-500 to-cyan-400" />
          <p className="max-w-md text-[15px] leading-relaxed text-slate-600">
            วางแผนทริปนครนายกของคุณ ค้นหาที่เที่ยว ดูเส้นทางแนะนำ แล้วออกเดินทางได้เลย
          </p>
        </div>
      </section>

      {/* Categories */}
      <section className="space-y-4">
        <SectionHeader title="เที่ยวแบบไหนดี" href="/places" />
        <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 pb-2">
          {travelCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/places?category=${cat.slug}`}
              className="flex w-[5.75rem] shrink-0 flex-col items-center gap-2 rounded-2xl bg-white px-1.5 pb-3 pt-3.5 text-center shadow-[0_8px_20px_-12px_rgba(30,64,175,0.4)] ring-1 ring-sand-dark/60 transition-all hover:-translate-y-0.5 active:scale-95"
            >
              <CategoryIcon slug={cat.slug} size="lg" />
              <span className="line-clamp-2 text-xs font-semibold leading-tight text-slate-800">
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
          <Route className="h-5 w-5 text-brand-700" />
          <h2 className="text-lg font-bold text-brand-950">ข้อมูลสำคัญระหว่างทาง</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Link
            href="/places?category=gas-stations"
            className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm transition-colors hover:bg-brand-50"
          >
            <CategoryIcon slug="gas-stations" size="md" />
            <span className="text-sm font-semibold text-slate-800">ปั๊มน้ำมัน</span>
          </Link>
          <Link
            href="/places?category=hospitals"
            className="flex items-center gap-3 rounded-2xl bg-white p-3.5 shadow-sm transition-colors hover:bg-brand-50"
          >
            <CategoryIcon slug="hospitals" size="md" />
            <span className="text-sm font-semibold text-slate-800">โรงพยาบาล</span>
          </Link>
        </div>
        <EmergencyContacts compact />
      </section>
    </div>
  );
}
