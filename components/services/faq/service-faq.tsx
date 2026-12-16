import { SpeechBubblesMotif } from "@/components/decor/motifs"
import { FaqQuestionMark } from "@/components/home/faq/faq-question-mark"
import { Reveal } from "@/components/motion/reveal"
import { pageFaqDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import {
  faqContentClassName,
  faqItemClassName,
  faqTriggerClassName,
} from "@/constants/ui/faq-accordion"
import type { ServiceFaq } from "@/types/services"
import { HighlightTitle } from "@/components/shared/highlight-title"

type ServiceFaqSectionProps = {
  name: string
  faqs: ServiceFaq[]
}

/** Sticky FAQ column + accordion — mirrors homepage FAQ. */
export function ServiceFaqSection({ name, faqs }: ServiceFaqSectionProps) {
  return (
    <SectionLayout tone="cream" decor={pageFaqDecor}>
      <Reveal>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <aside className="lg:sticky lg:top-28 lg:col-span-5">
            <SectionMark
              data-reveal="eyebrow"
              adornment={<SpeechBubblesMotif />}
            >
              FAQ
            </SectionMark>
            <p
              data-reveal="text"
              className="mt-5 text-[13px] font-medium tracking-label text-muted-foreground uppercase"
            >
              Clarity on {name}
            </p>
            <h2
              data-reveal="heading"
              className="mt-3 max-w-md font-display text-[32px] leading-display font-medium tracking-display md:text-[44px]"
            >
              <HighlightTitle text="Questions we hear most." />
            </h2>
            <div
              data-reveal="image"
              className="mx-auto mt-8 max-w-[200px] sm:max-w-[240px] lg:mx-0 lg:max-w-[280px]"
            >
              <FaqQuestionMark />
            </div>
          </aside>

          <div className="lg:col-span-7">
            <Accordion
              data-reveal-group
              multiple={false}
              defaultValue={faqs.length > 0 ? ["faq-0"] : []}
              className="overflow-hidden rounded-2xl bg-background block-frame dark:bg-card"
            >
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={faq.question}
                  value={`faq-${index}`}
                  data-reveal="card"
                  className={faqItemClassName}
                >
                  <AccordionTrigger className={faqTriggerClassName}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className={faqContentClassName}>
                    <p>{faq.answer}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </Reveal>
    </SectionLayout>
  )
}
