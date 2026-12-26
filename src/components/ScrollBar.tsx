"use client";

import { useLenis } from "lenis/react";
import { type PointerEvent, useEffect, useRef } from "react";

const MIN_HEIGHT = 40;
/** Share of a normal scrollbar thumb's height, to keep the bar discreet. */
const HEIGHT_SCALE = 0.6;

/** Sizes in pixels: thumb height, the distance it can travel, and the distance the page can scroll. */
function measure() {
  const { scrollHeight, clientHeight } = document.documentElement;
  const height = Math.max(
    MIN_HEIGHT,
    (clientHeight ** 2 / scrollHeight) * HEIGHT_SCALE,
  );
  return {
    height,
    travel: clientHeight - height,
    range: scrollHeight - clientHeight,
  };
}

/**
 * Scrollbar thumb that floats over the page, without the strip a browser scrollbar reserves.
 * It stays hidden while a section marked data-hide-scrollbar, such as the hero, fills the screen.
 * globals.css hides the browser's own bar under the same conditions that show this one.
 */
export default function ScrollBar() {
  const thumbRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const drag = useRef<{ pointerY: number; scrollY: number } | null>(null);

  useEffect(() => {
    const thumb = thumbRef.current;
    if (!thumb) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const { height, travel, range } = measure();
      thumb.style.visibility = range > 0 ? "visible" : "hidden";
      thumb.style.height = `${height}px`;
      thumb.style.transform = `translateY(${range > 0 ? (window.scrollY / range) * travel : 0}px)`;
      const cover = document.querySelector("[data-hide-scrollbar]");
      // The bar appears once the next section has reached the middle of the screen.
      thumb.toggleAttribute(
        "data-covered",
        cover !== null &&
          cover.getBoundingClientRect().bottom > window.innerHeight / 2,
      );
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    // The page grows and shrinks, for example when an FAQ answer opens.
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    // Keeps the drag from selecting text.
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    // Ends a glide from the mouse wheel, which would otherwise pull against the drag.
    lenis?.scrollTo(window.scrollY, { immediate: true });
    drag.current = { pointerY: event.clientY, scrollY: window.scrollY };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const { travel, range } = measure();
    const moved = event.clientY - drag.current.pointerY;
    window.scrollTo({
      top: drag.current.scrollY + (moved / travel) * range,
      behavior: "instant",
    });
  };
  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div
      ref={thumbRef}
      aria-hidden
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className="scroll-thumb group invisible fixed top-0 right-0 z-60 w-3.5 touch-none p-[3px] transition-opacity duration-300 data-covered:not-active:pointer-events-none data-covered:not-active:opacity-0"
    >
      {/* The light outline keeps the bar visible on the dark green sections. It widens under the mouse, to be easier to grab. */}
      <div className="ml-auto h-full w-[3px] rounded-full bg-forest/80 ring-1 ring-white/35 transition-[width,background-color] group-hover:w-[5px] group-hover:bg-clay group-active:w-[5px] group-active:bg-clay" />
    </div>
  );
}
