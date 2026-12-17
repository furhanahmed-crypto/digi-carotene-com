# digicarotene.com

Marketing site for Digi Carotene, a Hyderabad performance & growth marketing agency.

**This is NOT the Next.js you know.** APIs and conventions differ from training data — read the relevant guide in `node_modules/next/dist/docs/` before writing Next code.

## Source of truth

These files override any other doc, comment or memory. Brand facts come only from the manifest.

@brand.manifest.json
@docs/RULES.md
@docs/DESIGN.md
@docs/ARCHITECTURE.md
@docs/MEMORY.md
@docs/PLACEHOLDERS.md

Reference (read when needed): `docs/content/CONTENT-USAGE.md` (copy sources), `docs/DEPLOY.md` (deploy + form backend), `docs/forms/SETUP.md` (Sheets backup).

## Before finishing

1. `bun run typecheck` and `bun run lint` pass.
2. No hardcoded brand data — use `lib/brand.ts` / `siteContact`.
3. Section tones alternate; `SectionMark` on each section.
4. New lasting lesson → one line in `docs/MEMORY.md`. New unconfirmed fact → `docs/PLACEHOLDERS.md`.
