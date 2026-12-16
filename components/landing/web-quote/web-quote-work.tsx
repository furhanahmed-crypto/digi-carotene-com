import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

import { Reveal } from "@/components/motion/reveal"
import { pageWhiteDecor } from "@/components/shared/page-decors"
import { SectionLayout } from "@/components/shared/section-layout"
import { SectionMark } from "@/components/shared/section-mark"
import {
  webQuoteWork,
  type WebQuoteProject,
} from "@/constants/landing/web-quote-hyderabad"
import { cn } from "@/lib/utils"
import { HighlightTitle } from "@/components/shared/highlight-title"

function BrowserChrome({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-border bg-secondary px-3 py-2">
      <span className="size-2 rounded-full bg-[#FF5F57]" aria-hidden />
      <span className="size-2 rounded-full bg-[#FEBC2E]" aria-hidden />
      <span className="size-2 rounded-full bg-[#28C840]" aria-hidden />
      <span className="ml-2 truncate rounded-md bg-background px-2.5 py-0.5 text-[11px] text-muted-foreground">
        {label}
      </span>
    </div>
  )
}

function ProjectCard({ project }: { project: WebQuoteProject }) {
  const isLink = Boolean(project.href)
  const Wrapper = isLink ? "a" : "div"

  return (
    <article data-reveal="card" className="h-full">
      <Wrapper
        {...(isLink
          ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className={cn(
          "group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card",
          isLink && "card-pop focus-visible:outline-hidden"
        )}
      >
        <BrowserChrome label={project.domain} />
        <div className="relative aspect-[16/9] overflow-hidden bg-secondary">
          <Image
            src={project.image}
            alt={`${project.name} website homepage`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />
        </div>
        <div className="flex flex-1 flex-col p-5 md:p-6">
          <span className="w-fit rounded-full bg-brand-yellow/25 px-2.5 py-1 text-xs font-medium text-foreground">
            {project.stack}
          </span>
          <h3 className="mt-3 font-display text-[21px] leading-title font-medium">
            {project.name}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-body text-muted-foreground md:text-[15px]">
            {project.body}
          </p>
          {isLink ? (
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-foreground underline decoration-brand-yellow decoration-2 underline-offset-4">
              Visit {project.domain}
              <ArrowUpRight
                className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden
              />
            </span>
          ) : null}
        </div>
      </Wrapper>
    </article>
  )
}

export function WebQuoteWork() {
  return (
    <SectionLayout tone="white" decor={pageWhiteDecor} id="work">
      <Reveal>
        <SectionMark data-reveal="eyebrow">{webQuoteWork.eyebrow}</SectionMark>
        <h2
          data-reveal="heading"
          className="mt-6 max-w-3xl font-display text-[28px] leading-heading font-medium tracking-display md:text-4xl"
        >
          <HighlightTitle text={webQuoteWork.title} />
        </h2>
        <p
          data-reveal="text"
          className="mt-4 max-w-2xl text-base leading-body text-muted-foreground"
        >
          {webQuoteWork.body}
        </p>
        <div
          data-reveal-group
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {webQuoteWork.projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Reveal>
    </SectionLayout>
  )
}
