import { paymentNames } from "@/data/price";
import type { Order, OrderStatus, ReturnReason } from "@/store/types";

/** Nothing more will happen to the parcel. */
export const isOver = (status: OrderStatus) =>
  status === "delivered" || status === "cancelled" || status === "returned";

export const packCount = (items: { quantity: number }[]) => {
  const packs = items.reduce((sum, { quantity }) => sum + quantity, 0);
  return `${packs} ${packs === 1 ? "pack" : "packs"}`;
};

/** How the order is paid, and where the money is now. */
export function paymentText({ paymentMethod, paymentStatus, status }: Order) {
  if (paymentMethod === "none") return "Nothing to pay";
  const name = paymentNames[paymentMethod];
  switch (paymentStatus) {
    case "paid":
      return `${name}, paid`;
    case "refund_due":
      return "Refund on its way";
    case "partly_refunded":
      return "Partly refunded";
    case "refunded":
      return "Refunded";
    case "not_needed":
      return "Nothing to pay";
    case "pending":
      return status === "cancelled" ? "Nothing was paid" : name;
  }
}

export const reasons: { value: ReturnReason; label: string }[] = [
  { value: "damaged", label: "Broken, leaking or opened" },
  { value: "spoiled", label: "Spoiled or past its date" },
  { value: "wrong_item", label: "Not what I ordered" },
  { value: "missing_item", label: "Missing from the parcel" },
  { value: "not_as_described", label: "Different from its description" },
];
