import "server-only";
import type { Order, OrderStatus } from "@/data/orders";
import { products } from "@/data/products";
import { isTestLogin } from "./otp";
import type { Customer } from "./session";

/** Made-up orders, so that the account pages can be seen before the shop takes real ones. */
export const showsSamples = isTestLogin;

/**
 * Newest first.
 * TODO: read the real orders from the database. Shiprocket Checkout reports each order, with the
 * customer's mobile number, to a webhook of ours that still has to be built.
 */
export async function getOrders(customer: Customer): Promise<Order[]> {
  if (!showsSamples) return [];
  return [
    sample(customer, 3, 2, "shipped", {
      "apricot-oil": 2,
      "himalayan-rajma": 3,
    }),
    sample(customer, 2, 24, "delivered", { "a2-gir-cow-ghee": 2, walnuts: 1 }),
    sample(customer, 1, 70, "cancelled", { "kodo-millet-flour": 5 }),
  ];
}

function sample(
  customer: Customer,
  number: number,
  daysAgo: number,
  status: OrderStatus,
  packs: Record<string, number>,
): Order {
  const items = products
    .filter(({ slug }) => packs[slug])
    .map(({ slug, name, image, sizes }) => ({
      slug,
      name,
      image,
      size: sizes[0].label,
      quantity: packs[slug],
      price: sizes[0].price,
    }));
  const subtotal = items.reduce(
    (sum, { price, quantity }) => sum + price * quantity,
    0,
  );
  return {
    number: `SAMPLE-100${number}`,
    placedAt: new Date(Date.now() - daysAgo * 86_400_000).toISOString(),
    status,
    items,
    subtotal,
    discount: 0,
    shipping: 0,
    total: subtotal,
    payment: "UPI",
    deliverTo: customer.address ?? {
      label: "Home",
      name: customer.name ?? "",
      line1: "12 Sample Street",
      city: "Dehradun",
      state: "Uttarakhand",
      pincode: "248001",
    },
    tracking:
      status === "cancelled"
        ? undefined
        : { courier: "Sample courier", number: `000${number}` },
  };
}
