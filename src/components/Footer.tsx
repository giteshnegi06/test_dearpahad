import Image from "next/image";
import Link from "next/link";
import { careEmail } from "@/data/contact";
import FooterBar from "./FooterBar";
import { CashIcon, FacebookIcon, InstagramIcon, ThreadsIcon } from "./icons";
import FooterScene from "./FooterScene";
import RevealOnScroll from "./RevealOnScroll";

/** Four rows at most in each group: a fifth makes the footer higher. */
const linkGroups = [
  {
    title: "Explore",
    links: [
      { label: "Shop all", href: "/shop" },
      { label: "About Us", href: "/about-us" },
      { label: "Journal", href: "/journal" },
      { label: "FAQs", href: "/faqs" },
    ],
  },
  {
    title: "Help",
    links: [
      { label: "Customer Support", href: "/support" },
      { label: "Track Order", href: "/track-order" },
      { label: "Shipping & Delivery", href: "/shipping" },
      { label: "Returns & Refunds", href: "/returns" },
    ],
  },
];

const socialLinks = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/dearpahad",
    icon: <InstagramIcon />,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61597918570420",
    icon: <FacebookIcon />,
  },
  {
    name: "Threads",
    href: "https://www.threads.com/@dearpahad",
    icon: <ThreadsIcon />,
  },
];

// Only cash on delivery for now. Once online payment works, bring back these logos, their list items
// below, and "Net Banking" with BankIcon from ./icons.
// const paymentLogos = [
//   { name: "UPI", src: "/icons/payments/upi.svg", width: 40, height: 14 },
//   { name: "Visa", src: "/icons/payments/visa.svg", width: 34, height: 11 },
//   {
//     name: "Mastercard",
//     src: "/icons/payments/mastercard.svg",
//     width: 29,
//     height: 18,
//   },
//   { name: "RuPay", src: "/icons/payments/rupay.svg", width: 42, height: 11 },
// ];

// These have no brand logo.
const paymentLabels = [
  // { name: "Net Banking", icon: <BankIcon /> },
  { name: "Cash on Delivery", icon: <CashIcon /> },
];

const paymentBadge =
  "flex h-[25px] items-center justify-center rounded-[5px] border border-black/10 bg-white sm:h-[30px]";

/** The invisible edge makes these small links easier to tap. */
const barLink =
  "relative underline-offset-4 before:absolute before:-inset-x-1 before:-inset-y-2 hover:underline";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-[#f1e7db] text-[#4a3728]">
      <RevealOnScroll className="footer-content page-container flex flex-col gap-9 pt-[34px] pb-[26px] md:flex-row md:justify-between lg:pt-[42px] lg:pb-[34px]">
        <div className="flex flex-col gap-5">
          <p className="max-w-[300px] font-serif text-[30px] leading-[1.1] font-semibold text-forest lg:text-[36px]">
            A little piece of the mountains.
          </p>
          <a
            href={`mailto:${careEmail}`}
            className="-my-2 self-start text-base leading-[1.5] font-semibold text-forest underline decoration-[#c8bfb0] underline-offset-4 transition-colors hover:text-clay"
          >
            {careEmail}
          </a>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center md:flex-col md:items-start lg:flex-row lg:items-center">
            {/* Not a form yet: without a mailing service, submitting would put the address in the page URL. */}
            <div className="flex w-full items-stretch overflow-clip rounded-full border border-[#c8bfb0] bg-white focus-within:border-ink sm:w-[300px]">
              <input
                type="email"
                autoComplete="email"
                aria-label="Email address for new arrivals and offers"
                placeholder="Get news and offers by email"
                className="min-w-0 flex-1 py-[11px] pr-2 pl-5 text-base leading-4 text-ink outline-none placeholder:text-[clamp(13px,4vw,16px)] placeholder:text-umber md:placeholder:text-[13px] md:text-[13px] md:leading-4"
              />
              <button
                type="button"
                aria-label="Subscribe"
                className="m-1 flex w-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-forest transition-colors hover:bg-moss"
              >
                <Image
                  src="/icons/arrow-right.svg"
                  alt=""
                  width={14}
                  height={14}
                />
              </button>
            </div>
            <ul className="flex gap-2">
              {socialLinks.map(({ name, href, icon }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener"
                    aria-label={`dearpahad on ${name}, opens in a new tab`}
                    className="flex size-11 items-center justify-center rounded-full border border-[#c8bfb0] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-white"
                  >
                    {icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-14 sm:gap-20">
          {linkGroups.map(({ title, links }) => (
            <nav key={title} aria-label={title} className="flex flex-col gap-3">
              <h2 className="text-[11px] leading-[normal] font-bold text-ink uppercase">
                {title}
              </h2>
              <ul className="flex flex-col gap-2.5">
                {links.map(({ label, href }) => (
                  <li key={label} className="text-sm leading-[1.5]">
                    <Link href={href} className="hover:text-clay">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </RevealOnScroll>

      {/* The name rises from behind the ridge, see globals.css. */}
      <FooterScene>
        <Image
          src="/images/logo-primary-hd.svg"
          alt="dearpahad"
          width={1347}
          height={370}
          className="footer-name"
        />
        <Image
          src="/images/footer/ridge.webp"
          alt=""
          width={1920}
          height={570}
          sizes="(max-width: 1024px) 180vw, 100vw"
          className="footer-ridge"
        />
      </FooterScene>

      {/* The bar lies over the drawing, which shows through a little. */}
      <FooterBar>
        <div className="page-container flex min-h-[50px] flex-col items-center justify-between gap-x-4 gap-y-2 py-2.5 lg:flex-row lg:py-2">
          <p className="text-[clamp(10px,3.2vw,12px)] leading-[normal] font-medium whitespace-nowrap text-cream sm:text-[13px]">
            © 2026 dearpahad. All Rights Reserved.
            <span className="ml-3 sm:ml-4">
              <Link href="/terms" className={barLink}>
                Terms
              </Link>{" "}
              ·{" "}
              <Link href="/privacy" className={barLink}>
                Privacy
              </Link>
            </span>
          </p>
          {/* On phones everything shrinks a little with the screen, so all of them stay in one line. */}
          <ul
            aria-label="Payment options"
            className="flex justify-center gap-[clamp(3px,1.2vw,6px)]"
          >
            {/* paymentLogos.map(({ name, src, width, height }) => (
              <li
                key={name}
                className={`${paymentBadge} w-[clamp(28px,9.4vw,52px)]`}
              >
                <Image
                  src={src}
                  alt={name}
                  width={width}
                  height={height}
                  className="h-auto max-w-[78%] sm:max-w-none"
                />
              </li>
            )) */}
            {paymentLabels.map(({ name, icon }) => (
              <li
                key={name}
                className={`${paymentBadge} gap-1.5 px-[clamp(4px,1.4vw,10px)] text-[clamp(8.5px,2.5vw,11px)] leading-none font-semibold whitespace-nowrap text-ink max-sm:[&_svg]:hidden`}
              >
                {icon}
                {name}
              </li>
            ))}
          </ul>
        </div>
      </FooterBar>
    </footer>
  );
}
