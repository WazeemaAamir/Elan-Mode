import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FallbackImage } from "@/components/ui/fallback-image";

interface EditorialCampaignProps {
  image: string;
  imageAlt: string;
  title: string;
  body: string;
  href: string;
  linkLabel: string;
}

export function EditorialCampaign({
  image,
  imageAlt,
  title,
  body,
  href,
  linkLabel,
}: EditorialCampaignProps) {
  return (
    <section aria-labelledby="campaign-heading" className="py-24">
      <Container className="grid items-center gap-10 md:grid-cols-12 md:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige md:col-span-7">
          <FallbackImage
            src={image}
            alt={imageAlt}
            sizes="(min-width: 768px) 60vw, 100vw"
          />
        </div>

        <div className="flex flex-col gap-6 md:col-span-5">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">
            The Campaign
          </p>
          <h2 id="campaign-heading" className="font-serif text-4xl leading-tight md:text-5xl">
            {title}
          </h2>
          <p className="text-base leading-relaxed text-muted">{body}</p>
          <div>
            <Link href={href} className={buttonStyles({ variant: "secondary" })}>
              {linkLabel}
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}