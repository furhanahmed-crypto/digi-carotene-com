# Rules

Standards for every agent and developer. Loaded in every session, so it stays short.

## How we write code

- **Simple first.** Use the simplest clear solution that is correct and production-ready, readable by a beginner. Add an abstraction, helper, hook, layer or dependency only when something needs it. Repetition is fine when it reads better.
- **Small, focused files.** New source files stay under 120 lines, split by responsibility, not to hit the number. Older files already over 120 may shrink but not grow. CSS, data and `components/ui/` are exempt.
- **Predictable structure.** Keep feature code near its feature (`components/<area>/<section>/`). Use named exports and keep route files thin. Folder roles: `docs/ARCHITECTURE.md`.
- **One source of truth.** Brand values come from `brand_manifest.ts` through `lib/brand.ts`, routes and copy from `constants/`, styling from `globals.css` tokens, environment values from env vars. Server-only values never reach the client.
- **Considered UI.** Mobile-first, accessible, shadcn/ui components, respects reduced motion. Light theme only (`docs/DECISIONS.md`). Handle loading, empty, error and disabled states.
- **Strict types.** No `any`. Type props, returns and API responses.
- **Secure by default.** Any sensitive action is authorized on the server by user id and role, never by email or UI alone. Auth sessions live in the provider's cookies, not `localStorage`. This site has no logins today. Validate form input on the client; the server validates again.
- **Stay in scope.** Build only what `docs/SCOPE.md` covers. Check the impact before anything destructive.
- **Done means verified.** Typecheck, lint, build and any tests pass, you have seen the real result, and the docs and `docs/TASKS.md` match the code.

## Specific to this site

- **Honest content.** Never invent clients, logos, metrics, awards, reviews or ratings. Leave unconfirmed facts out, or mark them `[[… — to confirm]]` and list them in `docs/TASKS.md`.
- **Next.js here is newer than your training data.** Read the matching guide in `node_modules/next/dist/docs/` before using a Next API.
- **Static export.** No `cookies()`, server `searchParams`, API routes or server actions.
- **Server Components by default.** Add `"use client"` only when a component needs it.
- **Third parties.** A new script, iframe or endpoint also needs a CSP entry in `public/.htaccess`. `target="_blank"` links use `rel="noopener noreferrer"`.
- **Secrets.** Never commit `.env` files, keys or `config.php`. `NEXT_PUBLIC_*` values are public.
