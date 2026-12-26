"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealOnScrollProps = {
  className: string;
  /** Share of the block that must be on screen before it is shown. */
  amount?: number;
  children: ReactNode;
};

/**
 * Sets data-reveal to "waiting" while the block is off screen and to "shown" once it is scrolled
 * into view. The styles in globals.css do the movement. Without JavaScript the attribute is never
 * set and everything is simply visible.
 */
export default function RevealOnScroll({
  className,
  amount = 0,
  children,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Safari may report several steps at once, so the first one can be old news.
        const now = entries[entries.length - 1];
        if (entries.some((entry) => !entry.isIntersecting))
          block.dataset.reveal = "waiting";
        if (
          now.isIntersecting &&
          now.intersectionRatio >= amount &&
          block.dataset.reveal !== "shown"
        ) {
          // Makes the browser take note of "waiting" first. Else it sees no change and moves nothing.
          block.getBoundingClientRect();
          block.dataset.reveal = "shown";
        }
      },
      // The last step is there in case the browser rounds the share down just below the amount.
      { threshold: [0, amount, 1] },
    );
    observer.observe(block);
    return () => observer.disconnect();
  }, [amount]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
