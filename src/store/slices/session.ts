import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Tokens, User } from "../types";

type Session = {
  /** "loading" until the browser has asked whether someone is still logged in. */
  status: "loading" | "guest" | "member";
  /** Lives only in memory, so nothing stored in the browser can be stolen. Valid for one day. */
  token: string | null;
  user: User | null;
};

const guest: Session = { status: "guest", token: null, user: null };

const slice = createSlice({
  name: "session",
  initialState: { ...guest, status: "loading" } as Session,
  reducers: {
    tokensArrived(state, { payload }: PayloadAction<Tokens>) {
      state.token = payload.accessToken;
      state.user = payload.user;
    },
    /** After the cart and wishlist of the browser have moved into the account. */
    loggedIn(state) {
      state.status = "member";
    },
    userChanged(state, { payload }: PayloadAction<User>) {
      state.user = payload;
    },
    loggedOut: () => guest,
  },
});

export const { tokensArrived, loggedIn, userChanged, loggedOut } =
  slice.actions;
export default slice.reducer;
