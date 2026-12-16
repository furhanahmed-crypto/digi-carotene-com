import Image from "next/image"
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
  webQuoteWork,
} from "@/constants/landing/web-quote-hyderabad"
import {
  bannerCtaPrimaryClassName,
  bannerCtaSecondaryClassName,
} from "@/constants/ui/banner-cta"
import { cn } from "@/lib/utils"

const RECENT_WORK_COUNT = 4

/** Stats + overlapping thumbnails of recent launches — fills the hero with proof. */
function HeroProofStrip() {
  const recent = webQuoteWork.projects.slice(0, RECENT_WORK_COUNT)

  return (
    <div
      data-reveal="card"
      className="mt-8 flex flex-col gap-4 rounded-2xl bg-paper p-5 block-frame-sm sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center dark:bg-card"
    >
      <dl className="grid flex-1 grid-cols-3 divide-x divide-ink/15 dark:divide-border">
        {webQuoteHero.stats.map((stat) => (
          <div
            key={stat.label}
            className="flex flex-col-reverse px-3 first:pl-0 sm:px-4"
          >
            <dt className="mt-1 text-xs leading-snug text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="font-display text-2xl font-semibold whitespace-nowrap text-foreground">
              <span className="num-highlight">{stat.value}</span>
            </dd>
          </div>
        ))}
      </dl>

      <a
        href="#work"
        className="group flex shrink-0 items-center gap-3 border-t border-line pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-5 lg:border-t lg:border-l-0 lg:pt-4 lg:pl-0 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-5"
      >
        <span className="flex -space-x-3">
          {recent.map((project) => (
            <span
              key={project.id}
              className="relative size-11 overflow-hidden rounded-xl border-2 border-paper bg-secondary shadow-sm ring-1 ring-ink/10 transition-transform group-hover:-translate-y-0.5 dark:border-card"
            >
              <Image
                src={project.image}
                alt=""
                fill
                sizes="44px"
                className="object-cover object-top"
              />
            </span>
          ))}
        </span>
        <span className="text-sm leading-snug font-semibold text-foreground">
          See recent
          <br />
          launches
          <ArrowRight
            className="ml-1 inline size-3.5 transition-transform group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </a>
    </div>
  )
}

export function WebQuoteHero() {
  return (
    <SectionLayout
      tone="yellow"
      size="hero"
      decor={pageHeaderDecor}
      className="pt-24 pb-14 md:pt-28 md:pb-16"
      aria-label="Page header"
    >
      <Reveal
        mode="load"
        className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12"
      >
        <div className="min-w-0">
          <SectionMark data-reveal="eyebrow" tone="paper">
            {webQuoteHero.eyebrow}
          </SectionMark>
          <h1
            data-reveal="heading"
            className="mt-5 font-display text-4xl leading-display-sm font-medium tracking-display text-ink md:text-5xl xl:text-[54px] dark:text-foreground"
          >
            {webQuoteHero.titleLead}{" "}
            <span className="highlight">{webQuoteHero.titleAccent}</span>{" "}
            {webQuoteHero.titleTail}
          </h1>
          <p
            data-reveal="text"
            className="mt-4 max-w-2xl text-base leading-body text-ink/75 md:text-lg dark:text-muted-foreground"
          >
            {webQuoteHero.body}
          </p>

          <div
            data-reveal="cta"
            className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <div className="flex flex-1 gap-3 rounded-2xl border-2 border-dashed border-ink/40 bg-paper/60 px-4 py-3 dark:border-border dark:bg-card/60">
              <Gift
                className="mt-0.5 size-5 shrink-0 text-ink dark:text-brand-yellow"
                aria-hidden
              />
              <p className="text-sm leading-snug text-ink/80 dark:text-muted-foreground">
                <span className="block font-semibold text-ink dark:text-foreground">
                  {webQuoteHero.offerLabel}
                </span>
                {webQuoteHero.offerBody}
              </p>
            </div>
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

          <HeroProofStrip />
        </div>

        <div data-reveal="image" className="min-w-0">
          <WebQuoteHeroForm />
        </div>
      </Reveal>
    </SectionLayout>
  )
}
