export const CATEGORIES = [
  "dresses",
  "tops",
  "trousers",
  "outerwear",
  "accessories",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const SIZES = ["XS", "S", "M", "L", "XL"] as const;

export type Size = (typeof SIZES)[number];

export interface ProductColor {
  name: string;
  /** Hex value used to draw the colour swatch, e.g. "#1c1c1c" */
  hex: string;
}

export interface ProductImage {
  src: string;
  alt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: Category;
  /** Price in US dollars, whole or decimal amount (e.g. 480 or 479.5) */
  price: number;
  description: string;
  images: ProductImage[];
  sizes: Size[];
  colors: ProductColor[];
  isFeatured: boolean;
  isNewArrival: boolean;
}