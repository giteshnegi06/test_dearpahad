"use client";

import Link from "next/link";
import { useState } from "react";
import { showTime } from "@/data/date";
import { errorText } from "@/store/api/api";
import {
  useGetNotificationsQuery,
  useReadNotificationMutation,
  useRemoveNotificationMutation,
} from "@/store/api/notifications";
import { AccountTitle, EmptyCard, LoadError } from "../account/AccountParts";
import { AccountPageSkeleton } from "../account/AccountSkeleton";
import { textButton } from "../formStyles";
import { TrashIcon } from "../icons";

/** News about orders, returns and sold out products. New ones appear by themselves. */
export default function NotificationList() {
  const [page, setPage] = useState(1);
  const { data, error, refetch } = useGetNotificationsQuery({
    page,
    limit: 20,
  });
  const [read] = useReadNotificationMutation();
  const [remove, { isLoading: isRemoving }] = useRemoveNotificationMutation();
  if (error && !data)
    return <LoadError text={errorText(error)} onRetry={() => void refetch()} />;
  if (!data) return <AccountPageSkeleton />;
  // The last entry of the last page may just have been removed.
  if (page > 1 && data.items.length === 0) setPage(page - 1);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-baseline justify-between gap-4">
        <AccountTitle>Notifications</AccountTitle>
        {data.items.some(({ readAt }) => !readAt) && (
          <button
            type="button"
            onClick={() => void read()}
            className={`${textButton} shrink-0 text-sm`}
          >
            Mark all as read
          </button>
        )}
      </div>
      {data.items.length === 0 ? (
        <EmptyCard title="No notifications yet" />
      ) : (
        <ul className="divide-y divide-sand overflow-hidden rounded-3xl bg-ivory">
          {data.items.map(({ id, title, body, link, readAt, createdAt }) => (
            <li
              key={id}
              className="relative flex items-start gap-3 p-4 transition-colors has-[a:hover]:bg-linen sm:px-6 sm:py-5"
            >
              <span
                aria-hidden
                className={`mt-[7px] size-2 shrink-0 rounded-full ${readAt ? "" : "bg-rust"}`}
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-[15px] leading-[1.4] wrap-break-word ${readAt ? "font-semibold" : "font-extrabold"}`}
                >
                  {link ? (
                    <Link
                      href={link}
                      onClick={() => {
                        if (!readAt) void read(id);
                      }}
                      // The whole row can be clicked.
                      className="after:absolute after:inset-0"
                    >
                      {title}
                    </Link>
                  ) : (
                    title
                  )}
                  {!readAt && <span className="sr-only"> (unread)</span>}
                </p>
                <p className="text-sm leading-[1.5] wrap-break-word text-umber">
                  {body}
                </p>
                <p className="mt-1 text-xs leading-[1.4] text-umber">
                  {showTime(createdAt)}
                </p>
              </div>
              <button
                type="button"
                aria-label={`Remove “${title}”`}
                disabled={isRemoving}
                onClick={() => void remove(id)}
                className="relative -mt-1 -mr-2 flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-umber transition-colors hover:bg-rust/10 hover:text-rust [&_svg]:size-[18px]"
              >
                <TrashIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
      {data.pages > 1 && (
        <nav
          aria-label="Pages"
          className="flex items-center justify-center gap-6 text-sm text-umber"
        >
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className={textButton}
          >
            Newer
          </button>
          {page} of {data.pages}
          <button
            type="button"
            disabled={page >= data.pages}
            onClick={() => setPage(page + 1)}
            className={textButton}
          >
            Older
          </button>
        </nav>
      )}
    </div>
  );
}
