# digicarotene.com

Marketing site for **Digi Carotene**, a performance and growth marketing agency in Hyderabad. It is a static Next.js site hosted on Hostinger.

## Key features

- Service, industry, location and landing pages, plus a blog (The Journal)
- Seven lead forms that save to the CRM, with a Google Sheet backup
- SEO metadata and structured data built from one brand file

## Stack

Next.js App Router (static export) · React · TypeScript · Bun · Tailwind CSS v4 · shadcn/ui (Base UI) · GSAP · Lenis

## Setup

You need [Bun](https://bun.sh).

```bash
bun install
bun run dev
```

Open http://localhost:3000. The site runs without any env values. To use forms or live reviews locally, create `.env.local` with the variables below.

## Environment variables

| Name | Purpose | Where to get it |
| --- | --- | --- |
| `NEXT_PUBLIC_FEATURABLE_WIDGET_ID` | Live Google reviews (optional) | Featurable dashboard |
| `NEXT_PUBLIC_DEV_SUPABASE_URL` | Forms in local dev | Supabase → Project Settings → API |
| `NEXT_PUBLIC_DEV_SUPABASE_PUBLISHABLE_KEY` | Forms in local dev | Supabase → Project Settings → API |
| `NEXT_PUBLIC_DEV_GOOGLE_SCRIPT_URL` | Sheet backup in local dev | Apps Script → Manage deployments |
| `NEXT_PUBLIC_DEV_FORMS_TOK` | Sheet backup in local dev | `TOKEN` in `docs/forms/google-apps-script.js` |

`NEXT_PUBLIC_*` values are visible in the browser, so never put a secret in them. The live site reads its form settings from `config.php` on the server ([docs/DEPLOY.md](docs/DEPLOY.md)).

> With the form values set, a local submit creates a **real lead** in the production CRM and Sheet.

## Database

This repo has no database or migrations. Leads go to the CRM's Supabase project, which is managed in the `digi-carotene-sm-app` repo.

## Commands

| Command | What it does |
| --- | --- |
| `bun run dev` | Local server |
| `bun run build` | Static site in `out/`, ready to upload |
| `bun run typecheck` | TypeScript check |
| `bun run lint` | ESLint |
| `bun run format` | Prettier |

## Project tree

```
app/                 routes, metadata, globals.css
components/          UI by area; shared/ and ui/
constants/ content/  copy, navigation, blog posts
lib/ hooks/ types/   logic, client hooks, types
public/              media, .htaccess, php/
docs/                project docs
brand_manifest.ts    brand values
```

## Docs

- [Brand manifest](brand_manifest.ts)
- [Scope](docs/SCOPE.md) · [Tasks](docs/TASKS.md) · [Decisions](docs/DECISIONS.md)
- [Rules](docs/RULES.md) · [Architecture](docs/ARCHITECTURE.md) · [Design](docs/DESIGN.md)
- [Deploy](docs/DEPLOY.md) · [Google Sheet backup](docs/forms/SETUP.md) · [Content sources](docs/content/CONTENT-USAGE.md)
