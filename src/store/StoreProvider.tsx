"use client";

import { type ReactNode, useEffect, useState } from "react";
import { Provider } from "react-redux";
import { hasLoginHint } from "@/data/login";
import type { Shop } from "@/data/products";
import { useLive } from "@/hooks/useLive";
import { api, refreshTokens } from "./api/api";
import { onGuestChange, readGuest, saveGuest } from "./guestStorage";
import { enterAccount } from "./login";
import { guestLoaded } from "./slices/guest";
import { loggedOut } from "./slices/session";
import { type AppStore, makeStore } from "./store";

type StoreProviderProps = { shop: Shop; children: ReactNode };

/** Around every page: the store, the saved cart, the login and the live connection. */
export default function StoreProvider({ shop, children }: StoreProviderProps) {
  const [store] = useState(() => makeStore(shop));
  // What the server has drawn. Parts of the page wake up later than others, and by then the saved cart
  // and the login are already in the store.
  const [serverState] = useState(store.getState);

  useEffect(() => keepGuestSaved(store), [store]);
  useEffect(() => {
    void restoreLogin(store);
    // A login that ended on its own leaves nothing of the person behind.
    let status = store.getState().session.status;
    return store.subscribe(() => {
      const before = status;
      status = store.getState().session.status;
      if (before === "member" && status === "guest")
        store.dispatch(api.util.resetApiState());
    });
  }, [store]);

  return (
    <Provider store={store} serverState={serverState}>
      <Live />
      {children}
    </Provider>
  );
}

function Live() {
  useLive();
  return null;
}

function keepGuestSaved(store: AppStore) {
  const load = () => store.dispatch(guestLoaded(readGuest()));
  load();
  let saved = store.getState().guest;
  const stopSaving = store.subscribe(() => {
    const { guest } = store.getState();
    for (const name of ["cart", "wishlist"] as const)
      if (guest[name] !== saved[name]) saveGuest(name, guest[name]);
    saved = guest;
  });
  const stopListening = onGuestChange(load);
  return () => {
    stopSaving();
    stopListening();
  };
}

/** The access token is gone after a reload. The refresh cookie brings a new one. */
async function restoreLogin(store: AppStore) {
  const { dispatch, getState } = store;
  if (!hasLoginHint()) return void dispatch(loggedOut());
  // The API may be restarting, so an unclear answer is asked for again.
  for (let attempt = 0; attempt < 3; attempt++) {
    const result = await refreshTokens({ dispatch, getState });
    if (result === "ended") return;
    if (result === "ok") return void dispatch(enterAccount());
    await new Promise((resolve) => setTimeout(resolve, 1500 * (attempt + 1)));
  }
  dispatch(loggedOut());
}
