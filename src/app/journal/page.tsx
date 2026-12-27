import Image from "next/image";
import Link from "next/link";
import AnnouncementBar from "@/components/AnnouncementBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";
import { articles } from "@/data/journal";
import { pageMeta } from "@/data/seo";

export const metadata = pageMeta(
  "/journal",
  "Journal: Himalayan Food & Recipes | Dear Pahad",
  "How to cook rajma, what A2 ghee means, how to use kodo millet: plain answers about the food of the hills.",
);

export default function JournalPage() {
  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <main>
        <section className="bg-oat">
          <div className="page-container flex flex-col gap-6 pt-[19px] pb-10 lg:pb-14">
            <Breadcrumb
              parents={[{ name: "Home", href: "/" }]}
              current="Journal"
            />
            <div className="flex flex-col gap-3">
              <h1 className="font-serif text-[40px] leading-[1.05] font-semibold text-forest sm:text-[56px]">
                Notes from the pahadi kitchen
              </h1>
              <p className="max-w-[560px] text-base leading-[1.6] text-umber">
                How to cook, keep and use what grows in the hills.
              </p>
            </div>
          </div>
        </section>

        <ul className="page-container grid gap-x-8 gap-y-10 py-10 sm:grid-cols-2 lg:grid-cols-3 lg:py-16">
          {articles.map(({ slug, title, summary, image }, index) => (
            <li key={slug}>
              <Link href={`/journal/${slug}`} className="group flex flex-col gap-4">
                <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-oat">
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover"
                  />
                </span>
                <h2 className="font-serif text-[27px] leading-[1.15] font-bold text-forest transition-colors group-hover:text-clay">
                  {title}
                </h2>
                <p className="text-[15px] leading-[1.6] text-umber">
                  {summary}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <MoreProducts />
      </main>
      <Footer />
    </>
  );
}
