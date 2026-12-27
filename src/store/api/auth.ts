import type { CodeSent, Contact, Tokens, User } from "../types";
import { api, data } from "./api";

type Code = { verificationId: string; otp: string };
const post = (url: string) => (body: object) => ({ url, method: "POST", body });

/** Login and signup, both with a code by SMS or email. */
export const authApi = api.injectEndpoints({
  endpoints: (build) => ({
    sendLoginCode: build.mutation<CodeSent, Contact>({
      query: post("/auth/code"),
      transformResponse: data<CodeSent>,
    }),
    checkLoginCode: build.mutation<Tokens, Code>({
      query: post("/auth/code/verify"),
      transformResponse: data<Tokens>,
    }),
    sendCodeAgain: build.mutation<CodeSent, { verificationId: string }>({
      query: post("/auth/resend-otp"),
      transformResponse: data<CodeSent>,
    }),
    endLogin: build.mutation<unknown, void>({
      query: () => ({ url: "/auth/logout", method: "POST" }),
    }),
    /** New mobile number or email address of someone who is logged in. */
    sendContactCode: build.mutation<CodeSent, Contact>({
      query: post("/account/contact"),
      transformResponse: data<CodeSent>,
    }),
    checkContactCode: build.mutation<User, Code>({
      query: post("/account/contact/verify"),
      transformResponse: data<User>,
    }),
  }),
});

export const {
  useSendLoginCodeMutation,
  useCheckLoginCodeMutation,
  useSendCodeAgainMutation,
  useSendContactCodeMutation,
  useCheckContactCodeMutation,
} = authApi;
