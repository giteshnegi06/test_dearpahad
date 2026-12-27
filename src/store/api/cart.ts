import type { DeliveryAnswer, CartItem, Quote } from "../types";
import { api, data } from "./api";

const items = ({ data: { lines } }: { data: Quote }): CartItem[] =>
  lines.map(({ slug, size, quantity }) => ({ slug, size, quantity }));

/** The cart of an account, the prices of any cart, and delivery. */
export const cartApi = api.injectEndpoints({
  endpoints: (build) => ({
    getCart: build.query<CartItem[], void>({
      query: () => "/cart",
      transformResponse: items,
      providesTags: ["Cart"],
    }),
    setCartItem: build.mutation<CartItem[], CartItem>({
      query: (body) => ({ url: "/cart/items", method: "PUT", body }),
      transformResponse: items,
    }),
    removeCartItem: build.mutation<
      CartItem[],
      Pick<CartItem, "slug" | "size">
    >({
      query: (params) => ({ url: "/cart/items", method: "DELETE", params }),
      transformResponse: items,
    }),
    mergeCart: build.mutation<CartItem[], CartItem[]>({
      query: (body) => ({
        url: "/cart/merge",
        method: "POST",
        body: { items: body },
      }),
      transformResponse: items,
    }),
    /** Today's prices, stock and delivery charge, as the order will have them. */
    getQuote: build.query<Quote, CartItem[]>({
      query: (body) => ({
        url: "/cart/quote",
        method: "POST",
        body: { items: body },
      }),
      transformResponse: data<Quote>,
      keepUnusedDataFor: 0,
    }),
    checkDelivery: build.query<DeliveryAnswer, string>({
      query: (pincode) => ({ url: "/delivery/check", params: { pincode } }),
      transformResponse: data<DeliveryAnswer>,
    }),
  }),
});

export const {
  useGetCartQuery,
  useGetQuoteQuery,
  useCheckDeliveryQuery,
  useLazyCheckDeliveryQuery,
} = cartApi;
