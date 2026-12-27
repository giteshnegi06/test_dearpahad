import { useEffect } from "react";
import type { Socket } from "socket.io-client";
import { apiOrigin } from "@/data/env";
import { api, refreshTokens } from "@/store/api/api";
import { notificationsApi } from "@/store/api/notifications";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import { messageShown } from "@/store/slices/messages";
import { refreshShop } from "@/store/slices/shop";
import type { Notification } from "@/store/types";

/**
 * Live connection to the API: stock and prices for everyone, orders and notifications for people who are
 * logged in. It carries only the news that something has changed; the data itself comes from the API.
 */
export function useLive() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const status = useAppSelector(({ session }) => session.status);

  useEffect(() => {
    if (status === "loading") return;
    const isMember = status === "member";
    let socket: Socket | undefined;
    let stopped = false;
    let shopTimer: ReturnType<typeof setTimeout> | undefined;

    // Many visitors hear of a change at the same moment, so they do not all ask at once.
    const shopChanged = (spread: number) => {
      clearTimeout(shopTimer);
      shopTimer = setTimeout(
        () => void dispatch(refreshShop()),
        100 + Math.random() * spread,
      );
    };

    const connect = async () => {
      const { io } = await import("socket.io-client");
      if (stopped) return;
      socket = io(apiOrigin, {
        transports: ["websocket"],
        // Asked for at every connection, because the token changes.
        auth: (send) =>
          send(
            isMember
              ? { token: store.getState().session.token }
              : { audience: "visitor" },
          ),
      });
      socket.on("connect", () => {
        // Whatever happened before, or while there was no connection.
        shopChanged(0);
        if (isMember)
          dispatch(api.util.invalidateTags(["Order", "Return", "Notification"]));
      });
      socket.on("shop:changed", () => shopChanged(1500));
      if (!isMember) return;

      // After a refusal, or when the API ends the connection, socket.io does not try again by itself.
      const renew = async () => {
        if ((await refreshTokens(store)) === "ok" && !stopped)
          socket?.connect();
      };
      socket.on("connect_error", (error) => {
        if ("data" in error && error.data) void renew();
      });
      socket.on("disconnect", (reason) => {
        if (reason === "io server disconnect") void renew();
      });
      socket.on("order:updated", () =>
        dispatch(api.util.invalidateTags(["Order", "Return"])),
      );
      socket.on("notification:new", ({ title, body, link }: Notification) => {
        dispatch(api.util.invalidateTags(["Notification", "Return"]));
        dispatch(messageShown({ title, text: body, link: link ?? undefined }));
      });
      socket.on("notification:unread", ({ unread }: { unread: number }) => {
        dispatch(
          notificationsApi.util.upsertQueryData(
            "getUnreadCount",
            undefined,
            unread,
          ),
        );
      });
    };

    // The page itself comes first.
    const start = setTimeout(() => void connect(), 800);
    return () => {
      stopped = true;
      clearTimeout(start);
      clearTimeout(shopTimer);
      socket?.close();
    };
  }, [status, dispatch, store]);
}
