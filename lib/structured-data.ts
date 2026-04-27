/**
 * Helpers for emitting JSON-LD structured data.
 * All factory functions return a plain object that can be serialized
 * with the <JsonLd /> component.
 */

export const SITE_URL = "https://ecatura.it"
const TELEPHONE = "+39 353 3296 926"

export function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Ecatura",
    legalName: "Ecatura S.r.l.",
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    foundingDate: "2008",
    description:
      "Specialisti in ricambi originali e compatibili per piattaforme aeree, sollevatori telescopici e mezzi da sollevamento.",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: TELEPHONE,
        contactType: "customer service",
        email: "info@ecatura.it",
        areaServed: "IT",
        availableLanguage: ["Italian", "English"],
      },
    ],
    sameAs: [
      "https://www.linkedin.com/company/ecatura",
      "https://www.facebook.com/ecatura",
    ],
  }
}

export function localBusiness() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}#localbusiness`,
    name: "Ecatura — Ricambi Piattaforme Aeree",
    image: `${SITE_URL}/warehouse-parts.jpg`,
    url: SITE_URL,
    telephone: TELEPHONE,
    email: "info@ecatura.it",
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Via dell'Industria",
      addressLocality: "Thiene",
      addressRegion: "VI",
      postalCode: "36016",
      addressCountry: "IT",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 45.7095,
      longitude: 11.4781,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:30",
        closes: "18:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "850",
    },
  }
}

export function website() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Ecatura",
    url: SITE_URL,
    inLanguage: "it-IT",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/shop?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  }
}

export function breadcrumbList(
  items: Array<{ name: string; url: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  }
}

export function product(opts: {
  sku: string
  name: string
  description?: string
  image?: string
  brand?: string
  price: number
  priceCurrency?: string
  availability?: "in" | "low" | "out"
  ratingValue?: number
  reviewCount?: number
  url: string
}) {
  const availabilityMap: Record<NonNullable<typeof opts.availability>, string> = {
    in: "https://schema.org/InStock",
    low: "https://schema.org/LimitedAvailability",
    out: "https://schema.org/OutOfStock",
  }
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    sku: opts.sku,
    name: opts.name,
    description: opts.description,
    image: opts.image,
    brand: opts.brand
      ? { "@type": "Brand", name: opts.brand }
      : undefined,
    offers: {
      "@type": "Offer",
      price: opts.price,
      priceCurrency: opts.priceCurrency ?? "EUR",
      availability: availabilityMap[opts.availability ?? "in"],
      url: opts.url.startsWith("http") ? opts.url : `${SITE_URL}${opts.url}`,
      seller: { "@type": "Organization", name: "Ecatura" },
    },
    aggregateRating:
      opts.ratingValue && opts.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: opts.ratingValue.toFixed(1),
            reviewCount: opts.reviewCount,
          }
        : undefined,
  }
}

/**
 * Aggregated graph for the homepage.
 * Includes Organization, LocalBusiness and WebSite (with SearchAction).
 */
export const homeGraph = {
  "@context": "https://schema.org",
  "@graph": [organization(), localBusiness(), website()],
}

export function faqPage(items: Array<{ q: string; a: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: it.a,
      },
    })),
  }
}
