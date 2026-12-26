"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import AccountLink from "./AccountLink";
import { CloseIcon, MenuIcon } from "./icons";

const line =
  "block py-4 font-serif text-2xl leading-[1.22] font-semibold text-forest";

type MobileMenuProps = {
  links: { label: string; href: string }[];
};

export default function MobileMenu({ links }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    // The menu is hidden from md up, so close it there to release the scroll lock.
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onDesktop = () => setOpen(false);

    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen(!open)}
        className="menu-button -ml-[11px] flex size-11 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-forest/8 clear:hover:bg-white/15"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>

      <div
        id="mobile-menu"
        hidden={!open}
        onClick={() => setOpen(false)}
        className="absolute inset-x-0 top-full h-dvh border-t border-sand bg-ink/40"
      >
        <nav aria-label="Mobile" className="bg-cream px-5 pt-2 pb-6">
          <ul className="divide-y divide-sand">
            {links.map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className={line}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <AccountLink className={line}>My account</AccountLink>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  );
}
