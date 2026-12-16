import {
  Check,
  Code2,
  LayoutTemplate,
  LineChart,
  PhoneCall,
  Search,
  Zap,
  type LucideIcon,
} from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { pageCreamDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import {
  webQuotePlatforms,
  webQuoteWhy,
  type WebQuoteWhyIcon,
} from "@/constants/landing/web-quote-hyderabad"
import { HighlightTitle } from "@/components/shared/highlight-title"

const whyIcons: Record<WebQuoteWhyIcon, LucideIcon> = {
  lead: PhoneCall,
  fast: Zap,
  seo: Search,
  tracking: LineChart,
}

const platformIcons: readonly LucideIcon[] = [Code2, LayoutTemplate]

const headingClassName =
  "mt-6 max-w-3xl font-display text-[28px] leading-heading font-medium tracking-display md:text-4xl"
const bodyClassName =
  "mt-4 max-w-2xl text-base leading-body text-muted-foreground"

export function WebQuoteWhy() {
  return (
    <SectionLayout tone="cream" decor={pageCreamDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">{webQuoteWhy.eyebrow}</SectionMark>
        <h2 data-reveal="heading" className={headingClassName}>
          <HighlightTitle text={webQuoteWhy.title} />
        </h2>
        <p data-reveal="text" className={bodyClassName}>
          {webQuoteWhy.body}
        </p>
        <div
          data-reveal-group
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {webQuoteWhy.items.map((item) => {
            const Icon = whyIcons[item.icon]
            return (
              <article
                key={item.title}
                data-reveal="card"
                className="card-pop rounded-2xl border border-line bg-background p-6"
              >
                <span className="icon-tile size-11">
                  <Icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-[21px] leading-title font-medium">
                  {item.title}
                </h3>
                <p className="mt-2 text-base leading-body text-muted-foreground">
                  {item.body}
                </p>
              </article>
            )
          })}
        </div>
      </Reveal>
    </SectionLayout>
  )
}

export function WebQuotePlatforms() {
  return (
    <SectionLayout tone="cream" decor={pageCreamDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">
          {webQuotePlatforms.eyebrow}
        </SectionMark>
        <h2 data-reveal="heading" className={headingClassName}>
          <HighlightTitle text={webQuotePlatforms.title} />
        </h2>
        <p data-reveal="text" className={bodyClassName}>
          {webQuotePlatforms.body}
        </p>
        <div data-reveal-group className="mt-12 grid gap-5 md:grid-cols-2">
          {webQuotePlatforms.items.map((item, index) => {
            const Icon = platformIcons[index] ?? Code2
            return (
              <article
                key={item.title}
                data-reveal="card"
                className="card-pop rounded-2xl border border-line bg-card p-6 md:p-8"
              >
                <div className="flex items-center gap-4">
                  <span className="icon-tile size-12">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div>
                    <h3 className="font-display text-[22px] leading-title font-medium">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.body}
                    </p>
                  </div>
                </div>
                <ul className="mt-6 space-y-3 border-t border-line pt-6">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-base leading-body"
                    >
                      <Check
                        className="mt-1 size-4 shrink-0 text-brand-yellow"
                        strokeWidth={3}
                        aria-hidden
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </Reveal>
    </SectionLayout>
  )
}
