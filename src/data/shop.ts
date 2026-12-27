import { apiUrl } from "./env";
import {
  type Category,
  noPicture,
  type Product,
  type Shop,
  type ShopConfig,
} from "./products";

type Answer<T> = { data: T; meta?: { pages: number } };

async function read<T>(path: string): Promise<Answer<T>> {
  const response = await fetch(apiUrl + path);
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response.json();
}

/** Visitors of the same moment share one answer. `fresh` asks the API itself. */
export const shopVersion = async (fresh = false) =>
  (
    await read<{ version: string }>(
      `/shop-version${fresh ? `?at=${Date.now()}` : ""}`,
    )
  ).data.version;

/** The whole shop: a few small lists, so every filter and search answers at once in the browser. */
export async function loadShop(known?: string): Promise<Shop> {
  // Part of every address, so no cache on the way can answer with an older shop.
  const version = known ?? (await shopVersion(true));
  const page = (number: number) =>
    read<Product[]>(`/products?limit=100&page=${number}&v=${version}`);
  const [first, categories, config] = await Promise.all([
    page(1),
    read<Category[]>(`/categories?v=${version}`),
    read<ShopConfig>(`/config?v=${version}`),
  ]);
  const others = await Promise.all(
    Array.from({ length: (first.meta?.pages ?? 1) - 1 }, (_, index) =>
      page(index + 2),
    ),
  );
  return {
    version,
    products: [first, ...others]
      .flatMap(({ data }) => data)
      .map((product) => ({ ...product, image: product.image ?? noPicture })),
    categories: categories.data,
    config: config.data,
  };
}
