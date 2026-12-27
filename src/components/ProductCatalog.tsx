"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { ComponentProps } from "react";
import { findComingSoon, isNamed } from "@/data/comingSoon";
import type { Product } from "@/data/products";
import { useShop } from "@/hooks/useShop";
import ComingSoon from "./ComingSoon";
import FilterSheet from "./FilterSheet";
import { CheckIcon, CloseIcon } from "./icons";
import ProductCard from "./ProductCard";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
];

function shopUrl(category: string | null, sort: string, search = "") {
  const params = new URLSearchParams();
  if (search) params.set("q", search);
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
      search={params.get("q")?.trim()}
    />
  );
}

type CatalogViewProps = {
  category?: string | null;
  sort?: string;
  /** Text from the search field of the header. */
  search?: string;
};

/** Every word has to appear somewhere in the product's short text. */
function isDescribed({ intro }: Product, search: string) {
  const text = intro.toLowerCase();
  return search
    .toLowerCase()
    .split(/\s+/)
    .every((word) => text.includes(word));
}

/**
 * What a search is about: products on sale with that name, else one we do not sell yet, else products
 * whose text has the words. In this order, because the text of the ghee also speaks of rice and dal.
 */
function searchProducts(products: Product[], search: string) {
  const named = products.filter((product) => isNamed(product, search));
  if (!search || named.length > 0)
    return { found: search ? named : products, soon: undefined };

  const soon = findComingSoon(search);
  const found = soon
    ? []
    : products.filter((product) => isDescribed(product, search));
  return { found, soon };
}

export function CatalogView({
  category = null,
  sort = "featured",
  search = "",
}: CatalogViewProps) {
  const { products, categories } = useShop();
  // An unknown category or order in the address falls back to the full list.
  const active = categories.find(({ slug }) => slug === category);
  const order = sortOptions.some(({ value }) => value === sort)
    ? sort
    : "featured";

  const { found, soon } = searchProducts(products, search);
  // filter() also makes a copy, which can be sorted.
  const shown = found.filter(
    ({ category }) => !active || category === active.name,
  );
  if (order === "price-low")
    shown.sort((a, b) => a.sizes[0].price - b.sizes[0].price);
  if (order === "price-high")
    shown.sort((a, b) => b.sizes[0].price - a.sizes[0].price);

  const filters = [{ name: "All products", slug: null }, ...categories].map(
    ({ name, slug }) => ({
      name,
      href: shopUrl(slug, order),
      count: slug
        ? products.filter(({ category }) => category === name).length
        : products.length,
      // A filter starts from all products again, so it also ends a search.
      isActive: slug === (active?.slug ?? null) && !search,
    }),
  );

  return (
    <section
      aria-labelledby="catalog-title"
      className="page-container flex flex-col gap-5 pt-6 pb-10 lg:gap-6 lg:pt-7 lg:pb-14"
    >
      <h2 id="catalog-title" className="sr-only">
        {active ? active.name : "All products"}
      </h2>

      <div className="flex flex-col gap-2.5 lg:gap-5">
        <div className="flex items-center justify-between gap-4 lg:border-b lg:border-sand">
          <ul
            aria-label="Filter by category"
            className="hidden gap-7 lg:flex xl:gap-9"
          >
            {filters.map(({ name, href, isActive }) => (
              <li key={name}>
                <CatalogLink
                  href={href}
                  aria-current={isActive ? "true" : undefined}
                  // The line under the chosen one lies on the line of the whole row.
                  className="relative block py-5 text-[15px] leading-5 font-semibold whitespace-nowrap text-umber transition-colors after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-forest after:transition-transform after:duration-300 hover:text-forest aria-[current]:text-forest aria-[current]:after:scale-x-100"
                >
                  {name}
                </CatalogLink>
              </li>
            ))}
          </ul>

          <FilterSheet active={Boolean(active)}>
            <ul className="divide-y divide-sand">
              {filters.map(({ name, href, count, isActive }) => (
                <li key={name}>
                  <CatalogLink
                    href={href}
                    aria-current={isActive ? "true" : undefined}
                    className="flex min-h-13 items-center justify-between gap-4 text-base font-semibold text-umber aria-[current]:text-forest"
                  >
                    {name}
                    {isActive ? (
                      <CheckIcon />
                    ) : (
                      <span className="text-sm font-medium">
                        {count || "Coming soon"}
                      </span>
                    )}
                  </CatalogLink>
                </li>
              ))}
            </ul>
          </FilterSheet>

          <label className="flex items-center gap-3 text-sm text-umber">
            {/* Hidden on phones, where the longest option would push the menu against the filter button. */}
            <span className="max-sm:sr-only">Sort by</span>
            <span className="relative flex items-center text-forest">
              <select
                value={order}
                onChange={(event) =>
                  window.history.pushState(
                    null,
                    "",
                    shopUrl(active?.slug ?? null, event.target.value, search),
                  )
                }
                className="menu-select field-sizing-content h-9 cursor-pointer appearance-none rounded-full border border-taupe bg-ivory pr-8 pl-3.5 text-[13px] font-semibold whitespace-nowrap transition-colors hover:border-forest lg:h-10 lg:pr-10 lg:pl-4.5 lg:text-sm"
              >
                {sortOptions.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden
                viewBox="0 0 8 5"
                className="pointer-events-none absolute right-3.5 w-2 lg:right-4.5 lg:w-2.5 fill-none stroke-current stroke-[1.2]"
              >
                <path
                  d="M1 1L4 4L7 1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </label>
        </div>

        <div className="flex min-h-8 flex-wrap items-center gap-x-3 gap-y-2">
          <p role="status" className="text-sm leading-5 text-umber">
            {soon
              ? "Coming soon"
              : `${shown.length} ${shown.length === 1 ? "product" : "products"}`}
            {search && <span className="sr-only"> for “{search}”</span>}
          </p>
          {search && (
            <Chip
              text={`“${search}”`}
              href={shopUrl(active?.slug ?? null, order)}
            />
          )}
          {active && (
            <Chip
              text={active.name}
              href={shopUrl(null, order, search)}
              // The row of filters already shows it on wide screens, except during a search.
              className={search ? "" : "lg:hidden"}
            />
          )}
        </div>
      </div>

      {shown.length > 0 ? (
        <ul className="product-list">
          {shown.map((product) => (
            <li key={product.slug}>
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      ) : soon ? (
        <ComingSoon
          // A new search plays the smile again.
          key={soon.name}
          title={`${soon.line}, coming soon.`}
          text={`We will list ${soon.name} here soon. Until then, have a look at what is ready for you today.`}
        />
      ) : (
        <p className="rounded-xl border border-sand bg-ivory px-6 py-16 text-center font-serif text-2xl text-balance leading-[1.2] font-semibold">
          {search
            ? `We found nothing for “${search}”`
            : `${active?.name}: coming soon`}
        </p>
      )}
    </section>
  );
}

/** Link to another view of the list. The products are already here, so only the address has to change. */
function CatalogLink({
  href,
  ...props
}: ComponentProps<typeof Link> & { href: string }) {
  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onNavigate={(event) => {
        event.preventDefault();
        window.history.pushState(null, "", href);
      }}
    />
  );
}

/** What the list is limited to. A click takes that limit away. */
function Chip({
  text,
  href,
  className = "",
}: {
  text: string;
  href: string;
  className?: string;
}) {
  return (
    <CatalogLink
      href={href}
      aria-label={`Remove ${text}`}
      className={`flex h-8 max-w-full items-center gap-1.5 rounded-full bg-forest/8 pr-2.5 pl-3.5 text-[13px] font-semibold text-forest transition-colors hover:bg-forest/14 [&_svg]:size-3.5 [&_svg]:shrink-0 ${className}`}
    >
      <span className="truncate">{text}</span>
      <CloseIcon />
    </CatalogLink>
  );
}
