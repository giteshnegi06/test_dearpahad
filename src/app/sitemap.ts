import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/env";
import { articles } from "@/data/journal";
import { getShop } from "@/server/shop";

const pages = ["", "/shop", "/about-us", "/journal", "/faqs", "/shipping", "/returns", "/terms", "/privacy", "/track-order", "/support", "/support/report"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { products } = await getShop();
  return [
    ...pages.map((path) => ({ url: siteUrl + path })),
    ...articles.map(({ slug, published }) => ({
      url: `${siteUrl}/journal/${slug}`,
      lastModified: published,
    })),
    ...products.map(({ slug, updatedAt }) => ({
      url: `${siteUrl}/shop/${slug}`,
      lastModified: updatedAt,
    })),
  ];
}
