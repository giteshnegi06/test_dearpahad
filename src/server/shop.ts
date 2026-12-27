import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { apiUrl } from "@/data/env";
import { getPolicy, type Policy } from "@/data/policies";
import type { Shop } from "@/data/products";
import { loadShop } from "@/data/shop";

/**
 * Products, categories and settings for the static pages. After a change in the admin panel the API calls
 * app/api/refresh, and they are built again. Without that call they follow within a minute. Open pages
 * notice it themselves, see hooks/useLive.ts.
 */
export async function getShop(): Promise<Shop> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60, expire: 86_400 });
  cacheTag("shop");
  return loadShop();
}

export async function getShopPolicy(): Promise<Policy> {
  const { config } = await getShop();
  return getPolicy(config);
}

type ProductSeo = {
  title: string;
  description: string;
  canonical: string;
  image: string | null;
  jsonLd: object[];
};

/** Data for search engines, or the new address of a product that was renamed. */
export async function getProductSeo(
  slug: string,
): Promise<{ seo?: ProductSeo; movedTo?: string }> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 60, expire: 86_400 });
  cacheTag("shop");
  const response = await fetch(
    `${apiUrl}/products/${encodeURIComponent(slug)}?at=${Date.now()}`,
  );
  const answer = await response.json();
  if (response.ok) return { seo: answer.data.seo };
  if (response.status === 404)
    return { movedTo: answer.error?.details?.slug ?? undefined };
  throw new Error(`Product ${slug}: the API answered ${response.status}`);
}
