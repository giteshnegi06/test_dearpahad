"use client";

import { useState } from "react";
import { errorText } from "@/store/api/api";
import { useGetOrdersQuery } from "@/store/api/orders";
import type { Order } from "@/store/types";
import { AccountTitle, LoadError, NoOrders } from "../account/AccountParts";
import { AccountPageSkeleton } from "../account/AccountSkeleton";
import { SearchIcon } from "../icons";
import OrderCard from "./OrderCard";

const views = ["All", "In progress", "Delivered", "Cancelled"] as const;
type View = (typeof views)[number];

const periods = [
  { days: 0, label: "All time" },
  { days: 30, label: "Last 30 days" },
  { days: 180, label: "Last 6 months" },
  { days: 365, label: "Last year" },
];

const viewOf = ({ status }: Order): View =>
  status === "delivered"
    ? "Delivered"
    : status === "cancelled" || status === "returned"
      ? "Cancelled"
      : "In progress";

export default function OrderList() {
  const { data, error, refetch } = useGetOrdersQuery();
  if (error && !data)
    return <LoadError text={errorText(error)} onRetry={() => void refetch()} />;
  if (!data) return <AccountPageSkeleton />;

  return (
    <div className="flex flex-col gap-6">
      <AccountTitle>My orders</AccountTitle>
      {data.items.length > 0 ? <Orders orders={data.items} /> : <NoOrders />}
    </div>
  );
}

/** All orders, with filters by progress, order number and age. */
function Orders({ orders }: { orders: Order[] }) {
  const [view, setView] = useState<View>("All");
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState({ days: 0, from: 0 });

  const wanted = search.trim().toLowerCase();
  const shown = orders.filter(
    (order) =>
      (view === "All" || viewOf(order) === view) &&
      order.number.toLowerCase().includes(wanted) &&
      new Date(order.createdAt).getTime() >= period.from,
  );

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col-reverse gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div
          role="group"
          aria-label="Show orders"
          className="grid grid-cols-[auto_auto_auto_auto] rounded-full bg-ivory p-1 sm:self-start"
        >
          {views.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={view === name}
              onClick={() => setView(name)}
              className="h-9 cursor-pointer rounded-full px-2 text-[clamp(11.5px,3.4vw,13px)] font-bold whitespace-nowrap text-umber transition-colors hover:text-forest aria-pressed:bg-forest aria-pressed:text-white sm:px-4 sm:text-[13px]"
            >
              {name}
            </button>
          ))}
        </div>

        <div className="flex gap-2">
          <label className="relative flex min-w-0 flex-1 items-center text-umber xl:w-[210px] [&_svg]:pointer-events-none [&_svg]:absolute [&_svg]:left-3.5 [&_svg]:size-4">
            <span className="sr-only">Search by order number</span>
            <SearchIcon />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Order number"
              className="h-11 w-full min-w-0 rounded-full border border-taupe bg-ivory pr-4 pl-10 text-base text-ink outline-none transition-colors placeholder:text-sm placeholder:text-umber focus:border-forest"
            />
          </label>
          <span className="relative flex shrink-0 items-center text-forest">
            <select
              aria-label="Time"
              value={period.days}
              onChange={(event) => {
                const days = Number(event.target.value);
                setPeriod({
                  days,
                  from: days ? Date.now() - days * 86_400_000 : 0,
                });
              }}
              className="menu-select field-sizing-content h-11 cursor-pointer appearance-none rounded-full border border-taupe bg-ivory pr-9 pl-4 text-sm font-semibold whitespace-nowrap transition-colors hover:border-forest"
            >
              {periods.map(({ days, label }) => (
                <option key={days} value={days}>
                  {label}
                </option>
              ))}
            </select>
            <svg
              aria-hidden
              viewBox="0 0 8 5"
              className="pointer-events-none absolute right-4 w-2.5 fill-none stroke-current stroke-[1.2]"
            >
              <path
                d="M1 1L4 4L7 1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>

      <p role="status" className="sr-only">
        {shown.length} {shown.length === 1 ? "order" : "orders"}
      </p>
      {shown.length > 0 ? (
        <ul className="flex flex-col gap-4">
          {shown.map((order) => (
            <li key={order.number}>
              <OrderCard order={order} open={order === orders[0]} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-3xl bg-ivory px-6 py-14 text-center font-serif text-2xl leading-[1.2] font-semibold">
          No orders match this
        </p>
      )}
    </div>
  );
}
