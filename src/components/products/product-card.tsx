import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { FallbackImage } from "@/components/ui/fallback-image";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  /** Set to true for the first few cards on a page so they load immediately. */
  priority?: boolean;
  className?: string;
}

export function ProductCard({ product, priority = false, className }: ProductCardProps) {
  const [primaryImage, secondaryImage] = product.images;
  const href = `/product/${product.slug}`;

  return (
    <article className={cn("group flex flex-col", className)}>
      <div className="relative aspect-[4/5] overflow-hidden bg-beige">
        {/* Image link is hidden from assistive technology; the name link below is the accessible one. */}
        <Link href={href} tabIndex={-1} aria-hidden="true" className="absolute inset-0">
          {primaryImage && (
            <FallbackImage
              src={primaryImage.src}
              alt=""
              priority={priority}
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
              className="transition-opacity duration-500 group-hover:opacity-0"
            />
          )}
          {secondaryImage && (
            <FallbackImage
              src={secondaryImage.src}
              alt=""
              sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
              className="opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}
        </Link>

        {(product.isNewArrival || product.isFeatured) && (
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col items-start gap-2">
            {product.isNewArrival && <Badge variant="dark">New</Badge>}
            {product.isFeatured && <Badge variant="light">Featured</Badge>}
          </div>
        )}
      </div>

      <div className="mt-4 flex flex-col gap-1.5">
        <h3 className="font-serif text-xl leading-tight">
          <Link href={href} className="hover:opacity-70">
            {product.name}
          </Link>
        </h3>
        <p className="font-sans text-sm text-ink">{formatPrice(product.price)}</p>

        <ul className="mt-1 flex items-center gap-1.5" aria-label="Available colours">
          {product.colors.map((color) => (
            <li
              key={color.name}
              title={color.name}
              aria-label={color.name}
              className="h-3 w-3 rounded-full border border-stone"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </ul>
      </div>
    </article>
  );
}