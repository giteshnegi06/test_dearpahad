import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";

const formatPrice = (amount: number) => `₹${amount.toLocaleString("en-IN")}`;

/**
 * Every size is a multiple of --u, which is 1px on a 200px wide card (the Figma size).
 * The whole card therefore scales as one design; narrower cards keep the 1px unit so text stays readable.
 */
export default function ProductCard({ product }: { product: Product }) {
  const { slug, name, category, size, price, originalPrice, image } = product;
  const discount = Math.round((1 - price / originalPrice) * 100);

  return (
    <div className="@container h-full">
      <article className="flex h-full flex-col gap-[calc(2*var(--u))] overflow-clip rounded-[calc(12*var(--u))] border border-sand bg-ivory px-[calc(10*var(--u))] pb-[calc(9*var(--u))] [--u:max(1px,0.5cqw)] transition-shadow duration-300 hover:shadow-[0_8px_24px_rgb(43_30_23/0.1)]">
        <div className="flex items-center justify-between px-[calc(2*var(--u))] py-[calc(8*var(--u))] text-[calc(10*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-forest">
          <p className="tracking-[0.055em] uppercase">{category}</p>
          <p>{size}</p>
        </div>

        <div className="relative flex aspect-[178/184] items-center justify-center overflow-hidden rounded-[calc(9*var(--u))]">
          <Image
            src="/images/products/card-background.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 50vw, 312px"
            className="object-cover object-bottom"
          />
          {/* Product shots are trimmed to their edges, so one height keeps every pack the same size. */}
          <div className="relative h-[91%] w-full">
            <Image
              src={image}
              alt={`${name}, ${size} pack`}
              fill
              sizes="(max-width: 768px) 50vw, 312px"
              className="object-contain"
            />
          </div>
        </div>

        <div className="flex grow flex-col gap-[calc(6*var(--u))] px-[calc(2*var(--u))] pt-[calc(8*var(--u))] pb-[calc(9*var(--u))]">
          <div className="flex flex-wrap items-center justify-between gap-y-1">
            <p className="flex items-baseline gap-[calc(5*var(--u))] font-price leading-[1.2]">
              <span className="sr-only">Price</span>
              <span className="text-[18px] leading-[1.2] font-bold @min-[195px]:text-[calc(20*var(--u))]">
                {formatPrice(price)}
              </span>
              <span className="sr-only">Original price</span>
              <s className="text-[calc(10*var(--u))] leading-[1.2] text-umber">
                {formatPrice(originalPrice)}
              </s>
            </p>
            <p className="rounded-[calc(5*var(--u))] border border-[#c2d2bf] bg-[#e8eee3] px-[calc(6*var(--u))] py-[calc(4*var(--u))] text-[calc(9*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-forest">
              {discount}% OFF
            </p>
          </div>

          <h3 className="font-serif text-[17px] leading-[1.1] font-bold @min-[195px]:text-[calc(18*var(--u))]">
            <Link href={`/shop/${slug}`} className="hover:text-clay">
              {name}
            </Link>
          </h3>

          <div className="mt-auto flex items-center gap-[calc(6*var(--u))]">
            <button
              type="button"
              aria-label={`Add ${name} to cart`}
              className="flex h-[calc(34*var(--u))] min-w-0 flex-1 cursor-pointer items-center justify-center gap-[calc(5*var(--u))] rounded-[calc(7*var(--u))] bg-forest text-[calc(11*var(--u))] leading-[1.2] font-bold whitespace-nowrap text-ivory transition-colors hover:bg-forest/85"
            >
              <Image src="/icons/shopping-bag.svg" alt="" width={15} height={15} className="size-[calc(15*var(--u))]" />
              Add to cart
            </button>
            <button
              type="button"
              aria-label={`Save ${name}`}
              className="flex size-[calc(34*var(--u))] shrink-0 cursor-pointer items-center justify-center rounded-[calc(7*var(--u))] border border-[#d2c4ab] bg-ivory transition-colors hover:bg-oat"
            >
              <Image src="/icons/heart.svg" alt="" width={15} height={15} className="size-[calc(15*var(--u))]" />
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
