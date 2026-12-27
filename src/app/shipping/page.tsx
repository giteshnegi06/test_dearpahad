import Link from "next/link";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import { careEmail } from "@/data/contact";
import { formatPrice } from "@/data/price";
import { getShopPolicy } from "@/server/shop";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/shipping",
  "Shipping & Delivery | Dear Pahad",
  "What delivery costs, how long it takes and what happens if a dearpahad parcel is late.",
);

export default async function ShippingPage() {
  const policy = await getShopPolicy();

  return (
    <HelpPage
      href="/shipping"
      intro="What delivery costs, how long it takes, and what we do when the road is blocked."
      facts={[
        {
          value: "Free",
          label: `delivery on orders of ${formatPrice(policy.freeShippingFrom)} and above`,
        },
        {
          value: `${policy.dispatchDays} days`,
          label: "at most until your parcel leaves us",
        },
        {
          value: `${policy.deliveryDays} days`,
          label: "on the road to most cities",
        },
      ]}
    >
      <HelpSection title="Where we deliver">
        <p>
          We deliver across India, wherever our courier partners reach. If they
          cannot reach your PIN code, we will tell you and refund the full
          amount. We do not ship outside India yet.
        </p>
      </HelpSection>

      <HelpSection title="What it costs">
        <p>
          Orders of {formatPrice(policy.freeShippingFrom)} and above ship free. For
          smaller orders, the delivery charge is shown at checkout before you
          pay.
        </p>
      </HelpSection>

      <HelpSection title="How long it takes">
        <ul>
          <li>
            <strong>Packing:</strong> your parcel leaves us within{" "}
            {policy.dispatchDays} working days.
          </li>
          <li>
            <strong>Most cities and towns:</strong> {policy.deliveryDays}{" "}
            working days after that.
          </li>
          <li>
            <strong>Hill districts and remote places:</strong>{" "}
            {policy.remoteDeliveryDays} working days after that.
          </li>
        </ul>
        <p>
          Working days are Monday to Saturday, without public holidays. These
          are estimates. Snow, landslides and heavy rain can close roads, and
          then a parcel may need longer.
        </p>
      </HelpSection>

      <HelpSection title="When the parcel arrives">
        <p>
          Look at the box before you take it. If it is torn, wet or already
          open, you can refuse it. If you have accepted it, take a few photos
          and tell us within {policy.reportHours} hours. We will replace the
          product or refund it, as described in{" "}
          <Link href="/returns">Returns &amp; Refunds</Link>.
        </p>
      </HelpSection>

      <HelpSection title="Late or lost parcels">
        <p>
          If your parcel is later than the times above,{" "}
          <a href={`mailto:${careEmail}`}>email us</a> with your
          order number and we will follow it up with the courier. If it is lost,
          you choose: we send the order again while it is in stock, or we refund
          the full amount.
        </p>
        <p>
          If tracking says “delivered” but nothing has reached you, please tell
          us within {policy.reportHours} hours, while the courier can still
          check it.
        </p>
      </HelpSection>

      <HelpSection title="Wrong address or nobody at home">
        <p>
          You can correct the address until the parcel leaves us. If it comes
          back because the address was wrong or nobody could be reached, we will
          contact you to arrange a second delivery. If that costs extra, we tell
          you the amount first.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
