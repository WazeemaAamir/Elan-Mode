
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductDetail } from "@/components/products/products-detail";
import { ProductGrid } from "@/components/products/product-grid";
import { Container } from "@/components/ui/container";

import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";

import { siteConfig } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product: (typeof products)[number]) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return { title: "Piece not found" };
  }

  const heroImage = product.images[0];

  return {
    title: product.name,
    description: product.description,
    alternates: {
      canonical: `/product/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.description,
      url: `/product/${product.slug}`,
      images: heroImage
        ? [{ url: heroImage.src, alt: heroImage.alt }]
        : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  const categoryLabel =
    product.category.charAt(0).toUpperCase() +
    product.category.slice(1);

  return (
    <>
      <Container className="py-10 md:py-16">
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 font-sans text-xs uppercase tracking-[0.15em] text-muted">
            <li>
              <Link href="/" className="hover:text-ink">
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                href={`/shop?category=${product.category}`}
                className="hover:text-ink"
              >
                {categoryLabel}
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li aria-current="page" className="text-ink">
              {product.name}
            </li>
          </ol>
        </nav>

        <ProductDetail product={product} />
      </Container>

      <section
        aria-labelledby="related-heading"
        className="border-t border-stone py-24"
      >
        <Container>
          <header className="mb-12 flex flex-col gap-3">
            <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">
              Complete the look
            </p>

            <h2
              id="related-heading"
              className="font-serif text-4xl md:text-5xl"
            >
              You may also like
            </h2>
          </header>

          <ProductGrid
            products={relatedProducts}
            priorityCount={0}
          />
        </Container>
      </section>
    </>
  );
}
