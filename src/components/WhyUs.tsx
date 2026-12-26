import Image from "next/image";
import Skeleton from "./Skeleton";

const reasons = [
  {
    title: "Pure & Natural",
    image: "pure",
    height: 300,
    text: "Directly from the Himalayas, unadulterated and untouched — the way nature intended.",
  },
  {
    title: "Authentic",
    image: "authentic",
    height: 300,
    text: "We bring you what the locals use — no shortcuts, no factory imitations.",
  },
  {
    // This drawing is a little taller, so it reaches down into the space above its title.
    title: "Transparency",
    image: "transparency",
    height: 325,
    text: "From source to shelf, we show you everything — because trust isn't built on secrets.",
  },
  {
    title: "Lab Tested",
    image: "lab-tested",
    height: 300,
    text: "Every batch goes through rigorous testing — purity you can see, not just believe.",
  },
];

export default function WhyUs() {
  return (
    <section
      aria-labelledby="why-us-title"
      className="lazy-section relative isolate overflow-hidden [--tall:calc(210px+34vw)] sm:[--tall:calc(400px+16vw)] xl:[--tall:calc(700px+8vw)]"
    >
      <Image
        src="/images/why-us/landscape.webp"
        alt=""
        width={1440}
        height={399}
        sizes="(max-width: 1000px) 1000px, 100vw"
        className="absolute bottom-0 left-0 -z-10 h-auto w-full min-w-[1000px] max-w-none"
      />

      <div className="page-container flex flex-col items-center pt-8 pb-[calc(36px+var(--ridge))] sm:pt-10 xl:pt-[49px] xl:pb-[calc(44px+var(--ridge))]">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/images/why-us/leaf-divider.webp"
            alt=""
            width={452}
            height={52}
            className="h-auto w-[210px] sm:w-[300px] xl:w-[452px]"
          />
          <h2
            id="why-us-title"
            className="font-serif text-[36px] leading-[1.21] font-bold text-forest uppercase sm:text-[48px] xl:-mt-[3px] xl:text-[80px]"
          >
            Why us?
          </h2>
          {/* On phones the text shrinks with the screen, so that it stays on one line. */}
          <p className="text-[clamp(9.5px,3.1vw,15px)] leading-[1.6] whitespace-nowrap text-umber">
            Rooted in the Himalayas. Committed to purity, honesty &amp; you.
          </p>
        </div>

        <ul className="mt-7 grid w-full max-w-[1260px] grid-cols-4 justify-items-center gap-x-2.5 sm:mt-9 sm:gap-x-5 lg:gap-x-8 xl:mt-[72px] xl:gap-x-[100px]">
          {reasons.map(({ title, image, height, text }) => (
            <li
              key={title}
              className="flex w-full max-w-[240px] flex-col items-center text-center"
            >
              <div className="relative aspect-[240/320] min-h-0 w-full sm:w-[14vw] xl:w-full">
                <Skeleton soft />
                <Image
                  src={`/images/why-us/${image}.webp`}
                  alt=""
                  width={240}
                  height={height}
                  className="relative h-auto w-full"
                />
              </div>
              <h3 className="font-serif text-[clamp(10.5px,3.1vw,22px)] leading-[1.21] font-bold whitespace-nowrap text-forest sm:text-[20px] xl:text-[28px]">
                {title}
              </h3>
              <span
                aria-hidden
                className="mt-0.5 h-px w-6 bg-[#8b5e3c] sm:mt-0 sm:h-0.5 sm:w-10"
              />
              {/* A quarter of a phone is too narrow to read this in, so there it is only read out. */}
              <p className="mt-2 text-xs leading-[1.6] text-[#2d1c12] max-sm:sr-only xl:text-[13px]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
