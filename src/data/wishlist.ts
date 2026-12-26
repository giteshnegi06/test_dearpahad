"use client";

import { useSyncExternalStore } from "react";
import { products } from "./products";

const storageKey = "dearpahad-wishlist";
const listeners = new Set<() => void>();
/** Slugs of the saved products, newest first. Stays null until the saved list is read. */
let slugs: string[] | null = null;

/** The saved list may be damaged, or hold products that are no longer sold. */
function readSaved(): string[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(saved)) return [];
    return [...new Set<string>(saved)].filter((saved) =>
      products.some(({ slug }) => slug === saved),
    );
  } catch {
    return [];
  }
}

const getSlugs = () => (slugs ??= readSaved());

function subscribe(listener: () => void) {
  // Fires when the list changes in another tab.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== storageKey && event.key !== null) return;
    slugs = null;
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Saves the product, or takes it off the list if it was on it. */
export function toggleWish(slug: string) {
  const current = getSlugs();
  slugs = current.includes(slug)
    ? current.filter((other) => other !== slug)
    : [slug, ...current];
  try {
    localStorage.setItem(storageKey, JSON.stringify(slugs));
  } catch {
    // Storage can be blocked or full. The list then lasts until the page is closed.
  }
  listeners.forEach((listener) => listener());
}

/** Null on the server and until the page has loaded in the browser. */
export const useWishlist = () =>
  useSyncExternalStore(subscribe, getSlugs, () => null);
