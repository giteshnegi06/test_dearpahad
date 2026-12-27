"use client";

import Image from "next/image";
import { useChosenSize } from "@/data/chosenSize";
import { discountPercent, formatPrice } from "@/data/price";
import type { Product, ProductSize } from "@/data/products";
import { useProduct } from "@/hooks/useShop";
import Breadcrumb from "./Breadcrumb";
import DeliveryCheck from "./DeliveryCheck";
import ProductGallery from "./ProductGallery";
import PurchaseButtons from "./PurchaseButtons";

const badgeColors = ["bg-forest", "bg-rust", "bg-[#5a4436]"];

export default function ProductOverview({
  product: built,
}: {
  product: Product;
}) {
  const product = useProduct(built) ?? built;
  const { name, localName, category, categorySlug, sizes } = product;
  const [size, chooseSize] = useChosenSize(product);
  const { price, originalPrice } = size;
  const discount = discountPercent(size);

  return (
    <section
      aria-labelledby="product-title"
      className="page-container flex flex-col gap-5 pt-5 pb-10 lg:gap-6 lg:pt-[30px] lg:pb-14"
    >
      <Breadcrumb
        parents={[
          { name: "Home", href: "/" },
          { name: "Shop", href: "/shop" },
          { name: category, href: `/shop?category=${categorySlug}` },
        ]}
        current={name}
      />

      <div className="grid grid-cols-1 items-start gap-x-8 gap-y-7 md:grid-cols-[minmax(0,624fr)_minmax(0,592fr)] lg:gap-x-10 xl:gap-x-16">
        <ProductGallery product={product} />

        <div className="flex flex-col gap-3">
          <ul className="flex flex-wrap gap-[7px]">
            {product.badges.map((badge, index) => (
              <li
                key={badge}
                className={`rounded-[7px] px-2.5 py-[7px] text-xs leading-[1.22] font-bold text-white ${badgeColors[index % badgeColors.length]}`}
              >
                {badge}
              </li>
            ))}
          </ul>

          <h1
            id="product-title"
            className="border-b border-taupe pb-3 font-serif text-[40px] leading-[1.04] font-semibold lining-nums sm:text-[54px] md:text-[42px] lg:text-[46px] xl:text-[54px]"
          >
            {name}{" "}
            {localName && (
              <span className="inline-block text-[0.55em] whitespace-nowrap text-umber">
                ({localName})
              </span>
            )}
          </h1>

          <p className="text-[13px] leading-[1.55] text-umber">
            Vendor: <span className="font-bold text-forest">dearpahad</span>
          </p>

          <p className="flex items-center gap-2.5 leading-[1.25]">
            <span className="sr-only">Price</span>
            <span className="text-[30px] leading-[1.25] font-bold">
              {formatPrice(price)}
            </span>
            {originalPrice && (
              <>
                <span className="sr-only">Original price</span>
                <s className="text-base leading-[1.25] text-umber">
                  {formatPrice(originalPrice)}
                </s>
              </>
            )}
            {discount > 0 && (
              <span className="rounded-[7px] bg-rust px-[7px] py-[3px] text-xs leading-[1.22] font-bold text-white">
                {discount}% off
              </span>
            )}
          </p>

          <p className="text-base leading-[1.58] text-umber">{product.intro}</p>

          <fieldset className="flex min-w-0 flex-col">
            <legend className="mb-[7px] text-base leading-[1.22] font-bold text-forest">
              Select Pack
            </legend>
            <div
              className={`grid gap-2 sm:grid-cols-3 sm:gap-2.5 ${sizes.length === 3 ? "grid-cols-3" : "grid-cols-2"}`}
            >
              {sizes.map((option) => (
                <PackOption
                  key={option.label}
                  name={`pack-${product.slug}`}
                  size={option}
                  checked={option === size}
                  onChoose={() => chooseSize(option.label)}
                />
              ))}
            </div>
          </fieldset>

          <PurchaseButtons slug={product.slug} size={size} name={name} />
          <DeliveryCheck />
        </div>
      </div>
    </section>
  );
}

type PackOptionProps = {
  /** Shared by all packs of one product, so that only one can be chosen. */
  name: string;
  size: ProductSize;
  checked: boolean;
  onChoose: () => void;
};

function PackOption({ name, size, checked, onChoose }: PackOptionProps) {
  const discount = discountPercent(size);
  const label = (
    <span className="text-[15px] leading-[1.22] font-semibold">
      {size.label}
    </span>
  );

  return (
    <label className="flex cursor-pointer flex-col gap-[7px] rounded-xl border-[1.5px] border-taupe px-2 py-[11px] sm:px-[13px] md:max-lg:px-2 transition-colors hover:border-moss has-checked:border-moss has-checked:bg-linen has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest">
      <input
        type="radio"
        name={name}
        value={size.label}
        checked={checked}
        onChange={onChoose}
        className="sr-only"
      />
      <span className="flex min-h-5 items-center justify-between">
        {discount > 0 ? (
          <span className="rounded-[7px] bg-[#e5eadc] px-1.5 py-[3px] text-[11px] leading-[1.22] font-bold whitespace-nowrap text-forest sm:text-xs">
            {discount}% off
          </span>
        ) : (
          label
        )}
        <span
          className={`flex size-5 items-center justify-center rounded-full ${checked ? "bg-moss" : "border-[1.5px] border-taupe"}`}
        >
          {checked && (
            <Image src="/icons/check.svg" alt="" width={16} height={16} />
          )}
        </span>
      </span>
      {discount > 0 && label}
      <span className="flex flex-wrap items-center gap-x-1.5">
        <span className="text-[17px] leading-[1.22] font-bold sm:text-[19px] md:max-lg:text-[17px]">
          {formatPrice(size.price)}
        </span>
        {size.originalPrice && (
          <s className="text-[13px] leading-[1.55] text-umber">
            {formatPrice(size.originalPrice)}
          </s>
        )}
        {!size.availability.canBuy && (
          <span className="text-xs leading-[1.55] font-bold text-rust">
            Sold out
          </span>
        )}
      </span>
    </label>
  );
}
