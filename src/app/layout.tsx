import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Poppins } from "next/font/google";
import CartDrawer from "@/components/CartDrawer";
import Extra from "@/components/Extra";
import FloatingCart from "@/components/FloatingCart";
import JsonLd from "@/components/JsonLd";
import LoginPopup from "@/components/login/LoginPopup";
import Messages from "@/components/notifications/Messages";
import PictureRetry from "@/components/PictureRetry";
import ScrollBar from "@/components/ScrollBar";
import SmoothScroll from "@/components/SmoothScroll";
import { siteUrl } from "@/data/env";
import { getShop } from "@/server/shop";
import StoreProvider from "@/store/StoreProvider";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  // latin-ext carries the ₹ sign.
  subsets: ["latin", "latin-ext"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  weight: ["600", "700"],
  subsets: ["latin"],
});

// Used only for product prices, which sit below the fold.
const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500"],
  subsets: ["latin", "latin-ext"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dear Pahad | Pure Himalayan Treasures for Daily Wellness",
  description:
    "Bringing the untouched purity, ancient traditions, and nourishing ingredients of the high Himalayas straight to your kitchen.",
};

/**
 * Some browser extensions write attributes on the page before React starts: data-cur comes from custom
 * cursors, bis_skin_checked from virus scanners. The dev overlay then reports a hydration error that is
 * not ours. This removes the attributes again until React has taken over the page. Visitors never see
 * that overlay, so the script is left out of the real site.
 */
const ignoreExtensions = `(() => {
  const names = ["data-cur", "bis_skin_checked"];
  const clean = () => names.forEach((name) => document.querySelectorAll("[" + name + "]").forEach((e) => e.removeAttribute(name)));
  const observer = new MutationObserver(clean);
  observer.observe(document, { subtree: true, childList: true, attributeFilter: names });
  addEventListener("load", () => setTimeout(() => observer.disconnect(), 3000));
})()`;

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "dearpahad",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-primary-hd.svg`,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const shop = await getShop();

  return (
    <html
      lang="en"
      // Browser extensions add classes and attributes to <html> and <body> before React loads. This
      // ignores the differences on these two elements only.
      suppressHydrationWarning
      className={`${manrope.variable} ${cormorant.variable} ${poppins.variable} antialiased`}
    >
      <body className="font-sans" suppressHydrationWarning>
        {process.env.NODE_ENV === "development" && (
          <script dangerouslySetInnerHTML={{ __html: ignoreExtensions }} />
        )}
        <JsonLd data={organization} />
        <StoreProvider shop={shop}>
          {children}
          <Extra>
            <FloatingCart />
          </Extra>
          <Extra>
            <CartDrawer />
          </Extra>
          <Extra>
            <Messages />
          </Extra>
          <Extra>
            <LoginPopup />
          </Extra>
          <Extra>
            <ScrollBar />
            <SmoothScroll />
            <PictureRetry />
          </Extra>
        </StoreProvider>
      </body>
    </html>
  );
}
