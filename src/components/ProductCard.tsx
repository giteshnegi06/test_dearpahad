"use client";

import Image from "next/image";
import Link from "next/link";
import { useChosenSize } from "@/data/chosenSize";
import { discountPercent, formatPrice } from "@/data/price";
import type { Product } from "@/data/products";
import { useProduct } from "@/hooks/useShop";
import AddToCartButton from "./AddToCartButton";
import CardPictures from "./CardPictures";
import SizeSelect from "./SizeSelect";
import WishButton from "./WishButton";

/**
 * Every size is a multiple of --u, which is 1px on a 200px wide card (the Figma size).
 * The whole card therefore scales as one design, on phones too. Most text uses --t, which is the same on wide
 * cards but shrinks more slowly on narrow ones, so it stays readable there.
 */
export default function ProductCard({ product: built }: { product: Product }) {
  const product = useProduct(built) ?? built;
  const { slug, name, localName, category, sizes } = product;
  const [size, chooseSize] = useChosenSize(product);
  const { price, originalPrice } = size;
  const discount = discountPercent(size);
  const { status, message } = size.availability;

  return (
    <div className="@container h-full">
      <article className="flex h-full flex-col gap-[calc(2*var(--u))] overflow-clip rounded-[calc(12*var(--u))] border border-sand bg-ivory px-[calc(10*var(--u))] pb-[calc(9*var(--u))] [--t:max(0.5cqw,0.35cqw+0.3px)] [--u:0.5cqw] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgb(43_30_23/0.1)]">
        <div className="flex items-center justify-between gap-[calc(4*var(--u))] px-[calc(2*var(--u))] py-[calc(6*var(--u))] text-[calc(10*var(--t))] leading-[1.2] font-bold whitespace-nowrap text-forest">
          <p className="min-w-0 truncate text-[0.95em] tracking-[0.01em] uppercase">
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
          <h3 className="grow font-serif text-[calc(19*var(--u))] leading-[1.12] font-semibold tracking-[-0.01em] lining-nums">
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

          {/* Sold out stands on the button. */}
          {status !== "in_stock" && status !== "out_of_stock" && (
            <p className="text-[calc(10*var(--t))] leading-[1.3] font-bold text-clay">
              {message}
            </p>
          )}

          <div className="flex items-center justify-between gap-[calc(3*var(--u))] whitespace-nowrap">
            <p className="flex items-baseline gap-[calc(5*var(--u))] font-price leading-[1.2]">
              <span className="sr-only">Price</span>
              <span className="text-[calc(18*var(--t))] leading-[1.2] font-medium">
                {formatPrice(price)}
              </span>
              {originalPrice && (
                <>
                  <span className="sr-only">Original price</span>
                  <s className="text-[calc(10*var(--t))] leading-[1.2] text-umber">
                    {formatPrice(originalPrice)}
                  </s>
                </>
              )}
            </p>
            {discount > 0 && (
              <p className="rounded-[calc(5*var(--u))] border border-[#c2d2bf] bg-[#e8eee3] px-[calc(6*var(--u))] py-[calc(4*var(--u))] text-[calc(9*var(--t))] leading-[1.2] font-bold whitespace-nowrap text-forest">
                {discount}% OFF
              </p>
            )}
          </div>

          <div className="flex items-center gap-[calc(6*var(--u))]">
            <AddToCartButton
              slug={slug}
              size={size}
              aria-label={`Add ${name}, ${size.label}, to cart`}
              className="flex h-[calc(34*var(--t))] min-w-0 flex-1 cursor-pointer items-center justify-center gap-[calc(5*var(--u))] rounded-[calc(7*var(--u))] bg-forest text-[calc(11*var(--t))] leading-[1.2] font-bold whitespace-nowrap text-ivory transition-colors hover:bg-forest/85"
            >
              <Image
                src="/icons/shopping-bag.svg"
                alt=""
                width={15}
                height={15}
                className="size-[calc(15*var(--u))]"
              />
              {status === "preorder" ? "Pre-order" : "Add to cart"}
            </AddToCartButton>
            <WishButton
              slug={slug}
              name={name}
              className="relative size-[calc(34*var(--t))] shrink-0 rounded-[calc(7*var(--u))] border border-[#d2c4ab] bg-ivory transition-colors hover:bg-oat"
              heartClassName="size-[calc(15*var(--u))]"
            />
          </div>
        </div>
      </article>
    </div>
  );
}
