import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/env";
import { getShop } from "@/server/shop";

const pages = ["", "/shop", "/about-us", "/faqs", "/shipping", "/returns", "/terms", "/track-order"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getShop();
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...products.map(({ slug, updatedAt }) => ({
      url: `${siteUrl}/shop/${slug}`,
      lastModified: updatedAt,
    })),
  ];
}
