import type { Metadata } from "next";
import AnnouncementBar from "@/components/AnnouncementBar";
import Checkout from "@/components/checkout/Checkout";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Checkout | Dear Pahad",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <div className="checkout-page bg-oat">
        <Checkout />
      </div>
      <Footer />
    </>
  );
}
