import Link from "next/link";
import type { ReactNode } from "react";
import { textButton } from "../formStyles";

export function AccountTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-serif text-[34px] leading-[1.1] font-semibold wrap-break-word text-forest sm:text-[44px]">
      {children}
    </h1>
  );
}

/** Shown where a list has nothing in it yet. */
export function EmptyCard({ title }: { title: string }) {
  return (
    <div className="account-empty flex flex-col items-center gap-4 rounded-3xl bg-ivory px-5 pt-10 pb-36 text-center sm:pt-12 sm:pb-44">
      <p className="font-serif text-2xl leading-[1.2] font-semibold">{title}</p>
      <Link
        href="/shop"
        className="rounded-full bg-forest px-7 py-3 text-[15px] font-bold text-white transition-colors hover:bg-moss"
      >
        Shop all
      </Link>
    </div>
  );
}

export const NoOrders = () => <EmptyCard title="No orders yet" />;

/** White card of the account pages, with a heading. */
export function AccountCard({
  id,
  title,
  action,
  children,
}: {
  id: string;
  title: string;
  /** Link or button beside the heading. */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-5 rounded-3xl bg-ivory p-5 sm:p-7"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id={id}
          className="font-serif text-2xl leading-[1.2] font-semibold text-forest"
        >
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** In place of a list that could not be loaded. */
export function LoadError({
  text,
  onRetry,
}: {
  text: string;
  onRetry: () => void;
}) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-3xl bg-ivory px-6 py-14 text-center"
    >
      <p className="font-serif text-2xl leading-[1.2] font-semibold">{text}</p>
      <button type="button" onClick={onRetry} className={textButton}>
        Try again
      </button>
    </div>
  );
}
