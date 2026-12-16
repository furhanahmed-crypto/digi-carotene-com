import { WEB_QUOTE_POPUP_SEEN_KEY } from "@/constants/landing/web-quote-hyderabad"

export type WebQuoteFormState = {
  name: string
  phone: string
  need: string
  /** Honeypot — bots fill it, humans never see it. */
  company_fax: string
}

export type WebQuoteFieldErrors = Partial<
  Record<keyof WebQuoteFormState, string>
>

export const emptyWebQuoteForm = (need = ""): WebQuoteFormState => ({
  name: "",
  phone: "",
  need,
  company_fax: "",
})

const NAME_MIN = 2
const NAME_MAX = 60
/** Indian mobile: 10 digits starting 6–9. */
const INDIAN_MOBILE = /^[6-9]\d{9}$/

/** Strip spaces/dashes and a leading +91 / 91 / 0 before a 10-digit number. */
export function normaliseIndianMobile(raw: string): string {
  return raw.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "")
}

export function validateWebQuote(form: WebQuoteFormState): WebQuoteFieldErrors {
  const errors: WebQuoteFieldErrors = {}
  const name = form.name.trim()
  if (name.length < NAME_MIN || name.length > NAME_MAX) {
    errors.name = "Please enter your name."
  }
  if (!INDIAN_MOBILE.test(normaliseIndianMobile(form.phone))) {
    errors.phone = "Please enter a valid 10-digit mobile number."
  }
  if (!form.need.trim()) {
    errors.need = "Please choose what you need."
  }
  return errors
}

export function isWebQuotePopupSeen(): boolean {
  try {
    return window.sessionStorage.getItem(WEB_QUOTE_POPUP_SEEN_KEY) === "1"
  } catch {
    // Storage blocked (private mode / policy) — treat as seen so we never nag.
    return true
  }
}

export function markWebQuotePopupSeen(): void {
  try {
    window.sessionStorage.setItem(WEB_QUOTE_POPUP_SEEN_KEY, "1")
  } catch {
    // Storage blocked — popup simply won't be suppressed across reloads.
  }
}

/** Ad click ids + UTMs so leads can be matched back to campaigns. */
export function readCampaignParams(): Record<string, string> {
  try {
    const params = new URLSearchParams(window.location.search)
    const keys = [
      "gclid",
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
    ]
    return Object.fromEntries(
      keys.flatMap((key) => {
        const value = params.get(key)
        return value ? [[key, value.slice(0, 200)]] : []
      })
    )
  } catch {
    return {}
  }
}

export function trackWebQuoteEvent(
  event: string,
  params?: Record<string, string | undefined>
): void {
  if (typeof window === "undefined") return
  const gtag = (window as Window & { gtag?: (...args: unknown[]) => void }).gtag
  if (typeof gtag === "function") gtag("event", event, params)
}
