
import Link from "next/link";
import { FallbackImage } from "@/components/ui/fallback-image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "./section-heading";

export interface CollectionTile {
  title: string;
  description: string;
  href: string;
  image: string;
  imageAlt: string;
}

interface FeaturedCollectionsProps {
  collections?: CollectionTile[];
}

const defaultCollections: CollectionTile[] = [
  {
    title: "Dresses",
    description: "Fluid silks and considered linens for day and evening.",
    href: "/shop?category=dresses",
    image: "/images/dresses.jpg",
    imageAlt: "ÉLAN MODE luxury dresses collection",
  },
  {
    title: "Outerwear",
    description: "Tailored coats and trenches built for long seasons.",
    href: "/shop?category=outerwear",
    image: "/images/outerwear.jpg",
    imageAlt: "ÉLAN MODE tailored outerwear collection",
  },
  {
    title: "Accessories",
    description: "Refined leather pieces that finish every look.",
    href: "/shop?category=accessories",
    image: "/images/accessories.jpg",
    imageAlt: "ÉLAN MODE luxury accessories collection",
  },
];

export function FeaturedCollections({
  collections = defaultCollections,
}: FeaturedCollectionsProps) {
  return (
    <section aria-labelledby="collections-heading" className="py-24">
      <Container>
        <SectionHeading
          id="collections-heading"
          eyebrow="Shop by category"
          title="Featured Collections"
        />

        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {collections.map((collection) => (
            <li key={collection.href}>
              <Link href={collection.href} className="group block">

                <div className="relative aspect-[4/5] overflow-hidden bg-beige">
                  <FallbackImage
                    src={collection.image}
                    alt={collection.imageAlt}
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-2xl">
                    {collection.title}
                  </h3>

                  <span className="text-xs uppercase tracking-[0.18em] text-muted transition-colors group-hover:text-ink">
                    Shop
                  </span>
                </div>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {collection.description}
                </p>

              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
