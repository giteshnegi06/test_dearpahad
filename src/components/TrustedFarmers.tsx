import Image from "next/image";
import { farmers } from "@/data/farmers";

/** Profile circles of the farmers. Off the page for now, until their real photos and names are ready. */
export default function TrustedFarmers() {
  return (
    <section className="page-container flex flex-col items-center gap-7 pt-8 pb-12 lg:pb-16">
      <h2 className="text-center font-serif text-[32px] leading-[1.2] font-semibold sm:text-[40px]">
        Our Trusted Farmers
      </h2>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-6 max-md:max-w-[360px] lg:gap-x-3.5 xl:gap-x-12">
        {farmers.map(({ name, place, photo }, index) => (
          <li
            key={index}
            className="flex w-[100px] flex-col items-center text-center lg:w-[130px]"
          >
            <span className="relative mb-3 flex aspect-square w-[88px] items-end justify-center overflow-hidden rounded-full border border-taupe bg-oat lg:w-[120px]">
              {photo ? (
                <Image
                  src={photo}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              ) : (
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-4/5 text-taupe"
                >
                  <circle cx="12" cy="9.5" r="4.5" />
                  <path d="M2.5 24a9.5 8.5 0 0 1 19 0Z" />
                </svg>
              )}
            </span>
            <span className="font-serif text-lg leading-[1.2] font-bold lg:text-[21px]">
              {name}
            </span>
            {place && (
              <span className="mt-1 text-[13px] leading-[1.4] text-umber">
                {place}
              </span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
