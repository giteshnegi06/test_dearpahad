import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItem } from "../types";

/** Cart and wishlist of visitors without an account. They are saved in the browser, see guestStorage.ts. */
export type GuestData = {
  /** Oldest first. */
  cart: CartItem[];
  /** Slugs, newest first. */
  wishlist: string[];
};
type State = GuestData & {
  /** False until the saved data is read. */
  ready: boolean;
};

export const sameItem =
  (item: Pick<CartItem, "slug" | "size">) =>
  (other: Pick<CartItem, "slug" | "size">) =>
    other.slug === item.slug && other.size === item.size;

const slice = createSlice({
  name: "guest",
  initialState: { cart: [], wishlist: [], ready: false } as State,
  reducers: {
    guestLoaded: (_, { payload }: PayloadAction<GuestData>) => ({
      ...payload,
      ready: true,
    }),
    guestItemSet({ cart }, { payload }: PayloadAction<CartItem>) {
      const found = cart.find(sameItem(payload));
      if (found) found.quantity = payload.quantity;
      else cart.push(payload);
    },
    guestItemRemoved(
      state,
      { payload }: PayloadAction<Pick<CartItem, "slug" | "size">>,
    ) {
      const isSame = sameItem(payload);
      state.cart = state.cart.filter((item) => !isSame(item));
    },
    guestWishToggled(state, { payload }: PayloadAction<string>) {
      state.wishlist = state.wishlist.includes(payload)
        ? state.wishlist.filter((slug) => slug !== payload)
        : [payload, ...state.wishlist];
    },
    guestCartCleared(state) {
      state.cart = [];
    },
    guestWishlistCleared(state) {
      state.wishlist = [];
    },
  },
});

export const {
  guestLoaded,
  guestItemSet,
  guestItemRemoved,
  guestWishToggled,
  guestCartCleared,
  guestWishlistCleared,
} = slice.actions;
export default slice.reducer;
