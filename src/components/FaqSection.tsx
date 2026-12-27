import Link from "next/link";
import { getFaqs } from "@/data/faqs";
import { getShopPolicy } from "@/server/shop";
import FaqItem from "./FaqItem";

export default async function FaqSection() {
  const faqs = getFaqs(await getShopPolicy());

  return (
    <section
      aria-labelledby="faq-title"
      // The film above reaches over the top of this section.
      className="bg-oat"
    >
      <div className="page-container grid gap-x-16 gap-y-8 pt-[calc(40px+var(--ridge))] pb-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:pt-[calc(64px+var(--ridge))] lg:pb-20 xl:gap-x-24">
        <div className="flex flex-col items-start gap-5 lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
          <div className="flex flex-col gap-2">
            <p className="text-[11px] leading-[1.3] font-bold tracking-[1.5px] text-forest uppercase">
              Before you order
            </p>
            <h2
              id="faq-title"
              className="font-serif text-[38px] leading-[1.1] font-semibold text-forest sm:text-[48px]"
            >
              Frequently asked questions
            </h2>
          </div>
          <Link
            href="/faqs"
            className="rounded-full border border-taupe px-5 py-[13px] text-xs leading-[1.3] font-bold tracking-[1.5px] whitespace-nowrap text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            View all FAQs
          </Link>
        </div>

        <div className="border-t border-taupe">
          {faqs.map((faq, index) => (
            <FaqItem
              key={faq.question}
              faq={faq}
              name="faq"
              open={index === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
