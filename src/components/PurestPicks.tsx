import Image from "next/image";
import Link from "next/link";
import { purestPicks } from "@/data/products";
import ProductCard from "./ProductCard";

// Sketches hug the section's corners, so they stay in place at any width or height.
const botanicals = [
  { file: "trunk-and-crown", width: 295.65, height: 598.65, className: "top-[-10px] left-[-8px] origin-top-left opacity-89" },
  { file: "left-fruiting-spurs", width: 301.125, height: 200.295, className: "top-[-19px] left-[24px] origin-top-left opacity-89" },
  { file: "eastern-bough", width: 324.385, height: 263.317, className: "top-[-23px] right-[-10px] origin-top-right" },
  { file: "left-fern", width: 161.301, height: 176.755, className: "bottom-[-6px] left-[17px] origin-bottom-left" },
  { file: "western-wild-grasses", width: 322.95, height: 307.198, className: "bottom-[-7px] left-[-10px] origin-bottom-left" },
  { file: "meadow-bentgrass", width: 325.07, height: 341.76, className: "right-[-11px] bottom-[-7px] origin-bottom-right" },
  { file: "eastern-fern", width: 179.848, height: 175.412, className: "right-[44px] bottom-[-8px] origin-bottom-right" },
];

export default function PurestPicks() {
  return (
    <section
      aria-labelledby="picks-title"
      className="relative isolate overflow-hidden bg-oat"
    >
      <div aria-hidden className="absolute inset-0 -z-10 opacity-38">
        {botanicals.map(({ file, width, height, className }) => (
          <Image
            key={file}
            src={`/images/botanical/${file}.svg`}
            alt=""
            width={Math.round(width)}
            height={Math.round(height)}
            style={{ width, height }}
            className={`absolute max-w-none max-lg:scale-50 ${className}`}
          />
        ))}
      </div>

      <div className="page-container flex flex-col items-center gap-9 py-12 lg:gap-12 lg:py-16">
        <div className="flex flex-col items-center gap-3">
          <h2
            id="picks-title"
            className="text-center font-serif text-[32px] leading-[1.2] font-semibold uppercase sm:text-[40px]"
          >
            Our Purest Picks
          </h2>
          <div aria-hidden className="flex h-2.5 items-center gap-[9px]">
            <span className="h-px w-10 bg-sand" />
            <span className="size-1.5 rotate-45 bg-umber" />
            <span className="h-px w-10 bg-sand" />
          </div>
        </div>

        {/* A wrapping row instead of a grid, so an incomplete last row stays centered. */}
        <ul className="flex w-full flex-wrap justify-center gap-(--gap) [--cols:2] [--gap:12px] sm:[--gap:16px] md:[--cols:3] lg:[--cols:4] xl:[--cols:5] xl:[--gap:20px]">
          {purestPicks.map((product, index) => (
            <li
              key={product.slug}
              // Five fill the row on wide screens, so a sixth would sit alone below them.
              className={`w-[calc((100%-(var(--cols)-1)*var(--gap))/var(--cols))] ${index >= 5 ? "xl:hidden" : ""}`}
            >
              <ProductCard product={product} />
            </li>
          ))}
        </ul>

        <Link
          href="/shop"
          className="rounded-full bg-forest px-8 py-3.5 text-[13px] leading-[18px] font-bold whitespace-nowrap text-white uppercase transition-colors hover:bg-forest/85"
        >
          Shop all
        </Link>
      </div>
    </section>
  );
}
