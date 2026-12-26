"use client";

import type { ComponentProps } from "react";
import { addToCart } from "@/data/cart";

type AddToCartButtonProps = Omit<ComponentProps<"button">, "onClick"> & {
  slug: string;
  size: string;
};

export default function AddToCartButton({
  slug,
  size,
  ...props
}: AddToCartButtonProps) {
  return (
    <button type="button" {...props} onClick={() => addToCart(slug, size)} />
  );
}
