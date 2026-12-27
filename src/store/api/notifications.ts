import type { Notification, Page, Updates } from "../types";
import { api, data, page } from "./api";

export const notificationsApi = api.injectEndpoints({
  endpoints: (build) => ({
    getNotifications: build.query<
      Page<Notification>,
      { page: number; limit: number }
    >({
      query: (params) => ({ url: "/notifications", params }),
      transformResponse: page<Notification>,
      providesTags: ["Notification"],
    }),
    getUpdates: build.query<Updates, void>({
      query: () => "/updates",
      transformResponse: data<Updates>,
    }),
    getUnreadCount: build.query<number, void>({
      query: () => "/notifications/unread-count",
      transformResponse: (answer: { data: { unread: number } }) =>
        answer.data.unread,
      providesTags: ["Notification"],
    }),
    /** Without an id: all of them. */
    readNotification: build.mutation<unknown, string | void>({
      query: (id) => ({
        url: id ? `/notifications/${id}/read` : "/notifications/read-all",
        method: "PATCH",
      }),
      invalidatesTags: ["Notification"],
    }),
    removeNotification: build.mutation<unknown, string>({
      query: (id) => ({ url: `/notifications/${id}`, method: "DELETE" }),
      invalidatesTags: ["Notification"],
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useReadNotificationMutation,
  useRemoveNotificationMutation,
} = notificationsApi;
