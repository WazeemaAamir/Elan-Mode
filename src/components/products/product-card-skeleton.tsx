import { cn } from "@/lib/cn";

export function ProductCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn("flex animate-pulse flex-col", className)} aria-hidden="true">
      <div className="aspect-[4/5] bg-beige" />
      <div className="mt-4 flex flex-col gap-2">
        <div className="h-5 w-3/4 bg-beige" />
        <div className="h-4 w-1/4 bg-beige" />
      </div>
    </div>
  );
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4"
    >
      <span className="sr-only">Loading products…</span>
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}