
import type { Metadata } from "next";

import { BrandIntroduction } from "@/components/home/brand-introduction";
import { EditorialCampaign } from "@/components/home/editorial-campaign";
import { FeaturedCollections } from "@/components/home/featured-collections";
import { Hero } from "@/components/home/hero";
import { NewsletterForm } from "@/components/home/newsletter-form";
import { ProductShowcase } from "@/components/home/product-showcase";

import { getFeaturedProducts, getNewArrivals } from "@/data/products";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: siteConfig.tagline,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

/** How many pieces each homepage row shows. */
const HOMEPAGE_ROW_SIZE = 4;

export default function HomePage() {
  const bestSellers = getFeaturedProducts().slice(0, HOMEPAGE_ROW_SIZE);
  const newArrivals = getNewArrivals().slice(0, HOMEPAGE_ROW_SIZE);

  return (
    <>
      {/* Hero Section */}
      <Hero
        image="/images/hero.jpg"
        imageAlt="ÉLAN MODE Winter Collection"
      />

      {/* Featured Collections */}
      <FeaturedCollections />

      {/* Best Sellers */}
      <ProductShowcase
        id="best-sellers"
        eyebrow="Most loved"
        title="Best Sellers"
        products={bestSellers}
        viewAllHref="/shop?sort=featured"
      />

      {/* Brand Introduction */}
      <BrandIntroduction />

      {/* Editorial Campaign */}
      <EditorialCampaign
        image="/images/campaign.jpg"
        imageAlt="ÉLAN MODE spring fashion editorial featuring elegant neutral outfits"
        title="Quiet luxury, worn every day"
        body="Our spring campaign follows a small group of women through ordinary days, where a well-cut coat or a silk slip dress does the work of an entire wardrobe."
        href="/shop"
        linkLabel="Explore the Campaign"
      />

      {/* New Arrivals */}
      <ProductShowcase
        id="new-arrivals"
        eyebrow="Just arrived"
        title="New Arrivals"
        products={newArrivals}
        viewAllHref="/shop?sort=new"
      />

      {/* Newsletter */}
      <NewsletterForm />
    </>
  );
}
