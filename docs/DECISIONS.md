# Decisions

Choices with their reasons, and lessons that cost us time. Add one line when something new bites.

## Decisions

| Decision | Reason |
| --- | --- |
| Static export on Hostinger | No server to run. Headers and redirects live in `.htaccess` |
| Brand values in one file, `brand_manifest.ts` (Dec 2026) | Contact details and SEO defaults had to match everywhere |
| Light theme only (Dec 2026) | Simpler, consistent design. `ThemeProvider` resets a stored dark theme; the dark CSS is unused |
| CRM is the main store for leads, Google Sheet is the backup (Dec 2026) | A CRM outage never loses a lead |
| Form settings load at runtime from PHP | Keys can change without a rebuild. Old builds had no Sheet URL, so leads never reached the Sheet |
| `submitLead` does not wait for the Sheet once the CRM has saved (Dec 2026) | The Sheet can take 8+ seconds, and visitors were stuck on "Sending…" |
| Blog is called **The Journal**; scenarios are labelled **Benchmark scenario** | They are modelled numbers, not client results |
| 120-line limit blocks new or growing files only (Dec 2026) | About 60 older files are longer. Forcing a split on every small edit would add risk |
| Sandbox asks before any bypass, rather than forbidding it (Dec 2026) | Deploy and Git tasks sometimes need access outside the project |

## Lessons

**Forms**
- The Sheet request needs `keepalive: true`. The growth audit form does a full page load right after submit, which would otherwise cancel it.
- Google Sheets reads a leading `+`, `=`, `-` or `@` as a formula, so phones showed `#ERROR!`. `cell_` in the Apps Script saves them as text.
- React reuses buttons in the same position. Give "Next" and "Submit" different `key`s, or one click can do both.

**UI**
- `lenis.stop()` does not lock page scroll. Use `Modal` or `useModalScrollLock`, and scroll only the body (`data-lenis-prevent`).
- Horizontal strips use `components/shared/horizontal-scroll.tsx`, never bare `data-lenis-prevent`.
- `GsapLenisSync` resets scroll on route change. Keep `html { scroll-behavior: auto }`.
- `border` with `clip-path` drops diagonal strokes. Layer shells instead.
- The hero mosaic needs 9 different images.

**Operations**
- On macOS, `bun run build` fails inside Claude's sandbox because Next.js cannot download Google Fonts there. Claude asks to run it outside, or you can run it in your own terminal.
- The voice and WhatsApp numbers are different on purpose.
- Google Ads flagged `skillboxultra.live` (Dec 2026). The repo and live site were clean, so also check for leftover files on Hostinger.
