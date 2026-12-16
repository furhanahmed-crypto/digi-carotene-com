"use client"

import * as React from "react"

import { WebQuotePopup } from "@/components/landing/web-quote/web-quote-popup"
import { WEB_QUOTE_POPUP_DELAY_MS } from "@/constants/landing/web-quote-hyderabad"
import {
  isWebQuotePopupSeen,
  markWebQuotePopupSeen,
  trackWebQuoteEvent,
} from "@/lib/landing/web-quote"

type OpenWebQuoteOptions = {
  ctaLocation: string
  need?: string
}

type WebQuoteContextValue = {
  openQuote: (options: OpenWebQuoteOptions) => void
  /** Visitor started the inline form — cancel the timed popup. */
  markEngaged: () => void
}

const WebQuoteContext = React.createContext<WebQuoteContextValue | null>(null)

const AUTO_LOCATION = "popup_auto"

/** Another dialog (enquiry, menu sheet) is already on screen. */
function isOtherDialogOpen(): boolean {
  return Boolean(document.querySelector('[data-slot="dialog-content"]'))
}

/**
 * Quote popup state for the website-development landing page.
 * Auto-opens once after WEB_QUOTE_POPUP_DELAY_MS; closing it (or sending a
 * quote) writes a sessionStorage flag so it never auto-opens again in the
 * same browser session. CTA buttons can always open it on demand.
 */
export function WebQuoteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false)
  const [ctaLocation, setCtaLocation] = React.useState(AUTO_LOCATION)
  const [defaultNeed, setDefaultNeed] = React.useState<string | undefined>()
  const [formKey, setFormKey] = React.useState(0)
  const timerRef = React.useRef<number | null>(null)

  const cancelTimer = React.useCallback(() => {
    if (timerRef.current === null) return
    window.clearTimeout(timerRef.current)
    timerRef.current = null
  }, [])

  const openQuote = React.useCallback(
    ({ ctaLocation: location, need }: OpenWebQuoteOptions) => {
      cancelTimer()
      setCtaLocation(location)
      setDefaultNeed(need)
      setFormKey((key) => key + 1)
      setOpen(true)
      trackWebQuoteEvent("quote_popup_open", { cta_location: location })
    },
    [cancelTimer]
  )

  const markEngaged = React.useCallback(() => {
    cancelTimer()
    markWebQuotePopupSeen()
  }, [cancelTimer])

  React.useEffect(() => {
    if (isWebQuotePopupSeen()) return
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null
      if (isWebQuotePopupSeen() || isOtherDialogOpen()) return
      openQuote({ ctaLocation: AUTO_LOCATION })
    }, WEB_QUOTE_POPUP_DELAY_MS)
    return cancelTimer
  }, [cancelTimer, openQuote])

  const handleOpenChange = React.useCallback(
    (next: boolean) => {
      if (next) return
      setOpen(false)
      markWebQuotePopupSeen()
      trackWebQuoteEvent("quote_popup_close", { cta_location: ctaLocation })
    },
    [ctaLocation]
  )

  const value = React.useMemo(
    () => ({ openQuote, markEngaged }),
    [openQuote, markEngaged]
  )

  return (
    <WebQuoteContext.Provider value={value}>
      {children}
      <WebQuotePopup
        open={open}
        onOpenChange={handleOpenChange}
        ctaLocation={ctaLocation}
        defaultNeed={defaultNeed}
        formKey={formKey}
      />
    </WebQuoteContext.Provider>
  )
}

export function useWebQuote(): WebQuoteContextValue {
  const context = React.useContext(WebQuoteContext)
  if (!context) {
    throw new Error("useWebQuote must be used within WebQuoteProvider")
  }
  return context
}
