import type { ReactNode } from "react";

type Stop = { colour: string; drawing: ReactNode };

// Colour and line drawing of each category's stop on the trail, by the category's slug.
const stops: Record<string, Stop> = {
  // An almond.
  "dry-fruits": {
    colour: "#904c2f",
    drawing: (
      <path d="M12 2.8C16 6 18 10 18 14A6 6.8 0 0 1 6 14C6 10 8 6 12 2.8ZM12 8.5V17M9.3 11.8V15.5M14.7 11.8V15.5" />
    ),
  },
  // Honeycomb.
  honey: {
    colour: "#a5731f",
    drawing: (
      <path d="M12 2.6 15.9 4.9V9.4L12 11.7 8.1 9.4V4.9ZM8.1 9.4 12 11.7V16.2L8.1 18.5 4.2 16.2V11.7ZM15.9 9.4 19.8 11.7V16.2L15.9 18.5 12 16.2V11.7Z" />
    ),
  },
  // A pot with a drop above it.
  ghee: {
    colour: "#8a6a2a",
    drawing: (
      <path d="M12 2.5C13.2 4 13.8 4.8 13.8 5.6A1.8 1.8 0 0 1 10.2 5.6C10.2 4.8 10.8 4 12 2.5ZM7 10H17M8 10C5.6 11.6 4.5 13.4 4.5 15.4 4.5 18.8 7.4 20.8 12 20.8S19.5 18.8 19.5 15.4C19.5 13.4 18.4 11.6 16 10" />
    ),
  },
  // An ear of grain.
  grains: {
    colour: "#7a5c43",
    drawing: (
      <path d="M12 21.5V9M12 9C10.3 7 10.3 4.8 12 2.5 13.7 4.8 13.7 7 12 9ZM12 13.5C9 13.3 7.3 11.6 7 8.8 10 9 11.7 10.7 12 13.5ZM12 13.5C15 13.3 16.7 11.6 17 8.8 14 9 12.3 10.7 12 13.5ZM12 18.3C9 18.1 7.3 16.4 7 13.6 10 13.8 11.7 15.5 12 18.3ZM12 18.3C15 18.1 16.7 16.4 17 13.6 14 13.8 12.3 15.5 12 18.3Z" />
    ),
  },
  // A seedling.
  "organic-foods": {
    colour: "#5b7239",
    drawing: (
      <path d="M12 21V11.5M12 11.5C12 7.2 9 4.6 4 4.6 4 9 7 11.5 12 11.5ZM12 15C12 11.2 14.8 9 19.8 9 19.8 12.8 17 15 12 15ZM8 21H16" />
    ),
  },
  // A mortar with its pestle.
  "herbal-products": {
    colour: "#3f6b58",
    drawing: (
      <path d="M3.8 11H20.2M5 11C5 15 7.4 18 12 18S19 15 19 11M12 18V20.8M8.5 20.8H15.5M12.5 11 17.6 3.2" />
    ),
  },
};

/** For a category that has no drawing of its own yet: a flag. */
const flag: Stop = {
  colour: "#a96b49",
  drawing: (
    <path d="M7 21V3.5M7 4.5C11 2.5 13 6.5 18 4.5V12.5C13 14.5 11 10.5 7 12.5" />
  ),
};

/** Round sign of a category on the trail. */
export function StopSign({ slug }: { slug: string }) {
  const { colour, drawing } = stops[slug] ?? flag;

  return (
    <span
      style={{ backgroundColor: colour }}
      className="relative flex size-[46px] items-center justify-center rounded-full shadow-[0_0_0_4px_var(--color-forest)] transition-transform duration-300 group-hover:scale-108 group-active:scale-94"
    >
      <svg
        aria-hidden
        width={26}
        height={26}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {drawing}
      </svg>
    </span>
  );
}

/** Height lines of a map, behind the links of the menu. */
export function ContourLines() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 390 300"
      preserveAspectRatio="xMaxYMid slice"
      fill="none"
      stroke="currentColor"
      className="menu-contours absolute inset-0 size-full text-cream/10"
    >
      <path d="M296 96C312 82 338 86 344 104S330 138 310 136 280 112 296 96Z" />
      <path d="M282 82C306 60 354 66 364 98S342 160 304 156 256 108 282 82Z" />
      <path d="M266 66C302 34 372 46 386 92S352 186 296 178 228 102 266 66Z" />
      <path d="M248 50C296 8 392 22 410 86S366 214 288 200 196 96 248 50Z" />
      <path d="M226 36C290 -18 416 -2 434 80S378 244 278 224 160 92 226 36Z" />
      <path d="M200 22C282 -46 440 -26 460 74S392 276 266 250 118 90 200 22Z" />
      <path d="M170 8C270 -74 466 -50 486 68S406 310 252 278 70 90 170 8Z" />
      <path d="M134 -6C256 -104 494 -74 514 62S420 346 236 308 14 92 134 -6Z" />
      <path d="M92 -18C240 -134 524 -98 544 56S434 384 216 340 -50 96 92 -18Z" />
    </svg>
  );
}

/**
 * The part of the dotted trail that belongs to one stop: a bend up or down through the middle of its
 * sign. Next to each other they make one line, however many stops there are.
 */
export function TrailPart({ down }: { down: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 60 68"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeDasharray="0.1 7"
      className="absolute inset-x-0 top-0 h-[68px] w-full text-[#ffd79a]"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d={
          down
            ? "M0 34C10 39 20 45 30 45S50 39 60 34"
            : "M0 34C10 29 20 23 30 23S50 29 60 34"
        }
      />
    </svg>
  );
}

/** Line under a word, as if drawn with a brush. */
export function BrushLine() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 8"
      preserveAspectRatio="none"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      className="h-2 w-full text-[#ffd79a]"
    >
      <path
        vectorEffect="non-scaling-stroke"
        d="M2 5C14 1 22 1 32 4S52 8 64 4 86 1 98 4"
      />
    </svg>
  );
}
