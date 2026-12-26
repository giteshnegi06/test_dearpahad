"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Share of the drawing that must be on screen before the name rises. */
const startAt = 0.3;

/** Milliseconds. Phones scroll faster, so there the name starts sooner and needs less time. */
const timing = {
  phone: { wait: 150, name: 1300, ridge: 1100 },
  wide: { wait: 700, name: 1800, ridge: 1600 },
};

/** Fast at first, then slower and slower. Gives how much is still left to go, from 1 to 0. */
const left = (time: number, duration: number, power: number) =>
  (1 - Math.min(Math.max(time / duration, 0), 1)) ** power;

/**
 * The drawing at the end of the footer: the name rises from behind the mountains, every time they
 * are scrolled into view. The script sets the position for each frame itself, because Safari on
 * iPhones skips a CSS transition here when the page is scrolled fast. Without JavaScript the name
 * simply stands there.
 */
export default function FooterScene({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let started = false;
    const place = (name: number, ridge: number) => {
      scene.style.setProperty("--name-down", name.toFixed(4));
      scene.style.setProperty("--ridge-down", ridge.toFixed(4));
    };

    const hide = () => {
      cancelAnimationFrame(frame);
      started = false;
      place(1, 1);
    };

    const rise = () => {
      started = true;
      const { wait, name, ridge } = window.matchMedia("(width < 48rem)").matches
        ? timing.phone
        : timing.wide;
      let begin = 0;
      const step = (now: number) => {
        begin ||= now;
        const time = now - begin;
        place(left(time - wait, name, 3), left(time, ridge, 4));
        if (time < Math.max(wait + name, ridge))
          frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // A fast scroll can bring several reports at once: gone, and back again.
        if (entries.some((entry) => !entry.isIntersecting)) hide();
        const now = entries[entries.length - 1];
        if (!started && now.isIntersecting && now.intersectionRatio >= startAt)
          rise();
      },
      // The last one is there in case the share is rounded down to just below the start.
      { threshold: [0, startAt, 1] },
    );
    observer.observe(scene);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className="footer-scene">
      {children}
    </div>
  );
}
