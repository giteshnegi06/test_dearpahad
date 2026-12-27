"use client";

import { type ComponentProps, useState } from "react";
import type { ProductSize } from "@/data/products";
import { useCartActions } from "@/hooks/useCart";

type AddToCartButtonProps = Omit<ComponentProps<"button">, "onClick"> & {
  slug: string;
  size: ProductSize;
  quantity?: number;
};

/** Adds a product to the cart, or says that it is sold out. For a moment after the click the button says that the product is in the cart. */
export default function AddToCartButton({
  slug,
  size,
  quantity = 1,
  className = "",
  children,
  ...props
}: AddToCartButtonProps) {
  /** The number of clicks restarts the animation with each one. */
  const [played, setPlayed] = useState({ clicks: 0, isFull: false });

  const { addToCart } = useCartActions();
  const { canBuy, maxQuantity } = size.availability;

  const onClick = () => {
    const added = addToCart(slug, size.label, quantity);
    setPlayed(({ clicks }) => ({ clicks: clicks + 1, isFull: !added }));
  };

  return (
    <button
      {...props}
      type="button"
      disabled={!canBuy}
      onClick={onClick}
      className={`cart-add relative isolate overflow-hidden disabled:cursor-default disabled:opacity-55 ${className}`}
    >
      <span
        key={`label-${played.clicks}`}
        data-played={played.clicks > 0 || undefined}
        className="cart-add-label flex items-center justify-center gap-[inherit]"
      >
        {canBuy ? children : "Sold out"}
      </span>
      {played.clicks > 0 && (
        <span
          key={`done-${played.clicks}`}
          aria-hidden
          className="cart-add-done absolute inset-0 flex items-center justify-center gap-[0.5em]"
        >
          {played.isFull ? (
            `${maxQuantity} is the limit`
          ) : (
            <>
              <svg
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth={2.2}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-[1.4em]"
              >
                <path pathLength="1" d="M3 8.5L6.5 12L13 4.5" />
              </svg>
              Added
            </>
          )}
        </span>
      )}
    </button>
  );
}
