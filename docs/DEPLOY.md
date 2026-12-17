# Deploy

digicarotene.com is a static export served by Apache on Hostinger. No Node server, no GitHub Action: upload by hand (FTP or the hPanel file manager).

## Build

```bash
bun run typecheck && bun run lint && bun run build
```

`bun run build` writes `out/`. `out/` holds no keys.

## What to upload

Upload **everything inside `out/`** to `public_html/`, including the dotfiles:

- `index.html`, every route folder, `_next/`, `assets/`, `favicon/`, `logo/`, …
- `.htaccess` (security headers, CSP, redirects)
- `php/public-config.php` and `php/.htaccess` (folder lock: only `public-config.php` is reachable)

Do not delete `public_html/php/config.php` when you replace files.

## config.php (once, by hand)

Create `public_html/php/config.php` in the hPanel file manager from [`scripts/php/config.example.php`](../scripts/php/config.example.php). It needs only these keys:

| Key | Value |
| --- | --- |
| `supabase_url` | Supabase project URL (`https://<ref>.supabase.co`) |
| `supabase_publishable_key` | Supabase publishable key (`sb_publishable_…`) |
| `google_script_url` | Google Apps Script web app URL (ends in `/exec`) — Sheets backup |
| `forms_token` | `TOKEN` from `docs/forms/google-apps-script.js` |

All four reach the browser, so they must be public values. Never put a `service_role` key here. `config.php` is gitignored and is never inside `public/` or `out/`.

Check: `https://digicarotene.com/php/public-config.php` returns JSON with all four values filled in, and `https://digicarotene.com/php/config.php` returns 403.

If the Supabase project ever changes, also update `connect-src` in `public/.htaccess`.

## Forms → CRM

Every form and popup calls `submitLead` (`lib/forms/submit-lead.ts`). It loads the public config, then posts to the Supabase RPC `submit_website_lead`, which lives in the sm-app repo (migration `129_website_leads.sql`). The RPC validates every field and inserts one `leads` row with `source = website_form` and `source_detail` set to the form:

| Form | `source_detail` |
| --- | --- |
| `/contact` page | `website_contact_page` |
| Contact popup | `website_contact_popup` |
| Enquiry popup | `website_enquiry_popup` |
| `/growth-audit` page | `website_growth_audit_page` |
| Growth audit popup | `website_growth_audit_popup` |
| Web-quote hero form | `website_quote_form` |
| Web-quote popup | `website_quote_popup` |

Other answers (service, budget, message, UTMs, page) are saved as one note on the lead.

The lead also stores `source_url`, the page URL the form was filled on.

In parallel, the same submission is appended to the Google Sheet backup ([forms/SETUP.md](forms/SETUP.md)), one **Leads** tab, with the same two fields: `source` (= `source_detail`) and `page_url` (= `source_url`). The visitor sees thank-you when either copy is saved. A new form needs a new key in the RPC and check constraint (sm-app migration) first.

## Local dev

`bun run dev` cannot run PHP. Put these in `.env.local`: `NEXT_PUBLIC_DEV_SUPABASE_URL`, `NEXT_PUBLIC_DEV_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_DEV_GOOGLE_SCRIPT_URL` and `NEXT_PUBLIC_DEV_FORMS_TOK` (read only in development). A local submit writes a real lead in the production CRM and Sheet.
