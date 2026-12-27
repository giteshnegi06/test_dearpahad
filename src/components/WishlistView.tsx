"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { useShop } from "@/hooks/useShop";
import { useWishlist } from "@/hooks/useWishlist";
import { AccountTitle, EmptyCard } from "./account/AccountParts";
import Notice from "./Notice";
import ProductCard from "./ProductCard";

type WishlistViewProps = {
  /** Beside the account menu, where there is less room. Otherwise it is a page of its own. */
  inAccount?: boolean;
};

/** The saved products. A card that is taken off fades away, then the others slide together. */
export default function WishlistView({ inAccount = false }: WishlistViewProps) {
  const { products } = useShop();
  const saved = useWishlist();
  const columns = inAccount ? "lg:[--cols:3] min-[1440px]:[--cols:4]" : "";
  /** The cards on the page: the saved ones and those still fading away. */
  const [shown, setShown] = useState<string[]>(saved ?? []);
  const listRef = useRef<HTMLUListElement>(null);
  /** Where the cards were before one was taken out. */
  const places = useRef(new Map<Element, DOMRect>());

  // Another page or tab can add products while this page stays open in the background.
  const added = saved?.filter((slug) => !shown.includes(slug)) ?? [];
  if (added.length > 0) setShown([...added, ...shown]);

  useLayoutEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      places.current.forEach((before, card) => {
        if (!card.isConnected) return;
        const after = card.getBoundingClientRect();
        const x = before.x - after.x;
        const y = before.y - after.y;
        if (x || y)
          card.animate(
            [{ transform: `translate(${x}px, ${y}px)` }, { transform: "none" }],
            { duration: 420, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
          );
      });
    places.current.clear();
  }, [shown]);

  const takeOut = (slug: string) => {
    for (const card of listRef.current?.children ?? [])
      places.current.set(card, card.getBoundingClientRect());
    setShown((current) => current.filter((other) => other !== slug));
  };

  const isEmpty = saved !== null && shown.length === 0;
  const count = saved && !isEmpty && (
    <p aria-live="polite" className="text-sm whitespace-nowrap text-umber">
      {saved.length} {saved.length === 1 ? "product" : "products"}
    </p>
  );
  const cards = saved ? (
    <ul ref={listRef} className={`product-list ${columns}`}>
      {shown.map((slug) => {
        const product = products.find((product) => product.slug === slug);
        if (!product) return null;
        return (
          <li
            key={slug}
            data-leaving={!saved.includes(slug) || undefined}
            onAnimationEnd={(event) => {
              if (event.animationName === "wish-leave") takeOut(slug);
            }}
            className="wish-card"
          >
            <ProductCard product={product} />
          </li>
        );
      })}
    </ul>
  ) : (
    <ul aria-hidden className={`product-list ${columns}`}>
      {[0, 1].map((place) => (
        <li
          key={place}
          className="relative aspect-[200/335] overflow-hidden rounded-xl"
        >
          <span className="skeleton" />
        </li>
      ))}
    </ul>
  );

  if (inAccount)
    return (
      <div className="flex flex-col gap-6">
        <div className="flex items-baseline justify-between gap-4">
          <AccountTitle>My wishlist</AccountTitle>
          {count}
        </div>
        {isEmpty ? <EmptyCard title="Your wishlist is empty" /> : cards}
      </div>
    );

  if (isEmpty)
    return (
      <Notice
        title="Your wishlist is empty"
        text="Tap the heart on a product to keep it here."
      />
    );

  return (
    <main className="page-container flex min-h-[70svh] flex-col gap-6 pt-6 pb-12 lg:gap-8 lg:pt-10 lg:pb-16">
      <div className="flex items-baseline justify-between gap-4 border-b border-taupe pb-4">
        <AccountTitle>Your wishlist</AccountTitle>
        {count}
      </div>
      {cards}
    </main>
  );
}
