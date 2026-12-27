import { showPayments } from "./price";
import type { ShopConfig } from "./products";

/** Promises shown on the shipping, returns, tracking and FAQ pages, in the words those pages use. */
export type Policy = {
  /** Working days until a parcel leaves the shop. */
  dispatchDays: number;
  /** Working days on the road after dispatch, such as "4 to 7". */
  deliveryDays: string;
  remoteDeliveryDays: string;
  /** Time to report a damaged, wrong or missing product. */
  reportHours: number;
  freeShippingFrom: number;
  /** Such as "UPI or cash on delivery". */
  payments: string;
  /** Working days until an approved refund is paid. */
  refundDays: string;
  updated: string;
};

const range = (from: number, to: number) =>
  from === to ? `${from}` : `${from} to ${to}`;

/** The times come from the settings in the admin panel. Only the last two are written here. */
export const getPolicy = (config: ShopConfig): Policy => ({
  dispatchDays: config.dispatchDays,
  deliveryDays: range(config.deliveryDaysMin, config.deliveryDaysMax),
  remoteDeliveryDays: range(
    config.remoteDeliveryDaysMin,
    config.remoteDeliveryDaysMax,
  ),
  reportHours: config.reportHours,
  freeShippingFrom: config.freeShippingFrom,
  payments: showPayments(config.paymentMethods),
  // TODO: confirm before launch.
  refundDays: "5 to 7",
  updated: "27 December 2026",
});
