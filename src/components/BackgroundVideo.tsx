"use client";

import { useEffect, useRef } from "react";

/** Silent looping background film. It plays only while on screen, and not at all with reduced motion. */
export default function BackgroundVideo({
  src,
  mobileSrc,
}: {
  src: string;
  /** Lighter version for phones. */
  mobileSrc?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    const observer = new IntersectionObserver(([entry]) => {
      // Browsers may refuse autoplay, for example in low power mode. The cover picture stays then.
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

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
