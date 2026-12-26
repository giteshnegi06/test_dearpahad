import type { Metadata } from "next";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import WishlistView from "@/components/WishlistView";

export const metadata: Metadata = {
  title: "Your wishlist | Dear Pahad",
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <WishlistView />
      <Footer />
    </>
  );
}
