import Link from "next/link";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

type MoreProductsProps = {
  /** Product to leave out, on its own page. */
  currentSlug?: string;
  title?: string;
};

/** Products in one full row on wide screens. */
export default function MoreProducts({
  currentSlug,
  title = "More from the pantry",
}: MoreProductsProps) {
  const others = products
    .filter(({ slug }) => slug !== currentSlug)
    .slice(0, 5);
  // Four products get four wider columns, so the row has no empty place at its end.
  const columns =
    others.length === 5
      ? "md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
      : "lg:grid-cols-4";

  return (
    <section
      aria-labelledby="more-title"
      className="page-container flex flex-col gap-6 py-10 lg:py-13"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id="more-title"
          className="font-serif text-[30px] leading-[1.15] font-semibold sm:text-[44px] sm:leading-[1.25]"
        >
          {title}
        </h2>
        <Link
          href="/shop"
          className="shrink-0 rounded-full border border-taupe px-[18px] py-3 text-xs leading-[1.25] font-bold tracking-[1.5px] whitespace-nowrap text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-white sm:px-[23px] sm:py-3.5"
        >
          Shop all
        </Link>
      </div>
      <ul className={`grid grid-cols-2 gap-3 sm:gap-4 xl:gap-5 ${columns}`}>
        {others.map((product) => (
          <li key={product.slug}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
}
