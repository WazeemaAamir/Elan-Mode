import { CATEGORIES, type Category, type Product } from "@/types/product";

export const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "new", label: "New arrivals" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name-asc", label: "Name: A to Z" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export const PRICE_RANGES = [
  { value: "all", label: "All prices", matches: () => true },
  { value: "under-400", label: "Under $400", matches: (price: number) => price < 400 },
  {
    value: "400-800",
    label: "$400 to $800",
    matches: (price: number) => price >= 400 && price <= 800,
  },
  { value: "over-800", label: "Over $800", matches: (price: number) => price > 800 },
] as const;

export type PriceRangeValue = (typeof PRICE_RANGES)[number]["value"];

export interface ShopFilters {
  category: Category | "all";
  sort: SortValue;
  price: PriceRangeValue;
  query: string;
}

type RawSearchParams = Record<string, string | string[] | undefined>;

function firstValue(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

/** Reads the URL and falls back to safe defaults for anything unknown or missing. */
export function parseShopFilters(raw: RawSearchParams): ShopFilters {
  const category = firstValue(raw.category) ?? "";
  const sort = firstValue(raw.sort) ?? "";
  const price = firstValue(raw.price) ?? "";
  const query = firstValue(raw.q) ?? "";

  return {
    category: (CATEGORIES as readonly string[]).includes(category)
      ? (category as Category)
      : "all",
    sort: SORT_OPTIONS.some((option) => option.value === sort)
      ? (sort as SortValue)
      : "featured",
    price: PRICE_RANGES.some((range) => range.value === price)
      ? (price as PriceRangeValue)
      : "all",
    query: query.trim().slice(0, 80),
  };
}

function compareProducts(sort: SortValue): (a: Product, b: Product) => number {
  switch (sort) {
    case "new":
      return (a, b) => Number(b.isNewArrival) - Number(a.isNewArrival) || a.name.localeCompare(b.name);
    case "price-asc":
      return (a, b) => a.price - b.price;
    case "price-desc":
      return (a, b) => b.price - a.price;
    case "name-asc":
      return (a, b) => a.name.localeCompare(b.name);
    case "featured":
    default:
      return (a, b) => Number(b.isFeatured) - Number(a.isFeatured) || a.name.localeCompare(b.name);
  }
}

/** Applies category, price, search and sort rules. Returns a new array. */
export function applyShopFilters(products: Product[], filters: ShopFilters): Product[] {
  const query = filters.query.toLowerCase();
  const range = PRICE_RANGES.find((item) => item.value === filters.price);

  return products
    .filter((product) => {
      if (filters.category !== "all" && product.category !== filters.category) return false;
      if (range && !range.matches(product.price)) return false;
      if (query) {
        const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    })
    .sort(compareProducts(filters.sort));
}

export function hasActiveFilters(filters: ShopFilters): boolean {
  return (
    filters.category !== "all" ||
    filters.price !== "all" ||
    filters.sort !== "featured" ||
    filters.query !== ""
  );
}