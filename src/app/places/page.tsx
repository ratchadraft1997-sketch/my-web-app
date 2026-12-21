import { Suspense } from "react";
import { Metadata } from "next";
import { SearchX } from "lucide-react";
import { getPlaces } from "@/lib/services/places";
import { getCategories } from "@/lib/services/categories";
import { PlaceRowCard } from "@/components/places/PlaceRowCard";
import { LocationButton } from "@/components/location/LocationButton";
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
    <div className="space-y-4 py-5">
      {/* Page Header */}
      <h1 className="text-center text-xl font-bold text-brand-950">
        {category && category !== "all"
          ? categories.find((c) => c.slug === category)?.name || "สถานที่ท่องเที่ยว"
          : "สถานที่ท่องเที่ยว"}
      </h1>

      {/* Search Bar */}
      <Suspense fallback={<div className="h-13 w-full animate-pulse rounded-full bg-sand" />}>
        <PlaceSearchBar />
      </Suspense>

      {/* Category Chips */}
      <Suspense fallback={<div className="h-10 w-full animate-pulse rounded-full bg-sand" />}>
        <CategoryFilter categories={categories} selectedCategory={category || "all"} />
      </Suspense>

      {/* Results Header & Counter */}
      <div className="flex items-start justify-between gap-3">
        <div className="pt-1.5 text-sm text-slate-600">
          พบ <span className="font-bold text-brand-600">{places.length}</span> สถานที่
          {q && <span className="block text-xs text-slate-500">{`คำค้นหา: "${q}"`}</span>}
        </div>
        <LocationButton />
      </div>

      {/* Places List / Grid */}
      {places.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {places.map((place) => (
            <PlaceRowCard key={place.id} place={place} />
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
