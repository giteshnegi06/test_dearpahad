import type { ProductSize } from "./products";

/** Orders from this amount ship free. */
export const freeShippingFrom = 1999;

export const formatPrice = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Whole percentage saved, or 0 while the size is not discounted. */
export const discountPercent = ({ price, originalPrice }: ProductSize) =>
  originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;
