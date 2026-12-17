# Architecture

A static marketing site. `next build` writes plain files to `out/`, and Apache on Hostinger serves them. There is no Node server.

## Folders

| Path | Role |
| --- | --- |
| `app/` | Routes, metadata, `globals.css` |
| `components/<area>/` | Feature UI; `shared/` for site chrome, `ui/` for shadcn |
| `constants/` | Page copy, navigation, landing content |
| `content/` | Journal posts and growth scenarios (JSON) |
| `lib/` | Brand, SEO, forms, motion, JSON-LD |
| `hooks/`, `types/` | Client hooks, shared types |
| `public/` | Media, `.htaccess`, `php/` |

## Brand data

`brand_manifest.ts` → `lib/brand.ts` → `siteContact` (contact UI), root metadata, `lib/seo/page-meta.ts` and JSON-LD.

## App shell

`app/layout.tsx`: theme → smooth scroll → growth audit, enquiry and contact popup providers → header, page, footer, floating contact buttons. Pages in `LANDING_PATHS` (`constants/landing/paths.ts`) use a reduced shell.

## Lead flow

1. A form calls `submitLead` (`lib/forms/submit-lead.ts`).
2. It loads public settings from `/php/public-config.php`, which reads `config.php` on the server.
3. It sends the lead to the CRM (Supabase RPC `submit_website_lead`) and to the Google Sheet backup at the same time.
4. The visitor sees the thank-you as soon as the CRM saves. If the CRM fails, the form waits for the Sheet.

| Form | Key (CRM `source_detail`, Sheet `source`) |
| --- | --- |
| `/contact` page | `website_contact_page` |
| Contact popup | `website_contact_popup` |
| Enquiry popup | `website_enquiry_popup` |
| `/growth-audit` page | `website_growth_audit_page` |
| Growth audit popup | `website_growth_audit_popup` |
| Web-quote hero form | `website_quote_form` |
| Web-quote popup | `website_quote_popup` |

- CRM leads have `source = website_form`. The page URL goes in `source_url`, and all other answers in one lead note.
- The RPC lives in the `digi-carotene-sm-app` repo (migration `129_website_leads.sql`). A new form needs a new key there first.

## Data protection

- The browser only gets public values: Supabase URL, publishable key, Apps Script URL and form token. Never a `service_role` key.
- The RPC validates every field, limits the rate and ignores repeat leads from the same email or phone for 10 minutes.
- A hidden honeypot field filters bots.
- Unfinished growth audit answers stay in `sessionStorage` and are cleared after submit.
- Security headers and CSP: `public/.htaccess`.

## Other integrations

- Google reviews: Featurable widget, or static reviews when no widget id is set.
- Analytics: `gtag` events `generate_lead`, `call_click`, `whatsapp_click`.
