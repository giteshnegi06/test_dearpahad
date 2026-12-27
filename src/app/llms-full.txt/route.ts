import { siteUrl } from "@/data/env";
import { type Faq, getFaqGroups } from "@/data/faqs";
import { type Article, articles } from "@/data/journal";
import { aboutShop, sizeList } from "@/data/llms";
import { getPolicy } from "@/data/policies";
import { getProductGuide } from "@/data/productGuides";
import type { Product } from "@/data/products";
import { getShop } from "@/server/shop";

/** All products, answers and articles as one text, for AI assistants. It says the same as the pages. */
export async function GET() {
  const { products, config } = await getShop();
  const lines = [
    ...aboutShop(config),
    "## Products",
    "",
    ...products.flatMap(showProduct),
    "## Frequently asked questions",
    "",
    ...getFaqGroups(getPolicy(config)).flatMap(({ faqs }) => showFaqs(faqs)),
    "## Journal",
    "",
    ...articles.flatMap(showArticle),
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

const paragraphs = (texts: string[]) => texts.flatMap((text) => [text, ""]);

const list = (items: string[]) =>
  items.length ? [...items.map((item) => `- ${item}`), ""] : [];

const showFaqs = (faqs: Faq[]) =>
  faqs.flatMap(({ question, answer }) => [`**${question}** ${answer}`, ""]);

function showProduct(product: Product) {
  const { name, localName, slug, sizes, intro, description, usage } = product;
  const guide = getProductGuide(slug);
  const nutrition = guide?.nutrition;
  return [
    `### ${localName ? `${name} (${localName})` : name}`,
    "",
    `Page: ${siteUrl}/shop/${slug}`,
    `Sizes: ${sizeList(sizes)}`,
    "",
    ...paragraphs([intro, description, ...(guide?.about ?? [])]),
    ...paragraphs([`${usage.title}: ${usage.text}`]),
    ...paragraphs(guide ? [`How to keep it: ${guide.storage}`] : []),
    ...list(guide?.facts.map(({ label, value }) => `${label}: ${value}`) ?? []),
    ...(nutrition
      ? [
          `Typical values for 100 g of ${nutrition.food}, from ${nutrition.source.name}, not from a test of our packs:`,
          "",
          ...list(
            nutrition.values.map(({ label, value }) => `${label}: ${value}`),
          ),
        ]
      : []),
    ...showFaqs(guide?.faqs ?? []),
  ];
}

const showArticle = ({
  title,
  slug,
  published,
  inShort,
  sections,
  sources,
}: Article) => [
  `### ${title}`,
  "",
  `Page: ${siteUrl}/journal/${slug}`,
  `Published: ${published}`,
  "",
  ...paragraphs([inShort]),
  ...sections.flatMap(({ title, text = [], points = [], steps = [] }) => [
    `#### ${title}`,
    "",
    ...paragraphs(text),
    ...list(points),
    ...(steps.length
      ? [...steps.map((step, index) => `${index + 1}. ${step}`), ""]
      : []),
  ]),
  "Sources:",
  "",
  ...list(sources.map(({ name, url }) => `[${name}](${url})`)),
];
