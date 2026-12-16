import { ClientLogoStrip } from "@/components/inner/client-logo-strip"
import { LandingFaqSection } from "@/components/landing/landing-faq-section"
import { LandingMobileCallBar } from "@/components/landing/landing-mobile-call-bar"
import { WebQuoteClosing } from "@/components/landing/web-quote/web-quote-closing"
import { WebQuoteHero } from "@/components/landing/web-quote/web-quote-hero"
import { WebQuotePlans } from "@/components/landing/web-quote/web-quote-plans"
import {
  WebQuoteIndustries,
  WebQuoteProcess,
  WebQuoteResults,
  WebQuoteReviews,
} from "@/components/landing/web-quote/web-quote-proof"
import { WebQuoteProvider } from "@/components/landing/web-quote/web-quote-provider"
import {
  WebQuotePlatforms,
  WebQuoteWhy,
} from "@/components/landing/web-quote/web-quote-why"
import { WebQuoteWork } from "@/components/landing/web-quote/web-quote-work"
import { Reveal } from "@/components/motion/reveal"
import { SectionLayout } from "@/components/shared/section-layout"
import {
  WEB_QUOTE_SERVICE_NAME,
  webQuoteFaqs,
  webQuoteWhatsappHref,
} from "@/constants/landing/web-quote-hyderabad"

function TrustedBrands() {
  return (
    <SectionLayout tone="white" size="compact" aria-label="Client logos">
      <Reveal>
        <p
          data-reveal="eyebrow"
          className="mb-6 text-center text-xs font-semibold tracking-widest text-muted-foreground uppercase"
        >
          <span className="mr-2 inline-block size-1.5 rounded-full bg-brand-yellow align-middle" />
          Brands that trust Digi Carotene
        </p>
        <ClientLogoStrip seed="website-development-hyderabad" count={6} />
      </Reveal>
    </SectionLayout>
  )
}

/** Paid-traffic landing — /website-development-hyderabad. */
export function WebQuoteLanding() {
  return (
    <WebQuoteProvider>
      <div className="min-h-svh pb-16">
        <WebQuoteHero />
        <TrustedBrands />
        <WebQuoteWhy />
        <WebQuoteWork />
        <WebQuoteReviews />
        <WebQuotePlans />
        <WebQuotePlatforms />
        <WebQuoteResults />
        <WebQuoteIndustries />
        <WebQuoteProcess />
        <LandingFaqSection
          title="Questions people ask before they start"
          faqs={webQuoteFaqs}
          tone="cream"
        />
        <WebQuoteClosing />
        <LandingMobileCallBar
          callLabel="Call us"
          serviceName={WEB_QUOTE_SERVICE_NAME}
          whatsappHref={webQuoteWhatsappHref}
        />
      </div>
    </WebQuoteProvider>
  )
}
