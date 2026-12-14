"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { MAX_QUANTITY } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { CartItem } from "@/types/cart";

interface CartItemRowProps {
  item: CartItem;
  onQuantityChange: (lineId: string, quantity: number) => void;
  onRemove: (lineId: string) => void;
}

export function CartItemRow({ item, onQuantityChange, onRemove }: CartItemRowProps) {
  const productHref = `/product/${item.slug}`;
  const lineTotal = Math.round(item.price * item.quantity * 100) / 100;
  const canDecrease = item.quantity > 1;
  const canIncrease = item.quantity < MAX_QUANTITY;

  return (
    <li className="flex gap-5 py-6">
      {/* Image link is hidden from assistive technology; the name link below is the accessible one. */}
      <Link
        href={productHref}
        tabIndex={-1}
        aria-hidden="true"
        className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden bg-beige md:w-32"
      >
        <Image src={item.image} alt="" fill unoptimized sizes="128px" className="object-cover" />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-xl leading-tight">
              <Link href={productHref} className="hover:opacity-70">
                {item.name}
              </Link>
            </h3>
            <p className="text-sm text-muted">
              Size {item.size} · {item.colorName}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onRemove(item.lineId)}
            aria-label={`Remove ${item.name} from bag`}
            className="-mr-2 -mt-2 p-2 text-muted transition-colors hover:text-ink"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center border border-stone" role="group" aria-label="Quantity">
            <button
              type="button"
              onClick={() => onQuantityChange(item.lineId, item.quantity - 1)}
              disabled={!canDecrease}
              aria-label={`Decrease quantity of ${item.name}`}
              className="flex h-10 w-10 items-center justify-center transition-opacity disabled:opacity-30"
            >
              <Minus size={14} strokeWidth={1.5} />
            </button>
            <span className="w-10 text-center font-sans text-sm tabular-nums" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onQuantityChange(item.lineId, item.quantity + 1)}
              disabled={!canIncrease}
              aria-label={`Increase quantity of ${item.name}`}
              className="flex h-10 w-10 items-center justify-center transition-opacity disabled:opacity-30"
            >
              <Plus size={14} strokeWidth={1.5} />
            </button>
          </div>

          <div className="text-right">
            <p className="font-sans text-sm">{formatPrice(lineTotal)}</p>
            {item.quantity > 1 && (
              <p className="text-xs text-muted">{formatPrice(item.price)} each</p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}