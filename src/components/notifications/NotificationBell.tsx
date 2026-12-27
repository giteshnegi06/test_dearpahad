"use client";

import Link from "next/link";
import { useSession } from "@/hooks/useSession";
import { useGetUnreadCountQuery } from "@/store/api/notifications";
import { BellIcon } from "../icons";

/** Bell of the header with the number of unread notifications. Only people with an account have it. */
export default function NotificationBell({ className }: { className: string }) {
  const { isMember } = useSession();
  const { data: unread = 0 } = useGetUnreadCountQuery(undefined, {
    skip: !isMember,
  });
  if (!isMember) return null;

  return (
    <Link
      href="/account/notifications"
      aria-label={
        unread > 0 ? `Notifications, ${unread} unread` : "Notifications"
      }
      className={`relative ${className} max-md:group-has-[[data-search-open]]/bar:pointer-events-none max-md:group-has-[[data-search-open]]/bar:opacity-0`}
    >
      <BellIcon />
      {unread > 0 && (
        <span className="absolute top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-rust px-1 text-[10px] leading-none font-bold text-white ring-2 ring-cream md:right-0 clear:ring-transparent">
          {unread > 99 ? "99+" : unread}
        </span>
      )}
    </Link>
  );
}
