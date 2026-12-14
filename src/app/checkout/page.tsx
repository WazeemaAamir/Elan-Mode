"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CheckoutForm } from "@/components/checkout/checkout-form";
import { DemoNotice } from "@/components/checkout/demo-notice";
import { OrderConfirmation } from "@/components/checkout/order-confirmation";
import { buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { useCart } from "@/hooks/use-cart";
import { FREE_SHIPPING_THRESHOLD, calculateSubtotal, qualifiesForFreeShipping } from "@/lib/cart";
import type { CheckoutValues } from "@/lib/checkout-schema";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types/cart";

interface PlacedOrder {
  orderNumber: string;
  email: string;
}

/** Demo order number, e.g. "EM-LK3J9X-4821". Stage 7 replaces this with a database ID. */
function createOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const suffix = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  return `EM-${stamp}-${suffix}`;
}

function OrderSummary({ items }: { items: CartItem[] }) {
  const subtotal = calculateSubtotal(items);
  const hasFreeShipping = qualifiesForFreeShipping(subtotal);

  return (
    <section
      aria-labelledby="checkout-summary-heading"
      className="flex flex-col gap-6 bg-beige p-6 md:p-8"
    >
      <h2 id="checkout-summary-heading" className="font-serif text-2xl">
        Order Summary
      </h2>

      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.lineId} className="flex gap-4">
            <div className="relative aspect-[4/5] w-16 shrink-0 overflow-hidden bg-stone">
              <Image src={item.image} alt="" fill unoptimized sizes="64px" className="object-cover" />
            </div>
            <div className="flex flex-1 justify-between gap-4 text-sm">
              <div className="flex flex-col gap-1">
                <p className="font-serif text-base leading-tight">{item.name}</p>
                <p className="text-muted">
                  Size {item.size} · {item.colorName} · Qty {item.quantity}
                </p>
              </div>
              <p className="tabular-nums">
                {formatPrice(Math.round(item.price * item.quantity * 100) / 100)}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <dl className="flex flex-col gap-3 border-t border-stone pt-6 font-sans text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Subtotal</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-muted">Shipping</dt>
          <dd>{hasFreeShipping ? "Complimentary" : "Calculated after order"}</dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone pt-4">
          <dt className="text-xs uppercase tracking-[0.18em]">Estimated total</dt>
          <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
        </div>
      </dl>

      {!hasFreeShipping && (
        <p className="text-xs text-muted">
          Spend {formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)} more for complimentary shipping.
        </p>
      )}
    </section>
  );
}

export function CheckoutView() {
  const { items, isReady, clearCart } = useCart();
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);

  async function handlePlaceOrder(values: CheckoutValues) {
    if (items.length === 0) {
      throw new Error("Your bag is empty. Add a piece before placing an order.");
    }

    // Simulated delay standing in for a server request. Stage 7 replaces this
    // with a server action that validates the same schema and saves the order.
    await new Promise((resolve) => setTimeout(resolve, 900));

    setPlacedOrder({ orderNumber: createOrderNumber(), email: values.email });
    clearCart();
  }

  // Wait for the saved bag to load in the browser before deciding what to show.
  if (!isReady) {
    return (
      <Container className="py-24">
        <p role="status" aria-live="polite" className="text-center text-sm text-muted">
          Preparing checkout…
        </p>
      </Container>
    );
  }

  if (placedOrder) {
    return <OrderConfirmation orderNumber={placedOrder.orderNumber} email={placedOrder.email} />;
  }

  if (items.length === 0) {
    return (
      <Container className="flex flex-col items-center gap-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Your bag is empty</h1>
        <p className="max-w-sm text-sm text-muted">
          Add a piece to your bag before continuing to checkout.
        </p>
        <Link href="/shop" className={buttonStyles({ variant: "primary", size: "lg" })}>
          Explore the Collection
        </Link>
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-20">
      <header className="mb-10 flex flex-col gap-6 border-b border-stone pb-8">
        <h1 className="font-serif text-4xl md:text-5xl">Checkout</h1>
        <DemoNotice />
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
        <CheckoutForm onSubmit={handlePlaceOrder} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <OrderSummary items={items} />
        </div>
      </div>
    </Container>
  );
}