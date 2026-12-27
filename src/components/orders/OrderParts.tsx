import Image from "next/image";
import type { ReactNode } from "react";
import { showTime } from "@/data/date";
import { noPicture } from "@/data/products";
import type { OrderStatus, Tracking } from "@/store/types";
import { BoxIcon, CartIcon, CheckIcon, PinIcon, TruckIcon } from "../icons";
import Skeleton from "../Skeleton";

export function Thumbnail({ image }: { image: string | null }) {
  return (
    <span className="relative block size-14 shrink-0 overflow-hidden rounded-xl border border-ivory bg-[#eadcc4] sm:size-16">
      <Skeleton />
      <Image
        src={image ?? noPicture}
        alt=""
        fill
        sizes="64px"
        className="object-contain p-1.5"
      />
    </span>
  );
}

type StatusProps = { status: OrderStatus; title: string; className?: string };

export function Status({ status, title, className = "" }: StatusProps) {
  const colors =
    status === "delivered"
      ? "bg-[#e8eee3] text-forest"
      : status === "cancelled" || status === "returned"
        ? "bg-rust/10 text-rust"
        : "bg-[#ffd79a] text-forest";
  return (
    <span
      className={`inline-block shrink-0 rounded-full px-3 py-1 text-xs leading-[1.4] font-bold whitespace-nowrap ${colors} ${className}`}
    >
      {title}
    </span>
  );
}

const stepIcons: ReactNode[] = [
  <CartIcon key="confirmed" />,
  <BoxIcon key="packed" />,
  <TruckIcon key="on_the_way" />,
  <PinIcon key="out_for_delivery" />,
  <CheckIcon key="delivered" />,
];

/** The way of a parcel, from the order to the door. */
export function Steps({ timeline }: Pick<Tracking, "timeline">) {
  const reached = timeline.findLastIndex(({ done }) => done);
  return (
    <ol className="flex flex-col sm:flex-row">
      {timeline.map(({ status, title, done, at }, index) => (
        <li
          key={status}
          aria-current={index === reached ? "step" : undefined}
          data-done={done || undefined}
          className="order-step relative flex flex-1 items-center gap-3 pb-5 text-sm font-semibold text-umber last:pb-0 data-done:text-forest sm:flex-col sm:gap-2 sm:pb-0 sm:text-center sm:text-[13px]"
        >
          <span
            className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full border sm:size-10 [&_svg]:size-[18px] ${
              index < reached
                ? "border-forest bg-forest text-white"
                : index === reached
                  ? "border-[#ffd79a] bg-[#ffd79a] text-forest"
                  : "border-taupe bg-ivory text-umber/70"
            }`}
          >
            {stepIcons[index]}
          </span>
          <span className="leading-[1.35]">
            {title}
            {at && (
              <span className="block text-xs font-medium text-umber">
                {showTime(at)}
              </span>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Courier and tracking number, once the parcel has them. */
export function Courier({
  courier,
  trackingNumber,
  trackingUrl,
}: Pick<Tracking, "courier" | "trackingNumber" | "trackingUrl">) {
  if (!courier && !trackingNumber) return null;
  return (
    <p className="flex items-center gap-3 rounded-2xl bg-oat px-4 py-3 text-sm leading-[1.45] text-umber [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-forest">
      <TruckIcon />
      <span className="min-w-0 wrap-anywhere">
        {courier && <strong className="text-ink">{courier}</strong>}
        {courier && trackingNumber && ", "}
        {trackingNumber && `tracking number ${trackingNumber}`}
        {trackingUrl && (
          <>
            {" "}
            <a
              href={trackingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-forest underline underline-offset-4 hover:text-clay"
            >
              Follow the parcel
            </a>
          </>
        )}
      </span>
    </p>
  );
}
