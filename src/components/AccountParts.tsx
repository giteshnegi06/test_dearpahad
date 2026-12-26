import Link from "next/link";
import type { ReactNode } from "react";

export function AccountTitle({ children }: { children: ReactNode }) {
  return (
    <h1 className="font-serif text-[34px] leading-[1.1] font-semibold wrap-break-word text-forest sm:text-[44px]">
      {children}
    </h1>
  );
}

/** Says that the orders are made up. */
export function SampleNote() {
  return (
    <p className="rounded-xl bg-[#e8eee3] px-4 py-3 text-sm leading-[1.4] text-forest">
      Test mode: these orders are only samples.
    </p>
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
