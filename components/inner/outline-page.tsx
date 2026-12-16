import {
  InfoCardGrid,
  OutlineSection,
  PlaceholderBlock,
  type InfoCardItem,
} from "@/components/inner/outline-section"
import { OpenGrowthAuditButton } from "@/components/growth-audit/open-growth-audit-button"
import { PageCta } from "@/components/shared/page-cta"
import { PageHeader } from "@/components/shared/page-header"
import { bannerCtaPrimaryClassName } from "@/constants/ui/banner-cta"
import type { OutlineSectionData } from "@/types/inner-pages"

type OutlinePageProps = {
  title: string
  description: string
  mark: string
  sections: readonly OutlineSectionData[]
  /** FAQ questions — answers stay placeholders until content is ready. */
  faqs?: readonly string[]
  related: readonly InfoCardItem[]
  primaryCta: string
  ctaTitle: string
  ctaLabel: string
  ctaLocation?: string
}

/**
 * Shell for service outline pages (WhatsApp, ORM).
 * Industry pages use `IndustryOutlinePage` instead.
 */
export function OutlinePage({
  title,
  description,
  mark,
  sections,
  faqs = [],
  related,
  primaryCta,
  ctaTitle,
  ctaLabel,
  ctaLocation = "service_outline",
}: OutlinePageProps) {
  let bandIndex = 0
  const nextTone = () =>
    (bandIndex++ % 2 === 0 ? "white" : "cream") as "white" | "cream"

  const topicSections = sections.filter((s) => !s.items?.length)
  const listSections = sections.filter((s) => (s.items?.length ?? 0) > 0)

  return (
    <div className="min-h-svh">
      <PageHeader
        title={title}
        description={description}
        mark={mark}
        actions={
          <OpenGrowthAuditButton
            label={primaryCta}
            ctaLocation={`${ctaLocation}_hero`}
            className={bannerCtaPrimaryClassName}
          />
        }
      />

      {topicSections.length > 0 ? (
        <OutlineSection
          tone={nextTone()}
          mark={mark}
          eyebrow="Capabilities"
          title="How we help"
        >
          <InfoCardGrid
            colorful
            columns="3"
            items={topicSections.map((section) => ({
              title: section.title,
              body:
                section.body ??
                `${section.title} — planned and reported as part of one growth system.`,
            }))}
          />
        </OutlineSection>
      ) : null}

      {listSections.map((section) => (
        <OutlineSection
          key={section.title}
          tone={nextTone()}
          mark={section.mark ?? mark}
          title={section.title}
        >
          <InfoCardGrid
            items={section.items!.map((item) => ({ title: item }))}
            columns="4"
            headingLevel="h3"
          />
        </OutlineSection>
      ))}

      <OutlineSection
        tone={nextTone()}
        mark="FAQs"
        eyebrow="Questions"
        title="FAQs"
        body="Answers stay visible in the HTML and pair with FAQPage schema at launch."
      >
        {faqs.length ? (
          <div data-reveal-group className="grid gap-4 md:grid-cols-2">
            {faqs.map((question) => (
              <article
                key={question}
                data-reveal="card"
                className="card-pop rounded-2xl border border-border bg-card p-6"
              >
                <h3 className="font-display text-lg font-medium">{question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  Full answers publish here with FAQ schema at launch. Reach out
                  via Contact for a quick reply in the meantime.
                </p>
              </article>
            ))}
          </div>
        ) : (
          <PlaceholderBlock data-reveal="card">
            Have a question about this page? Message us on WhatsApp or use the
            contact form — we reply within one working day.
          </PlaceholderBlock>
        )}
      </OutlineSection>

      <OutlineSection
        tone={nextTone()}
        mark="Keep exploring"
        eyebrow="Related"
        title="Keep Exploring"
      >
        <InfoCardGrid items={related} columns="3" />
      </OutlineSection>

      <PageCta
        band
        title={ctaTitle}
        action={
          <OpenGrowthAuditButton
            label={ctaLabel}
            ctaLocation={`${ctaLocation}_final`}
            className="bg-ink text-paper hover:bg-ink/90 dark:bg-brand-yellow dark:text-ink dark:hover:bg-brand-yellow/90"
          />
        }
      />
    </div>
  )
}
