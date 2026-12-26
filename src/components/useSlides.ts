"use client";

import { useRef, useState } from "react";

/**
 * Keeps track of a row of full-width slides that people swipe through. The browser does the
 * scrolling and snapping; this only reports which slide is showing and moves to another one.
 */
export function useSlides(count: number) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  const onScroll = () => {
    const row = rowRef.current;
    if (row) setCurrent(Math.round(row.scrollLeft / row.clientWidth));
  };

  /** Goes round: after the last slide comes the first. */
  const goTo = (index: number) => {
    const row = rowRef.current;
    if (!row) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({
      left: ((index + count) % count) * row.clientWidth,
      behavior: calm ? "instant" : "smooth",
    });
  };

  return { rowRef, current, onScroll, goTo };
}
