import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { poll } from "@/data/poll";
import { shopVersion } from "@/data/shop";
import { api } from "@/store/api/api";
import { notificationsApi } from "@/store/api/notifications";
import { useAppDispatch, useAppSelector, useAppStore } from "@/store/hooks";
import { messageShown } from "@/store/slices/messages";
import { refreshShop } from "@/store/slices/shop";
import type { Updates } from "@/store/types";

/**
 * Keeps an open page up to date without a reload: stock, prices and texts for everyone, orders and
 * notifications for people who are logged in. It only asks whether something has changed, and loads it then.
 */
export function useLive() {
  const dispatch = useAppDispatch();
  const store = useAppStore();
  const router = useRouter();
  const isMember = useAppSelector(({ session }) => session.status === "member");

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const isKnown = (version: string) =>
      version === store.getState().shop.version;
    const stop = poll(async () => {
      if (isKnown(await shopVersion())) return;
      // The shared answer can be a moment older than this page.
      const version = await shopVersion(true);
      if (isKnown(version)) return;
      await dispatch(refreshShop(version)).unwrap();
      // Parts that the server draws, once the API has told it of the change.
      clearTimeout(timer);
      timer = setTimeout(() => router.refresh(), 1500);
    }, 3);
    return () => {
      stop();
      clearTimeout(timer);
    };
  }, [dispatch, store, router]);

  useEffect(() => {
    if (!isMember) return;
    let last: Updates | undefined;
    return poll(async () => {
      const before = last;
      const now = await dispatch(
        notificationsApi.endpoints.getUpdates.initiate(undefined, {
          forceRefetch: true,
          subscribe: false,
        }),
      ).unwrap();
      last = now;
      if (now.unread !== before?.unread)
        dispatch(
          notificationsApi.util.upsertQueryData(
            "getUnreadCount",
            undefined,
            now.unread,
          ),
        );
      if (!before) return;
      if (now.orders !== before.orders)
        dispatch(api.util.invalidateTags(["Order", "Return"]));
      // A deleted one makes an older one the newest, which is no news.
      if (now.newest && now.newest.createdAt > (before.newest?.createdAt ?? "")) {
        const { title, body, link } = now.newest;
        dispatch(api.util.invalidateTags(["Notification"]));
        dispatch(messageShown({ title, text: body, link: link ?? undefined }));
      }
    }, 5);
  }, [isMember, dispatch]);
}
