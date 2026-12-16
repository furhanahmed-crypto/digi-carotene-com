# Design

Confident, clean agency UI. Colors and fonts: `brand.manifest.json` → `theme`; tokens in `app/globals.css`.

## Section shell

Every content band is `SectionLayout` (`components/shared/section-layout.tsx`).

| Prop | Values |
| --- | --- |
| `tone` | `white` · `cream` · `yellow` |
| `size` | `default` · `compact` · `hero` |
| `decor` | line-art from `components/shared/page-decors.tsx` |

Alternate tones so neighbours never match. Hero and closing CTA bands are yellow.

## Tokens

| Token | Use |
| --- | --- |
| `--brand-yellow` | CTAs, marks, yellow bands |
| `--ink` / `--on-yellow` | always `#111`, text on solid yellow only |
| `--yellow-tint*` | soft washes, pair with `text-foreground` |
| cream `#f3efe6` | soft bands |

Dark mode: charcoal surfaces, yellow for CTAs/marks, never `text-ink` on dark or tints.

## Signature accents (`app/globals.css`)

Use these everywhere instead of one-off styles. Colors retone per band via `SectionLayout` (`--highlight`, `--block-shadow`).

| Utility | Use |
| --- | --- |
| `HighlightTitle` | All H1/H2s. Skewed marker under the last word, or `*word*` to choose. Yellow on white/cream, paper on yellow. |
| `highlight` | Same marker on an inline span. |
| `num-highlight` | Band under stats / metrics (`66%`, `300+`, `01`). |
| `block-frame` / `block-frame-sm` | Ink border + offset shadow for featured panels: forms, FAQ boxes, CTA/address cards, highlighted plans. |
| `card-pop` | Hover lift + ink border + yellow offset shadow for every card grid. |
| `icon-tile` | Yellow, ink-bordered icon square in cards. |

Step badges: `rounded-full border-2 border-ink bg-brand-yellow`.

## Components

- Page header: yellow band + breadcrumbs + paper `SectionMark` + single H1. No photo banners.
- Cards: `card-pop rounded-2xl border border-line bg-background|card`.
- Floating contact: round icon, expands on hover. Landing pages hide it and use `LandingMobileCallBar`.
- FAQ: shared Accordion + FAQPage schema.

## Motion

- Lenis root scroll; GSAP plugins only in `lib/gsap.ts`.
- Entrances via `Reveal` + `data-reveal` / `data-reveal-group`.
- Purposeful only; honour reduced motion.

## Typography

Display: Fraunces (`font-display`). Body: Inter. One H1 per page.
