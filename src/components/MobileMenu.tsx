"use client";

import Link from "next/link";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { useShop } from "@/hooks/useShop";
import { BrushLine, ContourLines, StopSign, TrailPart } from "./MenuDrawings";

/** Place in the row of things that come in one after the other. */
const turn = (index: number) => ({ "--turn": index }) as CSSProperties;

type MobileMenuProps = {
  links: { label: string; href: string }[];
};

/**
 * Menu button of phones, with a short menu that unrolls from the header like a trail map: the pages on
 * top, and the categories as stops on a dotted trail. Everything in it is drawn, there are no photos.
 * The account has its own icon in the header.
 */
export default function MobileMenu({ links }: MobileMenuProps) {
  const { categories } = useShop();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // The rest of the header stays in reach. Whatever is tapped there takes over from the menu.
    const onClick = ({ target }: MouseEvent) => {
      if (
        target instanceof Element &&
        !target.closest("#mobile-menu, .menu-button")
      )
        setOpen(false);
    };
    // The menu is hidden from md up, so close it there to release the scroll lock.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onDesktop = () => setOpen(false);

    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("click", onClick);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("click", onClick);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const toggle = () => {
    // At the top of the page the green line lies above the header, and the menu starts below it.
    const top = menuRef.current?.parentElement
      ?.closest("header")
      ?.getBoundingClientRect().top;
    menuRef.current?.style.setProperty("--menu-top", `${top ?? 0}px`);
    setOpen(!open);
  };

  return (
    <div>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={toggle}
        className="menu-button -ml-[11px] flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-forest/8 clear:hover:bg-white/15"
      >
        <span aria-hidden className="menu-lines">
          <i />
          <i />
          <i />
        </span>
      </button>

      {/* Darkens the page. A tap on it closes the menu, like any tap outside of it. */}
      <div aria-hidden data-open={open || undefined} className="menu-shade" />

      <div
        ref={menuRef}
        id="mobile-menu"
        data-open={open || undefined}
        data-lenis-prevent
        onClick={(event) => {
          if ((event.target as Element).closest("a")) setOpen(false);
        }}
        className="mobile-menu"
      >
        <ContourLines />
        <nav aria-label="Mobile" className="relative flex flex-col gap-7">
          <ul className="flex gap-9">
            {links.map(({ label, href }, index) => (
              <li key={href} style={turn(index)} className="menu-item">
                <Link
                  href={href}
                  className="block font-serif text-[clamp(32px,9.8vw,42px)] leading-[1.15] font-semibold text-white transition-colors hover:text-[#ffd79a] active:text-[#ffd79a]"
                >
                  {label}
                  <BrushLine />
                </Link>
              </li>
            ))}
          </ul>

          {/* From edge to edge. When there are more stops than fit, the trail can be swiped, and the
              last visible one is cut off so it is clear that more follows. */}
          <ul
            aria-label="Categories"
            className="-mx-5 -my-1 flex overflow-x-auto overscroll-x-contain py-1 [scrollbar-width:none]"
          >
            {categories.map(({ name, slug }, index) => (
              <li
                key={slug}
                style={turn(links.length + index)}
                className="menu-item relative min-w-[clamp(64px,17.4vw,96px)] flex-1 even:pt-[22px]"
              >
                <TrailPart down={index % 2 === 1} />
                <Link
                  href={`/shop?category=${slug}`}
                  className="group flex flex-col items-center gap-2 text-center text-[clamp(11px,3vw,13px)] leading-[1.2] font-semibold text-white"
                >
                  <StopSign slug={slug} />
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
