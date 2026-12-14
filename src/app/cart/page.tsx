
import type { Metadata } from "next";
import { CartView } from "@/app/cart/cart-view";

export const metadata: Metadata = {
  title: "Shopping Bag",
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return <CartView />;
}
