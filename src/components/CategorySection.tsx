import Image from "next/image";
import Link from "next/link";

// width/left/top place each artwork inside its circle, as a share of the circle's size.
const categories = [
  { name: "Dry Fruits", slug: "dry-fruits", width: "153.1%", left: "-26.6%", top: "-48.8%" },
  { name: "Honey", slug: "honey", width: "121.6%", left: "-10.8%", top: "-30.2%" },
  { name: "Ghee", slug: "ghee", width: "124%", left: "-11.5%", top: "-40.5%" },
  { name: "Grains", slug: "grains", width: "101.4%", left: "-0.7%", top: "-15.1%" },
  { name: "Organic Foods", slug: "organic-foods", width: "105.4%", left: "-2.7%", top: "-17.8%" },
  { name: "Herbal Products", slug: "herbal-products", width: "100.7%", left: "-0.6%", top: "-15.3%" },
];

export default function CategorySection() {
  return (
    <section
      aria-labelledby="categories-title"
      // Sits above the clouds, whose plain lower part runs behind the heading.
      className="page-container relative z-20 flex flex-col gap-5 pt-4 pb-9"
    >
      <div className="flex flex-col gap-2">
        <p className="text-[11px] leading-[normal] font-bold tracking-[1.75px] text-forest uppercase">
          Categories
        </p>
        <h2
          id="categories-title"
          className="font-serif text-4xl leading-[1.04] font-semibold sm:text-[44px]"
        >
          Shop By Category
        </h2>
        <p className="text-sm leading-[1.45] font-medium tracking-[0.35px] text-umber uppercase">
          Handpicked Himalayan Specialties
        </p>
      </div>

      <hr className="border-taupe" />

      {/* Phones: one line to swipe through, cut off at the screen edge so it is clear that more follows. */}
      <ul className="-mx-(--gutter) flex snap-x scroll-px-(--gutter) gap-3 overflow-x-auto overscroll-x-contain px-(--gutter) [scrollbar-width:none] sm:gap-5 md:mx-0 md:grid md:grid-cols-6 md:gap-x-3 md:overflow-visible md:px-0 lg:gap-x-6">
        {categories.map(({ name, slug, ...placement }) => (
          <li
            key={slug}
            className="w-[min(26vw,110px)] shrink-0 snap-start sm:w-[130px] md:w-auto"
          >
            <Link
              href={`/shop?category=${slug}`}
              className="group flex flex-col items-center gap-2.5"
            >
              <span className="relative block aspect-square w-full max-w-[88px] sm:max-w-[120px] overflow-hidden rounded-full border border-taupe bg-[#e8e0d0]">
                <span className="absolute inset-0 block transition-transform duration-500 group-hover:scale-106">
                  <Image
                    src={`/images/categories/${slug}.webp`}
                    alt=""
                    width={640}
                    height={823}
                    sizes="200px"
                    style={placement}
                    className="absolute h-auto max-w-none"
                  />
                </span>
              </span>
              <span className="text-center font-serif text-[clamp(13px,3.9vw,16px)] leading-[1.2] font-bold whitespace-nowrap sm:text-[18px] md:text-[15px] lg:text-[19px]">
                {name}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
