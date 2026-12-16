"use client"

import * as React from "react"
import { useLenis } from "lenis/react"

/**
 * Locks document + Lenis scroll while a modal is open, compensating for the
 * scrollbar gap so the page doesn't shift.
 */
export function useModalScrollLock(open: boolean): void {
  const lenis = useLenis()

  React.useEffect(() => {
    if (!open) return

    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight
    const scrollbarGap = window.innerWidth - html.clientWidth

    html.style.overflow = "hidden"
    body.style.overflow = "hidden"
    if (scrollbarGap > 0) {
      body.style.paddingRight = `${scrollbarGap}px`
    }

    lenis?.stop()

    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      lenis?.start()
    }
  }, [open, lenis])
}
