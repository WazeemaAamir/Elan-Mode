import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `The terms that govern your use of the ${siteConfig.name} website and purchases.`,
  alternates: { canonical: "/terms" },
};

const lastUpdated = "1 December 2026";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of these terms",
    body: [
      `By accessing or using the ${siteConfig.name} website, or placing an order through it, you agree to these Terms & Conditions. If you do not agree, please do not use the website.`,
      "We may update these terms from time to time. The date at the top of this page shows when they were last revised. Continued use of the website after a change means you accept the updated terms.",
    ],
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    body: [
      "You must be at least 18 years old, or have the consent of a parent or guardian, to place an order. By placing an order you confirm that the information you provide is accurate and that you are legally able to enter into a binding contract.",
    ],
  },
  {
    id: "products-and-pricing",
    title: "3. Products and pricing",
    body: [
      "We make every effort to display our pieces, colours and sizes accurately. Colours may appear slightly differently depending on your screen settings.",
      "All prices are shown in US dollars. Prices are subject to change without notice, but the price shown when you place your order is the price you pay. Taxes, duties and shipping are shown at checkout where applicable.",
      "We reserve the right to limit quantities, refuse or cancel orders, and correct pricing or description errors. If an error affects your order, we will contact you before dispatch.",
    ],
  },
  {
    id: "orders",
    title: "4. Orders and payment",
    body: [
      "Your order is an offer to purchase. We confirm the contract when we dispatch the items to you. We may decline an order before dispatch, for example if a product is unavailable or we suspect fraud, and will refund any payment taken.",
      "This website currently operates as a portfolio demonstration. No payment is taken and no order is fulfilled. Nothing on this website constitutes a binding offer to supply goods.",
    ],
  },
  {
    id: "intellectual-property",
    title: "5. Intellectual property",
    body: [
      "All content on this website, including text, layouts, imagery, logos and the ÉLAN MODE name, is owned by or licensed to us and is protected by copyright and trademark law. You may view and print pages for personal, non-commercial use only. Any other use requires our written permission.",
    ],
  },
  {
    id: "acceptable-use",
    title: "6. Acceptable use",
    body: [
      "You agree not to misuse the website. In particular, you must not attempt to gain unauthorised access to any part of the website, interfere with its operation, introduce malicious code, scrape content at scale, or use it for unlawful purposes.",
    ],
  },
  {
    id: "user-content",
    title: "7. Messages and submissions",
    body: [
      "Information you send through our contact or newsletter forms must be accurate and must not be unlawful, abusive, misleading or infringing the rights of others. We may remove any submission that breaks these rules.",
    ],
  },
  {
    id: "liability",
    title: "8. Limitation of liability",
    body: [
      "To the extent permitted by law, we are not liable for indirect or consequential losses, or for loss of profit, arising from your use of the website.",
      "Nothing in these terms limits liability for death or personal injury caused by negligence, for fraud, or for any other liability that cannot be excluded under applicable law. Your statutory rights as a consumer are not affected.",
    ],
  },
  {
    id: "third-party-links",
    title: "9. Third-party links",
    body: [
      "The website may link to third-party sites, including social media platforms. We do not control those sites and are not responsible for their content or practices.",
    ],
  },
  {
    id: "governing-law",
    title: "10. Governing law and disputes",
    body: [
      "These terms are governed by the laws of the jurisdiction in which the relevant ÉLAN MODE entity is registered. Consumers keep the benefit of any mandatory consumer protection rules that apply in their country of residence.",
      "If a dispute arises, we encourage you to contact us first so that we can try to resolve it informally.",
    ],
  },
  {
    id: "severability",
    title: "11. Severability",
    body: [
      "If any part of these terms is found to be unenforceable, the remaining provisions continue in full effect.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact us",
    body: [
      `For questions about these terms, email ${siteConfig.contactEmail} or use our contact form.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-14 flex flex-col gap-4 border-b border-stone pb-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">Legal</p>
          <h1 className="font-serif text-5xl md:text-6xl">Terms & Conditions</h1>
          <p className="text-sm text-muted">Last updated: {lastUpdated}</p>
        </header>

        <nav aria-label="On this page" className="mb-14 border border-stone bg-beige p-6">
          <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.2em]">Contents</p>
          <ol className="flex flex-col gap-2 text-sm text-muted">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="transition-colors hover:text-ink">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="flex flex-col gap-12">
          {sections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-heading`}>
              <h2 id={`${section.id}-heading`} className="mb-4 font-serif text-2xl md:text-3xl">
                {section.title}
              </h2>
              <div className="flex flex-col gap-4 text-base leading-relaxed text-muted">
                {section.body.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <footer className="mt-16 border-t border-stone pt-8 text-sm text-muted">
          <p>
            See also our{" "}
            <Link href="/privacy" className="text-ink underline underline-offset-4">
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link href="/shipping-returns" className="text-ink underline underline-offset-4">
              Shipping & Returns
            </Link>
            .
          </p>
        </footer>
      </div>
    </Container>
  );
}