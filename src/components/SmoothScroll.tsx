"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/**
 * Lets the page glide after the mouse wheel. Touch screens keep their own scrolling, which already
 * glides, and people who ask their device for less motion keep the normal one.
 */
export default function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        anchors: true,
        // A new page starts at its top, not where the old page was still gliding to.
        stopInertiaOnNavigate: true,
        // The cart panel and an open size menu scroll by themselves, not the page behind them.
        prevent: (node) =>
          node.nodeName === "DIALOG" || node.nodeName === "SELECT",
      }}
    />
  );
}
