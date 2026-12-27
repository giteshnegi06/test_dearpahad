import Image from "next/image";
import Link from "next/link";
import AccountLink from "./account/AccountLink";
import CartButton from "./CartButton";
import HeaderShell from "./HeaderShell";
import { UserIcon } from "./icons";
import MobileMenu from "./MobileMenu";
import NotificationBell from "./notifications/NotificationBell";
import SearchField from "./SearchField";
import WishlistLink from "./WishlistLink";

const navLinks = [
  { label: "Shop", href: "/shop" },
  { label: "About Us", href: "/about-us" },
];

const iconLink =
  "flex h-11 w-9 max-[389px]:w-8 items-center justify-center rounded-full transition-[color,background-color,opacity] hover:bg-forest/8 md:w-11 clear:hover:bg-white/15";

type NavbarProps = {
  /** For pages that open with a full-width picture: the bar is see-through at the top. */
  overlay?: boolean;
};

export default function Navbar({ overlay = false }: NavbarProps) {
  return (
    <HeaderShell overlay={overlay}>
      {/* Equal 1fr side columns keep the logo on the true center line. */}
      <div className="page-container group/bar grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-[84px]">
        {/* On phones the search moves to this side, so that neither side gets crowded. */}
        <div className="flex items-center md:hidden">
          <MobileMenu links={navLinks} />
          <SearchField className={iconLink} fromLeft />
        </div>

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

        {/* The cream logo lies over the green one and fades in while the bar is see-through. Both sizes
            are whole pixels in the logo's own shape, 131 x 36 and 182 x 50 (116 x 32 on the smallest phones), which keeps its edges sharp. */}
        <Link
          href="/"
          className="relative transition-opacity duration-200 max-lg:group-has-[[data-search-open]]/bar:pointer-events-none max-lg:group-has-[[data-search-open]]/bar:opacity-0"
        >
          <Image
            src="/images/logo-primary-hd.svg"
            alt="Dear Pahad home"
            width={1347}
            height={370}
            loading="eager"
            className="h-9 w-[131px] max-[359px]:h-8 max-[359px]:w-[116px] transition-opacity duration-300 md:h-[50px] md:w-[182px] clear:opacity-0"
          />
          <Image
            src="/images/logo-reversed-hd.svg"
            alt=""
            width={1347}
            height={370}
            loading="eager"
            className="absolute inset-0 size-full opacity-0 transition-opacity duration-300 clear:opacity-100"
          />
        </Link>

        {/* The negative margin lines the last icon, not its tap area, up with the page edge. */}
        <div className="-mr-[7px] flex items-center justify-end md:-mr-[11px] md:gap-1">
          <div className="max-md:hidden">
            <SearchField className={iconLink} />
          </div>
          {/* The open search field of phones reaches over the logo and this icon. */}
          <AccountLink
            aria-label="My account"
            className={`${iconLink} max-md:group-has-[[data-search-open]]/bar:pointer-events-none max-md:group-has-[[data-search-open]]/bar:opacity-0`}
          >
            <UserIcon />
          </AccountLink>
          <NotificationBell className={iconLink} />
          <WishlistLink className={iconLink} />
          <CartButton className={iconLink} />
        </div>
      </div>
    </HeaderShell>
  );
}
