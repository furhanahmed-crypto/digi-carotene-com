import { absoluteUrl, buildOrganizationJsonLd, ORG_ID } from "@/lib/brand"
import { websiteDevHydFaqs } from "@/constants/landing/website-development-hyderabad"

/** PDF §7 JSON-LD — ProfessionalService + Service catalogue + BreadcrumbList + FAQPage. No prices. */
export function buildWebsiteDevHydJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationJsonLd(),
      {
        "@type": "Service",
        "@id": absoluteUrl("/website-development-company-hyderabad/#service"),
        serviceType: "Website design and development",
        name: "Website Development in Hyderabad",
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "City", name: "Hyderabad" },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Website packages",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Silver Website",
                description:
                  "Up to 5 pages, custom design, mobile-friendly, WhatsApp button and enquiry form. Live in 7 days.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Gold Website",
                description:
                  "Up to 8 pages with GA4, Meta pixel and Google Business Profile setup. Live in 10 days.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Diamond Website",
                description:
                  "Up to 10 pages with on-page SEO, ad landing pages, conversion tracking, CRM lead capture and one month of ads management.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Custom Platform",
                description:
                  "E-commerce, booking systems, product configurators, learning platforms and integrations.",
              },
            },
          ],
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
            name: "Services",
            item: absoluteUrl("/services/"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: "Website Development Company in Hyderabad",
            item: absoluteUrl("/website-development-company-hyderabad/"),
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: websiteDevHydFaqs.map((faq) => ({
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
