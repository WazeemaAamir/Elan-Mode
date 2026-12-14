"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/use-cart";
import { FREE_SHIPPING_THRESHOLD, MAX_QUANTITY } from "@/lib/cart";
import { cn } from "@/lib/cn";
import { formatPrice } from "@/lib/format";
import type { Product, ProductColor, Size } from "@/types/product";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const { addItem } = useCart();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<Size | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [sizeError, setSizeError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const currentImage = product.images[activeImage] ?? product.images[0];
  const heroImageSrc = product.images[0].src;

  // Any change to the options clears the old "added" message, so it never describes the wrong piece.
  function chooseColor(color: ProductColor) {
    setSelectedColor(color);
    setJustAdded(false);
  }

  function chooseSize(size: Size) {
    setSelectedSize(size);
    setSizeError(false);
    setJustAdded(false);
  }

  function changeQuantity(next: number) {
    setQuantity(Math.min(MAX_QUANTITY, Math.max(1, next)));
    setJustAdded(false);
  }

  function handleAddToBag() {
    if (!selectedSize) {
      setSizeError(true);
      setJustAdded(false);
      return;
    }

    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: heroImageSrc,
      size: selectedSize,
      colorName: selectedColor.name,
      quantity,
    });

    setSizeError(false);
    setJustAdded(true);
  }

  const categoryLabel = product.category.charAt(0).toUpperCase() + product.category.slice(1);

  return (
    <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      {/* Gallery */}
      <div className="flex flex-col gap-4">
        <div className="relative aspect-[4/5] overflow-hidden bg-beige">
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            priority
            unoptimized
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover"
          />
          {product.isNewArrival && (
            <div className="absolute left-4 top-4">
              <Badge variant="dark">New</Badge>
            </div>
          )}
        </div>

        {product.images.length > 1 && (
          <ul className="grid grid-cols-4 gap-3" aria-label="Product images">
            {product.images.map((image, index) => (
              <li key={`${image.src}-${index}`}>
                <button
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={cn(
                    "relative block aspect-[4/5] w-full overflow-hidden border bg-beige transition-colors",
                    activeImage === index ? "border-ink" : "border-transparent hover:border-stone",
                  )}
                >
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    unoptimized
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Product information */}
      <div className="flex flex-col gap-8 lg:sticky lg:top-28 lg:self-start">
        <header className="flex flex-col gap-4">
          <p className="font-sans text-[11px] uppercase tracking-[0.25em] text-muted">
            {categoryLabel}
          </p>
          <h1 className="font-serif text-4xl leading-tight md:text-5xl">{product.name}</h1>
          <p className="font-sans text-lg tabular-nums">{formatPrice(product.price)}</p>
        </header>

        <p className="text-base leading-relaxed text-muted">{product.description}</p>

        {/* Colour */}
        <fieldset className="flex flex-col gap-3">
          <legend className="font-sans text-[11px] uppercase tracking-[0.2em]">
            Colour <span className="normal-case tracking-normal text-muted">{selectedColor.name}</span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.colors.map((color) => {
              const isSelected = selectedColor.name === color.name;
              return (
                <button
                  key={color.name}
                  type="button"
                  onClick={() => chooseColor(color)}
                  aria-pressed={isSelected}
                  aria-label={color.name}
                  title={color.name}
                  className={cn(
                    "h-9 w-9 rounded-full border border-stone transition-shadow",
                    isSelected && "ring-1 ring-ink ring-offset-2 ring-offset-ivory",
                  )}
                  style={{ backgroundColor: color.hex }}
                />
              );
            })}
          </div>
        </fieldset>

        {/* Size */}
        <fieldset className="flex flex-col gap-3" aria-describedby={sizeError ? "size-error" : undefined}>
          <legend className="flex w-full items-center justify-between font-sans text-[11px] uppercase tracking-[0.2em]">
            <span>
              Size{" "}
              {selectedSize && (
                <span className="normal-case tracking-normal text-muted">{selectedSize}</span>
              )}
            </span>
          </legend>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => chooseSize(size)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex h-11 min-w-[56px] items-center justify-center border px-4 font-sans text-sm transition-colors",
                    isSelected
                      ? "border-ink bg-ink text-ivory"
                      : "border-stone text-ink hover:border-ink",
                  )}
                >
                  {size}
                </button>
              );
            })}
          </div>
          {sizeError && (
            <p id="size-error" role="alert" className="text-sm text-red-700">
              Please select a size to continue.
            </p>
          )}
        </fieldset>

        {/* Quantity */}
        <div className="flex flex-col gap-3">
          <span className="font-sans text-[11px] uppercase tracking-[0.2em]" id="quantity-label">
            Quantity
          </span>
          <div
            role="group"
            aria-labelledby="quantity-label"
            className="flex w-fit items-center border border-stone"
          >
            <button
              type="button"
              onClick={() => changeQuantity(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="flex h-11 w-11 items-center justify-center transition-opacity disabled:opacity-30"
            >
              −
            </button>
            <span className="w-12 text-center font-sans text-sm tabular-nums" aria-live="polite">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => changeQuantity(quantity + 1)}
              disabled={quantity >= MAX_QUANTITY}
              aria-label="Increase quantity"
              className="flex h-11 w-11 items-center justify-center transition-opacity disabled:opacity-30"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to bag */}
        <div className="flex flex-col gap-4">
          <Button variant="primary" size="lg" className="w-full" onClick={handleAddToBag}>
            Add to Bag
          </Button>

          <div aria-live="polite" className="min-h-5 text-sm">
            {justAdded && (
              <p className="text-ink">
                Added to your bag.{" "}
                <Link href="/cart" className="underline underline-offset-4">
                  View bag
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="flex flex-col divide-y divide-stone border-y border-stone text-sm">
          <details className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-[11px] uppercase tracking-[0.2em]">
              Details & Care
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <ul className="mt-4 flex flex-col gap-2 text-muted">
              <li>Available sizes: {product.sizes.join(", ")}</li>
              <li>Colours: {product.colors.map((color) => color.name).join(", ")}</li>
              <li>Please follow the care label on the garment.</li>
            </ul>
          </details>

          <details className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-sans text-[11px] uppercase tracking-[0.2em]">
              Shipping & Returns
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="mt-4 flex flex-col gap-2 text-muted">
              <p>
                Complimentary shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}.
              </p>
              <p>
                <Link href="/shipping-returns" className="text-ink underline underline-offset-4">
                  Read our full Shipping & Returns policy
                </Link>
                .
              </p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}