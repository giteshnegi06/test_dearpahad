import Link from "next/link";
import { showRange } from "@/data/date";
import { formatPrice } from "@/data/price";
import { useSession } from "@/hooks/useSession";
import type { Order } from "@/store/types";
import AddressText from "../account/AddressText";
import { mainButton, textButton } from "../formStyles";
import { CheckIcon } from "../icons";
import { packCount, paymentText } from "../orders/orderText";

/** The thanks after ordering. */
export default function OrderPlaced({ order }: { order: Order }) {
  const { isMember } = useSession();
  const { number, items, estimatedDelivery } = order;
  const facts = [
    { label: "Order number", value: number },
    {
      label: "Total",
      value: `${formatPrice(order.total)} for ${packCount(items)}`,
    },
    { label: "Payment", value: paymentText(order) },
    {
      label: "Estimated delivery",
      value: estimatedDelivery
        ? showRange(estimatedDelivery)
        : "We tell you as soon as your packs are here",
    },
  ];

  return (
    <main className="account-empty bg-oat px-5 pt-12 pb-40 sm:pt-16">
      <div className="login-step mx-auto flex max-w-[620px] flex-col items-center gap-5 text-center">
        <span className="flex size-16 items-center justify-center rounded-full bg-[#ffd79a] text-forest shadow-[0_0_36px_rgb(255_190_90/0.75)] [&_svg]:size-8">
          <CheckIcon />
        </span>
        <div className="flex flex-col gap-2">
          <h1
            role="status"
            className="font-serif text-[34px] leading-[1.1] font-semibold text-balance text-forest sm:text-[44px]"
          >
            Thank you, your order is confirmed
          </h1>
          <p className="text-[15px] leading-[1.6] text-umber">
            {order.email
              ? `We send the confirmation to ${order.email}.`
              : "Please keep the order number, it is all you need to follow your parcel."}
          </p>
        </div>
        <div className="grid w-full gap-6 rounded-3xl bg-ivory p-5 text-left shadow-[0_8px_30px_rgb(43_30_23/0.08)] sm:grid-cols-2 sm:p-7">
          <dl className="flex flex-col gap-3">
            {facts.map(({ label, value }) => (
              <div key={label}>
                <dt className="text-[13px] leading-[1.4] text-umber">
                  {label}
                </dt>
                <dd className="text-[15px] leading-[1.5] font-semibold wrap-break-word">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <p className="text-[13px] leading-[1.4] text-umber">
              Delivery address
            </p>
            <AddressText address={order.address} />
          </div>
        </div>
        <div className="flex w-full max-w-[280px] flex-col items-center gap-4">
          <Link
            href={isMember ? `/account/orders/${number}` : "/track-order"}
            className={mainButton}
          >
            {isMember ? "View your order" : "Track your order"}
          </Link>
          <Link href="/shop" className={`${textButton} text-sm`}>
            Continue shopping
          </Link>
        </div>
      </div>
    </main>
  );
}
