"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Last line of the page. While it is on screen the floating cart button moves up to just above it, so
 * the button never covers the payment logos. globals.css moves the button.
 */
export default function FooterBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const root = document.documentElement;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting)
        root.style.setProperty("--cart-lift", `${10 - bar.offsetHeight}px`);
      else root.style.removeProperty("--cart-lift");
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--cart-lift");
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-x-0 bottom-0 bg-forest/80">
      {children}
    </div>
  );
}
