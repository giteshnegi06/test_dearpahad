"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { type Message, messageClosed } from "@/store/slices/messages";
import { CloseIcon } from "../icons";

const showFor = 7000;

/** Short messages at the edge of the screen: news from the shop, and what went wrong. */
export default function Messages() {
  const list = useAppSelector(({ messages }) => messages.list);
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 top-[calc(var(--header-h)+16px)] z-50 flex flex-col items-end gap-2.5"
    >
      {list.map((message) => (
        <Item key={message.id} message={message} />
      ))}
    </div>
  );
}

function Item({ message }: { message: Message }) {
  const { id, title, text, link, isError } = message;
  const dispatch = useAppDispatch();

  useEffect(() => {
    const timer = setTimeout(() => dispatch(messageClosed(id)), showFor);
    return () => clearTimeout(timer);
  }, [dispatch, id]);

  return (
    <div
      className={`login-step pointer-events-auto relative flex w-full max-w-[360px] items-start gap-3 rounded-2xl border-l-4 bg-ivory py-3 pr-2 pl-4 text-ink shadow-[0_10px_32px_rgb(27_46_33/0.28)] ${isError ? "border-rust" : "border-[#ffd79a]"}`}
    >
      <div className="min-w-0 flex-1 text-sm leading-[1.45]">
        <p className="font-bold wrap-break-word">
          {link ? (
            <Link
              href={link}
              onClick={() => dispatch(messageClosed(id))}
              className="after:absolute after:inset-0"
            >
              {title}
            </Link>
          ) : (
            title
          )}
        </p>
        {text && <p className="wrap-break-word text-umber">{text}</p>}
      </div>
      <button
        type="button"
        aria-label="Close message"
        onClick={() => dispatch(messageClosed(id))}
        className="relative flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-umber transition-colors hover:bg-oat [&_svg]:size-4"
      >
        <CloseIcon />
      </button>
    </div>
  );
}
