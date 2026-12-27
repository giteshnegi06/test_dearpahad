import type { PaymentMethod, ProductSize } from "./products";

export const formatPrice = (amount: number) =>
  `₹${amount.toLocaleString("en-IN")}`;

/** Whole percentage saved, or 0 while the size is not discounted. */
export const discountPercent = ({ price, originalPrice }: ProductSize) =>
  originalPrice ? Math.round((1 - price / originalPrice) * 100) : 0;

export const paymentNames: Record<PaymentMethod, string> = {
  cod: "Cash on delivery",
  upi: "UPI",
  card: "Card",
  netbanking: "NetBanking",
};

/** "UPI, card or cash on delivery", inside a sentence. */
export const showPayments = (methods: PaymentMethod[]) =>
  [...methods]
    // Cash on delivery always comes last.
    .sort((a, b) => Number(a === "cod") - Number(b === "cod"))
    .map((method) =>
      method === "cod" || method === "card"
        ? paymentNames[method].toLowerCase()
        : paymentNames[method],
    )
    .join(", ")
    .replace(/, ([^,]*)$/, " or $1");
