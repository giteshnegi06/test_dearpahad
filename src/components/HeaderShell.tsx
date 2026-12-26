"use client";

import { type ReactNode, useEffect, useRef } from "react";

/** Pixels scrolled: up to the first number the bar is see-through, from the second one it is solid. */
const fadeFrom = 60;
const fadeTo = 360;

/** How solid the bar is at the current scroll position, from 0 to 1, with a soft start and end. */
const solidity = () => {
  const part = (window.scrollY - fadeFrom) / (fadeTo - fadeFrom);
  const t = Math.min(Math.max(part, 0), 1);
  return t * t * (3 - 2 * t);
};

type HeaderShellProps = {
  /** Lies see-through over the section below while the page is at the top. */
  overlay: boolean;
  children: ReactNode;
};

/**
 * Sticky header bar. Over a picture its background follows the scroll position instead of switching at
 * one point: a glide back to the top slows down at the end, and a change there would look like a hitch.
 * data-clear drives the white text and logo, see "clear" in globals.css.
 */
export default function HeaderShell({ overlay, children }: HeaderShellProps) {
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  // Written straight to the page, once per frame and only when something changes: a render of the
  // whole header in the middle of scrolling could be felt.
  useEffect(() => {
    const header = headerRef.current;
    const bar = barRef.current;
    if (!overlay || !header || !bar) return;

    let shown = -1;
    let frame = 0;
    const update = () => {
      frame = 0;
      const solid = solidity();
      if (solid === shown) return;
      shown = solid;
      bar.style.opacity = solid.toFixed(3);
      header.toggleAttribute("data-clear", solid < 0.5);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [overlay]);

  return (
    <header
      ref={headerRef}
      data-clear={overlay || undefined}
      className={`site-header sticky top-0 z-50 border-b border-transparent clear:text-white ${overlay ? "-mb-(--header-h)" : ""}`}
    >
      <span
        ref={barRef}
        aria-hidden
        className={`absolute inset-x-0 top-0 -bottom-px -z-10 border-b border-sand bg-cream [.site-header:has(.menu-button[aria-expanded=true])>&]:opacity-100! ${overlay ? "opacity-0" : ""}`}
      />
      {children}
    </header>
  );
}
