import Link from "next/link";
import type { Faq } from "@/data/faqs";

type FaqItemProps = {
  faq: Faq;
  /** The browser keeps only one answer open among items that share this name. */
  name: string;
  open?: boolean;
};

/** One question that opens its answer. The movement is in globals.css. */
export default function FaqItem({ faq, name, open = false }: FaqItemProps) {
  const { question, answer, link } = faq;

  return (
    <details
      name={name}
      open={open}
      className="faq-item group border-b border-taupe"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-serif text-[21px] leading-[1.2] font-bold lining-nums transition-colors hover:text-clay sm:text-2xl [&::-webkit-details-marker]:hidden">
        {question}
        <span
          aria-hidden
          className="relative size-9 shrink-0 rounded-full border border-taupe text-forest transition-colors before:absolute before:top-1/2 before:left-1/2 before:h-[1.5px] before:w-3.5 before:-translate-1/2 before:bg-current after:absolute after:top-1/2 after:left-1/2 after:h-3.5 after:w-[1.5px] after:-translate-1/2 after:bg-current after:transition-transform group-open:border-forest group-open:bg-forest group-open:text-white group-open:after:scale-y-0"
        />
      </summary>
      <p className="max-w-[620px] pr-14 pb-6 text-[15px] leading-[1.6] text-umber">
        {answer}
        {link && (
          <>
            {" "}
            <Link
              href={link.href}
              className="font-semibold text-forest underline underline-offset-4 hover:text-clay"
            >
              {link.label}
            </Link>
          </>
        )}
      </p>
    </details>
  );
}
