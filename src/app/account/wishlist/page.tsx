import type { Metadata } from "next";
import WishlistView from "@/components/WishlistView";

export const metadata: Metadata = { title: "My wishlist | Dear Pahad" };

export default function AccountWishlistPage() {
  return <WishlistView inAccount />;
}
