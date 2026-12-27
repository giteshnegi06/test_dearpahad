import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";
import ProductDetails from "@/components/ProductDetails";
import ProductOverview from "@/components/ProductOverview";
import { getProductSeo, getShop } from "@/server/shop";

// Every product page is a finished static file. An unknown address waits for its result, which
// keeps the 404 status; a shell sent ahead of it would already have answered 200.
export const ensureStatic = "navigation";
export const instant = false;

export async function generateStaticParams() {
  const { products } = await getShop();
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const { seo } = await getProductSeo((await params).slug);
  if (!seo) return { title: "Product not found | Dear Pahad" };
  const { title, description, image, canonical } = seo;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical, images: image ?? [] },
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const [{ products }, { seo, movedTo }] = await Promise.all([
    getShop(),
    getProductSeo(slug),
  ]);
  const product = products.find((product) => product.slug === slug);
  if (movedTo) permanentRedirect(`/shop/${movedTo}`);
  if (!product) notFound();

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      {seo && <JsonLd data={seo.jsonLd} />}
      {/* The key resets the quantity and PIN code when the visitor moves to another product. */}
      <main key={product.slug}>
        <ProductOverview product={product} />
        <ProductDetails product={product} />
        <MoreProducts currentSlug={product.slug} />
      </main>
      <Footer />
    </>
  );
}
