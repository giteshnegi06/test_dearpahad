"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type UIEvent, useEffect, useRef, useState } from "react";
import {
  cartDialogId,
  type CartLine,
  useCart,
  useCartActions,
} from "@/hooks/useCart";
import { useShop } from "@/hooks/useShop";
import { showDay } from "@/data/date";
import { discountPercent, formatPrice, showPayments } from "@/data/price";
import type { Product } from "@/data/products";
import DeliveryRoad from "./DeliveryRoad";
import { CloseIcon, TrashIcon } from "./icons";
import QuantityStepper from "./QuantityStepper";
import Skeleton from "./Skeleton";

/** Cart panel at the right edge. openCart() in hooks/useCart.ts opens it from anywhere. */
export default function CartDrawer() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const skyEndRef = useRef<HTMLSpanElement>(null);
  const router = useRouter();
  const { products, config } = useShop();
  const skyRef = useRef<HTMLDivElement>(null);
  /** The clouds are about to reach the title and the cross, which are dark from then on. */
  const [dark, setDark] = useState(false);
  const { lines, total, isAvailable } = useCart();
  const close = () => dialogRef.current?.close();

  const suggestions = products.filter(
    ({ slug, sizes }) =>
      sizes[0].availability.canBuy &&
      !lines.some(({ product }) => product.slug === slug),
  );

  useEffect(() => {
    // The Back button changes the page below the panel, so the panel gets out of the way.
    window.addEventListener("popstate", close);
    return () => window.removeEventListener("popstate", close);
  }, []);

  useEffect(() => {
    const end = skyEndRef.current;
    if (!end) return;
    const observer = new IntersectionObserver(
      ([entry]) =>
        setDark(entry.boundingClientRect.top < (entry.rootBounds?.top ?? 0)),
      { root: end.parentElement },
    );
    observer.observe(end);
    return () => observer.disconnect();
  }, []);

  // Browsers that can tie the sky to the scrolling do it in globals.css, see "cart-sky".
  const moveSky = (event: UIEvent<HTMLDivElement>) => {
    if (!skyRef.current || CSS.supports("timeline-scope: --cart")) return;
    skyRef.current.style.transform = `translateY(${-event.currentTarget.scrollTop}px)`;
  };

  return (
    <dialog
      ref={dialogRef}
      id={cartDialogId}
      aria-labelledby="cart-title"
      // The panel's content fills the dialog, so only a click on the dimmed page lands on the dialog itself.
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
      className="cart-drawer fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-[480px] overflow-hidden bg-cream text-ink shadow-[-12px_0_40px_rgb(27_46_33/0.25)]"
    >
      <div className="flex h-full flex-col">
        <div
          className={`cart-body relative flex min-h-0 flex-1 flex-col overflow-clip ${lines.length > 0 ? "[--sky-y:-56px] sm:[--sky-y:-80px]" : ""}`}
        >
          <Image
            src="/images/footer/ridge.webp"
            alt=""
            width={1920}
            height={570}
            sizes="700px"
            className="pointer-events-none absolute bottom-0 left-1/2 w-[620px] max-w-none -translate-x-[62%] sm:w-[700px] opacity-35"
          />
          <div
            ref={skyRef}
            aria-hidden
            className="cart-sky absolute inset-x-0 top-0 h-[300px] sm:h-[342px]"
          />
          {/* No background: white over the mountains, dark as soon as the clouds come up. The light glow keeps
                the dark letters readable on the last of the rocks. */}
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-5 py-3 sm:px-6">
            <h2
              id="cart-title"
              // Gets the focus on opening, else the cross would show a focus ring.
              tabIndex={-1}
              data-dark={dark || undefined}
              className="outline-none font-serif text-[28px] leading-[1.2] font-semibold text-white transition-colors duration-300 text-shadow-[0_1px_8px_rgb(20_20_20/0.55)] data-dark:text-forest data-dark:[text-shadow:0_0_2px_#fffaf0,0_0_6px_#fffaf0,0_0_14px_#fffaf0]"
            >
              Your cart
            </h2>
            <button
              type="button"
              aria-label="Close cart"
              data-dark={dark || undefined}
              onClick={close}
              className="-mr-1.5 flex size-10 cursor-pointer items-center justify-center rounded-full border border-white/50 text-white transition-colors duration-300 data-dark:border-forest/70 data-dark:text-forest data-dark:[&_svg]:[filter:drop-shadow(0_0_2px_#fffaf0)_drop-shadow(0_0_5px_#fffaf0)] hover:border-white hover:bg-white hover:text-forest focus-visible:outline-white data-dark:focus-visible:outline-forest [&_svg]:size-[18px]"
            >
              <CloseIcon />
            </button>
          </div>
          <div
            onScroll={moveSky}
            className={`cart-scroll relative flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain px-5 pt-16 outline-none [scrollbar-width:none] sm:px-6 ${lines.length > 0 ? "pb-50" : "pb-6"}`}
          >
            {/* When this reaches the top, the title and the cross turn dark. */}
            <span
              ref={skyEndRef}
              aria-hidden
              className="absolute top-[calc(156px+var(--sky-y,0px))] sm:top-[calc(178px+var(--sky-y,0px))] h-px w-px"
            />

            {lines.length > 0 ? (
              <>
                <ul className="mt-32 divide-y sm:mt-36 divide-sand border-b border-sand">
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
              <div className="flex flex-col items-center gap-4 border-b border-sand pt-56 pb-12 text-center">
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
                  className="font-serif text-[22px] leading-[1.2] font-semibold text-forest sm:text-2xl"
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
        </div>

        {/* Mist behind the road on the card, so that no product shows right behind the truck. */}
        {lines.length > 0 && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-[calc(max(12px,env(safe-area-inset-bottom))+72px)] h-30 bg-[linear-gradient(transparent,var(--color-cream)_45%_65%,transparent)]"
          />
        )}
        {/* Glass card: the products scroll through behind it. */}
        {lines.length > 0 && (
          <div className="absolute inset-x-3 bottom-[max(12px,env(safe-area-inset-bottom))] rounded-[26px] border border-white/80 bg-linear-to-b from-white/65 to-white/50 px-4 pt-3 pb-3 shadow-[0_12px_36px_rgb(43_30_23/0.22),inset_0_1px_0_white] backdrop-blur-lg backdrop-saturate-150">
            <DeliveryRoad total={total} />
            <div className="mt-2 flex items-center justify-between gap-4">
              <p className="shrink-0 pl-1">
                <span className="block text-xs leading-[1.3] font-semibold text-umber">
                  Estimated total
                </span>
                <span className="block text-2xl leading-[1.2] font-bold">
                  {formatPrice(total)}
                </span>
              </p>
              <button
                type="button"
                disabled={!isAvailable}
                onClick={() => {
                  close();
                  router.push("/checkout");
                }}
                className="h-12 max-w-[210px] flex-1 sm:max-w-[240px] cursor-pointer rounded-full bg-forest text-[13px] font-bold tracking-[1.5px] text-white uppercase transition-colors hover:bg-moss disabled:cursor-default disabled:opacity-50"
              >
                Buy now
              </button>
            </div>
            <p
              role="status"
              className="pt-2 text-center text-[13px] leading-[1.3] font-semibold text-forest empty:hidden"
            >
              {!isAvailable && "Please change what is sold out first."}
            </p>
            <p className="pt-2 text-center text-[11px] leading-[1.4] font-medium text-umber">
              Pay by {showPayments(config.paymentMethods)}
            </p>
          </div>
        )}
      </div>
    </dialog>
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
  const { label, price, originalPrice, availability } = size;
  const { canBuy, maxQuantity, shipsNow, expectedDate } = availability;
  const { setQuantity, removeFromCart } = useCartActions();

  return (
    <li className="flex gap-3.5 py-4">
      <Link
        href={`/shop/${slug}`}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden
        className={`${photoTile} size-[84px] sm:size-[100px]`}
      >
        <Skeleton soft />
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 100px, 84px"
          className="object-contain p-1.5"
        />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
        <div className="flex items-start justify-between gap-2">
          <p className="font-serif text-[19px] leading-[1.15] font-semibold lining-nums sm:text-[22px]">
            <Link
              href={`/shop/${slug}`}
              onClick={onNavigate}
              className="hover:text-clay"
            >
              {name}
            </Link>
            <span className="block pt-0.5 font-sans text-xs leading-[1.3] font-medium text-umber sm:text-[13px]">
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
        {quantity > maxQuantity ? (
          <p className="text-xs leading-[1.35] font-bold text-rust">
            {canBuy ? `Only ${maxQuantity} left` : "Sold out"}
          </p>
        ) : (
          quantity > shipsNow && (
            <p className="text-xs leading-[1.35] font-bold text-clay">
              {expectedDate
                ? `Ships after ${showDay(expectedDate)}`
                : "Ships as soon as new stock is here"}
            </p>
          )
        )}
        <div className="flex items-center justify-between gap-2">
          <QuantityStepper
            label={`Quantity of ${name}, ${label}`}
            quantity={quantity}
            max={maxQuantity}
            onChange={(next) => setQuantity(slug, label, next)}
            className="h-9 w-[104px] bg-linen"
          />
          <p className="flex items-baseline gap-1.5">
            {originalPrice && (
              <s className="text-xs text-umber">
                {formatPrice(originalPrice * quantity)}
              </s>
            )}
            <span className="text-base font-bold sm:text-lg">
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
  const { addToCart } = useCartActions();

  return (
    <li className="flex w-[148px] shrink-0 sm:w-[168px] snap-start flex-col gap-2 rounded-xl border border-sand bg-ivory p-2">
      <Link
        href={`/shop/${slug}`}
        onClick={onNavigate}
        tabIndex={-1}
        aria-hidden
        className={`${photoTile} h-[118px] sm:h-[136px]`}
      >
        <Skeleton soft />
        <Image
          src={image}
          alt=""
          fill
          sizes="(min-width: 640px) 152px, 132px"
          className="object-contain p-1.5"
        />
        {discount > 0 && (
          <span className="absolute top-1.5 right-1.5 rounded-[6px] bg-rust px-1.5 py-1 text-[10px] leading-none font-bold text-white">
            {discount}% off
          </span>
        )}
      </Link>
      <p className="grow font-serif text-[17px] leading-[1.15] font-semibold lining-nums sm:text-[19px]">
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
