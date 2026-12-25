import Link from "next/link";

const faqs = [
  {
    question: "Where do dearpahad products come from?",
    answer:
      "We source directly from the Himalayas and support regional farming communities.",
  },
  {
    question: "What can I buy from dearpahad?",
    answer:
      "Dry fruits, honey, ghee, grains, organic foods and herbal products, all handpicked Himalayan specialties.",
  },
  {
    question: "Are your products pure and natural?",
    answer:
      "Yes. They come to you unadulterated and untouched, the way nature intended, with no shortcuts and no factory imitations.",
  },
  {
    question: "Are your products tested?",
    answer:
      "Yes. Every batch goes through rigorous testing, so you can see the purity and not just believe it.",
  },
  {
    question: "When is shipping free?",
    answer:
      "Shipping is free on all orders above ₹1999. For other orders, the shipping charge is shown at checkout.",
  },
  {
    question: "How can I pay for my order?",
    answer: "You can pay by UPI, card, NetBanking or cash on delivery.",
  },
];

export default function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="bg-oat">
      <div className="page-container grid gap-x-16 gap-y-8 py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:py-20 xl:gap-x-24">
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
          {faqs.map(({ question, answer }, index) => (
            // The shared name lets the browser keep only one answer open at a time.
            <details
              key={question}
              name="faq"
              open={index === 0}
              className="faq-item group border-b border-taupe"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-serif text-[21px] leading-[1.2] font-bold transition-colors hover:text-clay sm:text-2xl [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden
                  className="relative size-9 shrink-0 rounded-full border border-taupe text-forest transition-colors before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-3.5 before:-translate-1/2 before:bg-current after:absolute after:top-1/2 after:left-1/2 after:h-3.5 after:w-[1.5px] after:-translate-1/2 after:bg-current after:transition-transform group-open:border-forest group-open:bg-forest group-open:text-white group-open:after:scale-y-0"
                />
              </summary>
              <p className="max-w-[620px] pr-14 pb-6 text-[15px] leading-[1.6] text-umber">
                {answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
