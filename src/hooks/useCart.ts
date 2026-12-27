import { useMemo } from "react";
import type { Product, ProductSize } from "@/data/products";
import { errorText } from "@/store/api/api";
import { cartApi, useGetCartQuery } from "@/store/api/cart";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import {
  guestItemRemoved,
  guestItemSet,
  sameItem,
} from "@/store/slices/guest";
import { messageShown } from "@/store/slices/messages";
import type { AppStore, RootState } from "@/store/store";
import type { CartItem } from "@/store/types";

export type CartLine = {
  product: Product;
  size: ProductSize;
  quantity: number;
};

const noItems: CartItem[] = [];
const cartOf = cartApi.endpoints.getCart.select();

/** The account's cart, or the one saved in this browser. */
const itemsOf = (state: RootState) =>
  state.session.status === "member"
    ? (cartOf(state).data ?? noItems)
    : state.guest.cart;

/** The cart is empty on the server and until the page has loaded in the browser. */
export function useCart() {
  const isMember = useAppSelector(({ session }) => session.status === "member");
  const isGuestReady = useAppSelector(
    ({ session, guest }) => session.status === "guest" && guest.ready,
  );
  const { data } = useGetCartQuery(undefined, { skip: !isMember });
  const isReady = isMember ? data !== undefined : isGuestReady;
  const items = useAppSelector(itemsOf);
  const { products } = useAppSelector(({ shop }) => shop);

  return useMemo(() => {
    // Products and sizes may have left the shop since they were put into the cart.
    const lines = items.flatMap((item): CartLine[] => {
      const product = products.find(({ slug }) => slug === item.slug);
      const size = product?.sizes.find(({ label }) => label === item.size);
      return product && size ? [{ product, size, quantity: item.quantity }] : [];
    });
    return {
      /** False until it is known what is in the cart. */
      isReady,
      lines,
      /** The same, as the API takes it. */
      items: lines.map(({ product, size, quantity }) => ({
        slug: product.slug,
        size: size.label,
        quantity,
      })),
      count: lines.reduce((sum, { quantity }) => sum + quantity, 0),
      total: lines.reduce(
        (sum, { size, quantity }) => sum + size.price * quantity,
        0,
      ),
      /** Every pack can be ordered in this number. */
      isAvailable: lines.every(
        ({ size, quantity }) => quantity <= size.availability.maxQuantity,
      ),
    };
  }, [items, products, isReady]);
}

/** Changes of the account's cart go to the API one after the other, so the last click also counts last. */
let queue: Promise<unknown> = Promise.resolve();
let waiting = 0;

function change(
  { dispatch }: Pick<AppStore, "dispatch">,
  update: (items: CartItem[]) => CartItem[],
  send: () => Promise<{ data?: CartItem[]; error?: unknown }>,
) {
  // The page shows the change at once.
  dispatch(cartApi.util.updateQueryData("getCart", undefined, update));
  waiting++;
  queue = queue.then(async () => {
    const { data, error } = await send();
    waiting--;
    if (error) {
      dispatch(messageShown({ title: errorText(error), isError: true }));
      dispatch(cartApi.util.invalidateTags(["Cart"]));
    } else if (data && waiting === 0)
      dispatch(cartApi.util.updateQueryData("getCart", undefined, () => data));
  });
}

export function useCartActions() {
  const dispatch = useAppDispatch();
  const store = useAppStore();

  return useMemo(() => {
    const isMember = () => store.getState().session.status === "member";

    const setQuantity = (slug: string, size: string, quantity: number) => {
      const item = { slug, size, quantity };
      if (!isMember()) return void dispatch(guestItemSet(item));
      const isSame = sameItem(item);
      change(
        store,
        (items) =>
          items.some(isSame)
            ? items.map((other) => (isSame(other) ? item : other))
            : [...items, item],
        () =>
          dispatch(
            cartApi.endpoints.setCartItem.initiate(item, { track: false }),
          ),
      );
    };

    return {
      setQuantity,
      /** Returns false when the cart already holds as many packs of this size as one may buy. */
      addToCart(slug: string, size: string, quantity = 1) {
        const state = store.getState();
        const most =
          state.shop.products
            .find((product) => product.slug === slug)
            ?.sizes.find(({ label }) => label === size)?.availability
            .maxQuantity ?? 0;
        const before =
          itemsOf(state).find(sameItem({ slug, size }))?.quantity ?? 0;
        if (before >= most) return false;
        setQuantity(slug, size, Math.min(before + quantity, most));
        return true;
      },
      removeFromCart(slug: string, size: string) {
        const item = { slug, size };
        if (!isMember()) return void dispatch(guestItemRemoved(item));
        const isSame = sameItem(item);
        change(
          store,
          (items) => items.filter((other) => !isSame(other)),
          () =>
            dispatch(
              cartApi.endpoints.removeCartItem.initiate(item, { track: false }),
            ),
        );
      },
    };
  }, [dispatch, store]);
}

/** The cart panel is one <dialog> in the root layout, so any button can open it. */
export const cartDialogId = "cart";

const cartDialog = () => {
  const dialog = document.getElementById(cartDialogId);
  return dialog instanceof HTMLDialogElement ? dialog : null;
};
export function openCart() {
  const dialog = cartDialog();
  if (dialog && !dialog.open) dialog.showModal();
}
export const closeCart = () => cartDialog()?.close();
