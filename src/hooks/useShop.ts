import { useAppSelector } from "@/store/hooks";

/** Products, categories and settings. They change by themselves when the admin panel changes them. */
export const useShop = () => useAppSelector(({ shop }) => shop);

/** The newest version of a product, whose stock may have changed since the page was built. */
export function useProduct<T extends { slug: string }>(product: T) {
  const { products } = useShop();
  return products.find(({ slug }) => slug === product.slug);
}
