# Rules

Mandatory. Brand data lives in [`brand.manifest.json`](../brand.manifest.json).

## Source of truth

1. Brand name, URL, NAP, hours, socials, proof counts (`7+`, `300+`), SEO defaults, logo, favicon and theme colors come **only** from `brand.manifest.json`.
2. Read it in code through `lib/brand.ts` (`brand`, `SITE_URL`, `absoluteUrl`, `buildOrganizationJsonLd`, `buildPublisherJsonLd`). Contact UI reads `siteContact` (`constants/site/contact.ts`), which derives from the manifest.
3. Never hardcode a phone, email, address, domain or brand name in a component, constant or JSON-LD builder. New brand fact → add it to the manifest first.
4. Page copy comes from `docs/content/` (v2 PDF canonical). Page titles/descriptions live in `lib/seo/page-meta.ts` or the page's landing constants.

## Honesty

1. Never invent clients, logos, metrics, awards, testimonials, ratings or review scores.
2. Unconfirmed proof is omitted or marked `[[… — to confirm]]` and listed in [`PLACEHOLDERS.md`](PLACEHOLDERS.md).

## Design

1. Light-mode section backgrounds: white, cream (`#f3efe6`), yellow only — via `SectionLayout`.
2. `SectionMark` on every content section (paper tone on yellow bands).
3. Yellow is for CTAs, marks, underlines. `text-ink` only on solid yellow.
4. Multi-color only on service cards. No blue/black/purple/green full-bleed bands.
5. Keep Lenis + `Reveal` motion; respect `prefers-reduced-motion`.

## Code

1. Server Components by default; `"use client"` only when needed. Route files stay thin.
2. Feature folders (`components/<area>/<section>/`), named exports, file name = export.
3. `cn()` for classes, lucide icons, shadcn in `components/ui/`. Modals use `components/shared/modal.tsx` or `useModalScrollLock`.
4. Read `node_modules/next/dist/docs/` before using Next APIs — this Next version has breaking changes.
5. Static export (`out/`): no `cookies()` / server `searchParams`.

## Security

1. Never commit `.env`, keys or tokens. Public env only via `NEXT_PUBLIC_*` (no secret keys there).
2. `target="_blank"` links use `rel="noopener noreferrer"`.
3. New third-party script/iframe/endpoint → update the CSP in `public/.htaccess`.
4. Validate form input client-side; forms send leads to the CRM and the Sheet backup via `submitLead` (`docs/DEPLOY.md`); the server re-validates.

## Commands

```bash
bun run dev
bun run typecheck
bun run lint
bun run build
```
