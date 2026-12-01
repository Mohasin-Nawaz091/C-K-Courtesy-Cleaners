import type { Metadata } from "next";
import { business, services } from "./business";
import type { GarmentGuide } from "./guides";

export function canonicalPath(path: string): string {
  if (!path || path === "/") return "/";
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized.endsWith("/") ? normalized : `${normalized}/`;
}

export function canonicalUrl(path: string): string {
  const clean = canonicalPath(path);
  return clean === "/" ? `${business.website}/` : `${business.website}${clean}`;
}

type MetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
};

export function buildPageMetadata({
  title,
  description,
  path,
  image = business.heroImage,
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: MetadataInput): Metadata {
  const url = canonicalUrl(path);
  const fullTitle = title.includes(business.name)
    ? title
    : `${title} | ${business.name}`;

  return {
    title: title.includes(business.name) ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: business.name,
      locale: "en_CA",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${business.name} — South Surrey, BC`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

export type CrumbItem = {
  name: string;
  href: string;
};

export function buildBreadcrumbSchema(items: CrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.href),
    })),
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}) {
  const url = canonicalUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: "en-CA",
    isPartOf: {
      "@id": `${business.website}/#website`,
    },
    about: {
      "@id": `${business.website}/#business`,
    },
  };
}

export function buildSiteSchemas() {
  const businessId = `${business.website}/#business`;
  const websiteId = `${business.website}/#website`;

  const localBusinessSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "DryCleaningOrLaundry",
    "@id": businessId,
    name: business.name,
    legalName: business.legalName,
    description:
      "C&K Courtesy Cleaners provides professional dry cleaning alternatives, 100% water-based wet cleaning, shirt care, formal wear, coat cleaning and comforter care in South Surrey, Surrey, and White Rock, BC.",
    url: `${business.website}/`,
    logo: `${business.website}/logo.png`,
    image: business.heroImage,
    telephone: business.phoneLink,
    email: business.email,
    hasMap: business.googleMaps,
    address: {
      "@type": "PostalAddress",
      streetAddress: business.streetAddress,
      addressLocality: business.addressLocality,
      addressRegion: business.addressRegion,
      postalCode: business.postalCode,
      addressCountry: business.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.latitude,
      longitude: business.geo.longitude,
    },
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    openingHoursSpecification: business.hours.map((entry) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: entry.days,
      opens: entry.opens,
      closes: entry.closes,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Garment Care & Wet Cleaning Services",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          url: canonicalUrl(`/services/${service.slug}`),
        },
      })),
    },
  };

  if (business.confirmedSocials.length > 0) {
    localBusinessSchema.sameAs = business.confirmedSocials;
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    url: `${business.website}/`,
    name: business.name,
    inLanguage: "en-CA",
    publisher: {
      "@id": businessId,
    },
  };

  return [localBusinessSchema, websiteSchema];
}

export function buildServiceSchema({
  name,
  description,
  path,
  image,
}: {
  name: string;
  description: string;
  path: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: canonicalUrl(path),
    ...(image ? { image } : {}),
    serviceType: name,
    provider: {
      "@type": "DryCleaningOrLaundry",
      "@id": `${business.website}/#business`,
      name: business.name,
      telephone: business.phoneLink,
      address: {
        "@type": "PostalAddress",
        streetAddress: business.streetAddress,
        addressLocality: business.addressLocality,
        addressRegion: business.addressRegion,
        postalCode: business.postalCode,
        addressCountry: business.country,
      },
    },
    areaServed: business.serviceAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
  };
}

export function buildFaqSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(guide: GarmentGuide) {
  const url = canonicalUrl(`/guides/${guide.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    image: guide.image,
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: {
      "@type": "Organization",
      name: business.name,
      url: `${business.website}/`,
    },
    publisher: {
      "@type": "Organization",
      name: business.name,
      logo: {
        "@type": "ImageObject",
        url: `${business.website}/logo.png`,
      },
    },
  };
}
