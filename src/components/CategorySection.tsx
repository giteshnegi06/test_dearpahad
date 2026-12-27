import Link from "next/link";
import { getShop } from "@/server/shop";
import CategoryPicture from "./CategoryPicture";

export default async function CategorySection() {
  const { categories } = await getShop();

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

      {/* Phones: one line to swipe through, cut off at the screen edge so it is clear that more follows.
          Wider screens share the line out evenly, and also swipe once there are too many. */}
      <ul className="-mx-(--gutter) flex snap-x scroll-px-(--gutter) gap-3 overflow-x-auto overscroll-x-contain px-(--gutter) [scrollbar-width:none] sm:gap-5 md:mx-0 md:grid md:auto-cols-[minmax(108px,1fr)] md:grid-flow-col md:gap-x-3 md:px-0 lg:gap-x-6">
        {categories.map(({ name, slug, image }) => (
          <li
            key={slug}
            className="w-[min(26vw,110px)] shrink-0 snap-start sm:w-[130px] md:w-auto"
          >
            <Link
              href={`/shop?category=${slug}`}
              className="group flex flex-col items-center gap-2.5"
            >
              <CategoryPicture
                slug={slug}
                image={image}
                className="w-full max-w-[88px] border border-taupe sm:max-w-[120px]"
              />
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
