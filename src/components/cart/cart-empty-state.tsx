import Link from "next/link";
import { buttonStyles } from "@/components/ui/button";

export function CartEmptyState() {
  return (
    <div className="flex flex-col items-center gap-6 py-24 text-center">
      <h2 className="font-serif text-3xl">Your bag is empty</h2>
      <p className="max-w-sm text-sm text-muted">
        Pieces you add to your bag will appear here, so you can review them before checkout.
      </p>
      <Link href="/shop" className={buttonStyles({ variant: "primary", size: "lg" })}>
        Explore the Collection
      </Link>
    </div>
  );
}