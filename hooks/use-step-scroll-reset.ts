"use client"

import * as React from "react"
import { useLenis } from "lenis/react"

/** Space kept above the step header so the sticky site nav never covers it. */
const STICKY_NAV_OFFSET = 112

/**
 * On each step change (not on mount), brings the top of a multi-step form into
 * view and moves focus to the step header, because the button that was pressed
 * may no longer exist. Inside a `Modal` only the dialog scrolls.
 */
export function useStepScrollReset(
  step: number,
  headerRef: React.RefObject<HTMLElement | null>,
  fieldsRef: React.RefObject<HTMLElement | null>
): void {
  const lenis = useLenis()
  const previousStep = React.useRef(step)

  React.useEffect(() => {
    if (previousStep.current === step) return
    previousStep.current = step

    const header = headerRef.current
    if (!header) return

    header.focus({ preventScroll: true })
    fieldsRef.current?.scrollTo({ top: 0 })

    const modalBody = header.closest('[data-slot="modal-body"]')
    if (modalBody) {
      modalBody.scrollTo({ top: 0 })
      return
    }

    const headerTop = header.getBoundingClientRect().top
    if (headerTop >= STICKY_NAV_OFFSET) return

    const top = headerTop + window.scrollY - STICKY_NAV_OFFSET
    if (lenis) {
      lenis.scrollTo(top, { immediate: true, force: true })
      return
    }
    window.scrollTo({ top })
  }, [step, lenis, headerRef, fieldsRef])
}
