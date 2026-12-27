import type { Metadata } from "next";
import { Suspense } from "react";
import { AccountPageSkeleton } from "@/components/account/AccountSkeleton";
import OrderPage from "@/components/orders/OrderPage";

export const metadata: Metadata = { title: "My order | Dear Pahad" };

type Props = PageProps<"/account/orders/[number]">;

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<AccountPageSkeleton />}>
      <Opened params={params} />
    </Suspense>
  );
}

async function Opened({ params }: Pick<Props, "params">) {
  return <OrderPage number={(await params).number} />;
}
