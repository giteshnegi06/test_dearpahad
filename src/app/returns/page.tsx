import Link from "next/link";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import { getShopPolicy } from "@/server/shop";
import { careEmail } from "@/data/contact";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/returns",
  "Returns & Refunds | Dear Pahad",
  "When dearpahad replaces or refunds a product, what to send us and how long a refund takes.",
);

export default async function ReturnsPage() {
  const policy = await getShopPolicy();

  return (
    <HelpPage
      href="/returns"
      intro="Food cannot go back on the shelf once it has left us. If something is wrong with it, we put it right."
      facts={[
        {
          value: `${policy.reportHours} hours`,
          label: "after delivery to report a problem",
        },
        {
          value: "Your choice",
          label: "of a replacement or a refund when we are at fault",
        },
        {
          value: `${policy.refundDays} days`,
          label: "for an approved refund to reach you",
        },
      ]}
    >
      <HelpSection title="When we put it right">
        <p>You get a replacement or a refund if your product:</p>
        <ul>
          <li>arrives broken, leaking or already opened</li>
          <li>is spoiled or past its best-before date</li>
          <li>is not what you ordered, or is missing from the parcel</li>
          <li>is clearly different from its description on our site</li>
        </ul>
        <p>If the product is out of stock, we refund it.</p>
      </HelpSection>

      <HelpSection title="How to tell us">
        <p>
          Fill in our <Link href="/support/report">report form</Link> within{" "}
          {policy.reportHours} hours of delivery, or email{" "}
          <a href={`mailto:${careEmail}`}>{careEmail}</a>. We need:
        </p>
        <ul>
          <li>your order number</li>
          <li>a photo of the box and its address label</li>
          <li>clear photos of the product and the problem</li>
        </ul>
        <p>
          A video of you opening the parcel helps, but you do not need one.
          Please keep the product and its packaging until we have replied.
        </p>
      </HelpSection>

      <HelpSection title="What we cannot take back">
        <ul>
          <li>food you ordered by mistake or do not like the taste of</li>
          <li>products that were opened or used and have no fault</li>
          <li>
            products that spoiled because they were not stored as the label says
          </li>
          <li>
            natural differences, such as nuts of uneven size or ghee that turns
            grainy in the cold
          </li>
        </ul>
      </HelpSection>

      <HelpSection title="Cancelling an order">
        <p>
          You can cancel free of charge until your parcel leaves us, and we
          refund the full amount. After that we can no longer stop it. How
          quickly we pack is described in{" "}
          <Link href="/shipping">Shipping &amp; Delivery</Link>.
        </p>
      </HelpSection>

      <HelpSection title="How refunds are paid">
        <p>
          We pay the money back the way you paid. For cash on delivery, we ask
          for a UPI ID or bank account to send it to. Once a refund is approved,
          it takes {policy.refundDays} working days to reach you.
        </p>
        <p>
          When the mistake is ours, returning the product costs you nothing. If
          the whole order is affected, we refund the delivery charge too.
        </p>
      </HelpSection>

      <HelpSection title="Your legal rights">
        <p>
          Nothing on this page limits your rights under the Consumer Protection
          Act, 2019.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
