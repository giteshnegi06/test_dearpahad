"use client";

import { showDay } from "@/data/date";
import { formatPrice } from "@/data/price";
import { openCart, useCartActions } from "@/hooks/useCart";
import type { Quote } from "@/store/types";
import { textButton } from "../formStyles";
import { Thumbnail } from "../orders/OrderParts";
import QuantityStepper from "../QuantityStepper";

type SummaryProps = {
  /** Undefined until the first answer is here. */
  quote?: Quote;
  /** A newer answer is on its way. */
  isOld: boolean;
};

/** The cart with the prices of the API, which are the ones that count. */
export default function Summary({ quote, isOld }: SummaryProps) {
  const { setQuantity, removeFromCart } = useCartActions();
  if (!quote)
    return (
      <span className="relative block h-52 overflow-hidden rounded-2xl">
        <span className="skeleton" />
      </span>
    );

  return (
    <div
      className={`flex flex-col gap-4 transition-opacity ${isOld ? "opacity-60" : ""}`}
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-2xl leading-[1.2] font-semibold text-forest">
          Your order
        </h2>
        <button
          type="button"
          onClick={openCart}
          className={`${textButton} text-sm`}
        >
          Open cart
        </button>
      </div>
      <ul className="divide-y divide-sand">
        {quote.lines.map((line) => {
          const { slug, size, name, quantity, availability } = line;
          return (
            <li
              key={`${slug} ${size}`}
              className="flex items-center gap-3 py-3 first:pt-0"
            >
              <Thumbnail image={line.image} />
              <div className="min-w-0 flex-1">
                <p className="font-serif text-lg leading-[1.2] font-semibold">
                  {name}
                </p>
                <p className="text-[13px] leading-[1.4] text-umber">{size}</p>
                {line.problem ? (
                  <p className="text-[13px] leading-[1.4] font-bold text-rust">
                    {line.problem}{" "}
                    <button
                      type="button"
                      onClick={() =>
                        availability.canBuy
                          ? setQuantity(slug, size, availability.maxQuantity)
                          : removeFromCart(slug, size)
                      }
                      className={textButton}
                    >
                      {availability.canBuy
                        ? `Take ${availability.maxQuantity}`
                        : "Remove"}
                    </button>
                  </p>
                ) : (
                  line.waitsForStock && (
                    <p className="text-[13px] leading-[1.4] font-bold text-clay">
                      {availability.expectedDate
                        ? `Ships after ${showDay(availability.expectedDate)}`
                        : "Ships as soon as new stock is here"}
                    </p>
                  )
                )}
              </div>
              <div className="flex flex-col items-end gap-1.5">
                <p className="font-price text-[15px] font-medium">
                  {formatPrice(line.lineTotal)}
                </p>
                <QuantityStepper
                  label={`Quantity of ${name}, ${size}`}
                  quantity={quantity}
                  max={availability.maxQuantity}
                  onChange={(next) => setQuantity(slug, size, next)}
                  className="h-8 w-[92px] bg-linen"
                />
              </div>
            </li>
          );
        })}
      </ul>
      {quote.lines.some(({ waitsForStock }) => waitsForStock) && (
        <p className="rounded-2xl bg-[#ffd79a]/45 px-4 py-3 text-sm leading-[1.5]">
          Your parcel leaves as soon as everything in it is here. Order
          separately what you want sooner.
        </p>
      )}
      <dl className="flex flex-col gap-1.5 border-t border-sand pt-4 text-sm text-umber">
        <div className="flex justify-between gap-4">
          <dt>Subtotal</dt>
          <dd className="font-price text-ink">{formatPrice(quote.subtotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt>Shipping</dt>
          <dd className="font-price text-ink">
            {quote.shipping > 0 ? formatPrice(quote.shipping) : "Free"}
          </dd>
        </div>
        <div className="mt-1 flex items-baseline justify-between gap-4 text-base font-bold text-ink">
          <dt>
            Total{" "}
            <span className="text-[13px] font-medium text-umber">
              with GST
            </span>
          </dt>
          <dd className="font-price text-xl font-medium">
            {formatPrice(quote.total)}
          </dd>
        </div>
      </dl>
    </div>
  );
}
