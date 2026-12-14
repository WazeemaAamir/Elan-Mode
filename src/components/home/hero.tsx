
import Link from "next/link";
import { FallbackImage } from "@/components/ui/fallback-image";
import { buttonStyles } from "@/components/ui/button";
import { siteConfig } from "@/lib/site";

interface HeroProps {
  image: string;
  imageAlt: string;
}

export function Hero({ image, imageAlt }: HeroProps) {
  return (
    <section aria-labelledby="hero-heading" className="relative">
      <div className="grid min-h-[calc(100svh-8rem)] md:grid-cols-2">

        <div className="flex flex-col justify-center gap-8 px-5 py-16 md:px-16 lg:px-24">

          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">
            The Winter Collection
          </p>

          <h1
            id="hero-heading"
            className="font-serif text-5xl leading-[1.05] md:text-6xl lg:text-7xl"
          >
            {siteConfig.tagline}
          </h1>

          <p className="max-w-md text-base leading-relaxed text-muted">
            Considered silhouettes, natural fabrics and quiet details,
            designed to be worn season after season.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <Link
              href="/shop"
              className={buttonStyles({ variant: "primary", size: "lg" })}
            >
              Shop the Collection
            </Link>

            <Link
              href="/about"
              className={buttonStyles({ variant: "ghost", size: "lg" })}
            >
              Our Story
            </Link>
          </div>
        </div>

        <div className="relative min-h-[60svh] overflow-hidden bg-beige">
          <FallbackImage
            src={image}
            alt={imageAlt}
            priority
            sizes="(min-width: 768px) 50vw, 100vw"
          />
        </div>

      </div>
    </section>
  );
}
