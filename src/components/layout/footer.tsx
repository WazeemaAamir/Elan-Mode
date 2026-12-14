import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "../../lib/site";

function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className ?? ""}`}>
      {children}
    </div>
  );
}

const shopLinks = [
  { href: "/shop", label: "All Products" },
  { href: "/shop?category=dresses", label: "Dresses" },
  { href: "/shop?category=tops", label: "Tops" },
  { href: "/shop?category=trousers", label: "Trousers" },
  { href: "/shop?category=outerwear", label: "Outerwear" },
  { href: "/shop?category=accessories", label: "Accessories" },
];

const serviceLinks = [
  { href: "/shipping-returns", label: "Shipping & Returns" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
];

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram" },
  { href: siteConfig.social.pinterest, label: "Pinterest" },
  { href: siteConfig.social.facebook, label: "Facebook" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div>
      <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
        {title}
      </h2>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="text-sm text-muted transition-colors hover:text-ink">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-stone bg-beige">
      <Container className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="font-serif text-2xl uppercase tracking-[0.25em]">{siteConfig.name}</p>
          <p className="mt-4 max-w-xs font-serif text-lg italic text-muted">
            {siteConfig.tagline}
          </p>
        </div>

        <FooterColumn title="Shop" links={shopLinks} />
        <FooterColumn title="Client Care" links={serviceLinks} />
        <FooterColumn title="Legal" links={legalLinks} />

        <div>
          <h2 className="mb-5 font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
            Follow
          </h2>
          <ul className="flex flex-col gap-3">
            {socialLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <div className="border-t border-stone">
        <Container className="flex flex-col gap-2 py-6 text-xs text-muted md:flex-row md:justify-between">
          <p>
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>ÉLAN MODE is a fictional brand created for a portfolio project.</p>
        </Container>
      </div>
    </footer>
  );
}