import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "./section-heading";

export function BrandIntroduction() {
  return (
    <section aria-labelledby="brand-heading" className="border-y border-stone bg-beige py-24">
      <Container className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <SectionHeading
          id="brand-heading"
          eyebrow="Our philosophy"
          title="Refined by intention, made to last"
        />

        <div className="flex flex-col gap-6">
          <p className="font-serif text-2xl leading-snug">
            ÉLAN MODE designs fewer pieces, and makes each one with care.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Every garment begins with a simple question: will it still feel right in five years? We
            work with natural fibres, cut with restraint and finish with details that reward a
            closer look.
          </p>
          <div>
            <Link href="/about" className={buttonStyles({ variant: "secondary" })}>
              Discover the House
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}