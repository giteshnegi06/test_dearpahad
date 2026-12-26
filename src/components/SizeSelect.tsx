import type { ProductSize } from "@/data/products";

type SizeSelectProps = {
  /** Read out by screen readers, such as "Pack size of Walnuts". */
  label: string;
  sizes: ProductSize[];
  value: string;
  onChange: (label: string) => void;
};

/** Pack size menu on a product card. Its sizes are in the card's --u and --t units, see ProductCard. */
export default function SizeSelect({
  label,
  sizes,
  value,
  onChange,
}: SizeSelectProps) {
  return (
    <span className="relative flex shrink-0 items-center">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="menu-select field-sizing-content h-[calc(22*var(--t))] cursor-pointer appearance-none rounded-full border border-taupe bg-linen pr-[calc(17*var(--u))] pl-[calc(8*var(--u))] leading-none font-bold text-forest transition-colors hover:border-forest"
      >
        {sizes.map((size) => (
          <option key={size.label} value={size.label}>
            {size.label}
          </option>
        ))}
      </select>
      <svg
        aria-hidden
        viewBox="0 0 8 5"
        className="pointer-events-none absolute right-[calc(7*var(--u))] w-[calc(6*var(--u))] fill-none stroke-current stroke-[1.4]"
      >
        <path d="M1 1L4 4L7 1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}
