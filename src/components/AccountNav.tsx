"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTransition } from "react";
import { logOut } from "@/app/account/actions";
import { showMobile } from "@/data/mobile";
import { BoxIcon, HeartIcon, HomeIcon, LogOutIcon, UserIcon } from "./icons";

const pages = [
  { label: "Dashboard", href: "/account", icon: <HomeIcon /> },
  { label: "My orders", href: "/account/orders", icon: <BoxIcon /> },
  { label: "Wishlist", href: "/account/wishlist", icon: <HeartIcon /> },
  { label: "My profile", href: "/account/profile", icon: <UserIcon /> },
];

type AccountNavProps = { name: string; mobile: string };

/** Card with the customer and the account's pages, under the golden peak of the cart panel. */
export default function AccountNav({ name, mobile }: AccountNavProps) {
  const path = usePathname();
  const [leaving, startLeaving] = useTransition();
  const words = name.split(/\s+/);
  const initials = [words[0], words.length > 1 ? words[words.length - 1] : ""]
    .map((word) => [...word][0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <div className="account-sky overflow-hidden rounded-3xl bg-ivory lg:sticky lg:top-[calc(var(--header-h)+24px)]">
      <div className="flex h-32 items-center gap-4 px-5 text-white sm:h-40 sm:px-8 lg:h-[364px] lg:flex-col lg:justify-start lg:gap-0 lg:px-5 lg:pt-7 lg:text-center">
        <span
          aria-hidden
          className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#ffd79a] font-serif text-2xl font-bold text-forest shadow-[0_0_36px_rgb(255_190_90/0.75)] sm:size-18 sm:text-[30px]"
        >
          {initials}
        </span>
        <div className="min-w-0 max-w-[62%] lg:mt-3 lg:max-w-full">
          <p className="truncate font-serif text-[22px] leading-[1.25] font-semibold sm:text-2xl">
            {name}
          </p>
          <p className="text-[13px] leading-[1.4] font-medium sm:text-sm">
            {showMobile(mobile)}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1 p-2 lg:flex-col lg:items-stretch lg:p-4 lg:pt-0">
        <nav aria-label="Account" className="min-w-0 flex-1">
          <ul className="grid grid-cols-4 gap-0.5 sm:gap-1 lg:grid-cols-1 lg:gap-1.5">
            {pages.map(({ label, href, icon }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  className="flex h-14 flex-col items-center justify-center gap-1 rounded-2xl text-[clamp(9.5px,2.9vw,12px)] font-bold whitespace-nowrap text-umber transition-colors hover:bg-oat hover:text-forest aria-[current]:bg-forest aria-[current]:text-white sm:h-11 sm:flex-row sm:gap-2 sm:text-sm lg:h-12 lg:justify-start lg:gap-3 lg:px-4 lg:text-[15px] [&_svg]:size-[18px] lg:[&_svg]:size-5"
                >
                  {icon}
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          disabled={leaving}
          onClick={() => startLeaving(logOut)}
          className="flex h-14 cursor-pointer flex-col items-center justify-center gap-1 rounded-2xl px-1.5 text-[clamp(9.5px,2.9vw,12px)] font-bold whitespace-nowrap text-clay transition-colors hover:bg-oat disabled:opacity-60 sm:h-11 sm:flex-row sm:gap-2 sm:px-3 md:px-5 sm:text-sm lg:mt-2 lg:h-12 lg:justify-start lg:gap-3 lg:px-4 lg:text-[15px] [&_svg]:size-[18px] lg:[&_svg]:size-5"
        >
          <LogOutIcon />
          Log out
        </button>
      </div>
    </div>
  );
}
