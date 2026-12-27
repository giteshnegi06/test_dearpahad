"use client";

import { useRef, useState } from "react";
import { useToggleWish, useWishlist } from "@/hooks/useWishlist";
import { heartPath } from "./icons";

const sparks = [0, 60, 120, 180, 240, 300];

/** A small heart flies from the button to the wishlist icon in the header, which then beats once. */
function flyToHeader(button: HTMLElement) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const heart = button.querySelector("svg");
  // Pages visited before stay in the document, hidden, with a header of their own.
  const target = [
    ...document.querySelectorAll<HTMLElement>("[data-wishlist-link]"),
  ].find((link) => link.offsetWidth > 0);
  if (!heart || !target) return;

  const from = heart.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  const x = to.x + to.width / 2 - (from.x + from.width / 2);
  const y = to.y + to.height / 2 - (from.y + from.height / 2);

  const flying = heart.cloneNode(true) as SVGElement;
  flying.setAttribute("class", "wish-flying");
  Object.assign(flying.style, {
    left: `${from.x}px`,
    top: `${from.y}px`,
    width: `${from.width}px`,
    height: `${from.height}px`,
  });
  document.body.append(flying);

  const flight = flying.animate(
    [
      { transform: "none", opacity: 1, easing: "ease-out" },
      {
        transform: `translate(${x * 0.35}px, ${y * 0.45 - 40}px) scale(1.7)`,
        opacity: 1,
        offset: 0.45,
        easing: "ease-in",
      },
      { transform: `translate(${x}px, ${y}px) scale(0.7)`, opacity: 0.4 },
    ],
    { duration: 750, delay: 120, fill: "backwards" },
  );
  flight.onfinish = () => {
    flying.remove();
    target.animate(
      [
        { transform: "none" },
        { transform: "scale(1.3)" },
        { transform: "scale(0.94)" },
        { transform: "none" },
      ],
      { duration: 450, easing: "ease-out" },
    );
  };
  flight.oncancel = () => flying.remove();
}

type WishButtonProps = {
  slug: string;
  name: string;
  className: string;
  heartClassName: string;
};

/** Heart that saves a product to the wishlist, or takes it off again. */
export default function WishButton({
  slug,
  name,
  className,
  heartClassName,
}: WishButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const toggleWish = useToggleWish();
  const saved = useWishlist()?.includes(slug) ?? false;
  /** Set by a click only, so that hearts saved earlier do not play when the page opens. */
  const [played, setPlayed] = useState<"added" | "removed">();

  const onClick = () => {
    toggleWish(slug);
    setPlayed(saved ? "removed" : "added");
    if (!saved && ref.current) flyToHeader(ref.current);
  };

  return (
    <button
      ref={ref}
      type="button"
      aria-label={`Save ${name} to wishlist`}
      aria-pressed={saved}
      data-played={played}
      onClick={onClick}
      className={`wish-button flex cursor-pointer items-center justify-center text-forest ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 20 20"
        fill="none"
        strokeWidth={1.5}
        strokeLinejoin="round"
        className={`wish-heart ${heartClassName}`}
      >
        <path d={heartPath} stroke="currentColor" />
        <path d={heartPath} className="wish-fill" />
      </svg>
      {played === "added" && (
        <span aria-hidden className="wish-burst">
          {sparks.map((angle) => (
            <i key={angle} style={{ rotate: `${angle}deg` }} />
          ))}
        </span>
      )}
    </button>
  );
}
