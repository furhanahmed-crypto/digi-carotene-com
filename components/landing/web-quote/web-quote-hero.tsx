import { ArrowRight, Gift } from "lucide-react"

import { TrackedContactLink } from "@/components/landing/tracked-contact-link"
import { OpenWebQuoteButton } from "@/components/landing/web-quote/open-web-quote-button"
import { WebQuoteHeroForm } from "@/components/landing/web-quote/web-quote-hero-form"
import { Reveal } from "@/components/motion/reveal"
import { pageHeaderDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import { Button } from "@/components/ui/button"
import {
  webQuoteHero,
  webQuoteWhatsappHref,
} from "@/constants/landing/web-quote-hyderabad"
import {
  bannerCtaPrimaryClassName,
  bannerCtaRowClassName,
  bannerCtaSecondaryClassName,
} from "@/constants/ui/banner-cta"
import { cn } from "@/lib/utils"

export function WebQuoteHero() {
  return (
    <SectionLayout
      tone="yellow"
      size="hero"
      decor={pageHeaderDecor}
      aria-label="Page header"
    >
      <Reveal
        mode="load"
        className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12"
      >
        <div className="min-w-0 lg:pt-4">
          <SectionMark data-reveal="eyebrow" tone="paper">
            {webQuoteHero.eyebrow}
          </SectionMark>
          <h1
            data-reveal="heading"
            className="mt-6 font-display text-4xl leading-display-sm font-medium tracking-display text-ink md:text-5xl xl:text-[56px] dark:text-foreground"
          >
            {webQuoteHero.titleLead}{" "}
            <span className="highlight">{webQuoteHero.titleAccent}</span>{" "}
            {webQuoteHero.titleTail}
          </h1>
          <p
            data-reveal="text"
            className="mt-5 max-w-2xl text-base leading-body text-ink/75 md:text-lg dark:text-muted-foreground"
          >
            {webQuoteHero.body}
          </p>

          <div
            data-reveal="card"
            className="mt-6 flex max-w-xl gap-3 rounded-2xl border-2 border-dashed border-ink/40 bg-paper/60 p-4 dark:border-border dark:bg-card/60"
          >
            <Gift
              className="mt-0.5 size-5 shrink-0 text-ink dark:text-brand-yellow"
              aria-hidden
            />
            <p className="text-sm leading-body text-ink/80 dark:text-muted-foreground">
              <span className="block font-semibold text-ink dark:text-foreground">
                {webQuoteHero.offerLabel}
              </span>
              {webQuoteHero.offerBody}
            </p>
          </div>

          <div data-reveal="cta" className={cn(bannerCtaRowClassName, "mt-8")}>
            <OpenWebQuoteButton
              ctaLocation="hero"
              className={cn(bannerCtaPrimaryClassName, "lg:hidden")}
            />
            <Button
              nativeButton={false}
              render={
                <TrackedContactLink
                  href={webQuoteWhatsappHref}
                  event="whatsapp_click"
                  buttonLocation="hero"
                  external
                />
              }
              size="lg"
              variant="outline"
              className={bannerCtaSecondaryClassName}
            >
              Chat on WhatsApp
              <ArrowRight className="size-4" />
            </Button>
          </div>

          <dl
            data-reveal-group
            className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-ink/15 dark:divide-border"
          >
            {webQuoteHero.stats.map((stat) => (
              <div
                key={stat.label}
                data-reveal="card"
                className="flex flex-col-reverse px-4 first:pl-0"
              >
                <dt className="mt-1 text-xs leading-snug text-ink/65 md:text-sm dark:text-muted-foreground">
                  {stat.label}
                </dt>
                <dd className="font-display text-2xl font-semibold text-ink md:text-3xl dark:text-foreground">
                  <span className="num-highlight">{stat.value}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div data-reveal="image" className="min-w-0">
          <WebQuoteHeroForm />
        </div>
      </Reveal>
    </SectionLayout>
  )
}
