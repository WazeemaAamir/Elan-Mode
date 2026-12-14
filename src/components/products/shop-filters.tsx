"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/cn";
import { PRICE_RANGES, SORT_OPTIONS, hasActiveFilters, parseShopFilters } from "@/lib/shop";
import { CATEGORIES } from "@/types/product";

const categoryLabels: Record<(typeof CATEGORIES)[number], string> = {
  dresses: "Dresses",
  tops: "Tops",
  trousers: "Trousers",
  outerwear: "Outerwear",
  accessories: "Accessories",
};

export function ShopFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const filters = parseShopFilters(Object.fromEntries(searchParams.entries()));

  const [searchText, setSearchText] = useState(filters.query);

  /** Changes one or more URL parameters. Empty or default values are removed to keep URLs short. */
  function updateParams(changes: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());

    for (const [key, value] of Object.entries(changes)) {
      const isDefault =
        value === null || value === "" || value === "all" || value === "featured";
      if (isDefault) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    }

    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    updateParams({ q: searchText.trim() });
  }

  const isActive = hasActiveFilters(filters);

  return (
    <div className="flex flex-col gap-8">
      {/* Search */}
      <form role="search" onSubmit={handleSearch} className="flex items-end gap-3">
        <div className="flex flex-1 flex-col gap-2">
          <label
            htmlFor="shop-search"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            Search the collection
          </label>
          <input
            id="shop-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Silk, wool, trench…"
            maxLength={80}
            className="h-12 w-full border-b border-stone bg-transparent font-sans text-base placeholder:text-muted/70 focus:border-ink focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="h-12 border border-ink px-6 font-sans text-xs uppercase tracking-[0.18em] transition-colors hover:bg-ink hover:text-ivory"
        >
          Search
        </button>
      </form>

      {/* Categories */}
      <div className="flex flex-col gap-3">
        <p className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]">Category</p>
        <div className="flex flex-wrap gap-2">
          {[{ value: "all", label: "All" }, ...CATEGORIES.map((value) => ({ value, label: categoryLabels[value] }))].map(
            (option) => {
              const isSelected = filters.category === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateParams({ category: option.value })}
                  className={cn(
                    "border px-4 py-2 font-sans text-xs uppercase tracking-[0.15em] transition-colors",
                    isSelected
                      ? "border-ink bg-ink text-ivory"
                      : "border-stone text-ink hover:border-ink",
                  )}
                >
                  {option.label}
                </button>
              );
            },
          )}
        </div>
      </div>

      {/* Price and sort */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label
            htmlFor="shop-price"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            Price
          </label>
          <select
            id="shop-price"
            value={filters.price}
            onChange={(event) => updateParams({ price: event.target.value })}
            className="h-12 w-full border-b border-stone bg-transparent font-sans text-base focus:border-ink focus:outline-none"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="shop-sort"
            className="font-sans text-[11px] font-medium uppercase tracking-[0.18em]"
          >
            Sort by
          </label>
          <select
            id="shop-sort"
            value={filters.sort}
            onChange={(event) => updateParams({ sort: event.target.value })}
            className="h-12 w-full border-b border-stone bg-transparent font-sans text-base focus:border-ink focus:outline-none"
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {isActive && (
        <Link
          href={pathname}
          scroll={false}
          className="self-start text-xs uppercase tracking-[0.18em] text-muted underline underline-offset-4 hover:text-ink"
        >
          Clear all filters
        </Link>
      )}
    </div>
  );
}