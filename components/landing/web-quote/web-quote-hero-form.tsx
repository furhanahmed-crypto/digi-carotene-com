"use client"

import { WebQuoteForm } from "@/components/landing/web-quote/web-quote-form"
import { useWebQuote } from "@/components/landing/web-quote/web-quote-provider"
import { webQuoteForm } from "@/constants/landing/web-quote-hyderabad"

/** Inline hero quote card; typing into it cancels the timed popup. */
export function WebQuoteHeroForm() {
  const { markEngaged } = useWebQuote()

  return (
    <div
      id="quote"
      className="scroll-mt-28 rounded-3xl bg-paper p-6 text-foreground block-frame sm:p-7 dark:bg-card"
    >
      <h2 className="font-display text-2xl leading-title font-semibold text-ink dark:text-foreground">
        {webQuoteForm.title}
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">
        {webQuoteForm.body}
      </p>
      <WebQuoteForm
        ctaLocation="hero_form"
        leadForm="website_quote_form"
        submitLabel={webQuoteForm.submitLabel}
        onEngage={markEngaged}
        className="mt-6"
      />
    </div>
  )
}
