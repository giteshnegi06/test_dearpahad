"use client";

import { type ReactNode, useSyncExternalStore } from "react";

const subscribe = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};

type HeaderShellProps = {
  /** Lies see-through over the section below while the page is at the top. */
  overlay: boolean;
  children: ReactNode;
};

/** Sticky header bar. data-clear drives the see-through look, see "clear" in globals.css. */
export default function HeaderShell({ overlay, children }: HeaderShellProps) {
  const atTop = useSyncExternalStore(
    subscribe,
    () => window.scrollY < 40,
    () => true,
  );

  return (
    <header
      data-clear={(overlay && atTop) || undefined}
      className={`site-header sticky top-0 z-50 border-b border-sand bg-cream transition-colors duration-300 clear:border-transparent clear:bg-transparent clear:text-white ${overlay ? "-mb-(--header-h)" : ""}`}
    >
      {children}
    </header>
  );
}
