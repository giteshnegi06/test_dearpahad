import Image from "next/image";
import Link from "next/link";
import HeaderShell from "./HeaderShell";
import { CartIcon, HeartIcon, SearchIcon } from "./icons";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about-us" },
];

const iconLink =
  "flex h-11 w-9 items-center justify-center rounded-full transition-colors hover:bg-forest/8 md:w-11 clear:hover:bg-white/15";

type NavbarProps = {
  cartCount?: number;
  /** For pages that open with a full-width picture: the bar is see-through at the top. */
  overlay?: boolean;
};

export default function Navbar({
  cartCount = 0,
  overlay = false,
}: NavbarProps) {
  return (
    <HeaderShell overlay={overlay}>
      {/* Equal 1fr side columns keep the logo on the true center line. */}
      <div className="page-container grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-[84px]">
        <MobileMenu links={navLinks} />

        <nav
          aria-label="Main"
          className="hidden items-center gap-9 text-[15px] leading-[normal] font-semibold md:flex"
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              className="relative py-2 transition-colors after:absolute after:inset-x-0 after:bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-clay after:transition-transform after:duration-300 hover:text-forest hover:after:scale-x-100 focus-visible:after:scale-x-100 clear:after:bg-white clear:hover:text-white"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* The cream logo lies over the green one and fades in while the bar is see-through. */}
        <Link href="/" className="relative">
          <Image
            src="/images/logo.svg"
            alt="Dear Pahad home"
            width={1347}
            height={370}
            loading="eager"
            className="h-auto w-[124px] transition-opacity duration-300 md:w-[152px] clear:opacity-0"
          />
          <Image
            src="/images/logo-light.svg"
            alt=""
            width={1347}
            height={370}
            loading="eager"
            className="absolute inset-0 h-auto w-full opacity-0 transition-opacity duration-300 clear:opacity-100"
          />
        </Link>

        {/* The negative margin lines the last icon, not its tap area, up with the page edge. */}
        <div className="-mr-[7px] flex items-center justify-end md:-mr-[11px] md:gap-1">
          <Link href="/search" aria-label="Search" className={iconLink}>
            <SearchIcon />
          </Link>
          <Link href="/wishlist" aria-label="Wishlist" className={iconLink}>
            <HeartIcon />
          </Link>
          <Link
            href="/cart"
            aria-label={`Cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
            className={`relative ${iconLink}`}
          >
            <CartIcon />
            <span className="absolute top-0.5 -right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest px-1 text-[10px] leading-none font-bold text-white ring-2 ring-cream transition-colors md:right-0 clear:bg-white clear:text-forest clear:ring-transparent">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>
        </div>
      </div>
    </HeaderShell>
  );
}
