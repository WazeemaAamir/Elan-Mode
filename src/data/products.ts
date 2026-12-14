
import type { Product } from "@/types/product";
import { photos } from "@/data/photos";
import { photoUrl } from "@/lib/images";

const placeholder = "/images/placeholder.svg";

/**
 * Fictional product catalogue. Prices are in US dollars.
 * Product images are stored in public/images/.
 */
export const products: Product[] = [
  {
    id: "p-001",
    slug: "lumiere-silk-slip-dress",
    name: "Lumière Silk Slip Dress",
    category: "dresses",
    price: 480,
    description:
      "A bias-cut slip dress in fluid silk with fine straps and a softly draped neckline. Designed to be worn alone or layered beneath a tailored jacket.",
    images: [
      { src: "/images/Lumière Silk Slip Dress.jpg", alt: "Lumière Silk Slip Dress in Black, front view" },
      { src: "/images/Lumière Silk Slip Dress.jpg", alt: "Lumière Silk Slip Dress in Black, back view" },
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Black", hex: "#141414" },
      { name: "Champagne", hex: "#E8DCC4" },
    ],
    isFeatured: true,
    isNewArrival: true,
  },
  {
    id: "p-002",
    slug: "orla-wool-midi-dress",
    name: "Orla Wool Midi Dress",
    category: "dresses",
    price: 620,
    description:
      "A midi dress in a soft wool blend with a structured waist and long sleeves. Lined throughout for a clean drape.",
    images: [
      { src: "/images/Orla Wool Midi Dress.jpg", alt: "Orla Wool Midi Dress in Camel, front view" },
      { src: "/images/Orla Wool Midi Dress.jpg", alt: "Orla Wool Midi Dress in Camel, detail view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#C19A6B" },
      { name: "Ink", hex: "#141414" },
    ],
    isFeatured: false,
    isNewArrival: true,
  },
  {
    id: "p-003",
    slug: "vesper-linen-shift-dress",
    name: "Vesper Linen Shift Dress",
    category: "dresses",
    price: 340,
    description:
      "A relaxed shift dress in washed European linen with a straight hem and concealed side pockets.",
    images: [
      { src: "/images/Vesper Linen Shift Dress.jpg", alt: "Vesper Linen Shift Dress in Sand, front view" },
      { src: "/images/Vesper Linen Shift Dress.jpg", alt: "Vesper Linen Shift Dress in Sand, back view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Sand", hex: "#D9CFBF" }],
    isFeatured: true,
    isNewArrival: false,
  },
  {
    id: "p-004",
    slug: "marlow-cashmere-crewneck",
    name: "Marlow Cashmere Crewneck",
    category: "tops",
    price: 390,
    description:
      "A fine-gauge crewneck knitted from pure cashmere, with ribbed cuffs and a clean, close fit.",
    images: [
      { src: "/images/Marlow Cashmere Crewneck.jpg", alt: "Marlow Cashmere Crewneck in Oatmeal, front view" },
      { src: "/images/Marlow Cashmere Crewneck.jpg", alt: "Marlow Cashmere Crewneck in Oatmeal, detail view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Oatmeal", hex: "#D9CFBF" },
      { name: "Black", hex: "#141414" },
    ],
    isFeatured: true,
    isNewArrival: false,
  },
  {
    id: "p-005",
    slug: "ines-silk-blouse",
    name: "Ines Silk Blouse",
    category: "tops",
    price: 320,
    description:
      "A silk blouse with a soft relaxed fit, mother-of-pearl buttons and a subtle sheen.",
    images: [
      { src:"/images/Ines Silk Blouse.jpg", alt: "Ines Silk Blouse in Ivory, front view" },
      { src: "/images/Ines Silk Blouse.jpg", alt: "Ines Silk Blouse in Ivory, back view" },
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Ivory", hex: "#F2EDE4" },
      { name: "Ink", hex: "#141414" },
    ],
    isFeatured: false,
    isNewArrival: true,
  },
  {
    id: "p-006",
    slug: "atelier-ribbed-tank",
    name: "Atelier Ribbed Tank",
    category: "tops",
    price: 180,
    description: "A close-fitting tank in organic cotton rib, designed as an everyday layer.",
    images: [
      { src: "/images/Atelier Ribbed Tank.jpg", alt: "Atelier Ribbed Tank in Black, front view" },
      { src: "/images/Atelier Ribbed Tank.jpg", alt: "Atelier Ribbed Tank in Black, back view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Black", hex: "#141414" },
      { name: "Stone", hex: "#B9AE9C" },
    ],
    isFeatured: false,
    isNewArrival: false,
  },
  {
    id: "p-007",
    slug: "halden-tailored-trousers",
    name: "Halden Tailored Trousers",
    category: "trousers",
    price: 420,
    description:
      "High-rise tailored trousers in a crisp wool twill, with a straight leg and a flat front.",
    images: [
      { src: "/images/Halden Tailored Trousers.jpg", alt: "Halden Tailored Trousers in Charcoal, front view" },
      { src: "/images/Halden Tailored Trousers.jpg", alt: "Halden Tailored Trousers in Charcoal, side view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Charcoal", hex: "#3A3A3A" },
      { name: "Black", hex: "#141414" },
    ],
    isFeatured: true,
    isNewArrival: false,
  },
  {
    id: "p-008",
    slug: "sable-wide-leg-trousers",
    name: "Sable Wide-Leg Trousers",
    category: "trousers",
    price: 360,
    description:
      "Fluid wide-leg trousers in a lightweight crepe with an elasticated back waist for comfort.",
    images: [
      { src: "/images/Sable Wide-Leg Trousers.jpg", alt: "Sable Wide-Leg Trousers in Camel, front view" },
      { src: "/images/Sable Wide-Leg Trousers.jpg", alt: "Sable Wide-Leg Trousers in Camel, side view" },
    ],
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Camel", hex: "#C19A6B" },
      { name: "Ink", hex: "#141414" },
    ],
    isFeatured: false,
    isNewArrival: true,
  },
  {
    id: "p-009",
    slug: "aurel-wool-coat",
    name: "Aurel Wool Coat",
    category: "outerwear",
    price: 1290,
    description:
      "A single-breasted wool coat with a notched lapel, horn buttons and a fully lined interior.",
    images: [
      { src: "/images/Aurel Wool Coat.jpg", alt: "Aurel Wool Coat in Camel, front view" },
      { src: "/images/Aurel Wool Coat.jpg", alt: "Aurel Wool Coat in Camel, back view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Camel", hex: "#C19A6B" },
      { name: "Black", hex: "#141414" },
    ],
    isFeatured: true,
    isNewArrival: false,
  },
  {
    id: "p-010",
    slug: "noir-double-breasted-trench",
    name: "Noir Double-Breasted Trench",
    category: "outerwear",
    price: 1150,
    description:
      "A water-resistant cotton trench with a double-breasted front, belted waist and storm flap.",
    images: [
      { src: "/images/Noir Double-Breasted Trench.jpg", alt: "Noir Double-Breasted Trench in Stone, front view" },
      { src: "/images/Noir Double-Breasted Trench.jpg", alt: "Noir Double-Breasted Trench in Stone, back view" },
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Stone", hex: "#B9AE9C" },
      { name: "Black", hex: "#141414" },
    ],
    isFeatured: false,
    isNewArrival: true,
  },
  {
    id: "p-011",
    slug: "hollis-leather-belt",
    name: "Hollis Leather Belt",
    category: "accessories",
    price: 260,
    description:
      "A belt in full-grain Italian leather with a brushed brass buckle. Sized by waist measurement.",
    images: [
      { src: "/images/Hollis Leather Belt.jpg", alt: "Hollis Leather Belt in Black, front view" },
      { src: "/images/Hollis Leather Belt.jpg", alt: "Hollis Leather Belt in Black, buckle detail" },
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Black", hex: "#141414" },
      { name: "Cognac", hex: "#8B5A2B" },
    ],
    isFeatured: true,
    isNewArrival: false,
  },
  {
    id: "p-012",
    slug: "calder-leather-gloves",
    name: "Calder Leather Gloves",
    category: "accessories",
    price: 210,
    description:
      "Unlined lambskin gloves with a soft hand feel and tonal stitching. Sized by hand measurement.",
    images: [
      { src: "/images/Calder Leather Gloves.jpg", alt: "Calder Leather Gloves in Tan, front view" },
      { src: "/images/Calder Leather Gloves.jpg", alt: "Calder Leather Gloves in Tan, back view" },
    ],
    sizes: ["S", "M", "L"],
    colors: [
      { name: "Tan", hex: "#B08A5E" },
      { name: "Black", hex: "#141414" },
    ],
    isFeatured: false,
    isNewArrival: true,
  },
];

/* ---------- Helper functions ---------- */

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: Product["category"]): Product[] {
  return products.filter((product) => product.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((product) => product.isFeatured);
}

export function getNewArrivals(): Product[] {
  return products.filter((product) => product.isNewArrival);
}

/**
 * Other pieces in the same category, excluding the current product.
 * Falls back to the rest of the catalogue if the category has too few items.
 */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = products.filter(
    (item) => item.category === product.category && item.id !== product.id,
  );
  const others = products.filter(
    (item) => item.category !== product.category && item.id !== product.id,
  );
  return [...sameCategory, ...others].slice(0, limit);
}
