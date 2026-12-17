# Design

Confident, clean agency UI. Colour values and fonts live in `brand_manifest.ts` → `theme`. `app/globals.css` mirrors them as tokens.

## Sections

- Every content band is a `SectionLayout` (`components/shared/section-layout.tsx`) with a `SectionMark`.
- `tone`: `white`, `cream` or `yellow`, nothing else. Neighbours never share a tone. Hero and closing CTA bands are yellow.
- `size`: `default`, `compact`, `hero`. `decor`: line art from `components/shared/page-decors.tsx`.

## Colour

| Token | Use |
| --- | --- |
| `--brand-yellow` | CTAs, marks, underlines, yellow bands |
| `--ink` / `--on-yellow` | Text on solid yellow only |
| `--yellow-tint*` | Soft washes, with `text-foreground` |

- Use paper marks on yellow bands.
- Multi-colour appears only on service cards. No full-bleed blue, black, purple or green bands.

## Signature styles

Use these from `globals.css` instead of one-off styles. They retone to match their band.

| Utility | Use |
| --- | --- |
| `HighlightTitle` | Every H1 and H2. Marks the last word, or the `*word*` you choose |
| `highlight` | The same marker on inline text |
| `num-highlight` | Stats and metrics |
| `block-frame`, `block-frame-sm` | Featured panels: forms, FAQ boxes, CTA cards |
| `card-pop` | Every card grid, with `rounded-2xl border border-line` |
| `icon-tile` | Icon square in cards |

## Components

- Page header: yellow band, breadcrumbs, one H1. No photo banners.
- Modals: `components/shared/modal.tsx` or `useModalScrollLock`.
- FAQ: shared Accordion with FAQPage schema.
- Floating contact: round icons that expand on hover. Landing pages use `LandingMobileCallBar` instead.
- Icons: lucide. Class names: `cn()`.

## Type and motion

- `font-display` for headings, body font for the rest.
- Lenis handles page scroll. Import GSAP plugins only from `lib/gsap.ts`.
- Entrances use `Reveal` with `data-reveal` or `data-reveal-group`. Keep motion purposeful and honour reduced motion.
