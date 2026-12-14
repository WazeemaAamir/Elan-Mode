export function DemoNotice() {
  return (
    <div
      role="note"
      className="border border-stone bg-beige px-5 py-4 text-sm text-muted"
    >
      <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink">
        Demo checkout
      </p>
      <p className="mt-2">
        This is a portfolio demonstration. No payment is taken and no order is
        placed with a real supplier. Please do not enter real card details.
      </p>
    </div>
  );
}