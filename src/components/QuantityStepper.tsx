const step =
  "flex h-full flex-1 cursor-pointer items-center justify-center transition-colors hover:bg-oat disabled:cursor-default disabled:opacity-35 disabled:hover:bg-transparent";

type QuantityStepperProps = {
  label: string;
  quantity: number;
  /** Most packs one may buy right now. */
  max: number;
  onChange: (quantity: number) => void;
  /** Width and height. */
  className: string;
};

export default function QuantityStepper({
  label,
  quantity,
  max,
  onChange,
  className,
}: QuantityStepperProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex shrink-0 items-center overflow-hidden rounded-full border border-taupe text-xs leading-[1.25] font-bold text-forest ${className}`}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={quantity <= 1}
        onClick={() => onChange(quantity - 1)}
        className={`${step} pl-2`}
      >
        −
      </button>
      <output aria-live="polite" className="w-5 text-center tabular-nums">
        {quantity}
      </output>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={quantity >= max}
        onClick={() => onChange(quantity + 1)}
        className={`${step} pr-2`}
      >
        +
      </button>
    </div>
  );
}
