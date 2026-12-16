import { Check } from "lucide-react"

import { OpenWebQuoteButton } from "@/components/landing/web-quote/open-web-quote-button"
import { Reveal } from "@/components/motion/reveal"
import { pageWhiteDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import {
  webQuotePlans,
  type WebQuotePlan,
} from "@/constants/landing/web-quote-hyderabad"
import { cn } from "@/lib/utils"
import { HighlightTitle } from "@/components/shared/highlight-title"

function PlanCard({ plan }: { plan: WebQuotePlan }) {
  return (
    <article
      data-reveal="card"
      className={cn(
        "relative flex flex-col rounded-2xl border bg-background p-6 md:p-7",
        plan.highlighted
          ? "block-frame lg:-translate-y-3"
          : "card-pop border-line"
      )}
    >
      {plan.highlighted ? (
        <span className="absolute -top-3.5 left-6 rounded-full bg-ink px-3 py-1 text-xs font-semibold tracking-label text-paper uppercase dark:bg-brand-yellow dark:text-on-yellow">
          Most chosen
        </span>
      ) : null}
      <h3 className="font-display text-[24px] leading-title font-medium">
        {plan.name}
      </h3>
      <p className="mt-2 text-sm leading-body text-muted-foreground">
        {plan.audience}
      </p>
      <p className="mt-5 flex items-baseline gap-1.5">
        {plan.fromPrice ? (
          <span className="text-sm text-muted-foreground">from</span>
        ) : null}
        <span className="font-display text-4xl font-semibold tracking-display">
          {plan.price}
        </span>
        <span className="text-sm text-muted-foreground">one-time</span>
      </p>
      <ul className="mt-6 flex-1 space-y-2.5 border-t border-line pt-6 text-sm leading-body text-foreground/85">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check
              className="mt-0.5 size-4 shrink-0 text-brand-yellow"
              strokeWidth={3}
              aria-hidden
            />
            {feature}
          </li>
        ))}
      </ul>
      <OpenWebQuoteButton
        ctaLocation={`plan_${plan.id}`}
        need={plan.need}
        label={`Choose ${plan.name}`}
        variant={plan.highlighted ? "default" : "outline"}
        className={cn(
          "mt-7 w-full",
          plan.highlighted
            ? "bg-brand-yellow text-on-yellow hover:bg-brand-yellow/90"
            : "border-ink/25 bg-transparent hover:bg-ink/5 dark:border-border"
        )}
      />
    </article>
  )
}

export function WebQuotePlans() {
  return (
    <SectionLayout tone="white" decor={pageWhiteDecor} id="packages">
      <Reveal>
        <SectionMark data-reveal="eyebrow">{webQuotePlans.eyebrow}</SectionMark>
        <h2
          data-reveal="heading"
          className="mt-6 max-w-3xl font-display text-[28px] leading-heading font-medium tracking-display md:text-4xl"
        >
          <HighlightTitle text={webQuotePlans.title} />
        </h2>
        <p
          data-reveal="text"
          className="mt-4 max-w-2xl text-base leading-body text-muted-foreground"
        >
          {webQuotePlans.body}
        </p>
        <div
          data-reveal-group
          className="mt-14 grid gap-6 md:grid-cols-3 md:items-stretch"
        >
          {webQuotePlans.items.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>
        <div
          data-reveal="text"
          className="mt-10 flex flex-col gap-4 rounded-2xl border border-dashed border-ink/30 bg-background/70 p-6 sm:flex-row sm:items-center sm:justify-between dark:border-border"
        >
          <p className="text-base leading-body">
            <span className="font-medium">{webQuotePlans.customNote}</span>{" "}
            <span className="text-muted-foreground">
              {webQuotePlans.customCta}
            </span>
          </p>
          <OpenWebQuoteButton
            ctaLocation="plan_custom"
            label="Tell us what you need"
            variant="outline"
            className="shrink-0 border-ink/25 dark:border-border"
          />
        </div>
      </Reveal>
    </SectionLayout>
  )
}
