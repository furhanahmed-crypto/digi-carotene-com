# Architecture

Next.js App Router (static export to `out/`) · React 19 · TypeScript · Tailwind v4 · shadcn/ui (Base UI) · Lenis + GSAP · Embla · lucide.

## Data flow

```
brand.manifest.json        brand, NAP, proof, SEO defaults, theme
  └ lib/brand.ts           typed access + JSON-LD org/publisher nodes
      ├ constants/site/contact.ts   siteContact (UI contact data)
      ├ app/layout.tsx              root metadata, favicons, theme-color
      ├ lib/seo/page-meta.ts        per-route title/description
      └ lib/**/json-ld.ts           structured data
content/{blog,growth-scenarios}/*.json  → The Journal + scenarios
constants/<area>/*.ts      page copy + nav
components/<area>/*        UI sections
```

## Layout

```
app/layout.tsx
  ThemeProvider → SmoothScrollProvider → Growth/Enquiry/Contact providers
  → Header → page → Footer → BackToTop → FloatingContactActions
```

## Folders

| Path | Role |
| --- | --- |
| `app/` | routes, metadata, `globals.css` |
| `components/home/` | homepage sections |
| `components/landing/` | paid/local landing pages (`LANDING_PATHS` in `constants/landing/paths.ts`) |
| `components/shared/` | chrome + primitives (`SectionLayout`, `SectionMark`, `Modal`) |
| `components/ui/` | shadcn primitives |
| `constants/` | copy, nav, landing content |
| `lib/` | brand, SEO, forms, motion, JSON-LD |
| `hooks/` | client hooks |
| `public/assets/` | media (`clients`, `work`, `reels`, `hero`, `blog`) |

## Integrations

- Forms → CRM `leads` in Supabase via RPC `submit_website_lead` (`lib/forms/submit-lead.ts`), plus a Google Sheet backup via Apps Script (`docs/forms/SETUP.md`). Public Supabase URL + publishable key load at runtime from `/php/public-config.php` (`config.php` on the server). See `docs/DEPLOY.md`.
- Reviews → Featurable (`NEXT_PUBLIC_FEATURABLE_WIDGET_ID`) or static reviews.
- Analytics → `gtag` events (`generate_lead`, `call_click`, `whatsapp_click`).
- Security headers/CSP → `public/.htaccess`.
