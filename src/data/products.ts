export type ProductSize = {
  /** Net quantity, such as "250g". */
  label: string;
  /** Prices in rupees. */
  price: number;
  /** Set only while this size is discounted. */
  originalPrice?: number;
};

export type ProductPhoto = {
  src: string;
  /** What the photo shows, for people who cannot see it. */
  alt: string;
};

export type Product = {
  slug: string;
  name: string;
  /** The name local people use, shown in brackets after the main one. */
  localName?: string;
  /** What people also type in the search field. Shown nowhere. */
  otherNames?: string;
  category: string;
  /** Smallest first. The first one is chosen until the visitor picks another. */
  sizes: ProductSize[];
  /** The pack on a transparent background. */
  image: string;
  /** Square photos for the product page. The cards show only the second, next to `image`. */
  photos?: ProductPhoto[];
  /** Short labels above the name on the product page. */
  badges: string[];
  /** Text next to the price. */
  intro: string;
  /** Text of the opened Description panel. */
  description: string;
  usage: { title: string; text: string };
  /** Leaves out the Nutrition panel. */
  notFood?: boolean;
  /** Not on sale for now: kept here, but shown nowhere. */
  paused?: boolean;
};

type Category = {
  name: string;
  slug: string;
  /** Nothing of it is on sale for now: kept here, but shown nowhere. */
  paused?: boolean;
};

const allCategories: Category[] = [
  { name: "Dry Fruits", slug: "dry-fruits" },
  { name: "Honey", slug: "honey", paused: true },
  { name: "Ghee", slug: "ghee" },
  { name: "Grains", slug: "grains" },
  { name: "Organic Foods", slug: "organic-foods" },
  { name: "Herbal Products", slug: "herbal-products" },
];

/**
 * The shop filters, the home page's circles and the stops in the phone menu. A product belongs to the
 * category whose name it carries. A new category also needs a picture, see CategoryPicture.tsx, and
 * can get its own drawing in MenuDrawings.tsx.
 */
export const categories = allCategories.filter(({ paused }) => !paused);

/** The three photos every product on sale has in public/images/products/gallery. */
const gallery = (
  slug: string,
  pack: string,
  ingredient: string,
  serving: string,
): ProductPhoto[] => [
  { src: `/images/products/gallery/${slug}-pack.webp`, alt: pack },
  { src: `/images/products/gallery/${slug}-ingredient.webp`, alt: ingredient },
  { src: `/images/products/gallery/${slug}-serving.webp`, alt: serving },
];

// TODO: confirm the larger sizes. For now each costs exactly as many times more as it holds.
const catalog: Product[] = [
  {
    slug: "apricot-oil",
    name: "Apricot Oil",
    localName: "Gutti Ka Tel",
    otherNames: "khubani chuli kernel",
    category: "Herbal Products",
    sizes: [
      { label: "100ml", price: 575 },
      { label: "200ml", price: 1150 },
    ],
    image: "/images/products/apricot-oil.webp",
    photos: gallery(
      "apricot-oil",
      "Bottle of dearpahad apricot oil",
      "Fresh apricots, one cut open, with their stones and kernels",
      "Golden oil dripping from a glass dropper into an open palm",
    ),
    badges: ["Himalayan Origin", "Batch Tested", "Body Oil"],
    intro:
      "Golden oil from Himalayan apricot kernels, known in the hills as Gutti Ka Tel. Massage it into your skin, or work a little through your scalp and hair.",
    description:
      "Gutti Ka Tel is the pahadi name for the oil pressed from apricot kernels. It is light and silky, with a gentle, nutty aroma.",
    usage: {
      title: "How to use it",
      text: "Warm a few drops between your palms and massage into the skin, or work through your scalp and hair before washing.",
    },
    notFood: true,
  },
  {
    slug: "almonds",
    name: "Almonds",
    category: "Dry Fruits",
    sizes: [
      { label: "250g", price: 349, originalPrice: 599 },
      { label: "500g", price: 698, originalPrice: 1198 },
      { label: "1kg", price: 1396, originalPrice: 2396 },
    ],
    image: "/images/products/almonds.webp",
    paused: true,
    badges: ["Himalayan Origin", "Batch Tested", "Dry Fruit"],
    intro:
      "Whole almonds, ready to eat. Snack on them as they are, or add them to breakfast bowls, sweets and baking.",
    description: "Our almonds come whole and shelled, with their skins on.",
    usage: {
      title: "How to enjoy it",
      text: "Eat a handful as a snack, or soak them overnight and peel them in the morning.",
    },
  },
  {
    slug: "raw-himalayan-honey",
    name: "Raw Himalayan Honey",
    category: "Honey",
    sizes: [
      { label: "500g", price: 699, originalPrice: 899 },
      { label: "1kg", price: 1398, originalPrice: 1798 },
    ],
    image: "/images/products/honey.webp",
    paused: true,
    badges: ["Himalayan Origin", "Small Batch", "Raw Honey"],
    intro:
      "Our seasonal wild multifloral honey is extracted in small batches. Stir it into tea, drizzle it over toast or spoon it onto breakfast bowls.",
    description:
      "Our wild multifloral raw honey is harvested in the Himalayas and extracted in small batches.",
    usage: {
      title: "How to enjoy it",
      text: "Stir into tea or drizzle over toast, yogurt and breakfast bowls.",
    },
  },
  {
    slug: "a2-gir-cow-ghee",
    name: "A2 Gir Cow Ghee",
    otherNames: "ghi gee clarified",
    category: "Ghee",
    sizes: [
      { label: "450ml", price: 849, originalPrice: 1049 },
      { label: "900ml", price: 1698, originalPrice: 2098 },
    ],
    image: "/images/products/ghee.webp",
    photos: gallery(
      "a2-gir-cow-ghee",
      "Jar of dearpahad A2 Gir cow ghee",
      "Spoon lifting soft, grainy ghee out of a jar",
      "Hot flatbread with melting ghee on a brass plate",
    ),
    badges: ["Himalayan Origin", "Batch Tested", "A2 Ghee"],
    intro:
      "Golden ghee made from the milk of Gir cows. Spoon it over hot rotis, dal and rice, or use it for everyday cooking.",
    description:
      "Our A2 ghee is made from the milk of Gir cows, an Indian breed.",
    usage: {
      title: "How to enjoy it",
      text: "Spread on hot rotis, stir into dal or khichdi, or use it for tempering and frying.",
    },
  },
  {
    slug: "walnuts",
    name: "Walnuts",
    otherNames: "akhrot akhroat kernels giri",
    category: "Dry Fruits",
    sizes: [
      { label: "250g", price: 449, originalPrice: 599 },
      { label: "500g", price: 898, originalPrice: 1198 },
      { label: "1kg", price: 1796, originalPrice: 2396 },
    ],
    image: "/images/products/walnuts.webp",
    photos: gallery(
      "walnuts",
      "Pouch of dearpahad walnuts",
      "Shelled walnut halves spilling from a wooden bowl",
      "Bowl of yoghurt with walnuts, sliced pear and honey",
    ),
    badges: ["Himalayan Origin", "Batch Tested", "Dry Fruit"],
    intro:
      "Shelled walnuts, ready to eat. Snack on them as they are, or add them to breakfast bowls, salads and baking.",
    description:
      "Our walnuts come shelled, so you can eat them straight from the pack.",
    usage: {
      title: "How to enjoy it",
      text: "Eat a handful as a snack, or add to porridge, salads, halwa and cakes. Soak them overnight for a softer bite.",
    },
  },
  {
    slug: "himalayan-rajma",
    name: "Himalayan Rajma",
    otherNames: "rajmah razma red kidney beans munsyari harsil dal",
    category: "Organic Foods",
    sizes: [
      { label: "500g", price: 349, originalPrice: 499 },
      { label: "1kg", price: 698, originalPrice: 998 },
      { label: "2kg", price: 1396, originalPrice: 1996 },
    ],
    image: "/images/products/rajma.webp",
    photos: gallery(
      "himalayan-rajma",
      "Pouch of dearpahad Himalayan rajma",
      "Dry red kidney beans spilling from a wooden scoop",
      "Bowl of rajma curry with coriander, next to steamed rice",
    ),
    badges: ["Himalayan Origin", "Batch Tested", "Rajma"],
    intro:
      "Red kidney beans from the Himalayas. Soak them overnight and simmer them slowly for a thick, hearty rajma.",
    description:
      "Rajma is a staple of pahadi kitchens, and most often eaten with plain rice.",
    usage: {
      title: "How to cook it",
      text: "Soak overnight and drain. Pressure-cook in fresh water until completely soft, then simmer in your masala.",
    },
  },
  {
    slug: "kodo-millet-flour",
    name: "Kodo Millet Flour",
    otherNames: "kodra kodon atta",
    category: "Grains",
    sizes: [
      { label: "500g", price: 449, originalPrice: 649 },
      { label: "1kg", price: 898, originalPrice: 1298 },
      { label: "2kg", price: 1796, originalPrice: 2596 },
    ],
    image: "/images/products/flour.webp",
    photos: gallery(
      "kodo-millet-flour",
      "Pouch of dearpahad kodo millet flour",
      "Wooden scoop of millet flour beside whole millet grains",
      "Stack of millet rotis with butter, next to a bowl of dal",
    ),
    badges: ["Himalayan Origin", "Batch Tested", "Millet Flour"],
    intro:
      "Flour milled from kodo millet. Use it for rotis, dosa batter and warm porridge.",
    description:
      "Kodo millet is a small grain that has long been grown across India. This flour is made from it.",
    usage: {
      title: "How to cook it",
      text: "Knead with warm water for rotis, mix into dosa or pancake batter, or cook into a porridge.",
    },
  },
];

export const products = catalog.filter(({ paused }) => !paused);

/** Shown on the home page. */
export const purestPicks = products;
