"use client";

import { type ReactNode, useEffect, useRef, useSyncExternalStore } from "react";

/** Pixels scrolled: up to the first number the bar is see-through, from the second one it is solid. */
const fadeFrom = 60;
const fadeTo = 360;

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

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
  const clear = useSyncExternalStore(
    subscribe,
    () => solidity() < 0.5,
    () => true,
  );

  useEffect(() => {
    if (!overlay) return;
    const update = () =>
      headerRef.current?.style.setProperty("--solid", solidity().toFixed(3));
    update();
    return subscribe(update);
  }, [overlay]);

  return (
    <header
      ref={headerRef}
      data-clear={(overlay && clear) || undefined}
      className={`site-header sticky top-0 z-50 border-b border-transparent transition-colors duration-300 before:absolute before:inset-x-0 before:top-0 before:-bottom-px before:-z-10 before:border-b before:border-sand before:bg-cream before:opacity-(--solid) has-[[aria-expanded=true]]:before:opacity-100 clear:text-white ${overlay ? "-mb-(--header-h) [--solid:0]" : "[--solid:1]"}`}
    >
      {children}
    </header>
  );
}
