import type { Metadata } from "next";
import Link from "next/link";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import { getShopPolicy } from "@/server/shop";

export const metadata: Metadata = {
  title: "Terms & Conditions | Dear Pahad",
  description:
    "The terms for using the dearpahad website and buying from our shop, in plain words.",
};

export default async function TermsPage() {
  const { payments } = await getShopPolicy();

  return (
    <HelpPage
      href="/terms"
      intro="The rules for using this website and buying from us, in plain words."
    >
      <HelpSection title="Agreeing to these terms">
        <p>
          “We” and “us” means dearpahad. “You” means anyone who uses this
          website or orders from it. By placing an order you accept these terms.
          You must be 18 or older to order, or have a parent or guardian order
          for you.
        </p>
      </HelpSection>

      <HelpSection title="Products and prices">
        <p>
          Prices are in Indian rupees and include GST. Any delivery charge is
          added at checkout, before you pay. Prices can change, but never for an
          order we have already confirmed.
        </p>
        <p>
          Our products come from nature, so colour, size and texture can differ
          a little from the pictures. Harvests are seasonal, so a product can
          also sell out.
        </p>
      </HelpSection>

      <HelpSection title="Your order">
        <p>
          An order is accepted when we confirm it. If a product is out of stock,
          your address cannot be reached, or a price was clearly wrong by
          mistake, we may cancel the order. You then get the full amount back.
        </p>
        <p>
          Please check your address and phone number before you order. The
          courier depends on them.
        </p>
      </HelpSection>

      <HelpSection title="Payment">
        <p>
          You can pay by {payments}. Online
          payments are handled by a payment provider. We do not see or store
          your card number or UPI PIN.
        </p>
      </HelpSection>

      <HelpSection title="Delivery and returns">
        <p>
          <Link href="/shipping">Shipping &amp; Delivery</Link> and{" "}
          <Link href="/returns">Returns &amp; Refunds</Link> are part of these
          terms.
        </p>
      </HelpSection>

      <HelpSection title="Food, allergies and health">
        <ul>
          <li>
            We sell nuts. If you have a food allergy, read the label and ask us
            before you order.
          </li>
          <li>
            Our apricot oil is for skin and hair only. Please do not eat it.
          </li>
          <li>
            Our products are not medicines. Nothing on this website replaces the
            advice of a doctor.
          </li>
          <li>Store every product as its label says.</li>
        </ul>
      </HelpSection>

      <HelpSection title="Using this website">
        <p>
          Please do not misuse the website, for example by disturbing how it
          works, placing false orders or using someone else’s details. We may
          refuse orders that do this.
        </p>
        <p>
          The dearpahad name, logo, texts and pictures belong to us or are used
          with permission. Please ask before you use them for your own business.
        </p>
      </HelpSection>

      <HelpSection title="Our responsibility">
        <p>
          We are responsible for the products we sell and for keeping what these
          pages promise. We cannot be responsible for delays outside our
          control, such as closed roads, strikes or extreme weather, but we will
          keep you informed. Nothing here limits the rights that Indian consumer
          law gives you.
        </p>
      </HelpSection>

      <HelpSection title="Complaints">
        <p>
          If something went wrong, write to our grievance officer. We confirm
          your complaint within 48 hours and resolve it within one month. Indian
          law applies to these terms.
        </p>
      </HelpSection>

      <HelpSection title="Changes to these terms">
        <p>
          We may update this page. The terms that were shown when you ordered
          stay valid for that order.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
