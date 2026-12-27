import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";
import ProductDetails from "@/components/ProductDetails";
import ProductOverview from "@/components/ProductOverview";
import { pageMeta, productData, productMeta } from "@/data/seo";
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
  const { slug } = await params;
  const [{ products, config }, { seo }] = await Promise.all([
    getShop(),
    getProductSeo(slug),
  ]);
  const product = products.find((product) => product.slug === slug);
  if (!seo || !product) return { title: "Product not found | Dear Pahad" };
  const { title, description } = productMeta(product, seo, config);
  // The photo of the pack has a background. The cut-out one would stand on black in some previews.
  const image = product.photos[0]?.src ?? seo.image ?? undefined;
  return pageMeta(`/shop/${slug}`, title, description, image);
}

export default async function ProductPage({
  params,
}: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const [{ products, config }, { seo, movedTo }] = await Promise.all([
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
      {seo && <JsonLd data={productData(seo.jsonLd, slug, config)} />}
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
