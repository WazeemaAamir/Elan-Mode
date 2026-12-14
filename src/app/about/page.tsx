
import type { Metadata } from "next";
import { FallbackImage } from "@/components/ui/fallback-image";
import { Container } from "@/components/ui/container";
import { photos } from "@/data/photos";
import { photoUrl } from "@/lib/images";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: siteConfig.description,
};

export default function AboutPage() {
  return (
    <main>
      {/* Editorial Image */}
      <section className="relative w-full">
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-beige">
          <FallbackImage
            src="/images/Campaign.jpg"
            alt="ÉLAN MODE editorial image, minimalist studio setting"
            sizes="100vw"
          />
        </div>
      </section>

      {/* About Content */}
      <section className="py-20 md:py-28">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-5 text-xs uppercase tracking-[0.25em] text-muted">
              Our Story
            </p>

            <h1 className="font-serif text-4xl md:text-6xl">
              {siteConfig.name}
            </h1>

            <p className="mt-8 text-base leading-8 text-muted">
              We believe in timeless style, considered silhouettes,
              natural fabrics and thoughtful details.
            </p>

            <p className="mt-5 text-base leading-8 text-muted">
              ÉLAN MODE is built around the philosophy of buying fewer,
              better pieces designed to be worn season after season.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
