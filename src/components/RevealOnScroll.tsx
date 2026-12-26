"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealOnScrollProps = {
  className: string;
  children: ReactNode;
};

/**
 * Sets data-reveal to "waiting" while the block is off screen and to "shown" once it is scrolled
 * into view. The styles in globals.css do the movement. Without JavaScript the attribute is never
 * set and everything is simply visible.
 */
export default function RevealOnScroll({
  className,
  children,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = ref.current;
    if (!block) return;

    const observer = new IntersectionObserver(([entry]) => {
      block.dataset.reveal = entry.isIntersecting ? "shown" : "waiting";
    });
    observer.observe(block);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
