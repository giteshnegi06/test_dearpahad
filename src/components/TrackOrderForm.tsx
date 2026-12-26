"use client";

import { useState } from "react";

type Result = "order" | "phone" | "ready" | null;

const field =
  "h-12 w-full min-w-0 rounded-lg border border-taupe bg-linen px-3.5 text-base text-ink placeholder:text-[clamp(14px,4vw,16px)] placeholder:text-umber sm:placeholder:text-sm aria-invalid:border-rust sm:text-sm";

/** Checks only that both fields are filled in properly. There is no order system to ask yet. */
export default function TrackOrderForm() {
  const [result, setResult] = useState<Result>(null);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const order = String(data.get("order")).trim();
        // Indian mobile number, with or without +91 or 0 in front.
        const phone = String(data.get("phone")).replace(/[\s-]/g, "");
        if (!order) setResult("order");
        else if (!/^(\+?91|0)?[6-9]\d{9}$/.test(phone)) setResult("phone");
        else setResult("ready");
      }}
      onChange={() => setResult(null)}
      className="mb-10 flex flex-col gap-4 rounded-2xl border border-taupe bg-oat p-5 sm:p-7"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[13px] font-bold text-forest">
          Order number
          <input
            name="order"
            type="text"
            autoComplete="off"
            placeholder="From your confirmation message"
            aria-invalid={result === "order"}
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
            placeholder="The number you ordered with"
            aria-invalid={result === "phone"}
            aria-describedby="track-result"
            className={`${field} font-normal`}
          />
        </label>
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-forest px-7 py-3.5 text-xs leading-[1.2] font-bold tracking-[1.2px] text-white uppercase transition-colors hover:bg-moss"
        >
          Track order
        </button>
        <p
          id="track-result"
          role="status"
          className={`text-sm leading-[1.4] font-semibold empty:hidden ${result === "ready" ? "text-forest" : "text-rust"}`}
        >
          {result === "order" && "Enter your order number."}
          {result === "phone" && "Enter a valid 10-digit mobile number."}
          {result === "ready" &&
            "Online tracking is coming soon. It opens together with our checkout."}
        </p>
      </div>
    </form>
  );
}
