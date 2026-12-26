"use client";

import { useSyncExternalStore } from "react";
import type { Product, ProductSize } from "./products";

/**
 * The pack size the visitor picked for each product. Cards and the product page share it, so a size
 * chosen on a card is still chosen after opening the product. A page reload resets it.
 */
const chosen = new Map<string, string>();
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

export function useChosenSize({
  slug,
  sizes,
}: Product): [ProductSize, (label: string) => void] {
  const label = useSyncExternalStore(
    subscribe,
    () => chosen.get(slug),
    () => undefined,
  );
  const choose = (next: string) => {
    chosen.set(slug, next);
    listeners.forEach((listener) => listener());
  };
  return [sizes.find((size) => size.label === label) ?? sizes[0], choose];
}
