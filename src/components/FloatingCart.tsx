"use client";

import Image from "next/image";
import { openCart, useCart } from "@/hooks/useCart";
import { cartPlace } from "@/data/cartLift";
import BackgroundVideo from "./BackgroundVideo";
import { ArrowRightIcon } from "./icons";

const maxPhotos = 5;

/** Button at the bottom of every page while something is in the cart. */
export default function FloatingCart() {
  const { lines, count } = useCart();
  const items = `${count} ${count === 1 ? "Item" : "Items"}`;
  // Two sizes of one product share a photo.
  const inCart = [...new Set(lines.map(({ product }) => product))];
  const photos = inCart.slice(-maxPhotos);
  const hidden = inCart.length - photos.length;

  return (
    <>
      <p role="status" className="sr-only">
        {count > 0 && `${items} in your cart`}
      </p>

      {count > 0 && (
        <div
          ref={cartPlace}
          className="floating-cart-place pointer-events-none fixed inset-x-0 bottom-[max(16px,env(safe-area-inset-bottom))] z-40 flex justify-center px-4"
        >
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`View your cart, ${items}`}
            onClick={openCart}
            className="floating-cart group pointer-events-auto relative isolate flex h-13 min-w-[205px] cursor-pointer items-center gap-2.5 overflow-hidden rounded-full bg-forest bg-[url(/images/cart-farmers.webp)] bg-cover bg-center p-1.5 text-left text-white shadow-[0_10px_32px_rgb(27_46_33/0.5)] ring-2 ring-white/70 sm:h-16 sm:min-w-[260px] sm:gap-3.5 sm:p-2"
          >
            <BackgroundVideo small src="/videos/cart-farmers.mp4" />
            {/* Keeps the white text readable over the bright snow. */}
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-linear-to-r from-forest/30 via-forest/60 to-forest/10"
            />

            <span className="flex shrink-0 items-center">
              {hidden > 0 && (
                <span className="flex size-10 items-center justify-center rounded-full border-2 border-white bg-forest text-xs font-bold sm:size-12">
                  +{hidden}
                </span>
              )}
              {photos.map((product, index) => (
                <span
                  key={product.slug}
                  className={`cart-pop flex size-10 items-center justify-center rounded-full border-2 border-white bg-[#e9ddc5] sm:size-12 ${index > 0 || hidden > 0 ? "-ml-[22px] sm:-ml-[26px]" : ""}`}
                >
                  <Image
                    src={product.image}
                    alt=""
                    width={38}
                    height={38}
                    className="size-[31px] object-contain sm:size-[38px]"
                  />
                </span>
              ))}
            </span>

            <span className="flex flex-1 flex-col whitespace-nowrap text-shadow-sm">
              {/* The key replays the pop each time the number changes. */}
              <span
                key={count}
                className="cart-pop origin-left text-[13px] leading-[1.25] font-extrabold sm:text-[15px]"
              >
                {items}
              </span>
              <span className="text-[11px] leading-[1.3] font-semibold sm:text-xs">
                View your cart
              </span>
            </span>

            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-cream text-forest sm:size-12 transition-transform group-hover:translate-x-0.5">
              <ArrowRightIcon />
            </span>
          </button>
        </div>
      )}
    </>
  );
}
