import FaqItem from "@/components/FaqItem";
import HelpPage from "@/components/HelpPage";
import JsonLd from "@/components/JsonLd";
import { getFaqGroups } from "@/data/faqs";
import { getShopPolicy } from "@/server/shop";
import { faqData, pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/faqs",
  "FAQs | Dear Pahad",
  "Answers about dearpahad products, orders, payment, delivery, refunds and your account.",
);

export default async function FaqsPage() {
  const faqGroups = getFaqGroups(await getShopPolicy());

  return (
    <HelpPage
      href="/faqs"
      title="Frequently asked questions"
      intro="What people ask before and after they order. Pick a topic, or read on."
    >
      <JsonLd data={faqData(faqGroups.flatMap(({ faqs }) => faqs))} />
      <nav
        aria-label="Topics"
        className="mb-6 rounded-2xl bg-forest px-5 py-3 text-cream sm:px-8 sm:py-5"
      >
        <ul className="grid grid-cols-2 gap-x-6 sm:grid-cols-3 sm:gap-x-10">
          {faqGroups.map(({ id, title, faqs }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="group flex flex-col gap-0.5 py-2.5 transition-colors hover:text-white"
              >
                <span className="font-serif text-[21px] leading-[1.15] font-semibold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-current sm:text-2xl">
                  {title}
                </span>
                <span className="text-[13px] leading-[1.4] text-cream/80">
                  {faqs.length} questions
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {faqGroups.map(({ id, title, faqs }, group) => (
        <section
          key={id}
          id={id}
          aria-labelledby={`${id}-title`}
          className="scroll-mt-[calc(var(--header-h)+8px)] pt-6 pb-6"
        >
          <h2
            id={`${id}-title`}
            className="border-b border-taupe pb-4 font-serif text-[30px] leading-[1.1] font-semibold text-forest sm:text-[36px]"
          >
            {title}
          </h2>
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              name="faqs"
              open={group === 0 && index === 0}
            />
          ))}
        </section>
      ))}
    </HelpPage>
  );
}
