import Link from "next/link";
import { getShop } from "@/server/shop";
import ProductCard from "./ProductCard";

type MoreProductsProps = {
  /** Product to leave out, on its own page. */
  currentSlug?: string;
  title?: string;
};

/** Products in one full row on wide screens. */
export default async function MoreProducts({
  currentSlug,
  title = "More from the pantry",
}: MoreProductsProps) {
  const { products } = await getShop();
  const others = products
    .filter(({ slug }) => slug !== currentSlug)
    .slice(0, 5);
  const isFour = others.length === 4;

  return (
    <section
      aria-labelledby="more-title"
      className="page-container flex flex-col gap-6 py-10 lg:py-13"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="more-title"
          className="font-serif text-[clamp(20px,6vw,30px)] leading-[1.15] font-semibold sm:text-[44px] sm:leading-[1.25]"
        >
          {title}
        </h2>
        <Link
          href="/shop"
          className="shrink-0 rounded-full border border-taupe px-4 py-3 text-xs leading-[1.25] font-bold tracking-[1.5px] whitespace-nowrap text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-white sm:px-[23px] sm:py-3.5"
        >
          Shop all
        </Link>
      </div>
      {/* Four products get four wider columns on large screens, so the row has no empty place at its end. */}
      <ul
        className={`product-list justify-center ${isFour ? "xl:[--cols:4]" : ""}`}
      >
        {others.map((product, index) => (
          <li
            key={product.slug}
            // Left out where it would sit alone below a full row.
            className={
              isFour && index === 3
                ? "md:max-lg:hidden"
                : index === 4
                  ? "lg:max-xl:hidden"
                  : ""
            }
          >
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
