import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Shipping & Returns",
  description: `Shipping times, complimentary delivery and returns for ${siteConfig.name} orders to the United States, United Kingdom, United Arab Emirates and Canada.`,
  alternates: { canonical: "/shipping-returns" },
};

const shippingRows = [
  { region: "United States", standard: "3 to 5 business days", express: "1 to 2 business days" },
  { region: "Canada", standard: "5 to 8 business days", express: "2 to 4 business days" },
  { region: "United Kingdom", standard: "4 to 7 business days", express: "2 to 3 business days" },
  { region: "United Arab Emirates", standard: "5 to 9 business days", express: "3 to 5 business days" },
];

const sections = [
  {
    id: "shipping",
    title: "1. Shipping",
    body: [
      `Orders over ${formatPrice(FREE_SHIPPING_THRESHOLD)} ship complimentary to the United States, United Kingdom, United Arab Emirates and Canada, using standard delivery. Orders below this amount are charged a shipping fee calculated at checkout.`,
      "Orders are dispatched within one to two business days. Delivery times begin from dispatch and are estimates, not guarantees. Public holidays and carrier delays may extend them.",
      "Duties, import taxes and customs fees may apply to international orders. These are payable by the customer on delivery unless stated otherwise at checkout.",
    ],
  },
  {
    id: "tracking",
    title: "2. Tracking your order",
    body: [
      "Once your order has been dispatched, we will email a tracking link to the address you provided at checkout. Please check your spam folder if you do not see it within two business days.",
    ],
  },
  {
    id: "returns-policy",
    title: "3. Returns policy",
    body: [
      "We accept returns within 30 days of delivery. Items must be unworn, unwashed and in their original condition, with all tags attached and in the original packaging.",
      "Final sale items, and items marked as made-to-measure, cannot be returned. Intimate and swimwear items cannot be returned for hygiene reasons unless they arrive faulty.",
    ],
  },
  {
    id: "how-to-return",
    title: "4. How to return an item",
    body: [
      `Email ${siteConfig.contactEmail} with your order number and the item you wish to return. Our client care team will send you a return authorisation and instructions within two business days.`,
      "Please keep the original packaging and include the packing slip. Return shipping is the customer's responsibility unless the item arrived faulty or incorrect, in which case we will provide a prepaid label.",
    ],
  },
  {
    id: "refunds",
    title: "5. Refunds",
    body: [
      "Once your return is received and inspected, we will issue a refund to your original payment method within five to ten business days. Your bank or card provider may take additional time to show the credit.",
      "Original shipping fees are non-refundable, except where the return is due to our error or a faulty item.",
    ],
  },
  {
    id: "exchanges",
    title: "6. Exchanges",
    body: [
      "If you would like a different size or colour, please return the original item under the returns policy and place a new order. This ensures your replacement is dispatched as quickly as possible.",
    ],
  },
  {
    id: "damaged-or-incorrect",
    title: "7. Damaged or incorrect items",
    body: [
      `If your order arrives damaged or is not what you ordered, please contact us within 48 hours of delivery at ${siteConfig.contactEmail}, with photographs of the item and packaging. We will arrange a replacement or refund at no cost to you.`,
    ],
  },
];

export default function ShippingReturnsPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl">
        <header className="mb-14 flex flex-col gap-4 border-b border-stone pb-10">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">Client Care</p>
          <h1 className="font-serif text-5xl md:text-6xl">Shipping & Returns</h1>
          <p className="text-base leading-relaxed text-muted">
            Complimentary delivery and a simple returns process, so you can shop with confidence.
          </p>
        </header>

        <nav aria-label="On this page" className="mb-14 border border-stone bg-beige p-6">
          <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.2em]">Contents</p>
          <ol className="flex flex-col gap-2 text-sm text-muted">
            <li>
              <a href="#delivery-times" className="transition-colors hover:text-ink">
                Estimated delivery times
              </a>
            </li>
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
          <section id="delivery-times" aria-labelledby="delivery-times-heading">
            <h2 id="delivery-times-heading" className="mb-4 font-serif text-2xl md:text-3xl">
              Estimated delivery times
            </h2>
            <p className="mb-6 text-base leading-relaxed text-muted">
              Times below are business days from dispatch. Orders are dispatched within one to two
              business days of purchase.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] border-collapse text-left text-sm">
                <caption className="sr-only">Estimated delivery times by region</caption>
                <thead>
                  <tr className="border-b border-ink">
                    <th scope="col" className="py-3 pr-4 font-sans text-[11px] font-medium uppercase tracking-[0.18em]">
                      Region
                    </th>
                    <th scope="col" className="py-3 pr-4 font-sans text-[11px] font-medium uppercase tracking-[0.18em]">
                      Standard
                    </th>
                    <th scope="col" className="py-3 font-sans text-[11px] font-medium uppercase tracking-[0.18em]">
                      Express
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {shippingRows.map((row) => (
                    <tr key={row.region} className="border-b border-stone">
                      <th scope="row" className="py-4 pr-4 font-normal text-ink">
                        {row.region}
                      </th>
                      <td className="py-4 pr-4 text-muted">{row.standard}</td>
                      <td className="py-4 text-muted">{row.express}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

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
            Questions about an order?{" "}
            <Link href="/contact" className="text-ink underline underline-offset-4">
              Contact our client care team
            </Link>
            .
          </p>
        </footer>
      </div>
    </Container>
  );
}