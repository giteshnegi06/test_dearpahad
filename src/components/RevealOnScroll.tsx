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
      ([entry]) => {
        if (!entry.isIntersecting) block.dataset.reveal = "waiting";
        else if (entry.intersectionRatio >= amount)
          block.dataset.reveal = "shown";
      },
      { threshold: [0, amount] },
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
