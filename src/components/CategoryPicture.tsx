import Image from "next/image";
import { noPicture } from "@/data/products";
import Skeleton from "./Skeleton";

// Place of each artwork (public/images/categories) inside its circle, as a share of the circle's size.
const placements: Record<string, { width: string; left: string; top: string }> =
  {
    "dry-fruits": { width: "153.1%", left: "-26.6%", top: "-48.8%" },
    honey: { width: "121.6%", left: "-10.8%", top: "-30.2%" },
    ghee: { width: "124%", left: "-11.5%", top: "-40.5%" },
    grains: { width: "101.4%", left: "-0.7%", top: "-15.1%" },
    "organic-foods": { width: "105.4%", left: "-2.7%", top: "-17.8%" },
    "herbal-products": { width: "100.7%", left: "-0.6%", top: "-15.3%" },
  };

type CategoryPictureProps = {
  /** The category's slug. */
  slug: string;
  /** Without one the circle shows a plain background. */
  image: string | null;
  /** Size and border of the circle. */
  className: string;
};

/** Artwork of a category in a circle. It grows a little while the mouse is on the surrounding group. */
export default function CategoryPicture({
  slug,
  image,
  className,
}: CategoryPictureProps) {
  // Pictures uploaded in the admin panel fill the circle.
  const placement = image?.endsWith(`/images/categories/${slug}.webp`)
    ? placements[slug]
    : undefined;

  return (
    <span
      className={`relative block aspect-square overflow-hidden rounded-full bg-[#e8e0d0] ${className}`}
    >
      <Skeleton />
      <span className="absolute inset-0 block transition-transform duration-500 group-hover:scale-106">
        <Image
          src={image ?? noPicture}
          alt=""
          width={640}
          height={823}
          sizes="200px"
          style={placement}
          className={`absolute max-w-none ${placement ? "h-auto w-full" : "inset-0 size-full object-cover"}`}
        />
      </span>
    </span>
  );
}
