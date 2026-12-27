import { useMemo } from "react";
import { useGetWishlistQuery, useSetWishMutation } from "@/store/api/wishlist";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { guestWishToggled } from "@/store/slices/guest";

/** Slugs of the saved products, newest first. Null until they are known. */
export function useWishlist() {
  const isMember = useAppSelector(({ session }) => session.status === "member");
  const guest = useAppSelector(({ guest }) => guest);
  const products = useAppSelector(({ shop }) => shop.products);
  const { data } = useGetWishlistQuery(undefined, { skip: !isMember });

  const saved = isMember ? data : guest.ready ? guest.wishlist : undefined;
  return useMemo(
    () =>
      // Products can leave the shop while they are on the list.
      saved?.filter((wish) => products.some(({ slug }) => slug === wish)) ??
      null,
    [saved, products],
  );
}

/** Saves the product, or takes it off the list if it was on it. */
export function useToggleWish() {
  const dispatch = useAppDispatch();
  const isMember = useAppSelector(({ session }) => session.status === "member");
  const saved = useWishlist();
  const [setWish] = useSetWishMutation();

  return (slug: string) => {
    if (isMember) void setWish({ slug, saved: !saved?.includes(slug) });
    else dispatch(guestWishToggled(slug));
  };
}
