"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { ArrowRight, Loader2, Phone, UserRound } from "lucide-react"

import { Button } from "@/components/ui/button"
import { FormSelect } from "@/components/ui/form-select"
import {
  WEB_QUOTE_SERVICE_NAME,
  webQuoteNeeds,
  webQuoteWhatsappHref,
} from "@/constants/landing/web-quote-hyderabad"
import { buildThankYouHref } from "@/lib/enquiry"
import {
  submitLead,
  submitLeadErrorMessage,
  type WebsiteLeadForm,
} from "@/lib/forms/submit-lead"
import {
  emptyWebQuoteForm,
  markWebQuotePopupSeen,
  normaliseIndianMobile,
  readCampaignParams,
  trackWebQuoteEvent,
  validateWebQuote,
  type WebQuoteFieldErrors,
  type WebQuoteFormState,
} from "@/lib/landing/web-quote"
import { cn } from "@/lib/utils"
import { FormSendError } from "@/components/shared/form-send-error"

const labelClassName = "mb-2 block text-sm font-semibold text-foreground"
const fieldShellClassName =
  "flex h-12 w-full items-center overflow-hidden rounded-xl border-2 border-border bg-background transition-[border-color,box-shadow] focus-within:border-ink focus-within:shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand-yellow)_55%,transparent)] dark:focus-within:border-brand-yellow"
const inputClassName =
  "h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] text-foreground outline-hidden placeholder:text-muted-foreground/60"

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null
  return (
    <p id={id} className="mt-1.5 text-sm text-red-600" role="alert">
      {message}
    </p>
  )
}

type WebQuoteFormProps = {
  /** GA4 / CRM note `cta_location` — e.g. `hero_form`, `popup_auto`. */
  ctaLocation: string
  /** CRM sub-source: the hero form or the popup. */
  leadForm?: Extract<
    WebsiteLeadForm,
    "website_quote_form" | "website_quote_popup"
  >
  defaultNeed?: string
  submitLabel?: string
  className?: string
  /** Fires on first interaction — lets the page cancel the timed popup. */
  onEngage?: () => void
}

export function WebQuoteForm({
  ctaLocation,
  leadForm = "website_quote_popup",
  defaultNeed = "",
  submitLabel = "Get my free quote",
  className,
  onEngage,
}: WebQuoteFormProps) {
  const router = useRouter()
  const idPrefix = React.useId()
  const formRef = React.useRef<HTMLFormElement>(null)
  const [form, setForm] = React.useState<WebQuoteFormState>(() =>
    emptyWebQuoteForm(defaultNeed)
  )
  const [errors, setErrors] = React.useState<WebQuoteFieldErrors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const [sendError, setSendError] = React.useState("")

  const patch = <K extends keyof WebQuoteFormState>(
    key: K,
    value: WebQuoteFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      return Object.fromEntries(
        Object.entries(prev).filter(([field]) => field !== key)
      ) as WebQuoteFieldErrors
    })
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (submitting || form.company_fax.trim()) return

    const nextErrors = validateWebQuote(form)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)
        ?.focus()
      return
    }

    setSubmitting(true)
    setSendError("")
    const campaignParams = readCampaignParams()
    const result = await submitLead({
      form: leadForm,
      name: form.name.trim(),
      phone: `+91 ${normaliseIndianMobile(form.phone)}`,
      campaign: campaignParams.utm_campaign,
      details: {
        service: WEB_QUOTE_SERVICE_NAME,
        need: form.need,
        cta_location: ctaLocation,
        ...campaignParams,
      },
      honeypot: form.company_fax,
    })

    if (!result.ok) {
      setSubmitting(false)
      setSendError(submitLeadErrorMessage(result))
      return
    }

    trackWebQuoteEvent("generate_lead", {
      form_type: "web_quote",
      need: form.need,
      cta_location: ctaLocation,
    })
    markWebQuotePopupSeen()
    router.push(
      buildThankYouHref({
        name: form.name,
        service: WEB_QUOTE_SERVICE_NAME,
        source: "enquiry",
      })
    )
  }

  const errorId = (key: keyof WebQuoteFormState) => `${idPrefix}-${key}-error`

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      onFocusCapture={onEngage}
      className={cn("space-y-5", className)}
    >
      <div>
        <label htmlFor={`${idPrefix}-name`} className={labelClassName}>
          Your name
        </label>
        <div className={fieldShellClassName}>
          <UserRound
            className="ml-3.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden
          />
          <input
            id={`${idPrefix}-name`}
            name="name"
            autoComplete="name"
            placeholder="e.g. Rahul Sharma"
            maxLength={60}
            value={form.name}
            onChange={(e) => patch("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? errorId("name") : undefined}
            className={inputClassName}
          />
        </div>
        <FieldError id={errorId("name")} message={errors.name} />
      </div>

      <div>
        <label htmlFor={`${idPrefix}-phone`} className={labelClassName}>
          Mobile / WhatsApp number
        </label>
        <div className={fieldShellClassName}>
          <span className="flex h-full shrink-0 items-center gap-1.5 border-r-2 border-border bg-secondary px-3.5 text-[15px] font-semibold text-foreground">
            <Phone className="size-4 text-muted-foreground" aria-hidden />
            +91
          </span>
          <input
            id={`${idPrefix}-phone`}
            name="phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder="10-digit mobile number"
            maxLength={14}
            value={form.phone}
            onChange={(e) => patch("phone", e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? errorId("phone") : undefined}
            className={inputClassName}
          />
        </div>
        <FieldError id={errorId("phone")} message={errors.phone} />
      </div>

      <fieldset aria-describedby={errors.need ? errorId("need") : undefined}>
        <legend className={labelClassName}>What do you need?</legend>
        {/* Mobile: compact dropdown. sm+: chip picker. Same state. */}
        <div className="sm:hidden">
          <FormSelect
            value={form.need}
            onValueChange={(need) => patch("need", need)}
            options={webQuoteNeeds}
            placeholder="Choose one"
            triggerClassName="h-12 rounded-xl border-2 text-[15px] font-medium"
          />
        </div>
        <div className="hidden flex-wrap gap-2 sm:flex">
          {webQuoteNeeds.map((need) => (
            <label key={need} className="cursor-pointer">
              <input
                type="radio"
                name="need"
                value={need}
                checked={form.need === need}
                onChange={() => patch("need", need)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-10 items-center rounded-full border-2 border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors peer-checked:border-ink peer-checked:bg-brand-yellow peer-checked:text-on-yellow peer-focus-visible:ring-2 peer-focus-visible:ring-brand-yellow peer-focus-visible:ring-offset-2 hover:border-foreground/40">
                {need}
              </span>
            </label>
          ))}
        </div>
        <FieldError id={errorId("need")} message={errors.need} />
      </fieldset>

      <input
        type="text"
        name="company_fax"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
        value={form.company_fax}
        onChange={(e) => patch("company_fax", e.target.value)}
        className="absolute -left-[9999px] size-px opacity-0"
      />

      <FormSendError message={sendError} whatsappHref={webQuoteWhatsappHref} />

      <Button
        type="submit"
        size="lg"
        disabled={submitting}
        className="h-13 w-full rounded-xl border-2 border-ink bg-brand-yellow text-base font-semibold text-on-yellow shadow-[0_4px_0_0_var(--ink)] transition-[transform,box-shadow] hover:translate-y-0.5 hover:bg-brand-yellow hover:shadow-[0_2px_0_0_var(--ink)] active:translate-y-1 active:shadow-none"
      >
        {submitting ? (
          <Loader2 className="size-4 animate-spin" aria-hidden />
        ) : null}
        {submitting ? "Sending…" : submitLabel}
        {submitting ? null : <ArrowRight className="size-4" aria-hidden />}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        No spam. We only call about your website.
      </p>
    </form>
  )
}
