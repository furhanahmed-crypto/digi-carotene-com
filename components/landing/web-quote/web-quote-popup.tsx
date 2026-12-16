"use client"

import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { Sparkles, XIcon } from "lucide-react"

import { WebQuoteForm } from "@/components/landing/web-quote/web-quote-form"
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog"
import { webQuotePopup } from "@/constants/landing/web-quote-hyderabad"
import { useModalScrollLock } from "@/hooks/use-modal-scroll-lock"

type WebQuotePopupProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  ctaLocation: string
  defaultNeed?: string
  /** Remounts the form so `defaultNeed` applies on every open. */
  formKey: number
}

/** Two-tone quote dialog: ink header with offer, paper body with the form. */
export function WebQuotePopup({
  open,
  onOpenChange,
  ctaLocation,
  defaultNeed,
  formKey,
}: WebQuotePopupProps) {
  useModalScrollLock(open)

  return (
    <Dialog open={open} onOpenChange={onOpenChange} modal="trap-focus">
      <DialogPortal>
        <DialogOverlay className="bg-ink/55" />
        <DialogPrimitive.Popup
          data-slot="dialog-content"
          className="fixed top-1/2 left-1/2 z-50 flex max-h-[min(94dvh,760px)] w-[calc(100%-1.5rem)] max-w-[520px] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border-2 border-ink bg-background text-foreground shadow-[10px_10px_0_0_var(--brand-yellow)] outline-hidden duration-200 max-sm:top-auto max-sm:bottom-3 max-sm:translate-y-0 max-sm:shadow-[6px_6px_0_0_var(--brand-yellow)] dark:border-border data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-open:slide-in-from-bottom-4 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
        >
          <div className="relative shrink-0 overflow-hidden bg-ink px-6 pt-6 pb-6 text-paper sm:px-8 sm:pt-8">
            <div
              aria-hidden
              className="pointer-events-none absolute -top-16 -right-10 size-56 rounded-full bg-brand-yellow/25 blur-3xl"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute right-6 bottom-4 text-brand-yellow/20"
            >
              <Sparkles className="size-16" strokeWidth={1.25} />
            </div>

            <span className="relative inline-flex items-center gap-2 rounded-full bg-brand-yellow px-3.5 py-1.5 text-xs font-bold tracking-label text-on-yellow uppercase">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-ink/60 motion-reduce:animate-none" />
                <span className="relative inline-flex size-2 rounded-full bg-ink" />
              </span>
              {webQuotePopup.badge}
            </span>

            <DialogTitle className="relative mt-4 font-display text-[28px] leading-[1.12] font-semibold text-paper sm:text-[32px]">
              {webQuotePopup.titleLead}{" "}
              <span className="text-brand-yellow">
                {webQuotePopup.titleAccent}
              </span>{" "}
              {webQuotePopup.titleTail}
            </DialogTitle>
            <DialogDescription className="relative mt-3 text-[15px] leading-relaxed text-paper/75">
              {webQuotePopup.body}
            </DialogDescription>
            <p className="relative mt-4 flex items-center gap-2 text-sm font-semibold text-paper">
              <span
                className="size-1.5 rounded-full bg-brand-yellow"
                aria-hidden
              />
              {webQuotePopup.proof}
            </p>

            <DialogPrimitive.Close
              aria-label="Close"
              className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-paper/10 text-paper transition-colors hover:bg-paper/20 focus-visible:ring-2 focus-visible:ring-brand-yellow focus-visible:outline-hidden"
            >
              <XIcon className="size-5" />
            </DialogPrimitive.Close>
          </div>

          <div
            data-lenis-prevent
            data-lenis-prevent-touch
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8 sm:py-7"
          >
            {open ? (
              <WebQuoteForm
                key={formKey}
                ctaLocation={ctaLocation}
                defaultNeed={defaultNeed}
              />
            ) : null}
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  )
}
