"use client";

import Link from "next/link";
import { useWishlist } from "@/hooks/useWishlist";
import { HeartIcon } from "./icons";

/** Heart icon of the header, with the number of saved products. */
export default function WishlistLink({ className }: { className: string }) {
  const count = useWishlist()?.length ?? 0;

  return (
    <Link
      href="/wishlist"
      data-wishlist-link
      aria-label={count > 0 ? `Wishlist, ${count} saved` : "Wishlist"}
      className={`relative ${className}`}
    >
      <HeartIcon />
      {count > 0 && (
        <span className="absolute top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] leading-none font-bold text-white ring-2 ring-cream transition-colors md:right-0 clear:bg-white clear:text-forest clear:ring-transparent">
          {count}
        </span>
      )}
    </Link>
  );
}
