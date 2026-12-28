"use client";

import Image from "next/image";
import Link from "next/link";
import {
  type ComponentProps,
  type PointerEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { useShop } from "@/hooks/useShop";
import Skeleton from "./Skeleton";

/** How long a pack stays in the middle, in milliseconds. */
const showFor = 4500;
/** How long the packs move, in milliseconds: calm by themselves, faster after a swipe or a click. */
const calmTurn = 1800;
const quickTurn = 1400;
/** A finger has to move this many pixels sideways to turn the packs. */
const swipeDistance = 30;

/**
 * Every product at least twice: the ring then joins far outside the screen, where nobody sees a pack
 * jump.
 */
const ringOf = <T,>(products: T[]) =>
  Array.from(
    { length: products.length && Math.max(2, Math.ceil(8 / products.length)) },
    () => products,
  ).flat();

/** Packs further from the middle than this are off the screen. */
const lastVisible = 2;

/** Which pack is in the middle, and everything that turns the ring. */
export function usePackRing(paused: boolean) {
  const [{ turn, calm }, setTurn] = useState({ turn: 0, calm: true });
  const [held, setHeld] = useState(false);
  const turnTime = calm ? calmTurn : quickTurn;
  const move = (steps: number) =>
    setTurn((current) => ({ turn: current.turn + steps, calm: false }));

  useEffect(() => {
    if (paused || held) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(
      () => setTurn((current) => ({ turn: current.turn + 1, calm: true })),
      showFor,
    );
    return () => clearTimeout(timer);
  }, [turn, paused, held]);

  return {
    turn,
    turnTime,
    move,
    /** The packs rest while a mouse, a finger or the keyboard is on them. */
    holdProps: {
      onPointerEnter: () => setHeld(true),
      onPointerLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  };
}

type PackRing = ReturnType<typeof usePackRing>;

const modulo = (value: number, size: number) => ((value % size) + size) % size;

/**
 * Place of a pack that is this far from the middle, negative on the left. The path comes down from the
 * top left in waves, and the packs sway with it: strongly tilted on the left, upright in the middle.
 */
function placeAt(at: number, step = "var(--step)", height = "var(--pack-h)") {
  const wave = 1 - Math.cos(Math.PI * at);
  const near = Math.min(Math.max(at, -1), 1);
  const x = at.toFixed(4);
  const y = (0.14 * at - 0.035 * wave).toFixed(4);
  const tilt = (7 * wave - 11 * Math.sin((Math.PI / 2) * at)).toFixed(3);
  const size = (0.9 + 0.1 * Math.cos(Math.PI * near)).toFixed(4);
  return `translate3d(calc(${step} * ${x}), calc(${height} * ${y}), 0) rotate(${tilt}deg) scale(${size})`;
}

/** Both sizes in pixels, read again only when the window has changed. */
let measured = { window: "", step: "0px", height: "0px" };
function sizesOf(pack: HTMLElement) {
  const window = `${innerWidth} ${innerHeight}`;
  if (measured.window !== window) {
    const { columnGap, height } = getComputedStyle(pack);
    measured = { window, step: columnGap, height };
  }
  return measured;
}

type HeroPackProps = ComponentProps<typeof Link> & {
  offset: number;
  turnTime: number;
};

/**
 * One pack. When its offset changes it travels along the curve. The browser gets the whole way at once
 * and moves the pack beside the page's own work, so scrolling or loading cannot make it stutter.
 */
function HeroPack({ offset, turnTime, style, ...props }: HeroPackProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const way = useRef<{ from: number; to: number; run?: Animation }>({
    from: offset,
    to: offset,
  });

  useLayoutEffect(() => {
    const pack = ref.current;
    const { from, to, run } = way.current;
    if (!pack || to === offset) return;

    // A new turn may come while the pack is still on its way.
    const progress = run?.effect?.getComputedTiming().progress ?? 1;
    const start = from + (to - from) * progress;
    const distance = offset - start;
    run?.cancel();
    way.current = { from: start, to: offset };
    // Packs off the screen just take their new place, also when they change from one end of the ring
    // to the other. A single invisible one in motion would make the page work on every frame.
    if (Math.min(Math.abs(start), Math.abs(offset)) > lastVisible) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const { step: stepSize, height } = sizesOf(pack);
    const steps = Math.ceil(Math.abs(distance) * 20) + 1;
    way.current.run = pack.animate(
      Array.from({ length: steps + 1 }, (_, step) => ({
        transform: placeAt(start + (distance * step) / steps, stepSize, height),
      })),
      { duration: turnTime, easing: "cubic-bezier(0.45, 0.05, 0.2, 1)" },
    );
  }, [offset, turnTime]);

  return (
    <Link
      ref={ref}
      style={{ ...style, transform: placeAt(offset) }}
      {...props}
    />
  );
}

type HeroPacksProps = {
  ring: PackRing;
  /** The clouds cover the packs. */
  covered: boolean;
};

/** The packs in front of the mountains. Keyboards and screen readers get the one in the middle. */
export function HeroPacks({ ring, covered }: HeroPacksProps) {
  const ringItems = ringOf(useShop().products);
  const touchX = useRef<number | null>(null);

  const onPointerDown = (event: PointerEvent) => {
    touchX.current = event.pointerType === "touch" ? event.clientX : null;
  };
  const onPointerUp = (event: PointerEvent) => {
    const moved = touchX.current === null ? 0 : event.clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(moved) > swipeDistance) ring.move(moved < 0 ? 1 : -1);
  };

  return (
    <section
      aria-label="Our products"
      inert={covered}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      className="absolute inset-0 touch-pan-y touch-pinch-zoom"
    >
      <div className="hero-packs absolute inset-x-0 bottom-[max((var(--stage)-var(--pack-h))/2,142px)] h-(--pack-h)">
        {ringItems.map(({ slug, name, image }, index) => {
          const half = ringItems.length / 2;
          const offset =
            modulo(index - ring.turn + half, ringItems.length) - half;
          const distance = Math.abs(offset);
          const startsInMiddle = index === 0;
          const visible = distance <= lastVisible;

          return (
            <HeroPack
              key={index}
              offset={offset}
              turnTime={ring.turnTime}
              href={`/shop/${slug}`}
              aria-label={`Shop now: ${name}`}
              aria-hidden={offset !== 0}
              tabIndex={offset === 0 ? 0 : -1}
              draggable={false}
              data-middle={offset === 0 || undefined}
              {...ring.holdProps}
              onClick={(event) => {
                // A pack at the side first comes to the middle.
                if (offset === 0) return;
                event.preventDefault();
                ring.move(offset);
              }}
              style={{
                opacity: visible ? 1 : 0,
                zIndex: ringItems.length - distance,
              }}
              className={`hero-pack ${visible ? "" : "pointer-events-none"}`}
            >
              <Skeleton soft />
              <Image
                src={image}
                alt=""
                title={name}
                width={600}
                height={900}
                loading="eager"
                // The mountains, the clouds and the first pack come first.
                fetchPriority={startsInMiddle ? "high" : "low"}
                sizes="(max-width: 768px) 45vw, 380px"
                draggable={false}
                className="h-full w-auto max-w-none shrink-0"
              />
            </HeroPack>
          );
        })}
      </div>
    </section>
  );
}
