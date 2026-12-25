export type Product = {
  slug: string;
  name: string;
  category: string;
  size: string;
  /** Prices in rupees. */
  price: number;
  originalPrice: number;
  image: string;
};

export const purestPicks: Product[] = [
  {
    slug: "almonds",
    name: "Almonds",
    category: "Dry Fruits",
    size: "250g",
    price: 349,
    originalPrice: 599,
    image: "/images/products/almonds.webp",
  },
  {
    slug: "raw-himalayan-honey",
    name: "Raw Himalayan Honey",
    category: "Honey",
    size: "500g",
    price: 699,
    originalPrice: 899,
    image: "/images/products/honey.webp",
  },
  {
    slug: "a2-gir-cow-ghee",
    name: "A2 Gir Cow Ghee",
    category: "Ghee",
    size: "450g",
    price: 849,
    originalPrice: 1049,
    image: "/images/products/ghee.webp",
  },
  {
    slug: "walnuts",
    name: "Walnuts",
    category: "Dry Fruits",
    size: "250g",
    price: 449,
    originalPrice: 599,
    image: "/images/products/walnuts.webp",
  },
  {
    slug: "himalayan-rajma",
    name: "Himalayan Rajma",
    category: "Organic Foods",
    size: "500g",
    price: 349,
    originalPrice: 499,
    image: "/images/products/rajma.webp",
  },
  {
    slug: "kodo-millet-flour",
    name: "Kodo Millet Flour",
    category: "Grains",
    size: "500g",
    price: 449,
    originalPrice: 649,
    image: "/images/products/flour.webp",
  },
];
