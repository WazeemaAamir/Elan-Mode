import { cn } from "@/lib/cn";
import type { Product } from "@/types/product";
import { ProductCard } from "./product-card";

interface ProductGridProps {
  products: Product[];
  /** Message shown when no products match the current filters. */
  emptyMessage?: string;
  /** How many cards should load eagerly (above the fold). */
  priorityCount?: number;
  className?: string;
}

export function ProductGrid({
  products,
  emptyMessage = "No pieces match your selection. Try a different filter or search term.",
  priorityCount = 4,
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <p className="font-serif text-2xl">Nothing here yet</p>
        <p className="max-w-sm text-sm text-muted">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <ul
      className={cn(
        "grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4",
        className,
      )}
    >
      {products.map((product, index) => (
        <li key={product.id}>
          <ProductCard product={product} priority={index < priorityCount} />
        </li>
      ))}
    </ul>
  );
}