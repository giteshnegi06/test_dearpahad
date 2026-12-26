/** Where an order is. The names follow the steps on the Track Order page. */
export const orderSteps = [
  { status: "confirmed", label: "Confirmed" },
  { status: "packed", label: "Packed" },
  { status: "shipped", label: "On the way" },
  { status: "out", label: "Out for delivery" },
  { status: "delivered", label: "Delivered" },
] as const;

export type OrderStatus = (typeof orderSteps)[number]["status"] | "cancelled";

export type Address = {
  label: "Home" | "Work" | "Other";
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  pincode: string;
};

export type OrderItem = {
  slug: string;
  name: string;
  image: string;
  /** Pack size, such as "250g". */
  size: string;
  quantity: number;
  /** For one pack, in rupees. */
  price: number;
};

/** Holds what Shiprocket Checkout reports about an order, as far as customers need it. */
export type Order = {
  number: string;
  /** ISO date and time. */
  placedAt: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  payment: string;
  deliverTo: Address;
  tracking?: { courier: string; number: string };
};

export const statusLabel = (status: OrderStatus) =>
  orderSteps.find((step) => step.status === status)?.label ?? "Cancelled";

export const packCount = ({ items }: Order) =>
  items.reduce((sum, { quantity }) => sum + quantity, 0);

export const showDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });

export const states = [
  "Andaman and Nicobar Islands",
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chandigarh",
  "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu",
  "Delhi",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jammu and Kashmir",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Ladakh",
  "Lakshadweep",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Puducherry",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
];
