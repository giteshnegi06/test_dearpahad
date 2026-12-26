"use client";

import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { addToCart, openCart } from "@/data/cart";
import {
  type Order,
  orderSteps,
  packCount,
  showDate,
  statusLabel,
} from "@/data/orders";
import { formatPrice } from "@/data/price";
import { products } from "@/data/products";
import { textButton } from "./formStyles";
import { BoxIcon, CartIcon, CheckIcon, PinIcon, TruckIcon } from "./icons";
import Skeleton from "./Skeleton";

const stepIcons: ReactNode[] = [
  <CartIcon key="confirmed" />,
  <BoxIcon key="packed" />,
  <TruckIcon key="shipped" />,
  <PinIcon key="out" />,
  <CheckIcon key="delivered" />,
];

const heading = "text-sm leading-[1.4] font-bold text-forest";

type OrderCardProps = { order: Order; open?: boolean };

/** One order. A click on its top line shows or hides everything about it. */
export default function OrderCard({ order, open }: OrderCardProps) {
  const { status, items, deliverTo, tracking } = order;
  const packs = packCount(order);
  const reached = orderSteps.findIndex((step) => step.status === status);

  // Products and sizes may have left the shop since then.
  const stillSold = items.filter(({ slug, size }) =>
    products.some(
      (product) =>
        product.slug === slug &&
        product.sizes.some(({ label }) => label === size),
    ),
  );

  const sums = [
    { label: "Subtotal", value: formatPrice(order.subtotal) },
    ...(order.discount > 0
      ? [{ label: "Discount", value: `−${formatPrice(order.discount)}` }]
      : []),
    {
      label: "Shipping",
      value: order.shipping > 0 ? formatPrice(order.shipping) : "Free",
    },
  ];

  return (
    <details
      open={open}
      className="faq-item group overflow-hidden rounded-3xl bg-ivory"
    >
      <summary className="flex cursor-pointer list-none items-center gap-3 p-4 sm:gap-5 sm:p-6 [&::-webkit-details-marker]:hidden">
        <span className="flex shrink-0 -space-x-9 sm:-space-x-8">
          {items.slice(0, 3).map((item) => (
            <Thumbnail key={`${item.slug} ${item.size}`} image={item.image} />
          ))}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[15px] leading-[1.35] font-bold wrap-break-word text-forest sm:text-base">
            {order.number}
          </span>
          <span className="block text-[13px] leading-[1.45] text-umber sm:text-sm">
            {showDate(order.placedAt)}
            <span className="max-sm:hidden">
              {" "}
              · {packs} {packs === 1 ? "pack" : "packs"}
            </span>{" "}
            · {formatPrice(order.total)}
          </span>
          <Status status={status} className="mt-1.5 sm:hidden" />
        </span>
        <Status status={status} className="max-sm:hidden" />
        <svg
          aria-hidden
          viewBox="0 0 8 5"
          className="w-3 shrink-0 fill-none stroke-current stroke-1 text-forest transition-transform duration-300 group-open:rotate-180"
        >
          <path d="M1 1L4 4L7 1" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>

      <div className="flex flex-col gap-7 border-t border-sand p-4 sm:p-6">
        {status !== "cancelled" && (
          <section aria-label="Delivery steps" className="flex flex-col gap-5">
            <ol className="flex flex-col sm:flex-row">
              {orderSteps.map(({ label }, index) => (
                <li
                  key={label}
                  aria-current={index === reached ? "step" : undefined}
                  data-done={index <= reached || undefined}
                  className="order-step relative flex flex-1 items-center gap-3 pb-5 text-sm font-semibold text-umber last:pb-0 data-done:text-forest sm:flex-col sm:gap-2 sm:pb-0 sm:text-center sm:text-[13px]"
                >
                  <span
                    className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border sm:size-10 [&_svg]:size-[18px] ${
                      index < reached
                        ? "border-forest bg-forest text-white"
                        : index === reached
                          ? "border-[#ffd79a] bg-[#ffd79a] text-forest"
                          : "border-taupe bg-ivory text-umber/70"
                    }`}
                  >
                    {stepIcons[index]}
                  </span>
                  {label}
                </li>
              ))}
            </ol>
            {tracking && (
              <p className="flex items-center gap-3 rounded-2xl bg-oat px-4 py-3 text-sm leading-[1.45] text-umber [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-forest">
                <TruckIcon />
                <span className="min-w-0 wrap-break-word">
                  <strong className="text-ink">{tracking.courier}</strong>,
                  tracking number {tracking.number}
                </span>
              </p>
            )}
          </section>
        )}

        <div className="grid gap-x-10 gap-y-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
          <section className="flex flex-col gap-1">
            <h3 className={heading}>Items</h3>
            <ul className="divide-y divide-sand">
              {items.map((item) => (
                <li
                  key={`${item.slug} ${item.size}`}
                  className="flex items-center gap-3 py-3 last:pb-0"
                >
                  <Thumbnail image={item.image} />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/shop/${item.slug}`}
                      className="font-serif text-lg leading-[1.2] font-semibold transition-colors hover:text-clay"
                    >
                      {item.name}
                    </Link>
                    <p className="text-[13px] leading-[1.4] text-umber">
                      {item.size} × {item.quantity}
                    </p>
                  </div>
                  <p className="font-price text-[15px] font-medium">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col gap-6">
            <section className="flex flex-col gap-2">
              <h3 className={heading}>Payment</h3>
              <dl className="flex flex-col gap-1.5 text-sm leading-[1.45] text-umber">
                {sums.map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt>{label}</dt>
                    <dd className="font-price text-ink">{value}</dd>
                  </div>
                ))}
                <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-sand pt-2.5 font-bold text-ink">
                  <dt>
                    Total{" "}
                    <span className="font-medium text-umber">
                      ({order.payment})
                    </span>
                  </dt>
                  <dd className="font-price text-lg font-medium">
                    {formatPrice(order.total)}
                  </dd>
                </div>
              </dl>
            </section>

            <section className="flex flex-col gap-1">
              <h3 className={heading}>Delivery address</h3>
              <address className="text-sm leading-[1.5] wrap-break-word text-umber not-italic">
                <strong className="text-ink">{deliverTo.name}</strong>
                <br />
                {deliverTo.line1}
                {deliverTo.line2 && `, ${deliverTo.line2}`}
                <br />
                {deliverTo.city}, {deliverTo.state} {deliverTo.pincode}
              </address>
            </section>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          {stillSold.length > 0 && (
            <button
              type="button"
              onClick={() => {
                stillSold.forEach(({ slug, size, quantity }) =>
                  addToCart(slug, size, quantity),
                );
                openCart();
              }}
              className="h-11 cursor-pointer rounded-full bg-forest px-6 font-bold text-white transition-colors hover:bg-moss"
            >
              Buy again
            </button>
          )}
          <Link href="/returns" className={textButton}>
            Returns &amp; refunds
          </Link>
        </div>
      </div>
    </details>
  );
}

function Thumbnail({ image }: { image: string }) {
  return (
    <span className="relative block size-14 shrink-0 overflow-hidden rounded-xl border border-ivory bg-[#eadcc4] sm:size-16">
      <Skeleton />
      <Image
        src={image}
        alt=""
        fill
        sizes="64px"
        className="object-contain p-1.5"
      />
    </span>
  );
}

function Status({
  status,
  className,
}: {
  status: Order["status"];
  className: string;
}) {
  const colors =
    status === "delivered"
      ? "bg-[#e8eee3] text-forest"
      : status === "cancelled"
        ? "bg-rust/10 text-rust"
        : "bg-[#ffd79a] text-forest";
  return (
    <span
      className={`inline-block shrink-0 rounded-full px-3 py-1 text-xs leading-[1.4] font-bold whitespace-nowrap ${colors} ${className}`}
    >
      {statusLabel(status)}
    </span>
  );
}
