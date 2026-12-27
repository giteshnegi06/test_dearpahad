import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AnnouncementBar from "@/components/AnnouncementBar";
import Breadcrumb from "@/components/Breadcrumb";
import Footer from "@/components/Footer";
import { HelpSection } from "@/components/HelpPage";
import JsonLd from "@/components/JsonLd";
import MoreProducts from "@/components/MoreProducts";
import Navbar from "@/components/Navbar";
import { showDate } from "@/data/date";
import { siteUrl } from "@/data/env";
import { type Article, articles, getArticle } from "@/data/journal";
import { formatPrice } from "@/data/price";
import { organization, pageMeta, productId } from "@/data/seo";
import { getShop } from "@/server/shop";

// As on the product pages: an unknown address waits for its result, which keeps the 404 status.
export const ensureStatic = "navigation";
export const instant = false;

export const generateStaticParams = () =>
  articles.map(({ slug }) => ({ slug }));

export async function generateMetadata({
  params,
}: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const article = getArticle((await params).slug);
  if (!article) return { title: "Article not found | Dear Pahad" };
  const { slug, seoTitle, summary, image } = article;
  return pageMeta(`/journal/${slug}`, seoTitle, summary, image.src, "article");
}

export default async function ArticlePage({
  params,
}: PageProps<"/journal/[slug]">) {
  const article = getArticle((await params).slug);
  if (!article) notFound();
  const { products } = await getShop();
  const product = products.find(({ slug }) => slug === article.product);
  const { title, summary, image, published, inShort, sections, sources } =
    article;

  return (
    <>
      <AnnouncementBar />
      <Navbar />
      <JsonLd data={articleData(article)} />
      <main>
        <article>
          <header className="bg-oat">
            <div className="page-container flex flex-col gap-6 pt-[19px] pb-10 lg:pb-14">
              <Breadcrumb
                parents={[
                  { name: "Home", href: "/" },
                  { name: "Journal", href: "/journal" },
                ]}
                current={title}
              />
              <div className="flex flex-col gap-3">
                <h1 className="max-w-[860px] font-serif text-[40px] leading-[1.05] font-semibold text-balance text-forest sm:text-[56px]">
                  {title}
                </h1>
                <p className="max-w-[560px] text-base leading-[1.6] text-umber">
                  {summary}
                </p>
                <p className="text-[13px] leading-[1.5] text-umber">
                  By dearpahad,{" "}
                  <time dateTime={published}>{showDate(published)}</time>
                </p>
              </div>
            </div>
          </header>

          <div className="page-container grid items-start gap-x-16 gap-y-8 py-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:py-16 xl:gap-x-24">
            <div className="flex max-w-[760px] flex-col">
              <Image
                src={image.src}
                alt={image.alt}
                width={720}
                height={720}
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 800px) 100vw, 760px"
                className="mb-8 aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <HelpSection title="In short">
                <p>{inShort}</p>
              </HelpSection>
              {sections.map(({ title, text = [], points, steps }) => (
                <HelpSection key={title} title={title}>
                  {text.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {points && (
                    <ul>
                      {points.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {steps && (
                    <ol className="flex list-decimal flex-col gap-2.5 pl-6 marker:font-bold marker:text-clay">
                      {steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                  )}
                </HelpSection>
              ))}
              <HelpSection title="Sources">
                <ul>
                  {sources.map(({ name, url }) => (
                    <li key={url}>
                      <a href={url}>{name}</a>
                    </li>
                  ))}
                </ul>
              </HelpSection>
            </div>

            {product && (
              <aside
                aria-label="The product in this article"
                className="flex flex-col gap-4 rounded-2xl border border-taupe bg-linen p-5 lg:sticky lg:top-[calc(var(--header-h)+40px)]"
              >
                <Image
                  src={product.image}
                  alt=""
                  width={280}
                  height={280}
                  className="mx-auto h-[200px] w-auto object-contain"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-serif text-[27px] leading-[1.15] font-bold text-forest">
                    {product.name}
                  </p>
                  <p className="text-[15px] leading-[1.6] text-umber">
                    From{" "}
                    {formatPrice(
                      Math.min(...product.sizes.map(({ price }) => price)),
                    )}
                  </p>
                </div>
                <Link
                  href={`/shop/${product.slug}`}
                  className="flex h-12 items-center justify-center rounded-full bg-forest px-7 text-[15px] font-bold text-white transition-colors hover:bg-moss"
                >
                  See {product.name}
                </Link>
              </aside>
            )}
          </div>
        </article>
        <MoreProducts currentSlug={article.product} />
      </main>
      <Footer />
    </>
  );
}

/** The article, its place in the site and, where there is one, its recipe, for search engines. */
function articleData(article: Article) {
  const { slug, title, summary, image, published, sections, recipe } = article;
  const { inShort, sources, product } = article;
  const url = `${siteUrl}/journal/${slug}`;
  const shared = {
    description: summary,
    image: siteUrl + image.src,
    datePublished: published,
    dateModified: published,
    inLanguage: "en-IN",
    author: {
      "@type": "Organization",
      "@id": organization["@id"],
      name: organization.name,
      url: siteUrl,
    },
  };
  const section = (name: string) =>
    sections.find(({ title }) => title === name);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        headline: title,
        ...shared,
        abstract: inShort,
        citation: sources.map(({ name, url }) => ({
          "@type": "CreativeWork",
          name,
          url,
        })),
        about: { "@id": productId(product) },
        mainEntityOfPage: url,
        publisher: { "@id": organization["@id"] },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { name: "Home", item: `${siteUrl}/` },
          { name: "Journal", item: `${siteUrl}/journal` },
          { name: title, item: url },
        ].map((entry, index) => ({
          "@type": "ListItem",
          position: index + 1,
          ...entry,
        })),
      },
      ...(recipe
        ? [
            {
              "@type": "Recipe",
              name: recipe.name,
              ...shared,
              recipeCuisine: "Indian",
              recipeCategory: "Main course",
              recipeYield: recipe.servings,
              prepTime: `PT${recipe.prepare}M`,
              cookTime: `PT${recipe.cook}M`,
              totalTime: `PT${recipe.prepare + recipe.cook}M`,
              recipeIngredient: section(recipe.ingredients)?.points,
              recipeInstructions: section(recipe.method)?.steps?.map(
                (text) => ({ "@type": "HowToStep", text }),
              ),
            },
          ]
        : []),
    ],
  };
}
