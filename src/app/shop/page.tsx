import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductGrid } from "@/components/products/product-grid";
import { ShopFilters } from "@/components/products/shop-filters";
import { Container } from "@/components/ui/container";
import { products } from "@/data/products";
import { applyShopFilters, parseShopFilters } from "@/lib/shop";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shop",
  description: `Shop the ${siteConfig.name} collection: dresses, tops, trousers, outerwear and accessories.`,
  alternates: { canonical: "/shop" },
};

interface ShopPageProps {
  // In Next.js 15 and later, search params are a Promise and must be awaited.
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const filters = parseShopFilters(await searchParams);
  const visibleProducts = applyShopFilters(products, filters);
  const count = visibleProducts.length;

  const heading =
    filters.category === "all"
      ? "The Collection"
      : filters.category.charAt(0).toUpperCase() + filters.category.slice(1);

  return (
    <Container className="py-12 md:py-20">
      <header className="mb-12 flex flex-col gap-3 border-b border-stone pb-8">
        <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">Shop</p>
        <h1 className="font-serif text-4xl md:text-5xl">{heading}</h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[260px_1fr] lg:gap-16">
        <aside aria-label="Filters" className="lg:sticky lg:top-28 lg:self-start">
          {/* useSearchParams needs a Suspense boundary so the page can render on the server. */}
          <Suspense fallback={null}>
            <ShopFilters />
          </Suspense>
        </aside>

        <div className="flex flex-col gap-8">
          <p role="status" aria-live="polite" className="text-sm text-muted">
            {count} {count === 1 ? "piece" : "pieces"}
          </p>

          <ProductGrid
            products={visibleProducts}
            priorityCount={4}
            emptyMessage="No pieces match these filters. Try a different category, price range or search term."
          />
        </div>
      </div>
    </Container>
  );
}