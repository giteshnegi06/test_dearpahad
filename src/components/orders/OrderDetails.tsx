"use client";

import Link from "next/link";
import { useState } from "react";
import { showDate, showDay, showRange, showTime } from "@/data/date";
import { formatPrice } from "@/data/price";
import { openCart, useCartActions } from "@/hooks/useCart";
import { useShop } from "@/hooks/useShop";
import {
  useCancelOrderMutation,
  useChangeOrderAddressMutation,
  useGetReturnsQuery,
} from "@/store/api/orders";
import type { Order, ReturnRequest } from "@/store/types";
import AddressForm from "../account/AddressForm";
import AddressText from "../account/AddressText";
import { textButton } from "../formStyles";
import CancelForm from "./CancelForm";
import { Courier, Steps, Thumbnail } from "./OrderParts";
import { packCount, paymentText } from "./orderText";
import ReportForm from "./ReportForm";

const heading = "text-sm leading-[1.4] font-bold text-forest";

/** Everything about one order, and what the customer can still do with it. */
export default function OrderDetails({ order }: { order: Order }) {
  const { number, status, items, estimatedDelivery } = order;
  const { products } = useShop();
  const { addToCart } = useCartActions();
  const { data: returns = [] } = useGetReturnsQuery();
  const [cancel] = useCancelOrderMutation();
  const [changeAddress] = useChangeOrderAddressMutation();
  const [opened, setOpened] = useState<"cancel" | "address" | "report">();
  const close = () => setOpened(undefined);
  const isStopped = status === "cancelled" || status === "returned";
  const waiting = items.filter((item) => item.waiting > 0);

  // Products and sizes may have left the shop since then.
  const stillSold = items.filter(({ slug, size }) =>
    products
      .find((product) => product.slug === slug)
      ?.sizes.some(
        ({ label, availability }) => label === size && availability.canBuy,
      ),
  );

  const actions = [
    { name: "address", label: "Change address", canDo: order.canChangeAddress },
    { name: "report", label: "Report a problem", canDo: order.canReportProblem },
    { name: "cancel", label: "Cancel order", canDo: order.canCancel },
  ] as const;

  return (
    <div className="flex flex-col gap-7 p-4 sm:p-6">
      <section aria-label="Delivery" className="flex flex-col gap-5">
        {isStopped ? (
          <p className="rounded-2xl bg-rust/10 px-4 py-3 text-sm leading-[1.5] font-semibold text-rust">
            {status === "cancelled"
              ? "This order was cancelled."
              : "This parcel came back to us."}
            {order.cancelReason && ` Reason: ${order.cancelReason}`}
          </p>
        ) : (
          <Steps timeline={order.timeline} />
        )}
        {order.isReplacement && (
          <p className="text-sm leading-[1.5] font-semibold text-umber">
            This is a replacement, free of charge.
          </p>
        )}
        {order.payBefore && (
          <p className="text-sm leading-[1.5] font-semibold text-clay">
            Please pay before {showTime(order.payBefore)}. We keep your packs
            until then.
          </p>
        )}
        {waiting.length > 0 && (
          <ul className="flex flex-col gap-1 rounded-2xl bg-[#ffd79a]/45 px-4 py-3 text-sm leading-[1.5] text-ink">
            {waiting.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong>: {packCount([{ quantity: item.waiting }])}{" "}
                {item.expectedDate
                  ? `expected in our store room on ${showDate(item.expectedDate)}.`
                  : "still on the way to our store room."}
              </li>
            ))}
            <li>Your parcel leaves as soon as everything is here.</li>
          </ul>
        )}
        {estimatedDelivery && (
          <p className="text-sm leading-[1.5] text-umber">
            Estimated delivery:{" "}
            <strong className="text-ink">{showRange(estimatedDelivery)}</strong>
          </p>
        )}
        <Courier {...order} />
      </section>

      {returns
        .filter(({ orderNumber }) => orderNumber === number)
        .map((request) => (
          <Report key={request.id} request={request} />
        ))}

      <div className="grid gap-x-10 gap-y-7 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <section className="flex flex-col gap-1">
          <h3 className={heading}>Items</h3>
          <ul className="divide-y divide-sand">
            {items.map((item) => (
              <li
                key={item.id}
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
                    {item.kind === "preorder" && " · Pre-order"}
                    {item.kind === "backorder" && " · Backorder"}
                  </p>
                </div>
                <p className="font-price text-[15px] font-medium">
                  {formatPrice(item.lineTotal)}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <div className="flex flex-col gap-6">
          <section className="flex flex-col gap-2">
            <h3 className={heading}>Payment</h3>
            <dl className="flex flex-col gap-1.5 text-sm leading-[1.45] text-umber">
              <div className="flex justify-between gap-4">
                <dt>Subtotal</dt>
                <dd className="font-price text-ink">
                  {formatPrice(order.subtotal)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Shipping</dt>
                <dd className="font-price text-ink">
                  {order.shipping > 0 ? formatPrice(order.shipping) : "Free"}
                </dd>
              </div>
              <div className="mt-1 flex items-baseline justify-between gap-4 border-t border-sand pt-2.5 font-bold text-ink">
                <dt>
                  Total
                  <span className="block font-medium text-umber">
                    {paymentText(order)}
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
            <AddressText address={order.address} />
          </section>
          {order.customerNote && (
            <section className="flex flex-col gap-1">
              <h3 className={heading}>Your note</h3>
              <p className="text-sm leading-[1.5] wrap-break-word text-umber">
                {order.customerNote}
              </p>
            </section>
          )}
        </div>
      </div>

      {opened ? (
        <section className="rounded-2xl border border-taupe p-4 sm:p-5">
          <h3 className="mb-4 font-serif text-[22px] leading-[1.2] font-semibold text-forest">
            {actions.find(({ name }) => name === opened)?.label}
          </h3>
          {opened === "address" && (
            <AddressForm
              start={order.address}
              onCancel={close}
              onSave={async (address) => {
                await changeAddress({ number, address }).unwrap();
                close();
              }}
            />
          )}
          {opened === "cancel" && (
            <CancelForm
              isPaid={order.paymentStatus === "paid"}
              onKeep={close}
              onCancel={async (reason) => {
                await cancel({ number, reason }).unwrap();
                close();
              }}
            />
          )}
          {opened === "report" && (
            <ReportForm order={order} onSent={close} onClose={close} />
          )}
        </section>
      ) : (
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
          {actions
            .filter(({ canDo }) => canDo)
            .map(({ name, label }) => (
              <button
                key={name}
                type="button"
                onClick={() => setOpened(name)}
                className={textButton}
              >
                {label}
              </button>
            ))}
          <Link href="/returns" className={textButton}>
            Returns &amp; refunds
          </Link>
        </div>
      )}
    </div>
  );
}

const answers: Record<ReturnRequest["status"], string> = {
  requested: "We are looking at it",
  approved: "Accepted",
  rejected: "Not accepted",
  completed: "Done",
};

/** A problem the customer has reported, with our answer. */
export function Report({ request }: { request: ReturnRequest }) {
  const { status, outcome, replacementNumber } = request;
  return (
    <section className="flex flex-col gap-1.5 rounded-2xl bg-oat px-4 py-4 text-sm leading-[1.5] text-umber">
      <h3 className="flex flex-wrap items-center justify-between gap-2 text-[15px] font-bold text-forest">
        Reported problem
        <span
          className={`rounded-full px-3 py-1 text-xs leading-[1.4] ${status === "rejected" ? "bg-rust/10 text-rust" : status === "requested" ? "bg-[#ffd79a]" : "bg-[#e8eee3]"}`}
        >
          {answers[status]}
        </span>
      </h3>
      <p>
        {showDay(request.createdAt)} · {request.reasonText} ·{" "}
        {request.items
          .map(({ name, size, quantity }) => `${name} ${size} × ${quantity}`)
          .join(", ")}
      </p>
      <p>
        {outcome === "refund" && "You get a refund."}
        {outcome === "replacement" && (
          <>
            You get a replacement
            {replacementNumber && (
              <>
                :{" "}
                <Link
                  href={`/account/orders/${replacementNumber}`}
                  className={textButton}
                >
                  {replacementNumber}
                </Link>
              </>
            )}
            .
          </>
        )}
        {!outcome &&
          status === "requested" &&
          `You asked for a ${request.wanted}. ${request.photoCount} ${request.photoCount === 1 ? "photo" : "photos"} added.`}
      </p>
      {request.staffNote && (
        <p className="font-semibold text-ink">{request.staffNote}</p>
      )}
    </section>
  );
}
