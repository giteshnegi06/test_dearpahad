import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountPageSkeleton } from "@/components/AccountSkeleton";
import WishlistView from "@/components/WishlistView";
import { getMember } from "@/server/customer";

export const metadata: Metadata = { title: "My wishlist | Dear Pahad" };

export default function AccountWishlistPage() {
  return (
    <Suspense fallback={<AccountPageSkeleton />}>
      <Wishlist />
    </Suspense>
  );
}

async function Wishlist() {
  const customer = await getMember();
  return customer && <WishlistView inAccount />;
}
