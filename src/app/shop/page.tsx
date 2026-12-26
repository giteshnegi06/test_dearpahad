import type { Metadata } from "next";
import { Suspense } from "react";
import AnnouncementBar from "@/components/AnnouncementBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ProductCatalog, { CatalogView } from "@/components/ProductCatalog";

export const metadata: Metadata = {
  title: "Shop all products | Dear Pahad",
  description:
    "Explore dearpahad’s Himalayan pantry, from ghee and herbal oil to nuts, grains and pulses.",
};

export default function ShopPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <section className="bg-oat">
          <div className="page-container flex flex-col gap-[7px] pt-[19px] pb-[22px]">
            <Breadcrumb
              parents={[{ name: "Home", href: "/" }]}
              current="Shop"
            />
            <div className="flex flex-col items-center gap-[5px] text-center">
              <h1 className="font-serif text-[38px] leading-[1.0625] font-semibold sm:text-5xl sm:leading-[51px]">
                Shop all products
              </h1>
              <p className="max-w-[650px] text-[15px] leading-[22px] text-umber">
                Explore dearpahad’s Himalayan pantry.
              </p>
            </div>
          </div>
        </section>

        {/* The filters live in the address, which is unknown at build time. Until then every product shows. */}
        <Suspense fallback={<CatalogView />}>
          <ProductCatalog />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
