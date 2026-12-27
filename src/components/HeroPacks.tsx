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
import { formatPrice } from "@/data/price";
import { useShop } from "@/hooks/useShop";
import { ArrowRightIcon } from "./icons";
import Skeleton from "./Skeleton";

/** How long a pack stays in the middle, in milliseconds. */
const showFor = 4500;
/** How long the packs move, in milliseconds: calm by themselves, faster after a swipe or an arrow. */
const calmTurn = 1800;
const quickTurn = 1400;
/** Part of that time after which the new pack is almost in the middle. Its name and price show then. */
const arrivesAt = 0.62;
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
  const [arrived, setArrived] = useState(0);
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

  useEffect(() => {
    // With reduced motion the pack is there at once.
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(
      () => setArrived(turn),
      still ? 0 : turnTime * arrivesAt,
    );
    return () => clearTimeout(timer);
  }, [turn, turnTime]);

  return {
    turn,
    turnTime,
    /** The turn whose pack has reached the middle. It follows turn a moment later. */
    arrived,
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

/** The packs in front of the mountains. HeroPackInfo holds the link for keyboards and screen readers. */
export function HeroPacks({ ring }: { ring: PackRing }) {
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
    <div
      aria-hidden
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
              tabIndex={-1}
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
    </div>
  );
}

/** The same glass as the card with the total in the cart: the packs and clouds pass behind it. */
const glass =
  "border border-white/80 bg-linear-to-b from-white/65 to-white/50 backdrop-blur-lg backdrop-saturate-150";

type HeroPackInfoProps = {
  ring: PackRing;
  hidden: boolean;
};

/** Name, price and link of the pack in the middle, lying on the clouds. */
export function HeroPackInfo({ ring, hidden }: HeroPackInfoProps) {
  const { products } = useShop();
  if (products.length === 0) return null;
  const { slug, name } = products[modulo(ring.arrived, products.length)];

  return (
    <div className="hero-pack-info pointer-events-none absolute inset-x-0 top-0 z-20 flex h-(--stage) items-end justify-center px-5">
      <section
        aria-label="Our products"
        inert={hidden}
        {...ring.holdProps}
        className="pointer-events-auto relative flex w-full max-w-[350px] items-center justify-center gap-3 sm:w-auto sm:max-w-none"
      >
        <TurnButton
          label="Previous product"
          onClick={() => ring.move(-1)}
          back
        />
        <div
          className={`flex min-w-0 flex-1 items-center justify-between gap-3 rounded-full py-2 pr-2 pl-5 text-ink shadow-[0_12px_36px_rgb(27_46_33/0.22),inset_0_1px_0_white] sm:w-[420px] sm:flex-none sm:gap-5 sm:pl-7 ${glass}`}
        >
          {/* All names lie on top of each other, so one can fade out while the next comes in. */}
          <div className="grid min-w-0">
            {products.map((product) => (
              <p
                key={product.slug}
                data-current={product.slug === slug || undefined}
                aria-hidden={product.slug !== slug}
                className="hero-pack-name min-w-0 [grid-area:1/1]"
              >
                <span className="block font-serif text-[clamp(16px,5.2vw,21px)] leading-[1.15] font-semibold lining-nums sm:text-2xl sm:leading-[1.15]">
                  {product.name}
                </span>
                <span className="block text-[13px] leading-[1.4]">
                  {product.sizes[0].label} ·{" "}
                  <span className="font-bold">
                    {formatPrice(product.sizes[0].price)}
                  </span>
                </span>
              </p>
            ))}
          </div>
          <Link
            href={`/shop/${slug}`}
            aria-label={`Shop now: ${name}`}
            className="flex h-11 shrink-0 items-center rounded-full bg-moss px-4 text-[11px] leading-none font-bold tracking-[1px] sm:h-12 sm:px-6 sm:text-xs sm:tracking-[1.5px] whitespace-nowrap text-white uppercase transition-colors hover:bg-forest"
          >
            Shop now
          </Link>
        </div>
        <TurnButton label="Next product" onClick={() => ring.move(1)} />
      </section>
    </div>
  );
}

type TurnButtonProps = {
  label: string;
  onClick: () => void;
  back?: boolean;
};

/** Beside the name. Phones have no room for it, and there a thumb swipes the packs. */
function TurnButton({ label, onClick, back = false }: TurnButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-forest shadow-[0_4px_16px_rgb(27_46_33/0.2),inset_0_1px_0_white] transition-colors hover:bg-white max-sm:hidden [&_svg]:size-5 ${glass} ${back ? "[&_svg]:rotate-180" : ""}`}
    >
      <ArrowRightIcon />
    </button>
  );
}
