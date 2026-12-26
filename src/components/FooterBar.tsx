"use client";

import { type ReactNode, useEffect, useRef } from "react";
import { liftCart } from "@/data/cartLift";

/**
 * Last line of the page. While it is on screen the floating cart button moves up to just above it, so
 * the button never covers the payment logos. globals.css moves the button.
 */
export default function FooterBar({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bar = ref.current;
    if (!bar) return;

    const observer = new IntersectionObserver(([entry]) => {
      liftCart(entry.isIntersecting ? 10 - entry.boundingClientRect.height : 0);
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      liftCart(0);
    };
  }, []);

  return (
    <div ref={ref} className="absolute inset-x-0 bottom-0 bg-forest/80">
      {children}
    </div>
  );
}
