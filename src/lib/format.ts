const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

/** Formats a number as US dollars, e.g. 480 -> "$480" */
export function formatPrice(amount: number): string {
  return usdFormatter.format(amount);
}