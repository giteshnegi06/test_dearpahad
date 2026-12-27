import type { CSSProperties } from "react";
import { formatPrice } from "@/data/price";
import { useShop } from "@/hooks/useShop";

/**
 * Progress to free delivery: a truck drives to the finish line while the cart fills, and parks behind
 * the line once delivery is free. The road lies on the upper edge of the card around it, which has to
 * be positioned. The movement is in globals.css under "delivery-road".
 */
export default function DeliveryRoad({ total }: { total: number }) {
  const { freeShippingFrom } = useShop().config;
  const missing = Math.max(freeShippingFrom - total, 0);
  const done = missing === 0;

  return (
    <>
      <p
        role="status"
        className="text-center text-xs leading-[1.4] font-semibold text-ink"
      >
        {done ? (
          "You have unlocked free delivery!"
        ) : (
          <>
            Add{" "}
            <strong className="font-extrabold text-rust">
              {formatPrice(missing)}
            </strong>{" "}
            more for free delivery
          </>
        )}
      </p>
      <div
        role="progressbar"
        aria-label="Progress to free delivery"
        aria-valuemin={0}
        aria-valuemax={freeShippingFrom}
        aria-valuenow={Math.min(total, freeShippingFrom)}
        aria-valuetext={`${formatPrice(total)} of ${formatPrice(freeShippingFrom)}`}
        data-done={done || undefined}
        style={
          { "--way": done ? 1 : total / freeShippingFrom } as CSSProperties
        }
        className="delivery-road"
      >
        <div className="delivery-lane">
          <div className="delivery-drive">
            <span className="delivery-trail" />
          </div>
          <span className="delivery-line" />
        </div>
        <div className="delivery-goal">
          <Flag />
          <span className="rounded-full bg-ivory/85 px-1 text-[10px] leading-[14px] font-extrabold text-forest">
            {formatPrice(freeShippingFrom)}
          </span>
        </div>
        <div className="delivery-drive">
          <Truck />
        </div>
      </div>
    </>
  );
}

/** Chequered flag on the finish line. */
function Flag() {
  return (
    <svg aria-hidden viewBox="0 0 20 40" className="h-9 w-[18px]">
      <path d="M1.5 1V40" className="stroke-forest" strokeWidth="2" />
      <g className="delivery-flag">
        <path d="M2.5 2H18.5V12.5H2.5z" className="fill-ivory" />
        <path
          d="M2.5 2h4v3.5h-4zM10.5 2h4v3.5h-4zM6.5 5.5h4V9h-4zM14.5 5.5h4V9h-4zM2.5 9h4v3.5h-4zM10.5 9h4v3.5h-4z"
          className="fill-forest"
        />
      </g>
    </svg>
  );
}

function Truck() {
  return (
    <svg aria-hidden viewBox="0 0 56 30" className="delivery-truck">
      <g className="delivery-body">
        <rect
          x="1"
          y="1.5"
          width="34.5"
          height="20.5"
          rx="2.5"
          className="fill-forest"
        />
        {/* The mountains of the brand on the side. */}
        <path d="M5 18.5 13.5 7.5l4.3 5.5 3-3.6 9.7 9.1z" fill="#ffd79a" />
        <path
          d="M36.5 6.5h8.3c1.5 0 2.8.7 3.6 2l3.7 6c1.9.5 2.9 1.6 2.9 3.6V22H36.5z"
          className="fill-clay"
        />
        <path d="M39.5 9.5h5l3.5 5.7h-8.5z" fill="#eef5f3" />
        <path d="M52.8 17h2.2v2.6h-2.2z" fill="#ffd79a" />
        <path d="M1 21.5h54v2.3H1z" className="fill-ink" />
      </g>
      {[11, 45].map((x) => (
        <g key={x} className="delivery-wheel">
          <circle cx={x} cy="25" r="4.7" className="fill-ink" />
          <circle cx={x} cy="25" r="2.5" className="fill-sand" />
          <path
            d={`M${x - 2.5} 25h5M${x} 22.5v5`}
            className="stroke-ink"
            strokeWidth="0.9"
          />
        </g>
      ))}
    </svg>
  );
}
