"use client";

import { useEffect, useRef } from "react";

type Film = { video: HTMLVideoElement; small: boolean; visible: boolean };

const films = new Set<Film>();

/** Plays the films on screen. Small ones wait while a large one is there: two at once make scrolling jerky. */
function playVisible() {
  const largeVisible = [...films].some(
    ({ small, visible }) => !small && visible,
  );
  for (const { video, small, visible } of films) {
    // Browsers may refuse autoplay, for example in low power mode. The cover picture stays then.
    if (visible && !(small && largeVisible)) video.play().catch(() => {});
    else video.pause();
  }
}

type BackgroundVideoProps = {
  src: string;
  /** Lighter version for phones. */
  mobileSrc?: string;
  /** For the film in a button, which stands still while a large film is on screen. */
  small?: boolean;
};

/** Silent looping background film. It plays only while on screen, and not at all with reduced motion. */
export default function BackgroundVideo({
  src,
  mobileSrc,
  small = false,
}: BackgroundVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const film: Film = { video, small, visible: false };
    films.add(film);
    const observer = new IntersectionObserver(([entry]) => {
      film.visible = entry.isIntersecting;
      playVisible();
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      films.delete(film);
      video.pause();
      playVisible();
    };
  }, [small]);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      // Video extensions add attributes to the tag before React loads. This ignores only those.
      suppressHydrationWarning
      className="absolute inset-0 -z-10 size-full object-cover"
    >
      {mobileSrc && (
        <source src={mobileSrc} type="video/mp4" media="(max-width: 640px)" />
      )}
      <source src={src} type="video/mp4" />
    </video>
  );
}
