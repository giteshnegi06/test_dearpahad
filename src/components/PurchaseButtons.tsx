"use client";

import { useState } from "react";
import { addToCart, openCart } from "@/data/cart";
import AddToCartButton from "./AddToCartButton";
import QuantityStepper from "./QuantityStepper";

type PurchaseButtonsProps = { slug: string; size: string; name: string };

export default function PurchaseButtons({
  slug,
  size,
  name,
}: PurchaseButtonsProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="flex gap-3">
        <QuantityStepper
          label="Quantity"
          quantity={quantity}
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
          Add to cart
        </AddToCartButton>
      </div>
      <button
        type="button"
        aria-label={`Buy ${name} now`}
        onClick={() => {
          addToCart(slug, size, quantity);
          openCart();
        }}
        className="h-[45px] cursor-pointer rounded-full border border-forest px-6 text-xs leading-[1.2] font-bold tracking-[1.2px] text-forest uppercase transition-colors hover:bg-forest hover:text-white"
      >
        Buy now
      </button>
    </>
  );
}
