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

/** The whole shop: a few small lists, so every filter and search answers at once in the browser. */
export async function loadShop(): Promise<Shop> {
  const page = (number: number) =>
    read<Product[]>(`/products?limit=100&page=${number}`);
  const [first, categories, config] = await Promise.all([
    page(1),
    read<Category[]>("/categories"),
    read<ShopConfig>("/config"),
  ]);
  const others = await Promise.all(
    Array.from({ length: (first.meta?.pages ?? 1) - 1 }, (_, index) =>
      page(index + 2),
    ),
  );
  return {
    products: [first, ...others]
      .flatMap(({ data }) => data)
      .map((product) => ({ ...product, image: product.image ?? noPicture })),
    categories: categories.data,
    config: config.data,
  };
}
