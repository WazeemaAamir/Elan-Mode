
"use client";

import { CartEmptyState } from "@/components/cart/cart-empty-state";
import { CartItemRow } from "@/components/cart/cart-item-row";
import { Container } from "@/components/ui/container";
import { useCart } from "@/hooks/use-cart";

export function CartView() {
  const {
    items,
    isReady,
    itemCount,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isReady) {
    return (
      <Container className="py-24">
        <p
          role="status"
          aria-live="polite"
          className="text-center text-sm text-muted"
        >
          Loading your bag…
        </p>
      </Container>
    );
  }

  if (items.length === 0) {
    return (
      <Container>
        <CartEmptyState />
      </Container>
    );
  }

  return (
    <Container className="py-12 md:py-20">
      <header className="mb-10 flex flex-col gap-3 border-b border-stone pb-8">
        <h1 className="font-serif text-4xl md:text-5xl">
          Shopping Bag
        </h1>

        <p className="text-sm text-muted">
          {itemCount} {itemCount === 1 ? "piece" : "pieces"}
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
        <ul
          className="divide-y divide-stone"
          aria-label="Items in your bag"
        >
          {items.map((item) => (
            <CartItemRow
              key={item.lineId}
              item={item}
              onQuantityChange={updateQuantity}
              onRemove={removeItem}
            />
          ))}
        </ul>
      </div>
    </Container>
  );
}
