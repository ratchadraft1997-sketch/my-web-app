"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Category } from "@/types/database";
import { Sparkles } from "lucide-react";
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

  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 py-1.5">
      <Link
        href={buildHref("all")}
        className={cn(
          "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-all active:scale-95",
          selectedCategory === "all" || !selectedCategory
            ? "bg-brand-50 text-brand-800 ring-2 ring-brand-500"
            : "bg-white text-slate-700 ring-1 ring-sand-dark hover:bg-brand-50"
        )}
      >
        <Sparkles className="h-4 w-4 text-brand-500" fill="#d9ebff" />
        <span>ทั้งหมด</span>
      </Link>

      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.slug;
        return (
          <Link
            key={cat.id}
            href={buildHref(cat.slug)}
            className={cn(
              "flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-all active:scale-95",
              isSelected
                ? "bg-brand-50 text-brand-800 ring-2 ring-brand-500"
                : "bg-white text-slate-700 ring-1 ring-sand-dark hover:bg-brand-50"
            )}
          >
            <CategoryIcon slug={cat.slug} size="sm" />
            <span>{cat.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
