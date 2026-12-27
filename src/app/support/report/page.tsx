import Link from "next/link";
import CareContact from "@/components/CareContact";
import HelpPage, { HelpSection } from "@/components/HelpPage";
import ReportProblem from "@/components/orders/ReportProblem";
import { getShop } from "@/server/shop";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/support/report",
  "Report a Problem | Dear Pahad",
  "Tell dearpahad about a damaged, spoiled, wrong or missing product, and get a replacement or a refund.",
);

export default async function ReportPage() {
  const { config } = await getShop();

  return (
    <HelpPage
      href="/support"
      title="Report a problem"
      isBelow
      intro={`Damaged, spoiled, wrong or missing? Tell us within ${config.reportHours} hours of delivery, and we put it right.`}
    >
      <ReportProblem />

      <HelpSection title="What helps us">
        <ul>
          <li>a photo of the box and its address label</li>
          <li>clear photos of the product and the problem</li>
          <li>the product and its packaging, kept until we have replied</li>
        </ul>
        <p>
          What we can replace or refund is on{" "}
          <Link href="/returns">Returns &amp; Refunds</Link>.
        </p>
      </HelpSection>

      <HelpSection title="Prefer to write to us?">
        <CareContact care={config.customerCare} />
      </HelpSection>
    </HelpPage>
  );
}
