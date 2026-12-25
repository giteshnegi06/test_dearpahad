import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope, Poppins } from "next/font/google";
import ScrollBar from "@/components/ScrollBar";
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
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Dear Pahad | Pure Himalayan Treasures for Daily Wellness",
  description:
    "Bringing the untouched purity, ancient traditions, and nourishing ingredients of the high Himalayas straight to your kitchen.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${cormorant.variable} ${poppins.variable} antialiased`}
    >
      {/* Browser extensions add attributes to <body> before React loads. This ignores only those. */}
      <body className="font-sans" suppressHydrationWarning>
        {children}
        <ScrollBar />
      </body>
    </html>
  );
}
