import { differentiatorsDecor } from "@/components/home/section-decors"
import { homeSections } from "@/constants/home/sections"
import { Reveal } from "@/components/motion/reveal"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import { HighlightTitle } from "@/components/shared/highlight-title"

export function Differentiators() {
  const { differentiators } = homeSections

  return (
    <SectionLayout tone="white" decor={differentiatorsDecor}>
      <Reveal>
        <SectionMark data-reveal="eyebrow">
          {differentiators.eyebrow}
        </SectionMark>
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2
            data-reveal="heading"
            className="max-w-2xl min-w-0 font-display text-[26px] leading-display font-medium tracking-display break-words min-[360px]:text-[30px] sm:text-[32px] md:text-[44px]"
          >
            <HighlightTitle text={differentiators.headline} />
          </h2>
          <p
            data-reveal="text"
            className="max-w-md text-sm text-muted-foreground md:text-base"
          >
            {differentiators.body}
          </p>
        </div>

        <div data-reveal-group className="mt-10 grid gap-4 sm:grid-cols-2">
          {differentiators.cards.map((card, index) => (
            <article
              key={card.id}
              data-reveal="card"
              className="flex h-full card-pop flex-col rounded-2xl border border-border bg-card/90 p-6 shadow-sm backdrop-blur-[1px]"
            >
              <span className="w-fit font-display text-3xl font-medium">
                <span className="num-highlight">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </span>
              <h3 className="mt-4 font-display text-2xl font-medium">
                {card.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                {card.body}
              </p>
            </article>
          ))}
        </div>
      </Reveal>
    </SectionLayout>
  )
}
