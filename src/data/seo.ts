import type { Metadata } from "next";
import { careEmail } from "./contact";
import { siteUrl } from "./env";
import type { Faq } from "./faqs";
import { formatPrice } from "./price";
import { getProductGuide } from "./productGuides";
import type { Product, ShopConfig } from "./products";

const defaultImage = "/images/hero-peaks.jpg";

/** Title, description, address and preview card of a page. Next.js does not merge the card with the one of the layout. */
export function pageMeta(
  path: string,
  title: string,
  description: string,
  image: string = defaultImage,
  type: "website" | "article" = "website",
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [image],
      siteName: "Dear Pahad",
      locale: "en_IN",
      type,
    },
    twitter: { card: "summary_large_image" },
  };
}

export const organization = {
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "Dear Pahad",
  alternateName: "dearpahad",
  url: siteUrl,
  logo: `${siteUrl}/images/logo-primary-hd.svg`,
  email: careEmail,
  description:
    "Online shop from India for food and herbal oil from the Himalayas.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    email: careEmail,
    url: `${siteUrl}/support`,
    areaServed: "IN",
  },
  sameAs: [
    "https://www.instagram.com/dearpahad",
    "https://www.facebook.com/profile.php?id=61597918570420",
    "https://www.threads.com/@dearpahad",
  ],
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    merchantReturnLink: `${siteUrl}/returns`,
  },
};

export const website = {
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: "Dear Pahad",
  alternateName: "dearpahad",
  url: siteUrl,
  publisher: { "@id": organization["@id"] },
};

/** Questions and answers for search engines. The page has to show the same ones. */
export const faqData = (faqs: Faq[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});

type Seo = { title: string; description: string };

/** What is set in the admin panel comes first. Without it the API answers with the name and the intro. */
export function productMeta(product: Product, seo: Seo, config: ShopConfig) {
  const guide = getProductGuide(product.slug);
  if (!guide) return seo;
  const from = Math.min(...product.sizes.map(({ price }) => price));
  return {
    title:
      seo.title === `${product.name} | Dear Pahad` ? guide.seoTitle : seo.title,
    description:
      seo.description === product.intro
        ? `${guide.seoDescription} From ${formatPrice(from)}, free shipping from ${formatPrice(config.freeShippingFrom)}.`
        : seo.description,
  };
}

type Offer = { price: string };
type ProductData = { "@type": string; offers?: Offer[] };

export const productId = (slug: string) => `${siteUrl}/shop/${slug}#product`;

/** The facts and typical nutrition values, as the page shows them. */
function productFacts(slug: string) {
  const guide = getProductGuide(slug);
  if (!guide) return {};
  const { facts, nutrition, article } = guide;
  return {
    additionalProperty: [
      ...facts.map(({ label, value }) => ({ name: label, value })),
      ...(nutrition?.values ?? []).map(({ label, value }) => ({
        name: `${label} in 100 g of ${nutrition?.food}, typical value`,
        value,
      })),
    ].map((fact) => ({ "@type": "PropertyValue", ...fact })),
    subjectOf: { "@type": "Article", url: `${siteUrl}/journal/${article}` },
  };
}

/** Adds to what the API says for search engines: the facts, and the delivery charge and time of every size. */
export function productData(
  jsonLd: object[],
  slug: string,
  config: ShopConfig,
) {
  const days = (minValue: number, maxValue: number) => ({
    "@type": "QuantitativeValue",
    minValue,
    maxValue,
    unitCode: "DAY",
  });
  return (jsonLd as ProductData[]).map((data) =>
    data["@type"] === "Product" && data.offers
      ? {
          ...data,
          "@id": productId(slug),
          url: `${siteUrl}/shop/${slug}`,
          ...productFacts(slug),
          offers: data.offers.map((offer) => ({
            ...offer,
            itemCondition: "https://schema.org/NewCondition",
            seller: { "@id": organization["@id"] },
            shippingDetails: {
              "@type": "OfferShippingDetails",
              shippingRate: {
                "@type": "MonetaryAmount",
                value:
                  Number(offer.price) >= config.freeShippingFrom
                    ? 0
                    : config.shippingFee,
                currency: "INR",
              },
              shippingDestination: {
                "@type": "DefinedRegion",
                addressCountry: "IN",
              },
              deliveryTime: {
                "@type": "ShippingDeliveryTime",
                handlingTime: days(0, config.dispatchDays),
                // The longest time counts, so that nobody in a remote place is promised too much.
                transitTime: days(
                  config.deliveryDaysMin,
                  Math.max(config.deliveryDaysMax, config.remoteDeliveryDaysMax),
                ),
              },
            },
          })),
        }
      : data,
  );
}
