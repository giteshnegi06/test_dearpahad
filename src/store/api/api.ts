import {
  type BaseQueryFn,
  createApi,
  type FetchArgs,
  fetchBaseQuery,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { apiUrl } from "@/data/env";
import { setLoginHint } from "@/data/login";
import { loggedOut, tokensArrived } from "../slices/session";
import type { Page, Tokens } from "../types";

const send = fetchBaseQuery({
  baseUrl: apiUrl,
  // The refresh token is a cookie that scripts cannot read. The browser sends it only to /auth.
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const { token } = (getState() as { session: { token: string | null } })
      .session;
    if (token) headers.set("Authorization", `Bearer ${token}`);
  },
});
type Api = Parameters<typeof send>[1];

let refreshing: Promise<"ok" | "ended" | "offline"> | null = null;

/** Gets a new access token with the refresh cookie. Requests that fail together share one refresh. */
export function refreshTokens(api: Pick<Api, "dispatch" | "getState">) {
  refreshing ??= (async () => {
    const { data, error } = await send(
      { url: "/auth/refresh", method: "POST" },
      api as Api,
      {},
    );
    if (data) {
      api.dispatch(tokensArrived((data as { data: Tokens }).data));
      setLoginHint(true);
      return "ok" as const;
    }
    // Only a clear "no" ends the login. Without network, or while the API restarts, it stays.
    if (error?.status !== 401 && error?.status !== 403) return "offline";
    setLoginHint(false);
    api.dispatch(loggedOut());
    return "ended" as const;
  })().finally(() => (refreshing = null));
  return refreshing;
}

const baseQuery: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extra) => {
  const hadToken = (getState: () => unknown) =>
    Boolean((getState() as { session: { token: string | null } }).session.token);
  const signedIn = hadToken(api.getState);
  const result = await send(args, api, extra);
  if (
    result.error?.status === 401 &&
    signedIn &&
    (await refreshTokens(api)) === "ok"
  )
    return send(args, api, extra);
  return result;
};

/** The API wraps every answer in { success, data }. */
export const data = <T>(answer: { data: T }) => answer.data;
export const page = <T>(answer: {
  data: T[];
  meta: { total: number; pages: number };
}): Page<T> => ({
  items: answer.data,
  total: answer.meta.total,
  pages: answer.meta.pages,
});

/** Everything the shop asks the API for. The endpoints are in the files beside this one, by subject. */
export const api = createApi({
  reducerPath: "api",
  baseQuery,
  tagTypes: ["Address", "Cart", "Wishlist", "Order", "Return", "Notification"],
  refetchOnReconnect: true,
  endpoints: () => ({}),
});

/** The API's own message for people, or one for a lost connection. */
export function errorText(error: unknown) {
  const { status, data: answer } = (error ?? {}) as {
    status?: number | string;
    data?: { error?: { message?: string } };
  };
  return (
    answer?.error?.message ??
    (status === "FETCH_ERROR"
      ? "No connection. Please try again."
      : "Something went wrong. Please try again.")
  );
}
export const errorCode = (error: unknown) =>
  (error as { data?: { error?: { code?: string } } } | undefined)?.data?.error
    ?.code;
