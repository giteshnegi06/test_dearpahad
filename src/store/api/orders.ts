import type { Address } from "@/data/address";
import type {
  NewOrder,
  NewReturn,
  Order,
  Page,
  ReturnRequest,
  Tracking,
} from "../types";
import { api, data, page } from "./api";

export const ordersApi = api.injectEndpoints({
  endpoints: (build) => ({
    getOrders: build.query<Page<Order>, void>({
      query: () => ({ url: "/orders", params: { limit: 100 } }),
      transformResponse: page<Order>,
      providesTags: ["Order"],
    }),
    getOrder: build.query<Order, string>({
      query: (number) => `/orders/${encodeURIComponent(number)}`,
      transformResponse: data<Order>,
      providesTags: ["Order"],
    }),
    /** The key makes a repeated request give the same order instead of a second one. */
    placeOrder: build.mutation<Order, { order: NewOrder; key: string }>({
      query: ({ order, key }) => ({
        url: "/orders",
        method: "POST",
        headers: { "Idempotency-Key": key },
        body: order,
      }),
      transformResponse: data<Order>,
      invalidatesTags: (order) => (order ? ["Order", "Cart"] : []),
    }),
    cancelOrder: build.mutation<Order, { number: string; reason: string }>({
      query: ({ number, reason }) => ({
        url: `/orders/${number}/cancel`,
        method: "POST",
        body: { reason },
      }),
      transformResponse: data<Order>,
      invalidatesTags: ["Order"],
    }),
    changeOrderAddress: build.mutation<
      Order,
      { number: string; address: Address }
    >({
      query: ({ number, address }) => ({
        url: `/orders/${number}/address`,
        method: "PUT",
        body: address,
      }),
      transformResponse: data<Order>,
      invalidatesTags: ["Order"],
    }),
    trackOrder: build.mutation<
      Tracking,
      { orderNumber: string; phone: string }
    >({
      query: (body) => ({ url: "/orders/track", method: "POST", body }),
      transformResponse: data<Tracking>,
    }),

    getReturns: build.query<ReturnRequest[], void>({
      query: () => "/returns",
      transformResponse: data<ReturnRequest[]>,
      providesTags: ["Return"],
    }),
    reportProblem: build.mutation<
      ReturnRequest,
      { number: string; report: NewReturn }
    >({
      query: ({ number, report }) => ({
        url: `/orders/${number}/returns`,
        method: "POST",
        body: report,
      }),
      transformResponse: data<ReturnRequest>,
      invalidatesTags: ["Return", "Order"],
    }),
    addReturnPhotos: build.mutation<
      ReturnRequest,
      { id: string; photos: File[] }
    >({
      query: ({ id, photos }) => {
        const body = new FormData();
        photos.forEach((photo) => body.append("photos", photo));
        return { url: `/returns/${id}/photos`, method: "POST", body };
      },
      transformResponse: data<ReturnRequest>,
      invalidatesTags: ["Return"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderQuery,
  usePlaceOrderMutation,
  useCancelOrderMutation,
  useChangeOrderAddressMutation,
  useTrackOrderMutation,
  useGetReturnsQuery,
  useReportProblemMutation,
  useAddReturnPhotosMutation,
} = ordersApi;
