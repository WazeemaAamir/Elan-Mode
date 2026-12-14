import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { ProductGrid } from "@/components/products/product-grid";
import type { Product } from "@/types/product";
import { SectionHeading } from "./section-heading";

interface ProductShowcaseProps {
  /** Unique id for the section heading, e.g. "best-sellers". */
  id: string;
  eyebrow: string;
  title: string;
  products: Product[];
  viewAllHref?: string;
}

export function ProductShowcase({
  id,
  eyebrow,
  title,
  products,
  viewAllHref = "/shop",
}: ProductShowcaseProps) {
  return (
    <section aria-labelledby={`${id}-heading`} className="py-24">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading id={`${id}-heading`} eyebrow={eyebrow} title={title} />
          <Link
            href={viewAllHref}
            className={buttonStyles({ variant: "ghost", className: "self-start md:self-auto" })}
          >
            View all
          </Link>
        </div>

        <div className="mt-12">
          {/* Below the fold, so cards load lazily (priorityCount 0). */}
          <ProductGrid products={products} priorityCount={0} />
        </div>
      </Container>
    </section>
  );
}