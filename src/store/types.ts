/** Answers of the API that only the browser asks for. Products and settings are in data/products.ts. */
import type { Address } from "@/data/address";
import type { Availability, PaymentMethod } from "@/data/products";

export type User = {
  id: string;
  /** Empty until someone who is new has told their name. */
  name: string;
  /** Email and verified mobile number were both confirmed by a code. */
  email: string | null;
  phone: string | null;
  phoneVerified: boolean;
  createdAt: string;
};
export type Tokens = { user: User; accessToken: string };

/** Where a code is sent to. */
export type Contact = { phone: string } | { email: string };
export type CodeSent = {
  verificationId: string;
  otpLength: number;
  resendInSeconds: number;
  /** Only while no real SMS or email service is connected. */
  testCode?: string;
};

export type SavedAddress = Address & {
  id: string;
  label: string;
  isDefault: boolean;
};

/** One product in one size. Another size of it is an item of its own. */
export type CartItem = { slug: string; size: string; quantity: number };
export type Quote = {
  lines: (CartItem & {
    name: string;
    image: string | null;
    price: number;
    lineTotal: number;
    availability: Availability;
    /** Null while everything is fine. */
    problem: string | null;
    waitsForStock: boolean;
  })[];
  removed: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  canCheckout: boolean;
};

export type DeliveryAnswer = {
  pincode: string;
  isServiceable: boolean;
  isRemote: boolean;
  codAvailable: boolean;
  dispatchDays: number;
  deliveryDaysMin: number;
  deliveryDaysMax: number;
};

export type OrderStatus =
  | "pending_payment"
  | "confirmed"
  | "packed"
  | "on_the_way"
  | "out_for_delivery"
  | "delivered"
  | "cancelled"
  | "returned";

type Step = {
  status: OrderStatus;
  title: string;
  done: boolean;
  at: string | null;
};
type TrackedItem = {
  name: string;
  size: string;
  image: string | null;
  quantity: number;
  /** Packs that have not arrived in our store room yet. */
  waiting: number;
  expectedDate: string | null;
};
/** What anyone with the order number and mobile number may see. */
export type Tracking = {
  number: string;
  status: OrderStatus;
  statusTitle: string;
  courier: string | null;
  trackingNumber: string | null;
  trackingUrl: string | null;
  timeline: Step[];
  estimatedDelivery: { from: string; to: string } | null;
  createdAt: string;
  items: TrackedItem[];
};
export type OrderItem = TrackedItem & {
  id: string;
  slug: string;
  price: number;
  lineTotal: number;
  kind: "in_stock" | "backorder" | "preorder";
};
export type Order = Omit<Tracking, "items"> & {
  items: OrderItem[];
  paymentMethod: PaymentMethod | "none";
  paymentStatus:
    | "pending"
    | "paid"
    | "refund_due"
    | "partly_refunded"
    | "refunded"
    | "not_needed";
  isReplacement: boolean;
  subtotal: number;
  shipping: number;
  total: number;
  email: string | null;
  address: Address;
  customerNote: string | null;
  payBefore: string | null;
  cancelReason: string | null;
  canCancel: boolean;
  canChangeAddress: boolean;
  canReportProblem: boolean;
  deliveredAt: string | null;
};
export type NewOrder = {
  items: CartItem[];
  addressId?: string;
  address?: Address;
  email?: string;
  paymentMethod: PaymentMethod;
  customerNote?: string;
  /** The total on the screen. The API refuses the order if a price has changed since. */
  expectedTotal: number;
};

export type ReturnReason =
  | "damaged"
  | "spoiled"
  | "wrong_item"
  | "missing_item"
  | "not_as_described";
export type ReturnRequest = {
  id: string;
  orderNumber: string;
  reason: ReturnReason;
  reasonText: string;
  details: string;
  wanted: "replacement" | "refund";
  status: "requested" | "approved" | "rejected" | "completed";
  outcome: "replacement" | "refund" | null;
  staffNote: string | null;
  replacementNumber: string | null;
  items: { itemId: string; name: string; size: string; quantity: number }[];
  photoCount: number;
  createdAt: string;
};
export type NewReturn = {
  reason: ReturnReason;
  details: string;
  wanted: "replacement" | "refund";
  items: { itemId: string; quantity: number }[];
};

export type Notification = {
  id: string;
  type: string;
  title: string;
  body: string;
  /** Page of the shop to open. */
  link: string | null;
  readAt: string | null;
  createdAt: string;
};

/** The marks and numbers that show whether anything of this person has changed. */
export type Updates = {
  orders: string;
  unread: number;
  newest: Pick<
    Notification,
    "id" | "title" | "body" | "link" | "createdAt"
  > | null;
};

export type Page<T> = { items: T[]; total: number; pages: number };
