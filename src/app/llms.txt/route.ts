import { siteUrl } from "@/data/env";
import { articles } from "@/data/journal";
import { aboutShop, sizeList } from "@/data/llms";
import { getPolicy } from "@/data/policies";
import { getShop } from "@/server/shop";

/** A short guide to the shop for AI assistants, see llmstxt.org. Google Search does not use it. */
export async function GET() {
  const { products, config } = await getShop();
  const policy = getPolicy(config);
  const link = (title: string, path: string, text: string) =>
    `- [${title}](${siteUrl}${path}): ${text}`;

  const lines = [
    ...aboutShop(config),
    link("Everything in one file", "/llms-full.txt", "all products, answers and articles as plain text"),
    "",
    "## Products",
    "",
    ...products.map(({ name, localName, slug, intro, sizes }) =>
      link(
        localName ? `${name} (${localName})` : name,
        `/shop/${slug}`,
        `${intro} ${sizeList(sizes)}.`,
      ),
    ),
    "",
    "## Journal",
    "",
    ...articles.map(({ title, slug, summary }) =>
      link(title, `/journal/${slug}`, summary),
    ),
    "",
    "## Help",
    "",
    link("FAQs", "/faqs", "products, storage, orders, payment and delivery"),
    link(
      "Shipping & Delivery",
      "/shipping",
      `leaves within ${policy.dispatchDays} working days, then ${policy.deliveryDays} working days to most cities and towns`,
    ),
    link(
      "Returns & Refunds",
      "/returns",
      `problems are reported within ${policy.reportHours} hours of delivery`,
    ),
    link("Customer Support", "/support", "how to reach us"),
    link("About Us", "/about-us", "why the shop exists"),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
