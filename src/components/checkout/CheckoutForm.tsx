"use client";

import { nanoid } from "@reduxjs/toolkit";
import { useEffect, useRef, useState } from "react";
import type { Address } from "@/data/address";
import { formatPrice, paymentNames } from "@/data/price";
import type { PaymentMethod } from "@/data/products";
import { useSession } from "@/hooks/useSession";
import { useShop } from "@/hooks/useShop";
import { errorCode, errorText } from "@/store/api/api";
import { useGetAddressesQuery } from "@/store/api/account";
import { useCheckDeliveryQuery, useGetQuoteQuery } from "@/store/api/cart";
import { usePlaceOrderMutation } from "@/store/api/orders";
import { useAppDispatch } from "@/store/hooks";
import { guestCartCleared } from "@/store/slices/guest";
import { refreshShop } from "@/store/slices/shop";
import type { CartItem, NewOrder, Order } from "@/store/types";
import { AccountTitle } from "../account/AccountParts";
import { describeDelivery } from "../DeliveryCheck";
import { field, mainButton } from "../formStyles";
import AddressStep from "./AddressStep";
import CheckoutCard from "./CheckoutCard";
import Summary from "./Summary";

/** The cart or a price has changed while the page was open, so the page asks for everything again. */
const outdated = new Set([
  "OUT_OF_STOCK",
  "NOT_FOR_SALE",
  "PRICE_CHANGED",
  "PAYMENT_METHOD_UNAVAILABLE",
]);

type CheckoutFormProps = {
  items: CartItem[];
  onPlaced: (order: Order) => void;
};

export default function CheckoutForm({ items, onPlaced }: CheckoutFormProps) {
  const { user } = useSession();
  const shop = useShop();
  const { paymentMethods } = shop.config;
  const dispatch = useAppDispatch();

  const { data: addresses } = useGetAddressesQuery(undefined, { skip: !user });
  /** Address of a visitor without an account. */
  const [guestAddress, setGuestAddress] = useState<Address>();
  const [chosenId, setChosenId] = useState<string>();
  const saved =
    addresses?.find(({ id }) => id === chosenId) ??
    addresses?.find(({ isDefault }) => isDefault) ??
    addresses?.[0];
  const address = user ? saved : guestAddress;

  const {
    currentData: quote,
    data: lastQuote,
    error: quoteError,
    isFetching,
    refetch,
  } = useGetQuoteQuery(items);
  const { currentData: delivery } = useCheckDeliveryQuery(
    address?.pincode ?? "",
    { skip: !address },
  );

  const [email, setEmail] = useState("");
  const [note, setNote] = useState("");
  const [method, setMethod] = useState<PaymentMethod>();
  const [error, setError] = useState<string>();
  const [place, { isLoading }] = usePlaceOrderMutation();
  /** The same order keeps its key, so a second attempt after a lost connection cannot order twice. */
  const attempt = useRef({ content: "", key: "" });

  const methods = paymentMethods.filter(
    (name) => name !== "cod" || delivery?.codAvailable !== false,
  );
  const payment = methods.find((name) => name === method) ?? methods[0];

  // Another customer or the admin panel may just have changed stock or prices.
  const lastShop = useRef(shop);
  useEffect(() => {
    if (lastShop.current === shop) return;
    lastShop.current = shop;
    void refetch();
  }, [shop, refetch]);

  const order = async () => {
    if (!address) return setError("Add a delivery address first.");
    if (!payment) return setError("We cannot take a payment for this address.");
    if (!quote) return;
    const mail = email.trim();
    if (!user && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail))
      return setError("Enter a valid email address.");

    const content: NewOrder = {
      items,
      ...(saved && user ? { addressId: saved.id } : { address }),
      ...(mail && { email: mail }),
      ...(note.trim() && { customerNote: note.trim() }),
      paymentMethod: payment,
      expectedTotal: quote.total,
    };
    const text = JSON.stringify(content);
    if (attempt.current.content !== text)
      attempt.current = { content: text, key: nanoid() };

    const { data, error } = await place({
      order: content,
      key: attempt.current.key,
    });
    if (data) {
      window.scrollTo({ top: 0 });
      onPlaced(data);
      if (!user) dispatch(guestCartCleared());
      return;
    }
    setError(errorText(error));
    if (outdated.has(errorCode(error) ?? "")) {
      void dispatch(refreshShop());
      void refetch();
    }
  };

  const shownQuote = quote ?? lastQuote;
  const canOrder =
    Boolean(quote?.canCheckout) &&
    !isFetching &&
    delivery?.isServiceable !== false;

  return (
    <main className="page-container flex flex-col gap-6 py-6 sm:py-10 lg:gap-8 lg:py-14">
      <AccountTitle>Checkout</AccountTitle>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-8">
        <div className="flex min-w-0 flex-col gap-6">
          <CheckoutCard number={1} title="Delivery address">
            <AddressStep
              addresses={user ? addresses : guestAddress ? [guestAddress] : []}
              chosen={address}
              onChoose={(id) => {
                setChosenId(id);
                setError(undefined);
              }}
              onGuestAddress={setGuestAddress}
            />
            {delivery && (
              <p
                role="status"
                className={`text-sm leading-[1.45] font-semibold ${delivery.isServiceable ? "text-forest" : "text-rust"}`}
              >
                {describeDelivery(delivery)}
              </p>
            )}
          </CheckoutCard>

          <CheckoutCard number={2} title="Payment">
            <fieldset className="flex flex-col gap-2.5">
              <legend className="sr-only">Payment method</legend>
              {methods.map((name) => (
                <label
                  key={name}
                  className="flex cursor-pointer items-center gap-3 rounded-2xl border-[1.5px] border-taupe px-4 py-3.5 text-[15px] font-bold transition-colors hover:border-moss has-checked:border-moss has-checked:bg-linen"
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={name === payment}
                    onChange={() => setMethod(name)}
                    className="size-4 accent-forest"
                  />
                  <span>
                    {paymentNames[name]}
                    {name === "cod" && (
                      <span className="block text-[13px] font-medium text-umber">
                        Pay when the parcel is at your door.
                      </span>
                    )}
                  </span>
                </label>
              ))}
              {methods.length === 0 && (
                <p className="text-sm font-semibold text-rust">
                  Cash on delivery is not possible for this PIN code.
                </p>
              )}
            </fieldset>
          </CheckoutCard>

          <CheckoutCard number={3} title="Anything else?">
            {!user && (
              <label className="flex flex-col gap-2 text-sm font-bold text-forest">
                Email for your order confirmation
                <input
                  type="email"
                  autoComplete="email"
                  maxLength={120}
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError(undefined);
                  }}
                  className={`${field} font-medium`}
                />
              </label>
            )}
            <label className="flex flex-col gap-2 text-sm font-bold text-forest">
              <span>
                Note for us{" "}
                <span className="font-medium text-umber">(optional)</span>
              </span>
              <textarea
                rows={2}
                maxLength={500}
                value={note}
                onChange={(event) => setNote(event.target.value)}
                className="w-full rounded-xl border border-taupe bg-linen px-4 py-3 text-base font-medium text-ink outline-none transition-colors focus:border-forest"
              />
            </label>
          </CheckoutCard>
        </div>

        <aside
          aria-label="Your order"
          className="flex flex-col gap-5 rounded-3xl bg-ivory p-5 sm:p-7 lg:sticky lg:top-[calc(var(--header-h)+24px)]"
        >
          <Summary quote={shownQuote} isOld={!quote || isFetching} />
          <p
            role="alert"
            className="text-sm leading-[1.45] font-semibold text-rust empty:hidden"
          >
            {error ?? (quoteError ? errorText(quoteError) : null)}
          </p>
          <button
            type="button"
            disabled={!canOrder || isLoading}
            onClick={() => void order()}
            className={mainButton}
          >
            {isLoading
              ? "Placing your order…"
              : quote
                ? `Place order · ${formatPrice(quote.total)}`
                : "Place order"}
          </button>
          <p className="text-center text-[13px] leading-[1.5] text-umber">
            You can cancel free of charge until your parcel leaves us.
          </p>
        </aside>
      </div>
    </main>
  );
}
