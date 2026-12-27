import type { ReactNode } from "react";
import Link from "next/link";
import { getPolicy } from "@/data/policies";
import { getShop } from "@/server/shop";
import AnnouncementBar from "./AnnouncementBar";
import Breadcrumb from "./Breadcrumb";
import Footer from "./Footer";
import Navbar from "./Navbar";

const helpPages = [
  { label: "Track Order", href: "/track-order" },
  { label: "Shipping & Delivery", href: "/shipping" },
  { label: "Returns & Refunds", href: "/returns" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "FAQs", href: "/faqs" },
];

type HelpPageProps = {
  /** Address of this page, one of helpPages. */
  href: string;
  /** Heading, if it is longer than the name in the list of help pages. */
  title?: string;
  intro: string;
  /** The answers most people come for, shown first. */
  facts?: { value: string; label: string }[];
  children: ReactNode;
};

/** Shared frame of the customer help pages. */
export default async function HelpPage({
  href,
  title,
  intro,
  facts,
  children,
}: HelpPageProps) {
  const { config } = await getShop();
  const { customerCare } = config;
  const policy = getPolicy(config);
  const label = helpPages.find((page) => page.href === href)?.label ?? "Help";

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <section className="bg-oat">
          <div className="page-container flex flex-col gap-6 pt-[19px] pb-10 lg:pb-14">
            <Breadcrumb
              parents={[{ name: "Home", href: "/" }]}
              current={label}
            />
            <div className="flex flex-col gap-3">
              <h1 className="font-serif text-[40px] leading-[1.05] font-semibold text-forest sm:text-[56px]">
                {title ?? label}
              </h1>
              <p className="max-w-[560px] text-base leading-[1.6] text-umber">
                {intro}
              </p>
            </div>
          </div>
        </section>

        <div className="page-container grid gap-x-16 gap-y-8 py-8 lg:grid-cols-[220px_minmax(0,1fr)] lg:py-16 xl:gap-x-24">
          <nav
            aria-label="Help pages"
            className="lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start"
          >
            <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap lg:flex-col lg:gap-0 lg:border-l lg:border-taupe">
              {helpPages.map((page) => (
                <li key={page.href} className="last:odd:col-span-2">
                  <Link
                    href={page.href}
                    aria-current={page.href === href ? "page" : undefined}
                    className="block rounded-full border border-taupe px-1 py-2 text-center text-[13px] whitespace-nowrap sm:px-3.5 lg:text-left leading-[1.4] text-umber transition-colors hover:text-forest aria-[current=page]:border-forest aria-[current=page]:bg-forest aria-[current=page]:text-white lg:-ml-px lg:rounded-none lg:border-0 lg:border-l-2 lg:border-transparent lg:px-5 lg:text-sm lg:aria-[current=page]:bg-transparent lg:aria-[current=page]:font-bold lg:aria-[current=page]:text-forest"
                  >
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex max-w-[760px] flex-col">
            {facts && (
              <dl className="mb-10 grid gap-x-8 gap-y-5 rounded-2xl bg-forest px-6 py-6 text-cream sm:grid-cols-3 sm:px-8 sm:py-7">
                {facts.map(({ value, label }) => (
                  <div
                    key={label}
                    className="flex flex-col-reverse justify-end gap-1"
                  >
                    <dt className="text-[13px] leading-[1.45] text-cream/80">
                      {label}
                    </dt>
                    <dd className="font-serif text-[28px] leading-[1.1] font-semibold lining-nums">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {children}

            <HelpSection title="Talk to us">
              {customerCare ? (
                <p>
                  {customerCare.businessName}, {customerCare.address}
                  <br />
                  Email{" "}
                  <a href={`mailto:${customerCare.email}`}>
                    {customerCare.email}
                  </a>
                  , phone{" "}
                  <a href={`tel:${customerCare.phone.replace(/\s/g, "")}`}>
                    {customerCare.phone}
                  </a>
                  <br />
                  Grievance officer: {customerCare.grievanceOfficer}
                </p>
              ) : (
                <p>
                  Our customer care email, phone number, business address and
                  grievance officer will be listed here before we start taking
                  online orders.
                </p>
              )}
            </HelpSection>

            <p className="border-t border-taupe pt-5 text-[13px] text-umber">
              Last updated: {policy.updated}
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

type HelpSectionProps = { title: string; children: ReactNode };

/** One titled block. Plain p, ul and a elements inside get their look from here. */
export function HelpSection({ title, children }: HelpSectionProps) {
  return (
    <section className="flex flex-col gap-3 border-t border-taupe py-7 text-[15px] leading-[1.7] text-umber sm:text-base [&_a]:font-semibold [&_a]:text-forest [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-clay [&_li]:pl-1 [&_strong]:text-ink [&_ul]:flex [&_ul]:list-disc [&_ul]:flex-col [&_ul]:gap-1.5 [&_ul]:pl-5 [&_ul]:marker:text-clay">
      <h2 className="font-serif text-[27px] leading-[1.15] font-bold text-forest">
        {title}
      </h2>
      {children}
    </section>
  );
}
