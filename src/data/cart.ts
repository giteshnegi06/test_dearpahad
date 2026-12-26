"use client";

import { useSyncExternalStore } from "react";
import { type Product, type ProductSize, products } from "./products";

/** One product in one size. Another size of it is an item of its own. */
type CartItem = { slug: string; size: string; quantity: number };
export type CartLine = {
  product: Product;
  size: ProductSize;
  quantity: number;
};

/** Most packs of one size in a cart. */
export const maxQuantity = 10;

const storageKey = "dearpahad-cart";
const noItems: CartItem[] = [];
const listeners = new Set<() => void>();
/** Oldest first. Stays null until the saved cart is read. */
let items: CartItem[] | null = null;

const clamp = (quantity: number) =>
  Math.min(Math.max(Math.trunc(quantity), 1), maxQuantity);

const isSame = (item: CartItem, slug: string, size: string) =>
  item.slug === slug && item.size === size;

/** The saved cart may be damaged, or hold products and sizes that are no longer sold. */
function readSaved(): CartItem[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(saved)) return noItems;
    const found: CartItem[] = [];
    for (const item of saved) {
      const product = products.find(({ slug }) => slug === item?.slug);
      if (!product || !Number.isFinite(item.quantity)) continue;
      // Carts saved before there were sizes hold the first one.
      const size = item.size ?? product.sizes[0].label;
      if (
        product.sizes.some(({ label }) => label === size) &&
        !found.some((other) => isSame(other, product.slug, size))
      )
        found.push({
          slug: product.slug,
          size,
          quantity: clamp(item.quantity),
        });
    }
    return found;
  } catch {
    return noItems;
  }
}

const getItems = () => (items ??= readSaved());

function save(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    // Storage can be blocked or full. The cart then lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  // Fires when the cart changes in another tab.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey && event.key !== null) return;
    items = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Returns false when the cart already holds as many packs of this size as one may buy. */
export function addToCart(slug: string, size: string, quantity = 1) {
  const current = getItems();
  const before = current.find((item) => isSame(item, slug, size))?.quantity;
  if (before === maxQuantity) return false;
  save(
    before !== undefined
      ? current.map((item) =>
          isSame(item, slug, size)
            ? { ...item, quantity: clamp(item.quantity + quantity) }
            : item,
        )
      : [...current, { slug, size, quantity: clamp(quantity) }],
  );
  return true;
}

export const setQuantity = (slug: string, size: string, quantity: number) =>
  save(
    getItems().map((item) =>
      isSame(item, slug, size) ? { ...item, quantity: clamp(quantity) } : item,
    ),
  );

export const removeFromCart = (slug: string, size: string) =>
  save(getItems().filter((item) => !isSame(item, slug, size)));

/** The cart is empty on the server and until the page has loaded in the browser. */
export function useCart() {
  const current = useSyncExternalStore(subscribe, getItems, () => noItems);
  const lines = current.flatMap((item): CartLine[] => {
    const product = products.find(({ slug }) => slug === item.slug);
    const size = product?.sizes.find(({ label }) => label === item.size);
    return product && size ? [{ product, size, quantity: item.quantity }] : [];
  });
  return {
    lines,
    count: lines.reduce((sum, { quantity }) => sum + quantity, 0),
    total: lines.reduce(
      (sum, { size, quantity }) => sum + size.price * quantity,
      0,
    ),
  };
}

/** The cart panel is one <dialog> in the root layout, so any button can open it. */
export const cartDialogId = "cart";

export function openCart() {
  const dialog = document.getElementById(cartDialogId);
  if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
}
