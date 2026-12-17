# Memory

Lasting decisions and lessons. Add one line when something bites.

## Decisions

- Agency site, not a blog. Honesty over polish: no invented proof.
- Static export (`output: "export"`, `trailingSlash`, `images.unoptimized`). Deploy `out/` to Hostinger. `bun run build` post-copies `.htaccess` + `php/` into `out/` (Next skips dotfiles).
- Brand data centralised in `brand.manifest.json` (Dec 2026).
- Journal UI name is **The Journal** (routes stay `/blog`). Growth scenarios are labelled **Benchmark scenario**.
- Landing pages: `/website-development-company-hyderabad`, `/website-development-hyderabad` (ads, 5s quote popup gated by `sessionStorage`), `/digital-marketing-agency-in-hyderabad`.
- Dec 2026 sitewide style pass: `HighlightTitle` on all headings, `num-highlight` stats, `card-pop` grids, `block-frame` featured panels (see DESIGN.md).
- Home SEO: exactly one H1; FAQ answers rendered in HTML + FAQPage schema.
- Dec 2026: forms write to the CRM (`submit_website_lead` RPC, sm-app migration 129) and the Google Sheet backup in parallel. Keys and the Apps Script URL load at runtime from `php/public-config.php`; see DEPLOY.md. Old builds had no Sheets URL baked in, so live forms were not reaching the Sheet.

## Lessons

- Modals: `lenis.stop()` alone doesn't lock page scroll. Use `Modal` / `useModalScrollLock`; scroll only the body (`data-lenis-prevent`).
- Horizontal strips: use `components/shared/horizontal-scroll.tsx`, never bare `data-lenis-prevent`.
- On route change, `GsapLenisSync` resets scroll; keep `html { scroll-behavior: auto }`.
- Light-only site (Dec 2026): no theme toggle or `d` hotkey; `ThemeProvider` resets stored dark to light.
- `border` + `clip-path` drops diagonal strokes — layer shells instead.
- Yellow band + blue mark + white card clashes — use paper marks on yellow.
- Hero mosaic needs 9 distinct images. Keep cycling hero accents short.
- Dec 2026 Google Ads `skillboxultra.live` flag: repo + live clean; CSP hardened in `.htaccess`. Check Hostinger leftovers, not just git.
- Voice line `+91 99598 20874` vs WhatsApp `+91 93986 82206` are different numbers — both in the manifest.
- Sheets reads a leading `+`, `=`, `-` or `@` as a formula (`+91 …` phones showed `#ERROR!`). `google-apps-script.js` saves those as text via `cell_`. Script edits go live only after pasting into Apps Script and deploying a new version.
