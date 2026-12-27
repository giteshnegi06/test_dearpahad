"use client";

import { openCart, useCart } from "@/hooks/useCart";
import { CartIcon } from "./icons";

/** Cart icon of the header, with the number of packs in the cart. */
export default function CartButton({ className }: { className: string }) {
  const { count } = useCart();

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}
      onClick={openCart}
      className={`relative cursor-pointer ${className}`}
    >
      <CartIcon />
      <span className="absolute top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] leading-none font-bold text-white ring-2 ring-cream transition-colors md:right-0 clear:bg-white clear:text-forest clear:ring-transparent">
        {count > 99 ? "99+" : count}
      </span>
    </button>
  );
}
