"use client";

import { useState } from "react";

/** Checks only that the PIN code is well formed. No courier service is connected yet. */
export default function DeliveryCheck() {
  const [result, setResult] = useState<"invalid" | "valid" | null>(null);

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const pin = new FormData(event.currentTarget).get("pin");
        // Indian PIN codes have six digits and never start with 0.
        setResult(/^[1-9]\d{5}$/.test(String(pin)) ? "valid" : "invalid");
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
          placeholder="Enter your 6-digit PIN code"
          aria-describedby="delivery-result"
          aria-invalid={result === "invalid"}
          onChange={() => setResult(null)}
          className="h-[43px] min-w-0 flex-1 rounded-lg border border-taupe bg-linen px-3.5 text-base text-ink placeholder:text-umber aria-invalid:border-rust sm:text-sm"
        />
        <button
          type="submit"
          className="shrink-0 cursor-pointer rounded-full bg-forest px-6 py-2.5 text-xs leading-[1.2] font-bold tracking-[1.2px] text-white uppercase transition-colors hover:bg-moss"
        >
          Check
        </button>
      </div>
      <p
        id="delivery-result"
        role="status"
        className={`text-[13px] leading-[1.25] font-semibold empty:hidden ${result === "invalid" ? "text-rust" : "text-forest"}`}
      >
        {result === "invalid" && "Enter a valid 6-digit PIN code."}
        {result === "valid" && "Online delivery check is coming soon."}
      </p>
      <p className="text-[13px] leading-[1.25] text-umber">
        Free shipping on all orders above ₹1999.
      </p>
    </form>
  );
}
