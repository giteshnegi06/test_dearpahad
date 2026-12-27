import Link from "next/link";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import TrackOrderForm from "@/components/orders/TrackOrderForm";
import { careEmail } from "@/data/contact";
import type { Policy } from "@/data/policies";
import { getShopPolicy } from "@/server/shop";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/track-order",
  "Track Order | Dear Pahad",
  "Follow your dearpahad order from our shelf to your door, and see what each step means.",
);

const getSteps = (policy: Policy) => [
  {
    title: "Order confirmed",
    text: "We have your order and send you its number.",
  },
  {
    title: "Packed",
    text: `Your parcel is ready for the courier. This takes up to ${policy.dispatchDays} working days.`,
  },
  {
    title: "On the way",
    text: `The courier has it. Most places take ${policy.deliveryDays} working days from here.`,
  },
  {
    title: "Out for delivery",
    text: "It arrives today. Please keep your phone on, as the courier may call.",
  },
  { title: "Delivered", text: "A little piece of the mountains is yours." },
];

export default async function TrackOrderPage() {
  const policy = await getShopPolicy();

  return (
    <HelpPage
      href="/track-order"
      intro="Enter your order number and mobile number to see where your parcel is."
    >
      <TrackOrderForm />

      <HelpSection title="What each step means">
        <ol className="mt-2 flex flex-col">
          {getSteps(policy).map(({ title, text }) => (
            <li
              key={title}
              className="relative border-l border-taupe pb-6 pl-7! before:absolute before:top-1.5 before:-left-[7px] before:size-[13px] before:rounded-full before:border-2 before:border-forest before:bg-cream last:border-transparent last:pb-0 last:before:bg-forest"
            >
              <strong className="block text-ink">{title}</strong>
              {text}
            </li>
          ))}
        </ol>
      </HelpSection>

      <HelpSection title="The status has not changed for days">
        <p>
          Couriers do not scan a parcel at every stop, so a day or two of
          silence is normal. If your parcel is later than the times in{" "}
          <Link href="/shipping">Shipping &amp; Delivery</Link>,{" "}
          <a href={`mailto:${careEmail}`}>email us</a> with
          your order number and we will ask the courier.
        </p>
      </HelpSection>

      <HelpSection title="You cannot find your order number">
        <p>
          It is in the confirmation message we send right after you order. If
          the message did not arrive,{" "}
          <a href={`mailto:${careEmail}`}>email us</a> with the mobile number you
          ordered with.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
