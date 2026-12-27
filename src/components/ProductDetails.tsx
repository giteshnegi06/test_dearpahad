import Image from "next/image";
import Link from "next/link";
import JsonLd from "./JsonLd";
import { getProductFaqs } from "@/data/faqs";
import { getArticle } from "@/data/journal";
import { formatPrice } from "@/data/price";
import { getProductGuide } from "@/data/productGuides";
import { faqData } from "@/data/seo";
import type { Product } from "@/data/products";
import { getShop, getShopPolicy } from "@/server/shop";
import type { ReactNode } from "react";

export default async function ProductDetails({
  product,
}: {
  product: Product;
}) {
  const [policy, { config }] = await Promise.all([getShopPolicy(), getShop()]);
  const { name, localName, category, sizes, description, usage } = product;
  const guide = getProductGuide(product.slug);
  const article = guide && getArticle(guide.article);
  const productFaqs = [...(guide?.faqs ?? []), ...getProductFaqs(policy)];
  const facts = [
    { label: "Product", value: name },
    ...(localName ? [{ label: "Local name", value: localName }] : []),
    ...(guide?.facts ?? []),
    { label: "Category", value: category },
    {
      label: "Pack sizes",
      value: sizes.map((size) => size.label).join(", "),
    },
    { label: "Vendor", value: "dearpahad" },
  ];

  return (
    <section aria-labelledby="details-title" className="bg-linen">
      {/* Only the questions about this product. The general ones are on the FAQs page. */}
      {guide && <JsonLd data={faqData(guide.faqs)} />}
      <h2 id="details-title" className="sr-only">
        About {name}
      </h2>
      <div className="page-container py-8 lg:py-12">
        <div className="mx-auto max-w-[1056px]">
          <Panel title="Description" open>
            <p>{description}</p>
            {guide?.about.map((text) => <p key={text}>{text}</p>)}
            <h4 className="text-sm leading-[1.22] font-bold text-forest">
              {usage.title}
            </h4>
            <p>{usage.text}</p>
            {guide && (
              <>
                <h4 className="text-sm leading-[1.22] font-bold text-forest">
                  How to keep it
                </h4>
                <p>{guide.storage}</p>
              </>
            )}
            {article && (
              <p>
                Read more:{" "}
                <Link href={`/journal/${article.slug}`} className={textLink}>
                  {article.title}
                </Link>
              </p>
            )}
          </Panel>

          <Panel title="Additional Information">
            <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2">
              {facts.map(({ label, value }) => (
                <div key={label} className="contents">
                  <dt className="font-semibold text-forest">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </Panel>

          {!product.notFood && (
            <Panel title="Nutrition">
              {guide?.nutrition ? (
                <>
                  <p>
                    Typical values for 100 g of {guide.nutrition.food}. They
                    come from a public table, not from a test of our packs. The
                    label on your pack is what counts.
                  </p>
                  <dl className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-2">
                    {guide.nutrition.values.map(({ label, value }) => (
                      <div key={label} className="contents">
                        <dt className="font-semibold text-forest">{label}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="text-[13px]">
                    Source:{" "}
                    <a href={guide.nutrition.source.url} className={textLink}>
                      {guide.nutrition.source.name}
                    </a>
                  </p>
                </>
              ) : (
                <p>Nutrition details for this product will be added soon.</p>
              )}
            </Panel>
          )}

          <Panel title="Delivery & Returns">
            <p>
              Your parcel leaves us within {policy.dispatchDays} working days.
              Most cities and towns take {policy.deliveryDays} working days
              after that, hill districts and remote places{" "}
              {policy.remoteDeliveryDays}. Shipping costs{" "}
              {formatPrice(config.shippingFee)} and is free from{" "}
              {formatPrice(policy.freeShippingFrom)}.
            </p>
            <p>
              Damaged, spoiled, wrong or missing?{" "}
              <Link href="/support/report" className={textLink}>
                Tell us
              </Link>{" "}
              within {policy.reportHours} hours of delivery, and you get a
              replacement or a refund. See{" "}
              <Link href="/returns" className={textLink}>
                Returns &amp; Refunds
              </Link>
              .
            </p>
          </Panel>

          <Panel title="FAQs">
            {productFaqs.map(({ question, answer }) => (
              <div key={question} className="flex flex-col gap-1 not-last:pb-2">
                <h4 className="text-sm leading-[1.4] font-bold text-forest">
                  {question}
                </h4>
                <p>{answer}</p>
              </div>
            ))}
          </Panel>
        </div>
      </div>
    </section>
  );
}

const textLink =
  "font-semibold text-forest underline underline-offset-4 hover:text-clay";

type PanelProps = { title: string; open?: boolean; children: ReactNode };

function Panel({ title, open = false, children }: PanelProps) {
  return (
    <details open={open} className="faq-item group border-b border-taupe">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-[17px] text-[17px] leading-[1.22] font-semibold text-forest transition-colors hover:text-clay [&::-webkit-details-marker]:hidden">
        <h3>{title}</h3>
        <Image
          src="/icons/chevron-down.svg"
          alt=""
          width={18}
          height={18}
          className="shrink-0 transition-transform duration-300 group-open:rotate-180 motion-reduce:transition-none"
        />
      </summary>
      <div className="flex flex-col gap-2 pb-[18px] text-[15px] leading-[1.55] text-umber">
        {children}
      </div>
    </details>
  );
}
