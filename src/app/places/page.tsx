import { Suspense } from "react";
import { Metadata } from "next";
import { Compass, SearchX } from "lucide-react";
import { getPlaces } from "@/lib/services/places";
import { getCategories } from "@/lib/services/categories";
import { PlaceCard } from "@/components/places/PlaceCard";
import { CategoryFilter } from "@/components/places/CategoryFilter";
import { PlaceSearchBar } from "@/components/places/PlaceSearchBar";

export const metadata: Metadata = {
  title: "สำรวจสถานที่ท่องเที่ยว | Nakhon Nayok Trip",
  description: "ค้นพบน้ำตก ภูเขา วัด คาเฟ่ และสถานที่ท่องเที่ยวยอดนิยมในจังหวัดนครนายก",
};

interface PlacesPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
}

export default async function PlacesPage({ searchParams }: PlacesPageProps) {
  const { category, q } = await searchParams;

  const [places, categories] = await Promise.all([
    getPlaces({
      categorySlug: category,
      query: q,
    }),
    getCategories(),
  ]);

  return (
    <div className="space-y-5 py-5">
      {/* Page Header */}
      <div className="space-y-1">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-forest-600">
          <Compass className="h-4 w-4" />
          <span>สำรวจนครนายก</span>
        </div>
        <h1 className="text-[1.75rem] font-bold leading-tight text-forest-950">
          {category && category !== "all"
            ? categories.find((c) => c.slug === category)?.name || "สถานที่ท่องเที่ยว"
            : "สถานที่ท่องเที่ยวทั้งหมด"}
        </h1>
        <p className="text-[15px] text-slate-600">
          ค้นพบจุดเช็คอินธรรมชาติ คาเฟ่ และวัฒนธรรมในนครนายก
        </p>
      </div>

      {/* Search Bar */}
      <Suspense fallback={<div className="h-13 w-full animate-pulse rounded-full bg-sand" />}>
        <PlaceSearchBar />
      </Suspense>

      {/* Category Chips */}
      <Suspense fallback={<div className="h-10 w-full animate-pulse rounded-full bg-sand" />}>
        <CategoryFilter categories={categories} selectedCategory={category || "all"} />
      </Suspense>

      {/* Results Header & Counter */}
      <div className="flex items-center justify-between pt-2">
        <span className="text-sm font-medium text-slate-600">
          พบทั้งหมด <span className="text-forest-600 font-bold">{places.length}</span> แห่ง
        </span>
        {q && (
          <span className="text-sm text-slate-500">{`คำค้นหา: "${q}"`}</span>
        )}
      </div>

      {/* Places List / Grid */}
      {places.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {places.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
        </div>
      ) : (
        <div className="flex min-h-[40vh] flex-col items-center justify-center rounded-3xl border border-dashed border-sand-dark bg-white p-8 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400 mb-3">
            <SearchX className="h-7 w-7" />
          </div>
          <h3 className="text-base font-bold text-slate-800">ไม่พบสถานที่ที่ตรงกับเงื่อนไข</h3>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่นเพื่อดูสถานที่น่าสนใจ
          </p>
        </div>
      )}
    </div>
  );
}
