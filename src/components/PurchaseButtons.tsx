"use client";

import { useState } from "react";
import type { ProductSize } from "@/data/products";
import { openCart, useCartActions } from "@/hooks/useCart";
import StockAlert from "./StockAlert";
import AddToCartButton from "./AddToCartButton";
import QuantityStepper from "./QuantityStepper";

type PurchaseButtonsProps = { slug: string; size: ProductSize; name: string };

export default function PurchaseButtons({
  slug,
  size,
  name,
}: PurchaseButtonsProps) {
  const [wanted, setQuantity] = useState(1);
  const { addToCart } = useCartActions();
  const { canBuy, maxQuantity, status, message } =
    size.availability;
  // Another size, or a sale a moment ago, may leave fewer packs.
  const quantity = Math.max(1, Math.min(wanted, maxQuantity));

  if (!canBuy) return <StockAlert slug={slug} size={size.label} />;

  return (
    <>
      {status !== "in_stock" && (
        <p
          role="status"
          className="flex items-center gap-2 text-sm leading-[1.4] font-semibold text-clay before:size-2 before:shrink-0 before:rounded-full before:bg-current"
        >
          {message}
        </p>
      )}
      <div className="flex gap-3">
        <QuantityStepper
          label="Quantity"
          quantity={quantity}
          max={maxQuantity}
          onChange={setQuantity}
          className="h-[47px] w-31"
        />
        <AddToCartButton
          slug={slug}
          size={size}
          quantity={quantity}
          aria-label={`Add ${name} to cart`}
          className="h-[47px] min-w-0 flex-1 cursor-pointer rounded-full bg-moss px-4 text-xs leading-[1.25] font-bold tracking-[1.5px] whitespace-nowrap text-white uppercase transition-colors hover:bg-forest"
        >
          {status === "preorder" ? "Pre-order" : "Add to cart"}
        </AddToCartButton>
      </div>
      <button
        type="button"
        aria-label={`Buy ${name} now`}
        onClick={() => {
          addToCart(slug, size.label, quantity);
          openCart();
        }}
        className="h-[45px] cursor-pointer rounded-full border border-forest px-6 text-xs leading-[1.2] font-bold tracking-[1.2px] text-forest uppercase transition-colors hover:bg-forest hover:text-white"
      >
        Buy now
      </button>
    </>
  );
}
