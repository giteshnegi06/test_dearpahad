"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useState } from "react";
import { careEmail } from "@/data/contact";
import { showTime } from "@/data/date";
import { openLogin } from "@/data/login";
import { useSession } from "@/hooks/useSession";
import { useShop } from "@/hooks/useShop";
import { errorText } from "@/store/api/api";
import { useGetOrdersQuery, useGetReturnsQuery } from "@/store/api/orders";
import type { Order } from "@/store/types";
import { LoadError } from "../account/AccountParts";
import { mainButton, textButton } from "../formStyles";
import { Report } from "./OrderDetails";
import { Thumbnail } from "./OrderParts";
import { packCount } from "./orderText";
import ReportForm from "./ReportForm";

const box = "rounded-2xl border border-taupe bg-oat p-5 sm:p-7";

/** Report a problem without looking for the order first: log in, choose the order, fill in the form. */
export default function ReportProblem() {
  const { status, isMember } = useSession();
  const { reportHours } = useShop().config;
  const { data, error, refetch } = useGetOrdersQuery(undefined, {
    skip: !isMember,
  });

  if (status === "loading" || (isMember && !data && !error))
    return (
      <div
        role="status"
        aria-label="Loading"
        className="mb-10 h-64 animate-pulse rounded-2xl bg-oat"
      />
    );
  if (!isMember)
    return (
      <Box title="Log in to report a problem">
        <p>
          Use the mobile number or email address you ordered with. You then
          choose the order, and we already know the rest.
        </p>
        <button
          type="button"
          onClick={() => openLogin("")}
          className={`${mainButton} max-w-[200px]`}
        >
          Log in
        </button>
      </Box>
    );
  if (!data)
    return (
      <div className="mb-10">
        <LoadError text={errorText(error)} onRetry={() => void refetch()} />
      </div>
    );

  const orders = data.items.filter((order) => order.canReportProblem);
  if (orders.length === 0)
    return (
      <Box title="No order to report right now">
        <p>
          The form is open for {reportHours} hours after an order is delivered.
          Has your parcel not arrived, or has the time passed? Write to{" "}
          <a href={`mailto:${careEmail}`} className={textButton}>
            {careEmail}
          </a>{" "}
          with your order number.
        </p>
        <Link href="/account/orders" className={textButton}>
          See my orders
        </Link>
      </Box>
    );
  return <Choose orders={orders} />;
}

function Box({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      className={`${box} mb-10 flex flex-col items-start gap-4 text-[15px] leading-[1.6] text-umber`}
    >
      <h2 className="font-serif text-[27px] leading-[1.15] font-bold text-forest">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Choose({ orders }: { orders: Order[] }) {
  const [number, setNumber] = useState(
    orders.length === 1 ? orders[0].number : undefined,
  );
  const [sentFor, setSentFor] = useState<string>();
  const { data: returns = [] } = useGetReturnsQuery();
  const order = orders.find((order) => order.number === number);
  const earlier = returns.filter(({ orderNumber }) => orderNumber === number);

  // Next.js keeps left pages in the background. The next visit starts with an empty form.
  useEffect(() => () => setSentFor(undefined), []);

  if (sentFor)
    return (
      <Box title="Thank you, we have your report">
        <p role="status">
          We look at it and answer you in order <strong>{sentFor}</strong>.
          Please keep the product and its packaging until then.
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <Link href={`/account/orders/${sentFor}`} className={textButton}>
            See my report
          </Link>
          <button
            type="button"
            onClick={() => setSentFor(undefined)}
            className={textButton}
          >
            Report something else
          </button>
        </div>
      </Box>
    );

  return (
    <div className="mb-10 flex flex-col gap-5">
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 font-serif text-[27px] leading-[1.15] font-bold text-forest">
          Which order?
        </legend>
        {orders.map(({ number: each, items, deliveredAt }) => (
          <label
            key={each}
            className="flex cursor-pointer items-center gap-4 rounded-2xl border border-taupe bg-linen p-4 transition-colors hover:border-forest has-checked:border-forest has-checked:bg-oat has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest"
          >
            <input
              type="radio"
              name="order"
              value={each}
              checked={each === number}
              onChange={() => setNumber(each)}
              className="size-4 shrink-0 accent-forest"
            />
            <Thumbnail image={items[0]?.image ?? null} />
            <span className="min-w-0 text-sm leading-[1.5] text-umber">
              <strong className="block text-[15px] text-ink">{each}</strong>
              {packCount(items)}
              {deliveredAt && `, delivered ${showTime(deliveredAt)}`}
            </span>
          </label>
        ))}
      </fieldset>

      {earlier.map((request) => (
        <Report key={request.id} request={request} />
      ))}
      {order && (
        <section className={box} aria-label={`Problem with order ${number}`}>
          {/* The key empties the form when another order is chosen. */}
          <ReportForm
            key={number}
            order={order}
            onSent={() => {
              setSentFor(number);
              window.scrollTo({ top: 0 });
            }}
          />
        </section>
      )}
    </div>
  );
}
