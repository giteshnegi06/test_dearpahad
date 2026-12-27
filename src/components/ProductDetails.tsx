import Image from "next/image";
import type { ReactNode } from "react";
import { getProductFaqs } from "@/data/faqs";
import type { Product } from "@/data/products";
import { getShopPolicy } from "@/server/shop";

export default async function ProductDetails({
  product,
}: {
  product: Product;
}) {
  const productFaqs = getProductFaqs(await getShopPolicy());
  const { name, localName, category, sizes, description, usage } = product;
  const facts = [
    { label: "Product", value: name },
    ...(localName ? [{ label: "Local name", value: localName }] : []),
    { label: "Category", value: category },
    {
      label: "Pack sizes",
      value: sizes.map((size) => size.label).join(", "),
    },
    { label: "Vendor", value: "dearpahad" },
  ];

  return (
    <section aria-labelledby="details-title" className="bg-linen">
      <h2 id="details-title" className="sr-only">
        About {name}
      </h2>
      <div className="page-container py-8 lg:py-12">
        <div className="mx-auto max-w-[1056px]">
          <Panel title="Description" open>
            <p>{description}</p>
            <h4 className="text-sm leading-[1.22] font-bold text-forest">
              {usage.title}
            </h4>
            <p>{usage.text}</p>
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
              <p>Nutrition details for this product will be added soon.</p>
            </Panel>
          )}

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
