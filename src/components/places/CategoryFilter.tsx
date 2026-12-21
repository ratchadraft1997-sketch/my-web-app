"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Category } from "@/types/database";
import { LayoutGrid } from "lucide-react";
import { cn } from "@/lib/utils";
import { CategoryIcon } from "@/components/places/CategoryIcon";

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory?: string;
}

export function CategoryFilter({
  categories,
  selectedCategory = "all",
}: CategoryFilterProps) {
  const searchParams = useSearchParams();

  const buildHref = (slug: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (slug === "all") {
      params.delete("category");
    } else {
      params.set("category", slug);
    }

    const queryString = params.toString();
    return queryString ? `/places?${queryString}` : "/places";
  };

  const tileClass = (selected: boolean) =>
    cn(
      "flex w-[4.75rem] shrink-0 flex-col items-center gap-1.5 rounded-2xl px-1 pb-2 pt-2.5 text-center text-xs font-semibold leading-tight transition-all active:scale-95",
      selected
        ? "bg-brand-600 text-white shadow-[0_10px_20px_-10px_rgba(29,106,232,0.9)]"
        : "bg-white text-slate-700 shadow-sm ring-1 ring-sand-dark/70 hover:bg-brand-50"
    );

  const allSelected = selectedCategory === "all" || !selectedCategory;

  return (
    <div className="no-scrollbar -mx-4 flex gap-2.5 overflow-x-auto px-4 py-1.5">
      <Link href={buildHref("all")} className={tileClass(allSelected)}>
        <LayoutGrid
          className="h-6 w-6"
          color={allSelected ? "#ffffff" : "#1d6ae8"}
          fill={allSelected ? "rgba(255,255,255,0.25)" : "#d9ebff"}
        />
        <span>ทั้งหมด</span>
      </Link>

      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.slug;
        return (
          <Link key={cat.id} href={buildHref(cat.slug)} className={tileClass(isSelected)}>
            <CategoryIcon slug={cat.slug} size="md" inverse={isSelected} />
            <span className="line-clamp-2">{cat.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
