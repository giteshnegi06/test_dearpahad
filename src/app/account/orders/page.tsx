import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountTitle, NoOrders, SampleNote } from "@/components/AccountParts";
import { AccountPageSkeleton } from "@/components/AccountSkeleton";
import OrderList from "@/components/OrderList";
import { getMember } from "@/server/customer";
import { getOrders, showsSamples } from "@/server/orders";

export const metadata: Metadata = { title: "My orders | Dear Pahad" };

export default function OrdersPage() {
  return (
    <Suspense fallback={<AccountPageSkeleton />}>
      <Orders />
    </Suspense>
  );
}

async function Orders() {
  const customer = await getMember();
  if (!customer) return null;
  const orders = await getOrders(customer);

  return (
    <div className="flex flex-col gap-6">
      <AccountTitle>My orders</AccountTitle>
      {showsSamples && <SampleNote />}
      {orders.length > 0 ? <OrderList orders={orders} /> : <NoOrders />}
    </div>
  );
}
