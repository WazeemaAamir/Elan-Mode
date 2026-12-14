import type { Size } from "./product";

export interface CartItem {
  /** Unique key: product id + size + colour, so the same dress in two sizes is two lines */
  lineId: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: Size;
  colorName: string;
  quantity: number;
}