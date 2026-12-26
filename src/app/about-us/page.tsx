import type { Metadata } from "next";
import Image from "next/image";
import AnnouncementBar from "@/components/AnnouncementBar";
import FarmersSection from "@/components/FarmersSection";
import Footer from "@/components/Footer";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "About Us | Dear Pahad",
  description:
    "Pahad means mountain. Read why dearpahad brings Himalayan food to your kitchen, and how we keep it pure.",
};

const promises = [
  {
    title: "We buy at the source",
    image: "authentic",
    height: 750,
    text: "Our products come directly from the Himalayas, from the farming communities who grow and make them. Your order supports their work.",
  },
  {
    title: "We test every batch",
    image: "lab-tested",
    height: 750,
    text: "“Pure” is easy to print on a label. So every batch goes through testing before it reaches you.",
  },
  {
    title: "We leave it alone",
    image: "transparency",
    height: 812,
    text: "No shortcuts and no factory imitations. What people in the hills eat at home is what arrives in yours.",
  },
];

export default function AboutPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar overlay />
      <main>
        <section className="relative isolate flex min-h-[max(min(520px,100svh),44vw)] items-end bg-forest text-white">
          <Image
            src="/images/about/valley.webp"
            alt="Stone houses and orchards on a hillside, with snow-covered Himalayan peaks behind"
            fill
            loading="eager"
            fetchPriority="high"
            // On phones the picture is cropped to the section's height, around the houses and the highest peak.
            sizes="(max-width: 1160px) 1160px, 100vw"
            className="-z-10 object-cover object-[86%_50%]"
          />
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-forest via-forest/20 to-forest/25"
          />
          <div className="page-container flex flex-col gap-4 pt-32 pb-14 sm:pt-40 lg:pb-20">
            <h1 className="font-serif text-[clamp(50px,16.4vw,64px)] leading-none font-semibold sm:text-[96px] lg:text-[128px]">
              Dear Pahad,
            </h1>
            <p className="max-w-[520px] text-base leading-[1.6] sm:text-lg">
              Pahad means mountain. Our name is how a letter to the mountains
              begins, and this is how it goes on.
            </p>
          </div>
        </section>

        <section
          aria-label="Our letter to the mountains"
          className="page-container py-14 lg:py-24"
        >
          <div className="mx-auto flex max-w-[760px] flex-col gap-6 font-serif text-[24px] leading-[1.4] font-semibold text-forest sm:text-[30px]">
            <p>
              You grew walnuts, rajma and millet long before anyone called them
              superfoods. In your villages they were simply dinner.
            </p>
            <p>
              Down here in the cities we find the same names on the shelf, but
              the taste got lost somewhere along the road.
            </p>
            <p>
              So we made you a promise. We will carry a little piece of you to
              every kitchen that misses you, and we will change nothing on the
              way.
            </p>
            <div className="mt-2 flex flex-col gap-3">
              <p>With love,</p>
              <Image
                src="/images/logo-primary-hd.svg"
                alt="dearpahad"
                width={182}
                height={50}
              />
            </div>
          </div>
        </section>

        <section aria-labelledby="promise-title" className="bg-oat">
          <div className="page-container grid gap-x-16 gap-y-8 pt-14 pb-[calc(56px+var(--ridge))] lg:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] lg:pt-24 lg:pb-[calc(96px+var(--ridge))] xl:gap-x-24">
            <div className="flex flex-col gap-4 lg:sticky lg:top-[calc(var(--header-h)+40px)] lg:self-start">
              <h2
                id="promise-title"
                className="font-serif text-[40px] leading-[1.05] font-semibold text-forest sm:text-[56px]"
              >
                How we keep that promise
              </h2>
              <p className="max-w-[560px] text-base leading-[1.6] text-umber">
                Three habits, the same for a jar of ghee as for a bag of rajma.
              </p>
            </div>
            <ul className="border-t border-taupe">
              {promises.map(({ title, image, height, text }) => (
                <li
                  key={title}
                  className="flex items-center gap-5 border-b border-taupe py-7 sm:gap-10"
                >
                  <Image
                    src={`/images/why-us/${image}.webp`}
                    alt=""
                    width={600}
                    height={height}
                    sizes="150px"
                    className="h-auto w-[92px] shrink-0 sm:w-[150px]"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="font-serif text-[26px] leading-[1.1] font-bold text-forest sm:text-[32px]">
                      {title}
                    </h3>
                    <p className="max-w-[440px] text-[15px] leading-[1.6] text-umber sm:text-base">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <FarmersSection />

        {/* The film's lower ridge reaches down into this block. */}
        <div className="pt-[calc(var(--ridge)+12px)]">
          <MoreProducts title="Taste it for yourself" />
        </div>
      </main>
      <Footer />
    </>
  );
}
