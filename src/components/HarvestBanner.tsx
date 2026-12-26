import Image from "next/image";
import Link from "next/link";

export default function HarvestBanner() {
  return (
    <section
      aria-label="Limited seasonal harvest"
      className="lazy-section relative isolate overflow-hidden [--tall:410px] border border-black bg-[#313826] text-center text-white"
    >
      {/* Each plant is pinned to its own edge, so narrow screens still show both. Served as is, because
          recompressing smears the thin lines. */}
      <Image
        src="/images/harvest-banner-left.webp"
        alt=""
        width={1103}
        height={573}
        unoptimized
        className="absolute inset-y-0 left-0 -z-10 h-full w-1/2 mask-r-from-60% object-cover object-left"
      />
      <Image
        src="/images/harvest-banner-right.webp"
        alt=""
        width={1103}
        height={573}
        unoptimized
        className="absolute inset-y-0 right-0 -z-10 h-full w-1/2 mask-l-from-60% object-cover object-right"
      />
      <div className="page-container flex flex-col items-center gap-6 pt-[calc(56px+var(--ridge)*0.5)] pb-14 lg:pt-[calc(80px+var(--ridge)*0.5)] lg:pb-20">
        <p className="text-xs leading-[normal] font-bold uppercase opacity-90">
          Limited seasonal harvest
        </p>
        <p className="font-serif text-[27px] leading-[1.3] font-semibold text-balance sm:text-[34px] lg:text-[42px] xl:text-wrap">
          “Our seasonal wild multifloral raw honey is now being extracted in
          small batches. Experience taste in its most pristine, natural form.”
        </p>
        <Link
          href="/shop/raw-himalayan-honey"
          className="rounded-full bg-white px-6 py-3 text-xs leading-[normal] font-bold whitespace-nowrap text-forest uppercase transition-colors hover:bg-cream"
        >
          Secure your jar
        </Link>
      </div>
    </section>
  );
}
