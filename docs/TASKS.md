# Tasks

Update this after each change.

## Pending

**Release**
- [ ] Upload the build with the faster thank-you fix, then submit one live form ([DEPLOY.md](DEPLOY.md))

**Code**
- [ ] Fix 3 `react-hooks/set-state-in-effect` lint errors: `contact-popup-form.tsx`, `growth-audit-form.tsx`, `Header.tsx`
- [ ] Split files over 120 lines as they are worked on, longest first: `growth-audit-form.tsx`
- [ ] At 375px wide, the growth audit popup's "Get My Free Audit" button is cut off on the right
- [ ] Cream is hardcoded in components. Make it a token in `globals.css`
- [ ] `/decor-preview` is an internal page but ships with the live site
- [ ] Remove unused packages `next-themes` and `cn`
- [ ] Add tests, starting with `lib/forms`

## Facts to confirm

Do not invent these. Confirm, then update `brand_manifest.ts` or the content.

- [ ] Main audience and success targets
- [ ] Phone, WhatsApp, hours and address match the Google Business Profile
- [ ] Bangalore: publish an address only if there is a real office
- [ ] Campaign, activation and website counts; countries served
- [ ] Permission to show client logos (`public/assets/clients/`)
- [ ] Client-approved metrics to replace the benchmark scenarios
- [ ] Real 2025–26 Google reviews to replace the older ones in `constants/site/static-reviews.ts`
- [ ] Journal: author role and LinkedIn, bracketed facts in posts, cover image licences
- [ ] Team and founders: names, titles, photos, story details, careers email
- [ ] Service package prices, `/global` market details, industry proof lines, WhatsApp and ORM page copy
- [ ] Insta shoot turnaround days

## Done (Dec 2026)

- [x] All 7 forms save to the CRM and the Sheet, tested live
- [x] Growth audit: no early errors, each step opens at the top
- [x] Sheet phone numbers no longer show `#ERROR!`
- [x] Light-only theme and sitewide style pass
- [x] Brand file, docs, agent instructions and guardrails
