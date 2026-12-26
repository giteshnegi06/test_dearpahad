"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { HeroPackInfo, HeroPacks, usePackRing } from "./HeroPacks";

/** Tall screens, mostly phones. The film has its own version for them too. */
const tall = "(max-aspect-ratio: 2/3)";

const photo = { alt: "", loading: "eager", fetchPriority: "high" } as const;
const { props: widePhoto } = getImageProps({
  ...photo,
  src: "/images/hero-peaks.jpg",
  width: 1920,
  height: 1080,
  // Screens between the two shapes still crop the photo to their height.
  sizes: "(max-aspect-ratio: 16/9) 178vh, 100vw",
});
// Only the part of the photo that tall screens show. It was cut out around 27% from the left, so the
// position below puts the same summit in the same place.
const { props: tallPhoto } = getImageProps({
  ...photo,
  src: "/images/hero-peaks-tall.jpg",
  width: 864,
  height: 1080,
  sizes: "80vh",
});

/**
 * Pinned video hero with clouds that rise over it on scroll.
 *
 * The stage stays in place while the cloud bank below it scrolls up and covers
 * the mountains and the packs. Each cloud layer moves at its own speed, which gives the depth.
 * All movement is plain CSS in globals.css.
 */
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  /** The clouds have risen far enough to cover the packs. */
  const [covered, setCovered] = useState(false);
  const ring = usePackRing(covered);

  // The clouds are large and wait for the photo behind them, which would otherwise load slower.
  useEffect(() => {
    const photo = photoRef.current;
    const showClouds = () =>
      sectionRef.current?.setAttribute("data-clouds", "");
    if (!photo || photo.complete) return showClouds();
    photo.addEventListener("load", showClouds);
    photo.addEventListener("error", showClouds);
    return () => {
      photo.removeEventListener("load", showClouds);
      photo.removeEventListener("error", showClouds);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;
    // The still photo and natural scrolling remain for people who prefer less motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Firefox, for example, cannot tie the clouds to the scrolling in CSS yet.
    const needsHelp = !CSS.supports("animation-timeline: scroll()");
    let playing = false;
    let onScreen = true;
    let ready = false;
    const updateVideo = () => {
      // Further down solid clouds hide the film, long before the section itself is gone.
      const wanted =
        ready && onScreen && window.scrollY < window.innerHeight * 1.15;
      if (wanted === playing) return;
      playing = wanted;
      if (wanted) video.play().catch(() => {});
      else video.pause();
    };

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!onScreen) return;
      const scrolled = Math.max(window.scrollY, 0);
      if (needsHelp) {
        section.style.setProperty("--s", `${scrolled}px`);
        section.style.setProperty("--p", `${scrolled / window.innerHeight}`);
      }
      setCovered(scrolled > window.innerHeight * 0.4);
      updateVideo();
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Everything rests while the hero is off the screen, to save battery and data.
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      section.toggleAttribute("data-away", !onScreen);
      update();
      updateVideo();
    });

    // The film is large, so everything the page needs loads first. The photo shows until then.
    const start = () => {
      ready = true;
      updateVideo();
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });

    update();
    observer.observe(section);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      video.pause();
      window.removeEventListener("load", start);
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
      {/* The hero shows no headline, so this names the page for search engines and screen readers. */}
      <h1 className="sr-only">Pure Himalayan Treasures for Daily Wellness</h1>
      {/* No background colour here: Safari on iPhones paints its bar with the colour of a pinned box. */}
      <div className="hero-stage sticky top-0 isolate overflow-hidden">
        {/* The gradient has the colours of the photo and stands in for it until it is there. */}
        <div className="absolute inset-x-0 top-0 -z-10 h-(--stage) bg-linear-to-b from-[#15478a] to-[#222736]">
          <picture>
            <source
              media={tall}
              srcSet={tallPhoto.srcSet}
              sizes={tallPhoto.sizes}
            />
            {/* The main summit is left of the centre, so narrow crops follow it. */}
            <img
              {...widePhoto}
              ref={photoRef}
              alt=""
              className="absolute inset-0 size-full object-cover object-[27%_25%]"
            />
          </picture>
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
              media={tall}
            />
            <source src="/videos/hero-peaks-v2.mp4" type="video/mp4" />
          </video>
          {/* Calms the picture behind the packs. */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_52%,rgb(16_30_40/0.5),transparent)]" />
        </div>
        <div className="absolute inset-x-0 top-0 h-(--stage)">
          <HeroPacks ring={ring} />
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
      <HeroPackInfo ring={ring} hidden={covered} />
    </section>
  );
}
