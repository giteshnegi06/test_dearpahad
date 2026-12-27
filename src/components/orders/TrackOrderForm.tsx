"use client";

import { useState } from "react";
import { showRange } from "@/data/date";
import { mobileNumber } from "@/data/mobile";
import { errorText } from "@/store/api/api";
import { useTrackOrderMutation } from "@/store/api/orders";
import type { Tracking } from "@/store/types";
import { Courier, Status, Steps } from "./OrderParts";

const field =
  "h-12 w-full min-w-0 rounded-lg border border-taupe bg-linen px-3.5 text-base text-ink placeholder:text-[clamp(14px,4vw,16px)] placeholder:text-umber sm:placeholder:text-sm aria-invalid:border-rust sm:text-sm";

/** Shows where a parcel is. It works without a login, with the order number and the mobile number. */
export default function TrackOrderForm() {
  const [mistake, setMistake] = useState<"order" | "phone">();
  const [track, { data, error, isLoading, reset }] = useTrackOrderMutation();

  return (
    <div className="mb-10 flex flex-col gap-4">
      <form
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const orderNumber = String(form.get("order")).trim().toUpperCase();
          const phone = mobileNumber(String(form.get("phone")));
          if (!orderNumber) return setMistake("order");
          if (!phone) return setMistake("phone");
          if (!isLoading) void track({ orderNumber, phone });
        }}
        onChange={() => {
          setMistake(undefined);
          if (error) reset();
        }}
        className="flex flex-col gap-4 rounded-2xl border border-taupe bg-oat p-5 sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-[13px] font-bold text-forest">
            Order number
            <input
              name="order"
              type="text"
              autoComplete="off"
              maxLength={30}
              placeholder="From your confirmation message"
              aria-invalid={mistake === "order"}
              aria-describedby="track-result"
              className={`${field} font-normal`}
            />
          </label>
          <label className="flex flex-col gap-1.5 text-[13px] font-bold text-forest">
            Mobile number
            <input
              name="phone"
              type="tel"
              autoComplete="tel"
              placeholder="The number of the delivery address"
              aria-invalid={mistake === "phone"}
              aria-describedby="track-result"
              className={`${field} font-normal`}
            />
          </label>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <button
            type="submit"
            disabled={isLoading}
            className="cursor-pointer rounded-full bg-forest px-7 py-3.5 text-xs leading-[1.2] font-bold tracking-[1.2px] text-white uppercase transition-colors hover:bg-moss disabled:opacity-60"
          >
            Track order
          </button>
          <p
            id="track-result"
            role="alert"
            className="text-sm leading-[1.4] font-semibold text-rust empty:hidden"
          >
            {mistake === "order" && "Enter your order number."}
            {mistake === "phone" && "Enter a valid 10-digit mobile number."}
            {!mistake && error && errorText(error)}
          </p>
        </div>
      </form>
      {data && <Result order={data} />}
    </div>
  );
}

function Result({ order }: { order: Tracking }) {
  const { status, estimatedDelivery } = order;
  const isStopped = status === "cancelled" || status === "returned";
  return (
    <section
      aria-live="polite"
      aria-label="Your order"
      className="login-step flex flex-col gap-6 rounded-2xl bg-ivory p-5 sm:p-7"
    >
      <h2 className="flex flex-wrap items-center justify-between gap-3 text-base font-bold text-forest">
        {order.number}
        <Status status={status} title={order.statusTitle} />
      </h2>
      {!isStopped && <Steps timeline={order.timeline} />}
      <Courier {...order} />
      <ul className="flex flex-col gap-1 text-sm leading-[1.5] text-umber">
        {order.items.map(({ name, size, quantity, waiting }) => (
          <li key={`${name} ${size}`}>
            {name}, {size} × {quantity}
            {waiting > 0 && (
              <span className="font-semibold text-clay">
                {" "}
                · {waiting} still on the way to our store room
              </span>
            )}
          </li>
        ))}
      </ul>
      {estimatedDelivery && (
        <p className="text-sm text-umber">
          Estimated delivery:{" "}
          <strong className="text-ink">{showRange(estimatedDelivery)}</strong>
        </p>
      )}
    </section>
  );
}
