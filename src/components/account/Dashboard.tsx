"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { showMobile } from "@/data/mobile";
import { formatPrice } from "@/data/price";
import { useSession } from "@/hooks/useSession";
import { errorText } from "@/store/api/api";
import { useGetAddressesQuery } from "@/store/api/account";
import { useGetOrdersQuery } from "@/store/api/orders";
import { textButton } from "../formStyles";
import { BoxIcon, TruckIcon } from "../icons";
import OrderCard from "../orders/OrderCard";
import { isOver } from "../orders/orderText";
import { AccountCard, LoadError, NoOrders } from "./AccountParts";
import { AccountPageSkeleton } from "./AccountSkeleton";

export default function Dashboard() {
  const { user } = useSession();
  const { data, error, refetch } = useGetOrdersQuery();
  const { data: addresses } = useGetAddressesQuery();
  if (error && !data)
    return <LoadError text={errorText(error)} onRetry={() => void refetch()} />;
  if (!user || !data) return <AccountPageSkeleton />;

  const orders = data.items;
  const kept = orders.filter(
    ({ status }) => status !== "cancelled" && status !== "returned",
  );
  const address = addresses?.find(({ isDefault }) => isDefault);

  const stats: { label: string; value: string | number; icon: ReactNode }[] = [
    { label: "Total orders", value: data.total, icon: <BoxIcon /> },
    {
      label: "Total spent",
      value: formatPrice(kept.reduce((sum, { total }) => sum + total, 0)),
      icon: <span className="font-price text-lg leading-none">₹</span>,
    },
    {
      label: "On the way",
      value: orders.filter(({ status }) => !isOver(status)).length,
      icon: <TruckIcon />,
    },
  ];

  const details = [
    { label: "Name", value: user.name },
    {
      label: "Mobile",
      value: user.phone ? showMobile(user.phone) : "Not added",
    },
    { label: "Email", value: user.email ?? "Not added" },
    {
      label: "Address",
      value: address
        ? `${address.line1}, ${address.city} ${address.pincode}`
        : "Not added",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <h1 className="sr-only">Dashboard</h1>

      {/* One mountain ridge runs through all three cards. */}
      <dl className="grid grid-cols-3 gap-2.5 sm:gap-4">
        {stats.map(({ label, value, icon }, index) => (
          <div
            key={label}
            style={{ backgroundPositionX: `${index * 50}%` }}
            className="account-stat relative flex flex-col-reverse justify-end gap-1 overflow-hidden rounded-2xl bg-ivory px-3 pt-3.5 pb-10 sm:rounded-3xl sm:px-6 sm:pt-6 sm:pb-16"
          >
            <dt className="text-xs leading-[1.3] font-semibold text-umber sm:text-sm">
              {label}
            </dt>
            <dd className="font-price text-[clamp(17px,5.4vw,22px)] leading-[1.2] font-medium text-forest sm:text-[32px]">
              {value}
            </dd>
            <span
              aria-hidden
              className="mb-1.5 flex size-8 items-center justify-center rounded-full bg-[#ffd79a] text-forest sm:absolute sm:top-6 sm:right-6 sm:m-0 sm:size-11 [&_svg]:size-4 sm:[&_svg]:size-5"
            >
              {icon}
            </span>
          </div>
        ))}
      </dl>

      <section aria-labelledby="latest-title" className="flex flex-col gap-3">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="latest-title"
            className="font-serif text-2xl leading-[1.2] font-semibold text-forest"
          >
            Latest order
          </h2>
          {orders.length > 1 && (
            <Link href="/account/orders" className={`${textButton} text-sm`}>
              All orders
            </Link>
          )}
        </div>
        {orders.length > 0 ? (
          <OrderCard key={orders[0].number} order={orders[0]} />
        ) : (
          <NoOrders />
        )}
      </section>

      <AccountCard
        id="details-title"
        title="Your profile"
        action={
          <Link href="/account/profile" className={`${textButton} text-sm`}>
            Edit
          </Link>
        }
      >
        <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {details.map(({ label, value }) => (
            <div key={label} className="min-w-0">
              <dt className="text-[13px] leading-[1.4] text-umber">{label}</dt>
              <dd className="text-[15px] leading-[1.5] font-semibold wrap-break-word">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </AccountCard>
    </div>
  );
}
