"use client";

import { useSyncExternalStore } from "react";
import { MAX_QUANTITY, calculateItemCount, calculateSubtotal } from "@/lib/cart";
import type { CartItem } from "@/types/cart";
import type { Size } from "@/types/product";

const STORAGE_KEY = "elan-mode-cart-v1";

interface CartState {
  items: CartItem[];
  /** False until the saved bag has been read from localStorage in the browser. */
  isReady: boolean;
}

/** What a product page passes when the customer clicks "Add to Bag". */
export interface AddToCartInput {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: Size;
  colorName: string;
  quantity?: number;
}

const initialState: CartState = { items: [], isReady: false };

// The single shared store. Every component that calls useCart() reads this object.
let state: CartState = initialState;
const listeners = new Set<() => void>();

function createLineId(productId: string, size: Size, colorName: string): string {
  const normalisedColour = colorName.trim().toLowerCase().replace(/\s+/g, "-");
  return `${productId}__${size}__${normalisedColour}`;
}

function clampQuantity(quantity: number): number {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.floor(quantity)));
}

/** Checks saved data before trusting it, because localStorage can be edited by hand. */
function isValidItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.lineId === "string" &&
    typeof item.productId === "string" &&
    typeof item.slug === "string" &&
    typeof item.name === "string" &&
    typeof item.price === "number" &&
    typeof item.image === "string" &&
    typeof item.size === "string" &&
    typeof item.colorName === "string" &&
    typeof item.quantity === "number"
  );
}

function readFromStorage(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(isValidItem)
      .map((item) => ({ ...item, quantity: clampQuantity(item.quantity) }));
  } catch {
    // Corrupted data, or storage blocked (for example in some private browsing modes).
    return [];
  }
}

function writeToStorage(items: CartItem[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage is full or blocked. The bag still works for this visit.
  }
}

function setState(next: CartState) {
  state = next;
  listeners.forEach((listener) => listener());
}

/** Saves the new bag to localStorage and tells every component about it. */
function commit(items: CartItem[]) {
  writeToStorage(items);
  setState({ items, isReady: true });
}

function handleStorageEvent(event: StorageEvent) {
  // Keeps the bag in sync when the customer changes it in another tab.
  if (event.key === STORAGE_KEY) {
    setState({ items: readFromStorage(), isReady: true });
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", handleStorageEvent);

  // Load the saved bag once, the first time a component subscribes in the browser.
  if (!state.isReady) {
    setState({ items: readFromStorage(), isReady: true });
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      window.removeEventListener("storage", handleStorageEvent);
    }
  };
}

function getSnapshot(): CartState {
  return state;
}

function getServerSnapshot(): CartState {
  return initialState;
}

function addItem(input: AddToCartInput) {
  const quantity = clampQuantity(input.quantity ?? 1);
  const lineId = createLineId(input.productId, input.size, input.colorName);
  const existing = state.items.find((item) => item.lineId === lineId);

  const items = existing
    ? state.items.map((item) =>
        item.lineId === lineId
          ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
          : item,
      )
    : [
        ...state.items,
        {
          lineId,
          productId: input.productId,
          slug: input.slug,
          name: input.name,
          price: input.price,
          image: input.image,
          size: input.size,
          colorName: input.colorName,
          quantity,
        },
      ];

  commit(items);
}

function updateQuantity(lineId: string, quantity: number) {
  if (!Number.isFinite(quantity)) return;

  if (quantity < 1) {
    removeItem(lineId);
    return;
  }

  const nextQuantity = clampQuantity(quantity);
  commit(
    state.items.map((item) =>
      item.lineId === lineId ? { ...item, quantity: nextQuantity } : item,
    ),
  );
}

function removeItem(lineId: string) {
  commit(state.items.filter((item) => item.lineId !== lineId));
}

function clearCart() {
  commit([]);
}

/**
 * Shared shopping bag. Any client component can call this hook.
 *
 * - items, itemCount and subtotal update automatically.
 * - isReady is false on the first render, so pages can avoid flashing "empty bag".
 */
export function useCart() {
  const { items, isReady } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    items,
    isReady,
    itemCount: calculateItemCount(items),
    subtotal: calculateSubtotal(items),
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}