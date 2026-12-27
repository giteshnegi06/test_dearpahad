"use client";

import Image from "next/image";
import Link from "next/link";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import type { Product } from "@/data/products";
import { ArrowRightIcon } from "./icons";
import Skeleton from "./Skeleton";

/** How long a picture stays before the other one fades in, in milliseconds. */
const showFor = 60_000;
/** The other picture is loaded this long before its turn, or as soon as someone reaches for the card. */
const loadAhead = 15_000;
/** A finger has to move this many pixels sideways to change the picture. */
const swipeDistance = 30;

const sizes = "(max-width: 768px) 50vw, 385px";

/**
 * The two pictures of a product card: the pack and, fading over it, what is in it. They take turns
 * by themselves; fingers can also swipe, and a mouse gets arrows. The product page shows all photos.
 * The card's name is the link for keyboards and screen readers, so all of this stays out of their way.
 */
export default function CardPictures({ product }: { product: Product }) {
  const { slug, name, image, photos = [] } = product;
  const photo = photos[1];
  const frameRef = useRef<HTMLDivElement>(null);
  const dueAt = useRef(0);
  const touchX = useRef<number | null>(null);
  const [showsPhoto, setShowsPhoto] = useState(false);
  const [held, setHeld] = useState(false);
  const [wantsPhoto, setWantsPhoto] = useState(false);
  const [hasPhoto, setHasPhoto] = useState(false);
  const change = () => setShowsPhoto((shown) => !shown);

  // Each picture gets its full time, also after someone changed it by hand.
  useEffect(() => {
    dueAt.current = Date.now() + showFor;
  }, [showsPhoto]);

  // The time also runs while the card is off the screen or under the mouse, but the change waits.
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame || !photo || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setTimeout> | undefined;
    let loadTimer: typeof timer;
    const observer = new IntersectionObserver(
      ([entry]) => {
        clearTimeout(timer);
        clearTimeout(loadTimer);
        if (!entry.isIntersecting) return;
        const left = Math.max(1000, dueAt.current - Date.now());
        timer = setTimeout(() => setShowsPhoto((shown) => !shown), left);
        loadTimer = setTimeout(() => setWantsPhoto(true), left - loadAhead);
      },
      { threshold: 0.5 },
    );
    observer.observe(frame);
    return () => {
      clearTimeout(timer);
      clearTimeout(loadTimer);
      observer.disconnect();
    };
  }, [photo, held, showsPhoto]);

  const onPointerDown = (event: PointerEvent) => {
    setWantsPhoto(true);
    touchX.current = event.pointerType === "touch" ? event.clientX : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    const moved =
      touchX.current === null ? 0 : Math.abs(event.clientX - touchX.current);
    touchX.current = null;
    if (photo && moved > swipeDistance) change();
  };

  return (
    <div
      ref={frameRef}
      onPointerEnter={() => {
        setHeld(true);
        setWantsPhoto(true);
      }}
      onPointerLeave={() => setHeld(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className="group relative aspect-[178/184] touch-pan-y touch-pinch-zoom overflow-hidden rounded-[calc(9*var(--u))]"
    >
      <Link
        href={`/shop/${slug}`}
        tabIndex={-1}
        aria-hidden
        draggable={false}
        className="flex size-full items-center justify-center"
      >
        <Skeleton />
        <Image
          data-decor
          src="/images/products/card-background.webp"
          alt=""
          fill
          sizes={sizes}
          className="object-cover object-bottom"
        />
        {/* Product shots are trimmed to their edges, so one height keeps every pack the same size. */}
        <div className="relative h-[91%] w-full">
          <Image
            src={image}
            // For picture search. Screen readers skip the whole link.
            alt={name}
            fill
            sizes={sizes}
            className="object-contain transition-transform duration-300 group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        </div>
        {photo && wantsPhoto && (
          <Image
            data-decor
            src={photo.src}
            alt=""
            fill
            loading="eager"
            sizes={sizes}
            onLoad={() => setHasPhoto(true)}
            className={`object-cover transition-opacity duration-[1200ms] ease-in-out motion-reduce:transition-none ${showsPhoto && hasPhoto ? "opacity-100" : "opacity-0"}`}
          />
        )}
      </Link>

      {photo && (
        <>
          {[
            { label: "Previous", side: "left-[calc(6*var(--u))]" },
            { label: "Next", side: "right-[calc(6*var(--u))]" },
          ].map(({ label, side }) => (
            <button
              key={label}
              type="button"
              tabIndex={-1}
              aria-label={`${label} picture of ${name}`}
              onClick={change}
              className={`absolute top-1/2 hidden size-[calc(26*var(--u))] -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-ivory/90 text-forest opacity-0 shadow-[0_2px_8px_rgb(43_30_23/0.2)] transition-[opacity,background-color,color] group-hover:opacity-100 hover:bg-forest hover:text-white [&_svg]:size-[calc(14*var(--u))] [@media(hover:hover)]:flex ${side} ${label === "Previous" ? "[&_svg]:rotate-180" : ""}`}
            >
              <ArrowRightIcon />
            </button>
          ))}
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-[calc(6*var(--u))] left-1/2 flex -translate-x-1/2 gap-[calc(4*var(--u))] rounded-full bg-ivory/85 px-[calc(6*var(--u))] py-[calc(4*var(--u))]"
          >
            {[!showsPhoto, showsPhoto].map((active, index) => (
              <span
                key={index}
                className={`h-[calc(4*var(--u))] rounded-full transition-[width,background-color] duration-[1200ms] ease-in-out motion-reduce:transition-none ${active ? "w-[calc(12*var(--u))] bg-forest" : "w-[calc(4*var(--u))] bg-forest/30"}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
