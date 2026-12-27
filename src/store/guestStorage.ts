import type { GuestData } from "./slices/guest";
import type { CartItem } from "./types";

const keys = { cart: "dearpahad-cart", wishlist: "dearpahad-wishlist" };
const maxQuantity = 10;

function read(key: string): unknown[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

const isItem = (item: unknown): item is CartItem => {
  const { slug, size, quantity } = (item ?? {}) as Partial<CartItem>;
  return (
    typeof slug === "string" &&
    typeof size === "string" &&
    Number.isInteger(quantity) &&
    quantity! >= 1 &&
    quantity! <= maxQuantity
  );
};

/** What is saved may be damaged. Products that are no longer sold are left out where they are shown. */
export const readGuest = (): GuestData => ({
  cart: read(keys.cart)
    .filter(isItem)
    .filter(
      (item, index, all) =>
        all.findIndex(
          ({ slug, size }) => slug === item.slug && size === item.size,
        ) === index,
    )
    .slice(0, 50),
  wishlist: [
    ...new Set(
      read(keys.wishlist).filter((slug) => typeof slug === "string"),
    ),
  ],
});

export function saveGuest(name: keyof GuestData, value: unknown[]) {
  try {
    localStorage.setItem(keys[name], JSON.stringify(value));
  } catch {
    // Storage can be blocked or full. The list then lasts until the page is closed.
  }
}

/** Tells when another tab has changed the cart or the wishlist. */
export function onGuestChange(listener: () => void) {
  const onStorage = ({ key }: StorageEvent) => {
    if (key === null || Object.values(keys).includes(key)) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => window.removeEventListener("storage", onStorage);
}
