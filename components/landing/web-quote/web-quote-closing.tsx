import { ArrowRight } from "lucide-react"

import { TrackedContactLink } from "@/components/landing/tracked-contact-link"
import { OpenWebQuoteButton } from "@/components/landing/web-quote/open-web-quote-button"
import { Reveal } from "@/components/motion/reveal"
import { pageCtaDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import { Button } from "@/components/ui/button"
import {
  webQuoteClosing,
  webQuoteWhatsappHref,
} from "@/constants/landing/web-quote-hyderabad"
import { siteContact } from "@/constants/site/contact"
import {
  bannerCtaPrimaryClassName,
  bannerCtaRowClassName,
  bannerCtaSecondaryClassName,
} from "@/constants/ui/banner-cta"
import { cn } from "@/lib/utils"
import { HighlightTitle } from "@/components/shared/highlight-title"

const labelClassName = "font-medium text-ink dark:text-foreground"

export function WebQuoteClosing() {
  return (
    <SectionLayout tone="yellow" decor={pageCtaDecor}>
      <Reveal className="grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
        <div>
          <SectionMark data-reveal="eyebrow" tone="paper">
            {webQuoteClosing.eyebrow}
          </SectionMark>
          <h2
            data-reveal="heading"
            className="mt-6 font-display text-[28px] leading-heading font-medium tracking-display text-ink md:text-4xl dark:text-foreground"
          >
            <HighlightTitle text={webQuoteClosing.title} />
          </h2>
          <p
            data-reveal="text"
            className="mt-4 max-w-xl text-base leading-body text-ink/75 dark:text-muted-foreground"
          >
            {webQuoteClosing.body}
          </p>
          <div data-reveal="cta" className={cn(bannerCtaRowClassName, "mt-8")}>
            <OpenWebQuoteButton
              ctaLocation="closing_band"
              className={bannerCtaPrimaryClassName}
            />
            <Button
              nativeButton={false}
              render={
                <TrackedContactLink
                  href={siteContact.phoneHref}
                  event="call_click"
                  buttonLocation="closing_band"
                />
              }
              size="lg"
              variant="outline"
              className={bannerCtaSecondaryClassName}
            >
              Call {siteContact.phoneDisplay}
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
        <address
          data-reveal="card"
          className="rounded-2xl bg-paper p-6 text-sm leading-body text-ink/80 not-italic block-frame dark:bg-card dark:text-muted-foreground"
        >
          <p>
            <span className={labelClassName}>Call: </span>
            <a
              href={siteContact.phoneHref}
              className="underline-offset-2 hover:underline"
            >
              {siteContact.phoneDisplay}
            </a>
          </p>
          <p className="mt-3">
            <span className={labelClassName}>WhatsApp: </span>
            <a
              href={webQuoteWhatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {siteContact.whatsappDisplay}
            </a>
          </p>
          <p className="mt-3">
            <span className={labelClassName}>Office: </span>
            <a
              href={siteContact.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-2 hover:underline"
            >
              {siteContact.addressShort}
            </a>
          </p>
          <p className="mt-3">
            <span className={labelClassName}>Hours: </span>
            {siteContact.hoursShort}
          </p>
          <p className="mt-3">
            <span className={labelClassName}>Email: </span>
            <a
              href={siteContact.emailHref}
              className="underline-offset-2 hover:underline"
            >
              {siteContact.email}
            </a>
          </p>
        </address>
      </Reveal>
    </SectionLayout>
  )
}
