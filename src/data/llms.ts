import { careEmail } from "./contact";
import { getPolicy } from "./policies";
import { formatPrice } from "./price";
import type { ProductSize, ShopConfig } from "./products";

/** Top of /llms.txt and /llms-full.txt, the files for AI assistants. */
export function aboutShop(config: ShopConfig) {
  const policy = getPolicy(config);
  return [
    "# Dear Pahad",
    "",
    "> dearpahad is an online shop from India for food and herbal oil from the Himalayas. Pahad means mountain in Hindi.",
    "",
    `Prices are in Indian rupees and include GST. Orders are delivered within India only. Shipping costs ${formatPrice(config.shippingFee)} and is free from ${formatPrice(policy.freeShippingFrom)}. Payment is by ${policy.payments}. Questions go to ${careEmail}.`,
    "",
  ];
}

export const sizeList = (sizes: ProductSize[]) =>
  sizes.map(({ label, price }) => `${label} ${formatPrice(price)}`).join(", ");
