import type { Address } from "@/data/address";
import type { SavedAddress, User } from "../types";
import { api, data } from "./api";

export type AddressInput = Address & { label: string; isDefault?: boolean };

export const accountApi = api.injectEndpoints({
  endpoints: (build) => ({
    saveName: build.mutation<User, { name: string }>({
      query: (body) => ({ url: "/account", method: "PATCH", body }),
      transformResponse: data<User>,
    }),
    getAddresses: build.query<SavedAddress[], void>({
      query: () => "/account/addresses",
      transformResponse: data<SavedAddress[]>,
      providesTags: ["Address"],
    }),
    /** Without an id it is a new one. */
    saveAddress: build.mutation<
      SavedAddress[],
      { id?: string; address: AddressInput }
    >({
      query: ({ id, address }) => ({
        url: `/account/addresses${id ? `/${id}` : ""}`,
        method: id ? "PUT" : "POST",
        body: address,
      }),
      transformResponse: data<SavedAddress[]>,
      invalidatesTags: ["Address"],
    }),
    removeAddress: build.mutation<SavedAddress[], string>({
      query: (id) => ({ url: `/account/addresses/${id}`, method: "DELETE" }),
      transformResponse: data<SavedAddress[]>,
      invalidatesTags: ["Address"],
    }),
  }),
});

export const {
  useSaveNameMutation,
  useGetAddressesQuery,
  useSaveAddressMutation,
  useRemoveAddressMutation,
} = accountApi;
