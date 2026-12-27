import type { ReactNode } from "react";

type CheckoutCardProps = { number: number; title: string; children: ReactNode };

/** One step of the checkout. */
export default function CheckoutCard({
  number,
  title,
  children,
}: CheckoutCardProps) {
  const id = `checkout-${number}`;
  return (
    <section
      aria-labelledby={id}
      className="flex flex-col gap-5 rounded-3xl bg-ivory p-5 sm:p-7"
    >
      <h2
        id={id}
        className="flex items-center gap-3 font-serif text-2xl leading-[1.2] font-semibold text-forest"
      >
        <span
          aria-hidden
          className="flex size-8 items-center justify-center rounded-full bg-[#ffd79a] font-sans text-sm font-bold"
        >
          {number}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}
