import { combineReducers, configureStore } from "@reduxjs/toolkit";
import type { Shop } from "@/data/products";
import { api } from "./api/api";
import guest from "./slices/guest";
import messages from "./slices/messages";
import session from "./slices/session";
import shop from "./slices/shop";

const reducer = combineReducers({
  session,
  guest,
  shop,
  messages,
  [api.reducerPath]: api.reducer,
});

/** One store per visitor. The shop's products are in it from the start, so the server can draw them. */
export const makeStore = (initialShop: Shop) =>
  configureStore({
    reducer,
    preloadedState: { shop: initialShop },
    middleware: (defaults) => defaults().concat(api.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<typeof reducer>;
export type AppDispatch = AppStore["dispatch"];
