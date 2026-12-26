/**
 * Promises shown on the shipping, returns, tracking and terms pages. Change them here and every page
 * follows.
 *
 * TODO: these times are proposals based on what similar shops offer. Confirm each one before launch.
 */
export const policy = {
  /** Working days until a parcel leaves the shop. */
  dispatchDays: 3,
  /** Working days on the road after dispatch. */
  deliveryDays: "4 to 7",
  remoteDeliveryDays: "7 to 10",
  /** Time to report a damaged, wrong or missing product. */
  reportHours: 48,
  /** Working days until an approved refund is paid. */
  refundDays: "5 to 7",
  updated: "26 December 2026",
};

type CustomerCare = {
  businessName: string;
  address: string;
  email: string;
  phone: string;
  grievanceOfficer: string;
};

/**
 * TODO: fill in before the shop takes orders. Indian e-commerce rules require these details on the
 * site. While this is null, the pages say that they will follow.
 */
export const customerCare: CustomerCare | null = null as CustomerCare | null;
