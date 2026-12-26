"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  addToCart,
  cartDialogId,
  type CartLine,
  clearCart,
  removeFromCart,
  setQuantity,
  useCart,
} from "@/data/cart";
import { discountPercent, formatPrice, freeShippingFrom } from "@/data/price";
import { type Product, products } from "@/data/products";
import { CloseIcon, TrashIcon, TruckIcon } from "./icons";
import QuantityStepper from "./QuantityStepper";

/** Cart panel at the right edge. openCart() in data/cart.ts opens it from anywhere. */
export default function CartDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [checkoutNote, setCheckoutNote] = useState(false);
  const { lines, total } = useCart();
  const close = () => dialogRef.current?.close();

  const suggestions = products.filter(
    ({ slug }) => !lines.some(({ product }) => product.slug === slug),
  );

  useEffect(() => {
    // The Back button changes the page below the panel, so the panel gets out of the way.
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  return (
    <dialog
      ref={dialogRef}
      id={cartDialogId}
      aria-labelledby="cart-title"
      onClose={() => setCheckoutNote(false)}
      // The panel's content fills the dialog, so only a click on the dimmed page lands on the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[420px] overflow-hidden bg-cream text-ink shadow-[-12px_0_40px_rgb(27_46_33/0.25)]"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-sand px-5 py-3 sm:px-6">
          <h2
            id="cart-title"
            className="font-serif text-[28px] leading-[1.2] font-semibold text-forest"
          >
            Your cart
          </h2>
          <button
            type="button"
            aria-label="Close cart"
            onClick={close}
            className="-mr-1.5 flex size-10 cursor-pointer items-center justify-center rounded-full border border-taupe text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white [&_svg]:size-[18px]"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pb-6 [scrollbar-width:none] sm:px-6">
          {lines.length > 0 ? (
            <>
              <DeliveryProgress total={total} />
              <button
                type="button"
                onClick={clearCart}
                className="mt-3 flex cursor-pointer items-center gap-1.5 self-end rounded-full border border-rust/50 px-3 py-1.5 text-xs leading-[1.25] font-semibold text-rust transition-colors hover:bg-rust hover:text-white [&_svg]:size-3.5"
              >
                <TrashIcon />
                Clear cart
              </button>
              <ul className="divide-y divide-sand border-b border-sand">
                {lines.map((line) => (
                  <CartRow
                    key={`${line.product.slug} ${line.size.label}`}
                    line={line}
                    onNavigate={close}
                  />
                ))}
              </ul>
            </>
          ) : (
            <div className="flex flex-col items-center gap-4 border-b border-sand py-12 text-center">
              <p className="font-serif text-2xl leading-[1.2] font-semibold">
                Your cart is empty
              </p>
              <Link
                href="/shop"
                onClick={close}
                className="rounded-full bg-moss px-7 py-3.5 text-xs leading-[1.25] font-bold tracking-[1.5px] text-white uppercase transition-colors hover:bg-forest"
              >
                Shop all
              </Link>
            </div>
          )}

          {suggestions.length > 0 && (
            <section aria-labelledby="cart-more-title" className="pt-5">
              <h3
                id="cart-more-title"
                className="font-serif text-[22px] leading-[1.2] font-semibold text-forest"
              >
                More from the pantry
              </h3>
              {/* Runs to the panel's edges, so a cut-off card shows that the row scrolls. */}
              <ul className="-mx-5 mt-3 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 [scrollbar-color:var(--color-taupe)_transparent] [scrollbar-width:thin] sm:-mx-6 sm:scroll-px-6 sm:px-6">
                {suggestions.map((product) => (
                  <Suggestion
                    key={product.slug}
                    product={product}
                    onNavigate={close}
                  />
                ))}
              </ul>
            </section>
          )}
        </div>

        {lines.length > 0 && (
          <div className="flex flex-col gap-3 border-t border-taupe bg-oat px-5 pt-4 pb-[max(16px,env(safe-area-inset-bottom))] sm:px-6">
            <p className="flex items-baseline justify-between">
              <span className="text-[15px] font-semibold">Estimated total</span>
              <span className="text-[22px] leading-[1.2] font-bold">
                {formatPrice(total)}
              </span>
            </p>
            <button
              type="button"
              onClick={() => setCheckoutNote(true)}
              className="h-12 cursor-pointer rounded-full bg-moss text-[13px] font-bold tracking-[1.5px] text-white uppercase transition-colors hover:bg-forest"
            >
              Buy now
            </button>
            {/* No checkout is connected yet. */}
            <p
              role="status"
              className="text-center text-[13px] leading-[1.3] font-semibold text-forest empty:hidden"
            >
              {checkoutNote && "Online checkout is coming soon."}
            </p>
            <p className="text-center text-xs leading-[1.4] text-umber">
              UPI, card, NetBanking or cash on delivery
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}

function DeliveryProgress({ total }: { total: number }) {
  const missing = Math.max(freeShippingFrom - total, 0);
  const percent = Math.min((total / freeShippingFrom) * 100, 100);

  return (
    <div className="pt-4">
      <p
        role="status"
        className="text-center text-[15px] leading-[1.4] font-semibold text-forest"
      >
        {missing > 0 ? (
          <>
            Add <span className="text-rust">{formatPrice(missing)}</span> more
            for free delivery
          </>
        ) : (
          "You have unlocked free delivery!"
        )}
      </p>
      <div className="mt-2 flex w-16 flex-col items-center text-[11px] leading-[1.3] font-bold text-umber ml-auto">
        {formatPrice(freeShippingFrom)}
      </div>
      <div className="relative my-1 flex h-9 items-center pr-8">
        <div
          role="progressbar"
          aria-label="Progress to free delivery"
          aria-valuemin={0}
          aria-valuemax={freeShippingFrom}
          aria-valuenow={Math.min(total, freeShippingFrom)}
          aria-valuetext={`${formatPrice(total)} of ${formatPrice(freeShippingFrom)}`}
          className="h-2 w-full overflow-hidden rounded-full bg-taupe"
        >
          <div
            style={{ width: `${percent}%` }}
            className="h-full rounded-full bg-moss transition-[width] duration-500 motion-reduce:transition-none"
          />
        </div>
        <span
          className={`absolute right-[14px] flex size-9 items-center justify-center rounded-full border-2 transition-colors duration-500 [&_svg]:size-[18px] ${missing > 0 ? "border-taupe bg-cream text-umber" : "border-moss bg-moss text-white"}`}
        >
          <TruckIcon />
        </span>
      </div>
      <p className="ml-auto w-16 text-center text-[11px] leading-[1.2] font-bold text-umber">
        Free delivery
      </p>
    </div>
  );
}

const photoTile =
  "relative block shrink-0 overflow-hidden rounded-[10px] bg-[url(/images/products/card-background.webp)] bg-cover bg-bottom";

type CartRowProps = { line: CartLine; onNavigate: () => void };

function CartRow({
  line: { product, size, quantity },
  onNavigate,
}: CartRowProps) {
  const { slug, name, image } = product;
  const { label, price, originalPrice } = size;

  return (
    <li className="flex gap-3.5 py-4">
      <Link
        href={`/shop/${slug}`}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden
        className={`${photoTile} size-[84px]`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="84px"
          className="object-contain p-1.5"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <p className="font-serif text-[19px] leading-[1.15] font-semibold lining-nums">
            <Link
              href={`/shop/${slug}`}
              onClick={onNavigate}
              className="hover:text-clay"
            >
              {name}
            </Link>
            <span className="block pt-0.5 font-sans text-xs leading-[1.3] font-medium text-umber">
              {label}
            </span>
          </p>
          <button
            type="button"
            aria-label={`Remove ${name}, ${label}`}
            onClick={() => removeFromCart(slug, label)}
            className="-mt-1.5 -mr-2 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-umber transition-colors hover:bg-rust/10 hover:text-rust [&_svg]:size-[18px]"
          >
            <TrashIcon />
          </button>
        </div>
        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            label={`Quantity of ${name}, ${label}`}
            quantity={quantity}
            onChange={(next) => setQuantity(slug, label, next)}
            className="h-9 w-[104px] bg-linen"
          />
          <p className="flex items-baseline gap-1.5">
            {originalPrice && (
              <s className="text-xs text-umber">
                {formatPrice(originalPrice * quantity)}
              </s>
            )}
            <span className="text-base font-bold">
              {formatPrice(price * quantity)}
            </span>
          </p>
        </div>
      </div>
    </li>
  );
}

type SuggestionProps = { product: Product; onNavigate: () => void };

function Suggestion({ product, onNavigate }: SuggestionProps) {
  const { slug, name, sizes, image } = product;
  const { label, price, originalPrice } = sizes[0];
  const discount = discountPercent(sizes[0]);

  return (
    <li className="flex w-[148px] shrink-0 snap-start flex-col gap-2 rounded-xl border border-sand bg-ivory p-2">
      <Link
        href={`/shop/${slug}`}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden
        className={`${photoTile} h-[118px]`}
      >
        <Image
          src={image}
          alt=""
          fill
          sizes="132px"
          className="object-contain p-1.5"
        />
        {discount > 0 && (
          <span className="absolute top-1.5 right-1.5 rounded-[6px] bg-rust px-1.5 py-1 text-[10px] leading-none font-bold text-white">
            {discount}% off
          </span>
        )}
      </Link>
      <p className="grow font-serif text-[17px] leading-[1.15] font-semibold lining-nums">
        <Link
          href={`/shop/${slug}`}
          onClick={onNavigate}
          className="hover:text-clay"
        >
          {name}
        </Link>
      </p>
      <div>
        <p className="flex items-baseline gap-1.5">
          <span className="text-[15px] leading-[1.25] font-bold">
            {formatPrice(price)}
          </span>
          {originalPrice && (
            <s className="text-[11px] text-umber">
              {formatPrice(originalPrice)}
            </s>
          )}
        </p>
        <p className="text-[11px] leading-[1.4] font-semibold text-moss">
          {originalPrice
            ? `You save ${formatPrice(originalPrice - price)}`
            : label}
        </p>
      </div>
      <button
        type="button"
        aria-label={`Add ${name} to cart`}
        onClick={() => addToCart(slug, label)}
        className="h-9 cursor-pointer rounded-lg bg-forest text-xs font-bold text-ivory transition-colors hover:bg-moss"
      >
        Add +
      </button>
    </li>
  );
}
