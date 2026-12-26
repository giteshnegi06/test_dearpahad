import Link from "next/link";
import { mainButton } from "./formStyles";

type ComingSoonProps = {
  title: string;
  text: string;
};

/**
 * Message in place of a product list. A sun rises from behind two drawn mountains, opens its eyes and
 * starts to smile. The movement is in globals.css.
 */
export default function ComingSoon({ title, text }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-sand bg-ivory px-5 pt-6 pb-10 text-center">
      <svg
        aria-hidden
        viewBox="0 0 240 150"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="sun w-full max-w-[270px]"
      >
        <g className="sun-rise">
          <g
            className="sun-rays"
            stroke="#e0a03c"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M120 14V4M155.4 28.6 162.4 21.6M170 64H180M155.4 99.4 162.4 106.4M84.6 99.4 77.6 106.4M70 64H60M84.6 28.6 77.6 21.6" />
            <path
              strokeWidth="3"
              d="M139.1 17.8 141.4 12.3M166.2 44.9 171.7 42.6M166.2 83.1 171.7 85.4M73.8 83.1 68.3 85.4M73.8 44.9 68.3 42.6M100.9 17.8 98.6 12.3"
            />
          </g>
          <circle cx="120" cy="64" r="38" fill="#f6c35c" />
          <g fill="#ee9a5b" fillOpacity="0.55">
            <circle cx="97" cy="72" r="5.5" />
            <circle cx="143" cy="72" r="5.5" />
          </g>
          <g className="sun-eyes" fill="#2b1e17">
            <ellipse cx="107" cy="59" rx="3.6" ry="4.8" />
            <ellipse cx="133" cy="59" rx="3.6" ry="4.8" />
          </g>
          <path
            className="sun-smile"
            pathLength="1"
            stroke="#2b1e17"
            strokeWidth="3.6"
            d="M105 73C110 84 130 84 135 73"
          />
        </g>
        <path
          fill="#8fa184"
          d="M0 150V126L34 104 52 114 88 92 112 112 140 98 176 118 204 100 240 122V150Z"
        />
        <path
          fill="#1b2e21"
          d="M0 150V138L28 124 60 136 98 116 132 134 168 120 206 136 240 126V150Z"
        />
        <path
          stroke="#fffaf0"
          strokeWidth="2.5"
          d="M90 120.5 98 116 106 120.5 101 121.5 97 125 94 121ZM161 122.5 168 120 176 123.5 171 124.5 167 127Z"
          fill="#fffaf0"
        />
      </svg>

      <h3 className="mt-5 font-serif text-[clamp(25px,7vw,34px)] leading-[1.15] font-semibold text-balance text-forest">
        {title}
      </h3>
      <p className="mt-2 max-w-[400px] text-[15px] leading-[1.55] text-balance text-umber">
        {text}
      </p>
      <div className="mt-6 w-full max-w-[230px]">
        <Link href="/shop" className={mainButton}>
          Shop all products
        </Link>
      </div>
    </div>
  );
}
