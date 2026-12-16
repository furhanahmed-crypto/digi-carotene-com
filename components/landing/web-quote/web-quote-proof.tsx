import { ProgressSteps } from "@/components/landing/progress-steps"
import { Reveal } from "@/components/motion/reveal"
import { pageCreamDecor, pageWhiteDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import { StaticReviews } from "@/components/shared/static-reviews"
import {
  webQuoteIndustries,
  webQuoteResults,
  webQuoteSteps,
} from "@/constants/landing/web-quote-hyderabad"
import { HighlightTitle } from "@/components/shared/highlight-title"

const headingClassName =
  "mt-6 max-w-3xl font-display text-[28px] leading-heading font-medium tracking-display md:text-4xl"
const bodyClassName =
  "mt-4 max-w-2xl text-base leading-body text-muted-foreground"

export function WebQuoteIndustries() {
  return (
    <SectionLayout tone="cream" decor={pageCreamDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">
          {webQuoteIndustries.eyebrow}
        </SectionMark>
        <h2 data-reveal="heading" className={headingClassName}>
          <HighlightTitle text={webQuoteIndustries.title} />
        </h2>
        <p data-reveal="text" className={bodyClassName}>
          {webQuoteIndustries.body}
        </p>
        <ul
          data-reveal-group
          className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3"
        >
          {webQuoteIndustries.items.map((item) => (
            <li
              key={item.title}
              data-reveal="card"
              className="flex gap-4 bg-background p-6"
            >
              <span
                className="mt-2 size-2.5 shrink-0 rounded-full bg-brand-yellow"
                aria-hidden
              />
              <div>
                <p className="font-display text-lg leading-title font-medium">
                  {item.title}
                </p>
                <p className="mt-1 text-sm leading-body text-muted-foreground">
                  {item.body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </SectionLayout>
  )
}

export function WebQuoteResults() {
  return (
    <SectionLayout tone="white" decor={pageWhiteDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">
          {webQuoteResults.eyebrow}
        </SectionMark>
        <h2 data-reveal="heading" className={headingClassName}>
          <HighlightTitle text={webQuoteResults.title} />
        </h2>
        <p data-reveal="text" className={bodyClassName}>
          {webQuoteResults.body}
        </p>
        <div data-reveal-group className="mt-12 grid gap-5 md:grid-cols-3">
          {webQuoteResults.items.map((item) => (
            <article
              key={item.title}
              data-reveal="card"
              className="card-pop rounded-2xl border border-line bg-background p-6 md:p-7"
            >
              <p className="font-display text-5xl font-semibold tracking-display">
                <span className="num-highlight">{item.value}</span>
              </p>
              <h3 className="mt-5 text-xs font-semibold tracking-label text-muted-foreground uppercase">
                {item.title}
              </h3>
              <p className="mt-2 text-base leading-body">{item.body}</p>
            </article>
          ))}
        </div>
      </Reveal>
    </SectionLayout>
  )
}

export function WebQuoteProcess() {
  return (
    <SectionLayout tone="white" decor={pageWhiteDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">{webQuoteSteps.eyebrow}</SectionMark>
        <h2 data-reveal="heading" className={headingClassName}>
          <HighlightTitle text={webQuoteSteps.title} />
        </h2>
        <p data-reveal="text" className={bodyClassName}>
          {webQuoteSteps.body}
        </p>
        <ProgressSteps columns={4} steps={webQuoteSteps.items} />
      </Reveal>
    </SectionLayout>
  )
}

export function WebQuoteReviews() {
  return (
    <SectionLayout tone="cream" decor={pageCreamDecor}>
      <StaticReviews title="What Hyderabad clients say" />
    </SectionLayout>
  )
}
