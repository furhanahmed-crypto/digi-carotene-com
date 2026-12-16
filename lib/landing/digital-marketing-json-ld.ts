import { absoluteUrl, buildOrganizationJsonLd, ORG_ID } from "@/lib/brand"
import {
  dmHydFaqs,
  dmHydServices,
} from "@/constants/landing/digital-marketing-hyderabad"

/** PDF §7 JSON-LD — ProfessionalService + Service catalogue + BreadcrumbList + FAQPage. No prices / AggregateRating. */
export function buildDigitalMarketingHydJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "Service",
        "@id": absoluteUrl("/digital-marketing-agency-in-hyderabad/#service"),
        serviceType: "Digital marketing",
        name: "Digital Marketing Agency in Hyderabad",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Hyderabad" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital marketing services",
          itemListElement: dmHydServices.items.map((item) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: item.title,
              description: item.body,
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
            name: "Digital Marketing Agency in Hyderabad",
            item: absoluteUrl("/digital-marketing-agency-in-hyderabad/"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: dmHydFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  }
}
