import type { Metadata } from "next"

import { WebQuoteLanding } from "@/components/landing/web-quote/web-quote-landing"
import {
  WEB_QUOTE_HYD_PATH,
  webQuoteHydMeta,
} from "@/constants/landing/web-quote-hyderabad"
import { buildWebQuoteHydJsonLd } from "@/lib/landing/web-quote-json-ld"

export const metadata: Metadata = {
  title: { absolute: webQuoteHydMeta.title },
  description: webQuoteHydMeta.description,
  alternates: { canonical: WEB_QUOTE_HYD_PATH },
  openGraph: {
    title: webQuoteHydMeta.title,
    description: webQuoteHydMeta.ogDescription,
    url: WEB_QUOTE_HYD_PATH,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: webQuoteHydMeta.title,
    description: webQuoteHydMeta.ogDescription,
  },
}

export default function WebsiteDevelopmentHyderabadPage() {
  const jsonLd = buildWebQuoteHydJsonLd()

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <WebQuoteLanding />
    </>
  )
}
