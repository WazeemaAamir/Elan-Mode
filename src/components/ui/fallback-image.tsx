"use client";

import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

type FallbackImageProps = Omit<ImageProps, "src" | "alt" | "fill" | "width" | "height"> & {
  /** Image address. An empty string shows the fallback panel. */
  src: string;
  /** Describes the photo. Pass "" for decorative images. */
  alt: string;
  className?: string;
};

/**
 * Fills its positioned parent (the parent must have `relative`).
 * Shows a branded panel if there is no address or the image fails to load.
 */
export function FallbackImage({
  src,
  alt,
  className,
  sizes = "100vw",
  priority,
  ...rest
}: FallbackImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn(
          "absolute inset-0 flex items-center justify-center bg-beige",
          className,
        )}
      >
        <span className="font-serif text-sm uppercase tracking-[0.3em] text-muted">
          ÉLAN MODE
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}