import type { Metadata } from "next";
import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";
import ProductDetails from "@/components/ProductDetails";
import ProductOverview from "@/components/ProductOverview";
import { products } from "@/data/products";

// Every product page is a finished static file. An unknown address waits for its result, which
// keeps the 404 status; a shell sent ahead of it would already have answered 200.
export const ensureStatic = "navigation";
export const instant = false;

const findProduct = (slug: string) =>
  products.find((product) => product.slug === slug);

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return { title: "Product not found | Dear Pahad" };
  return {
    title: `${product.name} | Dear Pahad`,
    description: product.intro,
  };
}

export default async function ProductPage({
  params,
}: PageProps<"/shop/[slug]">) {
  const product = findProduct((await params).slug);
  if (!product) notFound();

  return (
    <>
      <AnnouncementBar />
      <Navbar />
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
