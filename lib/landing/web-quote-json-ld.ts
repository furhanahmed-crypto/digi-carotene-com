import { absoluteUrl, buildOrganizationJsonLd, ORG_ID } from "@/lib/brand"
import {
  WEB_QUOTE_HYD_PATH,
  webQuoteFaqs,
  webQuotePlans,
} from "@/constants/landing/web-quote-hyderabad"

const PAGE_URL = absoluteUrl(`${WEB_QUOTE_HYD_PATH}/`)

/** Service + offers, breadcrumb and FAQPage for /website-development-hyderabad. */
export function buildWebQuoteHydJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "Service",
        "@id": `${PAGE_URL}#service`,
        serviceType: "Website design and development",
        name: "Website Development in Hyderabad",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Hyderabad" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website packages",
          itemListElement: webQuotePlans.items.map((plan) => ({
            "@type": "Offer",
            priceCurrency: "INR",
            price: plan.price.replace(/[^\d]/g, ""),
            itemOffered: {
              "@type": "Service",
              name: `${plan.name} Website`,
              description: plan.features.join(", "),
            },
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: absoluteUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Website Development in Hyderabad",
            item: PAGE_URL,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: webQuoteFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  }
}
