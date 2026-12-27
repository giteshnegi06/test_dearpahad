"use client";

import Link from "next/link";
import { showTime } from "@/data/date";
import { errorText } from "@/store/api/api";
import { useGetOrderQuery } from "@/store/api/orders";
import { AccountTitle, LoadError } from "../account/AccountParts";
import { AccountPageSkeleton } from "../account/AccountSkeleton";
import { textButton } from "../formStyles";
import OrderDetails from "./OrderDetails";
import { Status } from "./OrderParts";

/** One order on a page of its own, where notifications and emails lead to. */
export default function OrderPage({ number }: { number: string }) {
  const { data: order, error, refetch } = useGetOrderQuery(number);
  if (error && !order)
    return <LoadError text={errorText(error)} onRetry={() => void refetch()} />;
  if (!order) return <AccountPageSkeleton />;

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-2">
        <Link href="/account/orders" className={`${textButton} text-sm`}>
          All orders
        </Link>
        <AccountTitle>Order {order.number}</AccountTitle>
        <p className="flex flex-wrap items-center gap-3 text-sm text-umber">
          <Status status={order.status} title={order.statusTitle} />
          {showTime(order.createdAt)}
        </p>
      </div>
      <div className="rounded-3xl bg-ivory">
        <OrderDetails order={order} />
      </div>
    </div>
  );
}
