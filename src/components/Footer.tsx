import Image from "next/image";
import Link from "next/link";
import { BankIcon, CashIcon } from "./icons";

const linkGroups = [
  {
    title: "Shop",
    width: "xl:w-[140px]",
    links: [
      { label: "Dry Fruits", href: "/collection/dry-fruits" },
      { label: "Honey", href: "/collection/honey" },
      { label: "Ghee", href: "/collection/ghee" },
      { label: "Organic Foods", href: "/collection/organic-foods" },
      { label: "Herbal & Teas", href: "/collection/herbal-products" },
      { label: "Wellness", href: "/collection/wellness" },
    ],
  },
  {
    title: "Collections",
    width: "xl:w-[160px]",
    links: [
      { label: "Best Sellers", href: "/collection/best-sellers" },
      { label: "Gift Hampers", href: "/collection/gift-hampers" },
      { label: "New Arrivals", href: "/collection/new-arrivals" },
      { label: "Season Specials", href: "/collection/season-specials" },
    ],
  },
  {
    title: "Our Story",
    width: "xl:w-[150px]",
    links: [
      { label: "Our Story", href: "/our-story" },
      { label: "Our Farmers", href: "/our-farmers" },
      { label: "Sustainability", href: "/sustainability" },
      { label: "Journal", href: "/journal" },
    ],
  },
  {
    title: "Help",
    width: "xl:w-[160px]",
    links: [
      { label: "FAQs", href: "/faqs" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
      { label: "Track Order", href: "/track-order" },
      { label: "Terms & Conditions", href: "/terms" },
    ],
  },
];

const paymentLogos = [
  { name: "UPI", src: "/icons/payments/upi.svg", width: 40, height: 14 },
  { name: "Visa", src: "/icons/payments/visa.svg", width: 34, height: 11 },
  {
    name: "Mastercard",
    src: "/icons/payments/mastercard.svg",
    width: 29,
    height: 18,
  },
  { name: "RuPay", src: "/icons/payments/rupay.svg", width: 42, height: 11 },
];

// These two have no brand logo.
const paymentLabels = [
  { name: "Net Banking", icon: <BankIcon /> },
  { name: "Cash on Delivery", icon: <CashIcon /> },
];

const paymentBadge =
  "flex h-[30px] items-center justify-center rounded-[5px] border border-black/10 bg-white";

const headingClass =
  "text-[11px] leading-[normal] font-bold text-ink uppercase";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#f1e7db] text-[#4a3728]">
      {/* The top edge fades into the paper colour, for screens where the footer is taller than the drawing. */}
      <Image
        src="/images/footer/mountains.webp"
        alt=""
        width={1920}
        height={851}
        sizes="(max-width: 1000px) 1000px, 100vw"
        className="absolute bottom-0 left-0 -z-10 h-auto w-full max-w-none min-w-[1000px] mask-t-from-85% max-md:left-[-120px]"
      />

      {/* The bottom padding leaves the mountains in view and grows with the drawing. */}
      <div className="page-container grid grid-cols-2 gap-x-5 gap-y-9 pt-14 pb-[max(300px,25.6vw)] md:grid-cols-4 xl:flex xl:justify-between">
        <div className="col-span-2 flex flex-col items-start gap-4 xl:w-[220px]">
          <Link href="/">
            <Image
              src="/images/logo.svg"
              alt="Dear Pahad home"
              width={117}
              height={32}
            />
          </Link>
          <p className="max-w-[200px] font-serif text-[22px] leading-[1.25] font-semibold text-forest">
            A little piece of the mountains.
          </p>
        </div>

        {linkGroups.map(({ title, width, links }) => (
          <nav
            key={title}
            aria-label={title}
            className={`flex flex-col gap-3 max-xl:order-1 ${width}`}
          >
            <h2 className={headingClass}>{title}</h2>
            <ul className="flex flex-col gap-3">
              {links.map(({ label, href }) => (
                <li key={label} className="text-[13px] leading-[1.6]">
                  <Link href={href} className="hover:text-clay">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div className="col-span-2 flex flex-col gap-3.5 max-md:order-2 xl:w-[220px]">
          <h2 className={headingClass}>Stay Connected</h2>
          <p className="max-w-[220px] text-xs leading-[1.6]">
            Subscribe to get updates on new arrivals, offers and more.
          </p>
          {/* Not a form yet: without a mailing service, submitting would put the address in the page URL. */}
          <div className="flex w-full max-w-[320px] items-stretch overflow-clip rounded-md border border-[#c8bfb0] bg-white focus-within:border-ink">
            <input
              type="email"
              autoComplete="email"
              aria-label="Email address"
              placeholder="Enter your email"
              className="min-w-0 flex-1 py-[9px] pr-2 pl-3 text-base leading-4 text-ink outline-none placeholder:text-[#9a8a7e] md:text-xs md:leading-4"
            />
            <button
              type="button"
              aria-label="Subscribe"
              className="flex w-[38px] shrink-0 cursor-pointer items-center justify-center bg-ink transition-colors hover:bg-umber"
            >
              <Image src="/icons/arrow-right.svg" alt="" width={14} height={14} />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 bg-forest">
        <div className="page-container flex min-h-[50px] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-2">
          <p className="text-[13px] leading-[normal] font-medium text-cream">
            © 2026 dearpahad. All Rights Reserved.
          </p>
          <ul aria-label="Payment options" className="flex flex-wrap gap-1.5">
            {paymentLogos.map(({ name, src, width, height }) => (
              <li key={name} className={`${paymentBadge} w-[52px]`}>
                <Image src={src} alt={name} width={width} height={height} />
              </li>
            ))}
            {paymentLabels.map(({ name, icon }) => (
              <li
                key={name}
                className={`${paymentBadge} gap-1.5 px-2.5 text-[11px] leading-none font-semibold text-ink`}
              >
                {icon}
                {name}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
