"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories, products } from "@/data/products";
import ProductCard from "./ProductCard";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
];

const pill =
  "rounded-full border px-4 py-3 text-[11px] leading-[1.24] font-bold tracking-[1.55px] whitespace-nowrap transition-colors sm:px-5";

function shopUrl(category: string | null, sort: string) {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (sort !== "featured") params.set("sort", sort);
  const query = params.toString();
  return query ? `/shop?${query}` : "/shop";
}

/** Product list with its filter and sort order read from the address, so a filtered list can be shared. */
export default function ProductCatalog() {
  const params = useSearchParams();
  return (
    <CatalogView
      category={params.get("category")}
      sort={params.get("sort") ?? undefined}
    />
  );
}

type CatalogViewProps = {
  category?: string | null;
  sort?: string;
};

export function CatalogView({
  category = null,
  sort = "featured",
}: CatalogViewProps) {
  // An unknown category or order in the address falls back to the full list.
  const active = categories.find(({ slug }) => slug === category);
  const order = sortOptions.some(({ value }) => value === sort)
    ? sort
    : "featured";

  const shown = active
    ? products.filter((product) => product.category === active.name)
    : [...products];
  if (order === "price-low")
    shown.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
  if (order === "price-high")
    shown.sort((a, b) => b.sizes[0].price - a.sizes[0].price);

  return (
    <section
      aria-labelledby="catalog-title"
      className="page-container flex flex-col gap-7 py-8 lg:py-12"
    >
      <h2 id="catalog-title" className="sr-only">
        {active ? active.name : "All products"}
      </h2>

      {/* On wide screens the count drops to its own line, below the filters and the sort menu. */}
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-5 xl:gap-y-7">
        <ul
          aria-label="Filter by category"
          className="flex w-full flex-wrap gap-2 xl:w-auto"
        >
          {[{ name: "All products", slug: null }, ...categories].map(
            ({ name, slug }) => {
              const href = shopUrl(slug, order);
              const isActive = slug === (active?.slug ?? null);
              return (
                <li key={name} className="flex">
                  <Link
                    href={href}
                    prefetch={false}
                    // The products are already here, so only the address has to change.
                    onNavigate={(event) => {
                      event.preventDefault();
                      window.history.pushState(null, "", href);
                    }}
                    aria-current={isActive ? "true" : undefined}
                    className={`${pill} ${isActive ? "border-moss bg-moss text-white" : "border-taupe text-forest hover:border-forest"}`}
                  >
                    {name}
                  </Link>
                </li>
              );
            },
          )}
        </ul>

        <label className="order-2 flex items-center gap-3 text-[13px] leading-[1.24] text-umber xl:order-none">
          {/* Hidden on phones, where the longest option would push the menu to its own line. */}
          <span className="max-sm:sr-only">Sort by</span>
          <span className="relative flex items-center text-forest">
            <select
              value={order}
              onChange={(event) =>
                window.history.pushState(
                  null,
                  "",
                  shopUrl(active?.slug ?? null, event.target.value),
                )
              }
              className={`${pill} field-sizing-content cursor-pointer appearance-none border-taupe bg-transparent pr-9 hover:border-forest sm:pr-10`}
            >
              {sortOptions.map(({ value, label }) => (
                <option key={value} value={value} className="bg-ivory text-ink">
                  {label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden
              width="8"
              height="5"
              viewBox="0 0 8 5"
              className="pointer-events-none absolute right-5 fill-current"
            >
              <path d="M0 0H8L4 5Z" />
            </svg>
          </span>
        </label>

        <p
          role="status"
          className="order-1 text-sm leading-[1.24] text-umber xl:order-none xl:w-full"
        >
          Showing {shown.length} {shown.length === 1 ? "product" : "products"}
        </p>
      </div>

      {shown.length > 0 ? (
        // Same columns as "Our Purest Picks", so the cards have the same size on both pages.
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 xl:gap-5">
          {shown.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-sand bg-ivory px-6 py-16 text-center font-serif text-2xl text-balance leading-[1.2] font-semibold">
          {active?.name}: coming soon
        </p>
      )}
    </section>
  );
}
