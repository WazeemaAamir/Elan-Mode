import type { CartItem } from "@/types/cart";

/** Maximum quantity a customer can order of one item in one line. */
export const MAX_QUANTITY = 10;

/** Orders at or above this subtotal (USD) ship free. Matches the announcement bar. */
export const FREE_SHIPPING_THRESHOLD = 300;

/** Adds up line totals and rounds to cents, so floating-point errors don't show. */
export function calculateSubtotal(items: CartItem[]): number {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  return Math.round(total * 100) / 100;
}

/** Total number of pieces in the bag, e.g. two dresses and one scarf = 3. */
export function calculateItemCount(items: CartItem[]): number {
  return items.reduce((count, item) => count + item.quantity, 0);
}

/** True when the subtotal qualifies for complimentary shipping. */
export function qualifiesForFreeShipping(subtotal: number): boolean {
  return subtotal >= FREE_SHIPPING_THRESHOLD;
}