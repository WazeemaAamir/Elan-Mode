import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy" },
};

const lastUpdated = "1 December 2026";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information we collect",
    body: [
      "We collect information you give us directly, such as your name, email address, phone number, shipping and billing address, and the content of any messages you send through our contact form.",
      "When you use the website, we also collect technical information such as your browser type, device, pages visited and approximate location derived from your IP address.",
      "We store your shopping bag in your browser's local storage so that it remains available between visits. You can clear it at any time by emptying your bag or clearing your browser data.",
    ],
  },
  {
    id: "how-we-use-information",
    title: "2. How we use your information",
    body: [
      "We use your information to process and deliver orders, respond to enquiries, provide customer support and send order-related messages.",
      "With your consent, we may send newsletters about new arrivals and private previews. You can withdraw consent at any time using the unsubscribe link in any email.",
      "We use aggregated, non-identifying analytics to understand how the website is used and to improve it.",
    ],
  },
  {
    id: "legal-bases",
    title: "3. Legal bases for processing",
    body: [
      "For visitors in the United Kingdom and the European Economic Area, we rely on performance of a contract (to fulfil orders), legitimate interests (to run and improve our store), consent (for marketing) and legal obligation (for tax and accounting records).",
    ],
  },
  {
    id: "sharing",
    title: "4. How we share information",
    body: [
      "We do not sell your personal information. We share it only with service providers who help us run the store, such as hosting, email delivery and shipping partners, and only to the extent needed for them to perform those services.",
      "We may disclose information where required by law or to protect the rights and safety of our customers and the business.",
    ],
  },
  {
    id: "international-transfers",
    title: "5. International transfers",
    body: [
      "We serve customers in the United States, the United Kingdom, the United Arab Emirates and Canada. Your information may be processed in countries other than your own. Where required, we use safeguards recognised under applicable law.",
    ],
  },
  {
    id: "retention",
    title: "6. How long we keep information",
    body: [
      "We keep order records for as long as required for accounting and tax purposes. Enquiry and marketing records are kept only for as long as they remain necessary for the purpose they were collected for.",
    ],
  },
  {
    id: "your-rights",
    title: "7. Your rights",
    body: [
      "Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal information, to object to certain processing, and to receive a copy of your data in a portable format.",
      "To exercise these rights, contact us using the details below. We will respond within the time required by applicable law. You also have the right to complain to your local data protection authority.",
    ],
  },
  {
    id: "security",
    title: "8. Security",
    body: [
      "We use industry-standard measures to protect your information, including encrypted connections (HTTPS) and access controls. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.",
    ],
  },
  {
    id: "cookies",
    title: "9. Cookies and similar technologies",
    body: [
      "We use only the storage needed to make the website work, such as remembering your bag. Where we use analytics or marketing technologies, we will ask for your consent where the law requires it.",
    ],
  },
  {
    id: "children",
    title: "10. Children",
    body: [
      "Our services are not directed at children under 16, and we do not knowingly collect their personal information.",
    ],
  },
  {
    id: "changes",
    title: "11. Changes to this policy",
    body: [
      "We may update this policy from time to time. The date at the top of this page shows when it was last revised. Material changes will be highlighted on the website.",
    ],
  },
  {
    id: "contact",
    title: "12. Contact us",
    body: [
      `For questions about this policy or your personal information, email ${siteConfig.contactEmail} or use our contact form.`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-14 flex flex-col gap-4 border-b border-stone pb-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">Legal</p>
          <h1 className="font-serif text-5xl md:text-6xl">Privacy Policy</h1>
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
            <Link href="/terms" className="text-ink underline underline-offset-4">
              Terms & Conditions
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