"use client";

import Image from "next/image";
import type { Product } from "@/data/products";
import { ArrowRightIcon } from "./icons";
import Skeleton from "./Skeleton";
import { useSlides } from "./useSlides";
import WishButton from "./WishButton";

/** Large photos on the product page: swipe, use the arrows, or pick one of the small pictures. */
export default function ProductGallery({ product }: { product: Product }) {
  const { slug, name, photos = [] } = product;
  const { rowRef, current, onScroll, goTo } = useSlides(photos.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`Pictures of ${name}`}
      className="flex min-w-0 flex-col gap-3"
    >
      <div className="relative overflow-hidden rounded-2xl bg-[#e9ddc5]">
        <div
          ref={rowRef}
          onScroll={onScroll}
          className="flex aspect-square w-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain rounded-2xl [scrollbar-width:none] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-forest"
        >
          {photos.map(({ src, alt }, index) => (
            <div
              key={src}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${photos.length}`}
              className="relative size-full shrink-0 snap-start snap-always"
            >
              <Skeleton />
              <Image
                src={src}
                alt={alt}
                fill
                preload={index === 0}
                sizes="(max-width: 767px) 100vw, (max-width: 1440px) 50vw, 780px"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <WishButton
          slug={slug}
          name={name}
          className="absolute top-3 right-3 size-11 rounded-full bg-ivory/90 shadow-[0_2px_10px_rgb(43_30_23/0.18)] transition-colors hover:bg-ivory sm:top-4 sm:right-4"
          heartClassName="size-[22px]"
        />

        {[
          { label: "Previous picture", step: -1, side: "left-3 sm:left-4" },
          { label: "Next picture", step: 1, side: "right-3 sm:right-4" },
        ].map(({ label, step, side }) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => goTo(current + step)}
            className={`absolute top-1/2 flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-forest shadow-[0_2px_10px_rgb(43_30_23/0.18)] transition-colors hover:bg-forest hover:text-white [&_svg]:size-5 ${side} ${step < 0 ? "[&_svg]:rotate-180" : ""}`}
          >
            <ArrowRightIcon />
          </button>
        ))}
      </div>

      <ul className="grid grid-cols-4 gap-2.5 sm:grid-cols-5 sm:gap-3">
        {photos.map(({ src }, index) => (
          <li key={src}>
            <button
              type="button"
              aria-label={`Show picture ${index + 1} of ${photos.length}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
              className="relative block aspect-square w-full cursor-pointer overflow-hidden rounded-xl opacity-70 ring-1 ring-taupe transition-[opacity,box-shadow] hover:opacity-100 aria-current:opacity-100 aria-current:ring-2 aria-current:ring-moss"
            >
              <Skeleton />
              <Image
                src={src}
                alt=""
                fill
                sizes="130px"
                className="object-cover"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
