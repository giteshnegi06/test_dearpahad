"use client";

import { useState } from "react";
import { formatPrice } from "@/data/price";
import { useShop } from "@/hooks/useShop";
import { errorText } from "@/store/api/api";
import { useLazyCheckDeliveryQuery } from "@/store/api/cart";
import type { DeliveryAnswer } from "@/store/types";

export const describeDelivery = (answer: DeliveryAnswer) =>
  answer.isServiceable
    ? `We deliver to ${answer.pincode} in ${1 + answer.deliveryDaysMin} to ${answer.dispatchDays + answer.deliveryDaysMax} working days${answer.codAvailable ? ", also with cash on delivery" : ""}.`
    : `Our couriers do not reach ${answer.pincode} yet.`;

/** Tells whether and how fast a PIN code can be reached. */
export default function DeliveryCheck() {
  const { freeShippingFrom } = useShop().config;
  const [check, { data, error, isFetching }] = useLazyCheckDeliveryQuery();
  const [note, setNote] = useState<"invalid" | "answer" | null>(null);
  const answer = note === "answer" && !isFetching ? data : undefined;
  const mistake =
    note === "invalid"
      ? "Enter a valid 6-digit PIN code."
      : note === "answer" && !isFetching && error
        ? errorText(error)
        : answer && !answer.isServiceable
          ? describeDelivery(answer)
          : undefined;

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const pin = String(new FormData(event.currentTarget).get("pin"));
        // Indian PIN codes have six digits and never start with 0.
        const isValid = /^[1-9]\d{5}$/.test(pin);
        setNote(isValid ? "answer" : "invalid");
        if (isValid) void check(pin, true);
      }}
      className="flex flex-col gap-2 rounded-xl border border-taupe bg-oat px-4 py-3.5"
    >
      <label
        htmlFor="delivery-pin"
        className="text-[11px] leading-[1.2] font-bold tracking-[1.2px] text-forest uppercase"
      >
        Check delivery
      </label>
      <div className="flex items-center gap-2">
        <input
          id="delivery-pin"
          name="pin"
          type="text"
          inputMode="numeric"
          autoComplete="postal-code"
          maxLength={6}
          placeholder="6-digit PIN code"
          aria-describedby="delivery-result"
          aria-invalid={Boolean(mistake)}
          onChange={() => setNote(null)}
          className="h-[43px] min-w-0 flex-1 rounded-lg border border-taupe bg-linen px-3.5 text-base text-ink placeholder:text-umber aria-invalid:border-rust sm:text-sm"
        />
        <button
          type="submit"
          disabled={isFetching}
          className="shrink-0 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-xs leading-[1.2] font-bold tracking-[1.2px] text-white uppercase transition-colors hover:bg-moss disabled:opacity-60"
        >
          Check
        </button>
      </div>
      <p
        id="delivery-result"
        role="status"
        className={`text-[13px] leading-[1.35] font-semibold empty:hidden ${mistake ? "text-rust" : "text-forest"}`}
      >
        {mistake ?? (answer && describeDelivery(answer))}
      </p>
      <p className="text-[13px] leading-[1.25] text-umber">
        Free shipping on orders of {formatPrice(freeShippingFrom)} and above.
      </p>
    </form>
  );
}
