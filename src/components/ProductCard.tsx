"use client";

import Image from "next/image";
import Link from "next/link";
import { useChosenSize } from "@/data/chosenSize";
import { discountPercent, formatPrice } from "@/data/price";
import type { Product } from "@/data/products";
import AddToCartButton from "./AddToCartButton";
import CardPictures from "./CardPictures";
import SizeSelect from "./SizeSelect";

/**
 * Every size is a multiple of --u, which is 1px on a 200px wide card (the Figma size).
 * The whole card therefore scales as one design; narrower cards keep the 1px unit so text stays readable.
 */
export default function ProductCard({ product }: { product: Product }) {
  const { slug, name, localName, category, sizes } = product;
  const [size, chooseSize] = useChosenSize(product);
  const { price, originalPrice } = size;
  const discount = discountPercent(size);

  return (
    <div className="@container h-full">
      <article className="flex h-full flex-col gap-[calc(2*var(--u))] overflow-clip rounded-[calc(12*var(--u))] border border-sand bg-ivory px-[calc(10*var(--u))] pb-[calc(9*var(--u))] [--u:max(1px,0.5cqw)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgb(43_30_23/0.1)]">
        <div className="flex items-center justify-between gap-[calc(4*var(--u))] px-[calc(2*var(--u))] py-[calc(6*var(--u))] text-[calc(10*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-forest">
          {/* On narrow cards a long name takes two lines, which are together as high as the size menu. */}
          <p className="min-w-0 leading-[1.15] tracking-[0.055em] whitespace-normal uppercase">
            {category}
          </p>
          <SizeSelect
            label={`Pack size of ${name}`}
            sizes={sizes}
            value={size.label}
            onChange={chooseSize}
          />
        </div>

        <CardPictures product={product} />

        <div className="flex grow flex-col gap-[calc(6*var(--u))] px-[calc(2*var(--u))] pt-[calc(8*var(--u))] pb-[calc(9*var(--u))]">
          <h3 className="grow font-serif text-[19px] leading-[1.12] font-semibold tracking-[-0.01em] lining-nums @min-[195px]:text-[calc(19*var(--u))]">
            <Link
              href={`/shop/${slug}`}
              className="transition-colors hover:text-clay"
            >
              {name}{" "}
              {localName && (
                <span className="inline-block text-[0.7em] whitespace-nowrap text-umber">
                  ({localName})
                </span>
              )}
            </Link>
          </h3>

          <div className="flex flex-wrap items-center justify-between gap-y-1">
            <p className="flex items-baseline gap-[calc(5*var(--u))] font-price leading-[1.2]">
              <span className="sr-only">Price</span>
              <span className="text-[17px] leading-[1.2] font-medium @min-[195px]:text-[calc(18*var(--u))]">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <>
                  <span className="sr-only">Original price</span>
                  <s className="text-[calc(10*var(--u))] leading-[1.2] text-umber">
                    {formatPrice(originalPrice)}
                  </s>
                </>
              )}
            </p>
            {discount > 0 && (
              <p className="rounded-[calc(5*var(--u))] border border-[#c2d2bf] bg-[#e8eee3] px-[calc(6*var(--u))] py-[calc(4*var(--u))] text-[calc(9*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-forest">
                {discount}% OFF
              </p>
            )}
          </div>

          <div className="flex items-center gap-[calc(6*var(--u))]">
            <AddToCartButton
              slug={slug}
              size={size.label}
              aria-label={`Add ${name}, ${size.label}, to cart`}
              className="flex h-[calc(34*var(--u))] min-w-0 flex-1 cursor-pointer items-center justify-center gap-[calc(5*var(--u))] rounded-[calc(7*var(--u))] bg-forest text-[calc(11*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-ivory transition-colors hover:bg-forest/85"
            >
              <Image
                src="/icons/shopping-bag.svg"
                alt=""
                width={15}
                height={15}
                className="size-[calc(15*var(--u))]"
              />
              Add to cart
            </AddToCartButton>
            <button
              type="button"
              aria-label={`Save ${name}`}
              className="flex size-[calc(34*var(--u))] shrink-0 cursor-pointer items-center justify-center rounded-[calc(7*var(--u))] border border-[#d2c4ab] bg-ivory transition-colors hover:bg-oat"
            >
              <Image
                src="/icons/heart.svg"
                alt=""
                width={15}
                height={15}
                className="size-[calc(15*var(--u))]"
              />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
