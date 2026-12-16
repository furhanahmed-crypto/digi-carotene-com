import { Fragment, type ReactNode } from "react"

type HighlightTitleProps = {
  /**
   * Title text. Wrap words in `*asterisks*` to choose the highlight;
   * otherwise the last word is highlighted.
   */
  text: string
  /** Set false to render plain text (e.g. very long article titles). */
  auto?: boolean
}

const MARKED = /\*([^*]+)\*/g

/** Strip `*marker*` syntax — for meta titles, aria labels, schema. */
export function plainTitle(text: string): string {
  return text.replace(MARKED, "$1")
}

function renderMarked(text: string): ReactNode[] {
  return text.split(MARKED).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="highlight">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    )
  )
}

/**
 * Signature heading treatment: a skewed marker band under one word
 * (yellow on white/cream bands, paper on yellow bands — via `--highlight`).
 */
export function HighlightTitle({ text, auto = true }: HighlightTitleProps) {
  if (text.includes("*")) return <>{renderMarked(text)}</>
  if (!auto) return <>{text}</>

  const trimmed = text.trimEnd()
  const lastSpace = trimmed.lastIndexOf(" ")
  if (lastSpace === -1) return <span className="highlight">{trimmed}</span>

  return (
    <>
      {trimmed.slice(0, lastSpace + 1)}
      <span className="highlight">{trimmed.slice(lastSpace + 1)}</span>
    </>
  )
}
