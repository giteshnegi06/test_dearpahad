"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Pinned video hero with clouds that rise over it on scroll.
 *
 * The stage stays in place while the cloud bank below it scrolls up and covers
 * the mountains. Each layer moves at its own speed, which gives the depth.
 * The effect below only writes --s (pixels scrolled) and --p (screens scrolled);
 * all movement is plain CSS in globals.css.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    // The still photo and natural scrolling remain for people who prefer less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const scrolled = Math.min(
        Math.max(window.scrollY, 0),
        section.offsetHeight,
      );
      section.style.setProperty("--s", `${scrolled}px`);
      section.style.setProperty("--p", `${scrolled / window.innerHeight}`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Play only while the hero is on screen, to save battery and data.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });

    update();
    // Start right away; the observer only reports after the first paint.
    video.play().catch(() => {});
    observer.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hide-scrollbar
      className="hero-scene relative overflow-x-clip"
    >
      {/* The hero shows no text, so this names the page for search engines and screen readers. */}
      <h1 className="sr-only">Pure Himalayan Treasures for Daily Wellness</h1>
      <div className="sticky top-0 isolate h-svh min-h-[calc(540px+var(--header-h))] overflow-hidden bg-forest">
        <div className="hero-media absolute inset-0 -z-10">
          <Image
            src="/images/hero-peaks.jpg"
            alt=""
            fill
            preload
            fetchPriority="high"
            // Below md the photo is cropped to a tall frame, so it renders about 3x wider than the screen.
            sizes="(max-width: 768px) 300vw, 100vw"
            // The main summit is left of the centre, so narrow crops follow it.
            className="object-cover object-[27%_25%]"
          />
          <video
            ref={videoRef}
            aria-hidden
            muted
            loop
            playsInline
            preload="none"
            // Video extensions add attributes to the tag before React loads. This ignores only those.
            suppressHydrationWarning
            onPlaying={(event) => {
              event.currentTarget.style.opacity = "1";
            }}
            className="absolute inset-0 size-full object-cover object-[27%_25%] opacity-0 transition-opacity duration-1000"
          >
            <source
              src="/videos/hero-peaks-mobile.mp4"
              type="video/mp4"
              media="(max-aspect-ratio: 2/3)"
            />
            <source src="/videos/hero-peaks.mp4" type="video/mp4" />
          </video>
        </div>
      </div>

      <div aria-hidden className="cloud-bank">
        <div className="cloud cloud-far">
          <i />
        </div>
        <div className="cloud cloud-mid">
          <i />
        </div>
        <div className="cloud cloud-front">
          <i />
        </div>
        <div className="cloud cloud-near">
          <i />
        </div>
      </div>
    </section>
  );
}
