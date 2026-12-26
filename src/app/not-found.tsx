import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = { title: "Page not found | Dear Pahad" };

const button =
  "flex h-12 items-center justify-center rounded-full border border-forest px-7 text-[15px] font-bold whitespace-nowrap transition-colors";

/**
 * Page for addresses that do not exist, made like the hero of the home page: the mountains, a large 404
 * with the ghee jar as its zero, and clouds that lead over to the text. The styles are in globals.css.
 */
export default function NotFound() {
  return (
    <>
      <AnnouncementBar />
      <Navbar overlay />
      <main className="lost relative isolate overflow-hidden text-center">
        <div aria-hidden className="lost-scene">
          <Image
            src="/images/hero-peaks.jpg"
            alt=""
            fill
            loading="eager"
            fetchPriority="high"
            // The scene is about as high as the screen is wide on phones, and flatter on wide screens.
            sizes="(max-width: 767px) 200vw, 100vw"
            className="object-cover object-[27%_22%]"
          />
          {/* Calms the picture behind the number. */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_58%,rgb(16_30_40/0.45),transparent)]" />
          <p className="lost-number">
            <span>4</span>
            <Image
              src="/images/products/ghee.webp"
              alt=""
              width={516}
              height={900}
              loading="eager"
              sizes="(max-width: 900px) 20vw, 180px"
            />
            <span>4</span>
          </p>
        </div>
        <div aria-hidden className="lost-clouds" />

        <div className="page-container relative flex flex-col items-center pt-2 pb-14 lg:pb-20">
          <h1 className="font-serif text-[clamp(34px,9.8vw,60px)] leading-[1.08] font-semibold text-balance text-forest">
            This trail ends here
          </h1>
          <p className="mt-3 max-w-[430px] text-[15px] leading-[1.6] font-medium text-balance text-umber sm:text-base">
            The page you are looking for has moved, or was never on our map.
          </p>
          <div className="mt-7 flex w-full max-w-[300px] flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
            <Link
              href="/shop"
              className={`${button} bg-forest text-white hover:bg-moss`}
            >
              Shop all products
            </Link>
            <Link
              href="/"
              className={`${button} text-forest hover:bg-forest hover:text-white`}
            >
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
