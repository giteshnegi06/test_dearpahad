import Link from "next/link";
import CareContact from "@/components/CareContact";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import { careEmail } from "@/data/contact";
import type { Policy } from "@/data/policies";
import { getShop, getShopPolicy } from "@/server/shop";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/support",
  "Customer Support | Dear Pahad",
  "Get help with a dearpahad order: track it, change it, report a problem, or write to us.",
);

/** Opens the customer's mail app with the subject and the questions we would have to ask anyway. */
const mail = (subject: string, ...lines: string[]) =>
  `mailto:${careEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;

const getTopics = (policy: Policy) => [
  {
    title: "Where is my order?",
    text: "See every step with your order number and mobile number.",
    action: "Track order",
    href: "/track-order",
  },
  {
    title: "Change or cancel an order",
    text: "Both are free until the parcel leaves us. Open the order in your account.",
    action: "My orders",
    href: "/account/orders",
  },
  {
    title: "Something is wrong with it",
    text: `Damaged, spoiled, wrong or missing? Fill in our form within ${policy.reportHours} hours of delivery.`,
    action: "Report a problem",
    href: "/support/report",
  },
  {
    title: "My refund",
    text: `An approved refund takes ${policy.refundDays} working days and goes back the way you paid.`,
    action: "Returns & Refunds",
    href: "/returns",
  },
  {
    title: "A question about a product",
    text: "Ingredients, allergies, storage or how to use it. Ask us before you order.",
    action: "Email us",
    href: mail("Question about a product", "Product:", "My question:"),
  },
  {
    title: "Large orders and gifts",
    text: "For a wedding, an office or a shop. Tell us what you need and by when.",
    action: "Email us",
    href: mail(
      "Large order",
      "Products and quantity:",
      "Needed by:",
      "City and pincode:",
      "My phone number:",
    ),
  },
];

export default async function SupportPage() {
  const [policy, { config }] = await Promise.all([getShopPolicy(), getShop()]);

  return (
    <HelpPage
      href="/support"
      intro="Pick what you need help with, or write to us. A person reads every message."
    >
      <ul className="mb-10 grid gap-3 sm:grid-cols-2">
        {getTopics(policy).map(({ title, text, action, href }) => (
          <li key={title}>
            <Link
              href={href}
              className="group flex h-full flex-col gap-2 rounded-2xl border border-taupe bg-oat p-5 transition-colors hover:border-forest sm:p-6"
            >
              <strong className="font-serif text-[23px] leading-[1.15] font-bold text-forest">
                {title}
              </strong>
              <span className="text-[15px] leading-[1.6] text-umber">
                {text}
              </span>
              <span className="mt-auto pt-2 text-sm font-bold text-forest underline underline-offset-4 group-hover:text-clay">
                {action}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <HelpSection title="Contact us">
        <CareContact care={config.customerCare} />
      </HelpSection>

      <HelpSection title="What to write">
        <p>With these we can help you with the first reply:</p>
        <ul>
          <li>your order number, if it is about an order</li>
          <li>the mobile number or email address you ordered with</li>
          <li>photos of the box, its label and the product, if it arrived damaged</li>
        </ul>
        <p>
          Never send us a login code, card number, CVV or UPI PIN. We never ask
          for them, and nobody who does is from dearpahad.
        </p>
      </HelpSection>

      <HelpSection title="Not happy with our answer?">
        <p>
          Write to our grievance officer at{" "}
          <a
            href={mail("Complaint", "Order number:", "What went wrong:", "What I would like:")}
          >
            {careEmail}
          </a>{" "}
          with “Complaint” in the subject. We confirm your complaint within 48
          hours and resolve it within one month.
        </p>
        <p>
          You can also call the National Consumer Helpline on{" "}
          <a href="tel:1915">1915</a>, or use{" "}
          <a href="https://consumerhelpline.gov.in" target="_blank" rel="noopener">
            consumerhelpline.gov.in
          </a>
          .
        </p>
      </HelpSection>

      <HelpSection title="Quick answers">
        <p>
          Delivery times, payment, storage and more are in our{" "}
          <Link href="/faqs">FAQs</Link>.
        </p>
      </HelpSection>
    </HelpPage>
  );
}
