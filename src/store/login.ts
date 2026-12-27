import { setLoginHint } from "@/data/login";
import { api } from "./api/api";
import { authApi } from "./api/auth";
import { cartApi } from "./api/cart";
import { wishlistApi } from "./api/wishlist";
import { guestCartCleared, guestWishlistCleared } from "./slices/guest";
import { loggedIn, loggedOut, tokensArrived } from "./slices/session";
import type { AppDispatch, RootState } from "./store";
import type { Tokens } from "./types";

/**
 * Moves the cart and wishlist of the browser into the account, and only then shows the account's own.
 * What could not be moved stays in the browser and is tried again at the next visit.
 */
export const enterAccount =
  () => async (dispatch: AppDispatch, getState: () => RootState) => {
    const { cart, wishlist } = getState().guest;
    const run = { track: false } as const;
    const [merged] = await Promise.all([
      cart.length > 0 &&
        dispatch(cartApi.endpoints.mergeCart.initiate(cart, run)),
      // One after the other, oldest first, so they keep their order.
      (async () => {
        for (const slug of wishlist.toReversed())
          await dispatch(
            wishlistApi.endpoints.setWish.initiate({ slug, saved: true }, run),
          );
        dispatch(guestWishlistCleared());
      })(),
    ]);
    if (merged && merged.data) dispatch(guestCartCleared());
    // The login may have ended meanwhile.
    if (getState().session.token) dispatch(loggedIn());
  };

export const logIn =
  (tokens: Tokens) =>
  async (dispatch: AppDispatch): Promise<void> => {
    setLoginHint(true);
    dispatch(tokensArrived(tokens));
    await dispatch(enterAccount());
  };

export const logOut =
  () =>
  async (dispatch: AppDispatch): Promise<void> => {
    await dispatch(
      authApi.endpoints.endLogin.initiate(undefined, { track: false }),
    );
    setLoginHint(false);
    dispatch(loggedOut());
    // Nothing of this person stays in the browser.
    dispatch(api.util.resetApiState());
  };
