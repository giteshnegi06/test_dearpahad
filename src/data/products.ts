/** What the API tells about products. They are edited in the admin panel. */
export type Availability = {
  status:
    | "in_stock"
    | "low_stock"
    | "backorder"
    | "preorder"
    | "out_of_stock";
  canBuy: boolean;
  /** Most packs one order can hold right now. */
  maxQuantity: number;
  /** Packs that can leave at once. The rest of an order waits for new stock. */
  shipsNow: number;
  expectedDate: string | null;
  /** Ready to show, such as "Only 3 left". */
  message: string;
};

export type ProductSize = {
  id: string;
  /** Net quantity, such as "250g". */
  label: string;
  /** Prices in rupees. */
  price: number;
  /** Set only while this size is discounted. */
  originalPrice: number | null;
  availability: Availability;
};

export type ProductPhoto = {
  src: string;
  /** What the photo shows, for people who cannot see it. */
  alt: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  /** The name local people use, shown in brackets after the main one. */
  localName: string | null;
  /** What people also type in the search field. Shown nowhere. */
  searchKeywords: string;
  category: string;
  categorySlug: string;
  /** The first one is chosen until the visitor picks another. */
  sizes: ProductSize[];
  /** The pack on a transparent background. */
  image: string;
  /** Square photos for the product page. The cards show only the second, next to `image`. */
  photos: ProductPhoto[];
  /** Short labels above the name on the product page. */
  badges: string[];
  /** Text next to the price. */
  intro: string;
  /** Text of the opened Description panel. */
  description: string;
  usage: { title: string; text: string };
  /** Leaves out the Nutrition panel. */
  notFood: boolean;
  updatedAt: string;
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  image: string | null;
};

export type PaymentMethod = "cod" | "upi" | "card" | "netbanking";

/** Settings of the shop, changed in the admin panel. */
export type ShopConfig = {
  freeShippingFrom: number;
  shippingFee: number;
  guestCheckout: boolean;
  dispatchDays: number;
  deliveryDaysMin: number;
  deliveryDaysMax: number;
  remoteDeliveryDaysMin: number;
  remoteDeliveryDaysMax: number;
  reportHours: number;
  maxQuantity: number;
  paymentMethods: PaymentMethod[];
  /** How people can log in. SMS codes may not be connected yet. */
  loginWith: ("phone" | "email")[];
  customerCare: {
    businessName: string;
    address: string;
    email: string;
    phone: string;
    grievanceOfficer: string;
  } | null;
};

/** Everything a visitor sees of the shop. */
export type Shop = {
  /** Another one means that something below has changed. */
  version: string;
  products: Product[];
  categories: Category[];
  config: ShopConfig;
};

/** Shown while a product has no picture yet. */
export const noPicture = "/images/products/card-background.webp";
