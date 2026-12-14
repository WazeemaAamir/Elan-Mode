import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

interface OrderConfirmationProps {
  orderNumber: string;
  email: string;
}

export function OrderConfirmation({ orderNumber, email }: OrderConfirmationProps) {
  return (
    <section
      aria-labelledby="confirmation-heading"
      className="mx-auto flex max-w-xl flex-col items-center gap-6 py-24 text-center"
    >
      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-muted">
        Demo order confirmed
      </p>
      <h1 id="confirmation-heading" className="font-serif text-4xl">
        Thank you for your order
      </h1>
      <p className="text-sm text-muted">
        Your order number is <span className="font-medium text-ink">{orderNumber}</span>. A
        confirmation would be sent to <span className="text-ink">{email}</span> on a live store.
      </p>
      <Link href="/shop" className={buttonStyles({ variant: "secondary", size: "lg" })}>
        Continue Shopping
      </Link>
    </section>
  );
}