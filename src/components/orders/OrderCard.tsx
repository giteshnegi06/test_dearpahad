"use client";

import { useState } from "react";
import { showDate } from "@/data/date";
import { formatPrice } from "@/data/price";
import type { Order } from "@/store/types";
import OrderDetails from "./OrderDetails";
import { Status, Thumbnail } from "./OrderParts";
import { packCount } from "./orderText";

type OrderCardProps = { order: Order; open?: boolean };

/** One order. A click on its top line shows or hides everything about it. */
export default function OrderCard({ order, open = false }: OrderCardProps) {
  const [isOpen, setIsOpen] = useState(open);
  const { number, status, statusTitle, items } = order;

  return (
    <details
      open={isOpen}
      onToggle={(event) => {
        if (event.target === event.currentTarget)
          setIsOpen(event.currentTarget.open);
      }}
      className="faq-item group overflow-hidden rounded-3xl bg-ivory"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:gap-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex shrink-0 -space-x-9 sm:-space-x-8">
          {items.slice(0, 3).map(({ id, image }) => (
            <Thumbnail key={id} image={image} />
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] leading-[1.35] font-bold wrap-break-word text-forest sm:text-base">
            {number}
          </span>
          <span className="block text-[13px] leading-[1.45] text-umber sm:text-sm">
            {showDate(order.createdAt)}
            <span className="max-sm:hidden"> · {packCount(items)}</span> ·{" "}
            {formatPrice(order.total)}
          </span>
          <Status
            status={status}
            title={statusTitle}
            className="mt-1.5 sm:hidden"
          />
        </span>
        <Status status={status} title={statusTitle} className="max-sm:hidden" />
        <svg
          aria-hidden
          viewBox="0 0 8 5"
          className="w-3 shrink-0 fill-none stroke-current stroke-1 text-forest transition-transform duration-300 group-open:rotate-180"
        >
          <path d="M1 1L4 4L7 1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="border-t border-sand">
        <OrderDetails order={order} />
      </div>
    </details>
  );
}
