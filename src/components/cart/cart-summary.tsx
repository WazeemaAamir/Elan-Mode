import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";
import { calculateSubtotal, qualifiesForFreeShipping } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types/cart";

interface CartSummaryProps {
  items: CartItem[];
}

export function CartSummary({ items }: CartSummaryProps) {
  const subtotal = calculateSubtotal(items);
  const hasFreeShipping = qualifiesForFreeShipping(subtotal);

  return (
    <section
      aria-labelledby="order-summary-heading"
      className="flex flex-col gap-6 bg-beige p-6 md:p-8"
    >
      <h2 id="order-summary-heading" className="font-serif text-2xl">
        Order Summary
      </h2>

      <dl className="flex flex-col gap-4 font-sans text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Shipping</dt>
          <dd>{hasFreeShipping ? "Complimentary" : "Calculated at checkout"}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Taxes</dt>
          <dd>Calculated at checkout</dd>
        </div>
      </dl>

      <div className="flex justify-between gap-4 border-t border-stone pt-4 font-sans">
        <span className="text-xs uppercase tracking-[0.18em]">Estimated total</span>
        <span className="tabular-nums">{formatPrice(subtotal)}</span>
      </div>

      <Link href="/checkout" className={buttonStyles({ variant: "primary", size: "lg", className: "w-full" })}>
        Proceed to Checkout
      </Link>

      <Link
        href="/shop"
        className={buttonStyles({ variant: "ghost", className: "self-center" })}
      >
        Continue Shopping
      </Link>

      {!hasFreeShipping && (
        <p className="text-center text-xs text-muted">
          Spend {formatPrice(300 - subtotal)} more for complimentary shipping.
        </p>
      )}
    </section>
  );
}
