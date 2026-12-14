import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact the ${siteConfig.name} client care team for orders, fit, returns and press enquiries.`,
  alternates: { canonical: "/contact" },
};

const socialLinks = [
  { href: siteConfig.social.instagram, label: "Instagram" },
  { href: siteConfig.social.pinterest, label: "Pinterest" },
  { href: siteConfig.social.facebook, label: "Facebook" },
];

export default function ContactPage() {
  return (
    <Container className="py-16 md:py-24">
      <header className="mb-16 flex flex-col gap-4 md:mb-20">
        <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">Client Care</p>
        <h1 className="font-serif text-5xl md:text-6xl">Get in touch</h1>
        <p className="max-w-xl text-base leading-relaxed text-muted">
          Questions about an order, sizing, or a piece in the collection? Write to us and our team
          will respond within two business days.
        </p>
      </header>

      <div className="grid gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
        <aside aria-label="Contact details" className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]">Email</h2>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="font-serif text-2xl underline-offset-4 hover:underline"
            >
              {siteConfig.contactEmail}
            </a>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]">
              Opening hours
            </h2>
            <p className="text-sm leading-relaxed text-muted">
              Monday to Friday, 9:00 to 17:00 (Eastern Time). Enquiries sent outside these hours
              are answered on the next business day.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h2 className="font-sans text-[11px] font-medium uppercase tracking-[0.2em]">Follow</h2>
            <ul className="flex flex-col gap-2">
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
        </aside>

        <ContactForm />
      </div>
    </Container>
  );
}